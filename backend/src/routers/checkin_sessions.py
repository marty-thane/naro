import asyncio
from datetime import UTC, datetime
from uuid import UUID

from fastapi import (
    APIRouter,
    BackgroundTasks,
    Depends,
    HTTPException,
    Path,
    status,
)
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from auth import get_current_user
from config import CHECKIN_SESSION_CLEANUP_GRACE_PERIOD_SECONDS, CHECKIN_SESSION_CREATE_RETRIES
from database import SessionLocal, get_db
from models import CheckinSession, Event, User, UserEvent
from schemas.checkin_sessions import (
    CreateCheckinSessionRequest,
    CreateCheckinSessionResponse,
    GetCheckinSessionResponse,
    SubmitCheckinRequest,
)

router = APIRouter(
    prefix="/checkin-sessions",
    tags=["Check-in Sessions"],
)


async def _cleanup_session_task(session_id: UUID, delay: float):
    if delay > 0:
        await asyncio.sleep(delay)

    async with SessionLocal() as db:
        checkin_session_query = select(CheckinSession).where(CheckinSession.id == session_id)
        checkin_session_result = await db.execute(checkin_session_query)
        checkin_session = checkin_session_result.scalar_one_or_none()

        if checkin_session:
            await db.delete(checkin_session)
            await db.commit()


@router.post("/", status_code=status.HTTP_201_CREATED, response_model=CreateCheckinSessionResponse)
async def create_checkin_session(
    request: CreateCheckinSessionRequest,
    background_tasks: BackgroundTasks,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    event_query = select(Event).filter(Event.id == request.event_id)

    event_result = await db.execute(event_query)
    event = event_result.scalar_one_or_none()

    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="An event with the provided ID could not be found.",
        )

    if event.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not authorized to create a check-in session for this event.",
        )

    checkin_session = None
    for _ in range(CHECKIN_SESSION_CREATE_RETRIES):
        session_to_add = CheckinSession(event_id=request.event_id)
        db.add(session_to_add)
        try:
            await db.commit()
            await db.refresh(session_to_add)
            checkin_session = session_to_add
            break
        except IntegrityError:
            await db.rollback()

    if not checkin_session:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Could not generate a unique check-in session. Please try again.",
        )

    delay = (
        checkin_session.expires_at - datetime.now(UTC)
    ).total_seconds() + CHECKIN_SESSION_CLEANUP_GRACE_PERIOD_SECONDS
    background_tasks.add_task(_cleanup_session_task, checkin_session.id, delay)

    return checkin_session


@router.get("/{session_secret}", response_model=GetCheckinSessionResponse)
async def get_checkin_session(
    session_secret: str = Path(..., min_length=6, max_length=6),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    checkin_session_query = select(CheckinSession).where(CheckinSession.secret == session_secret)

    checkin_session_result = await db.execute(checkin_session_query)
    checkin_session = checkin_session_result.scalar_one_or_none()

    if not checkin_session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="A check-in session with the provided ID could not be found.",
        )

    event_query = select(Event).where(Event.id == checkin_session.event_id)
    event_result = await db.execute(event_query)
    event = event_result.scalar_one()

    return GetCheckinSessionResponse(
        id=checkin_session.id,
        event=event,
        expires_at=checkin_session.expires_at,
    )


@router.post(
    "/{session_secret}",
    status_code=status.HTTP_201_CREATED,
)
async def submit_checkin(
    request: SubmitCheckinRequest,
    session_secret: str = Path(..., min_length=6, max_length=6),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    checkin_session_query = select(CheckinSession).where(CheckinSession.secret == session_secret)
    checkin_session_result = await db.execute(checkin_session_query)
    checkin_session = checkin_session_result.scalar_one_or_none()

    if not checkin_session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No active check-in session found with the provided ID.",
        )

    if checkin_session.major != request.major or checkin_session.minor != request.minor:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="The provided major and minor credentials do not match the session.",
        )

    if checkin_session.expires_at < datetime.now(UTC):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="The check-in session has expired.",
        )

    existing_user_event_query = select(UserEvent).where(
        UserEvent.user_id == current_user.id,
        UserEvent.event_id == checkin_session.event_id,
    )
    existing_user_event_result = await db.execute(existing_user_event_query)
    if existing_user_event_result.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="You have already checked into this event.",
        )

    user_event = UserEvent(user_id=current_user.id, event_id=checkin_session.event_id)
    db.add(user_event)
    await db.commit()
