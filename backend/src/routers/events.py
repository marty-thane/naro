from fastapi import APIRouter, Depends, HTTPException, Path, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from auth import get_current_user
from database import get_db
from models import Event, User, UserEvent
from schemas.events import (
    CreateEventRequest,
    GetAttendedEventsResponse,
    GetOrganizedEventDetailsResponse,
    GetOrganizedEventsResponse,
)

router = APIRouter(
    prefix="/events",
    tags=["Events"],
)


@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_event(
    request: CreateEventRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    event = Event(
        display_name=request.display_name,
        start_time=request.start_time,
        user_id=current_user.id,
    )

    db.add(event)
    await db.commit()


@router.get("/attended", response_model=GetAttendedEventsResponse)
async def get_attended_events(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    attended_events_query = (
        select(Event)
        .join(UserEvent, Event.id == UserEvent.event_id)
        .where(UserEvent.user_id == current_user.id)
        .order_by(Event.start_time.desc())
    )

    attended_events_result = await db.execute(attended_events_query)
    attended_events = attended_events_result.scalars().all()

    return GetAttendedEventsResponse(events=attended_events)


@router.get("/organized", response_model=GetOrganizedEventsResponse)
async def get_organized_events(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    organized_events_query = (
        select(Event).where(Event.user_id == current_user.id).order_by(Event.start_time.desc())
    )

    organized_events_result = await db.execute(organized_events_query)
    organized_events = organized_events_result.scalars().all()

    return GetOrganizedEventsResponse(events=organized_events)


@router.get("/organized/{event_id}", response_model=GetOrganizedEventDetailsResponse)
async def get_organized_event_details(
    event_id: int = Path(..., gt=0),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    event_query = select(Event).where(Event.id == event_id, Event.user_id == current_user.id)

    event_result = await db.execute(event_query)
    event = event_result.scalar_one_or_none()

    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="An event with the provided ID could not be found or you are not the organizer.",
        )

    attendees_query = (
        select(User)
        .join(UserEvent, User.id == UserEvent.user_id)
        .where(UserEvent.event_id == event.id)
        .order_by(User.display_name)
    )
    attendees_result = await db.execute(attendees_query)
    attendees = attendees_result.scalars().all()

    return GetOrganizedEventDetailsResponse(
        display_name=event.display_name,
        start_time=event.start_time,
        attendees=attendees,
    )
