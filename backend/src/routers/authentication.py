from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from database import get_db
from models import User
from schemas.authentication import (
    LoginResponse,
    SignupRequest,
)
from utils.password import hash_password, verify_password
from utils.token import create_access_token

router = APIRouter(
    tags=["Authentication"],
)


@router.post("/signup", status_code=status.HTTP_201_CREATED)
async def signup(
    request: SignupRequest,
    db: AsyncSession = Depends(get_db),
):
    existing_user_query = select(User).filter(User.username == request.username)

    existing_user_result = await db.execute(existing_user_query)
    existing_user = existing_user_result.scalar_one_or_none()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This username is already registered. Please choose a different one.",
        )

    hashed_pw = hash_password(request.password)
    user = User(
        username=request.username,
        display_name=request.display_name,
        password=hashed_pw,
    )

    db.add(user)
    await db.commit()


@router.post("/login", response_model=LoginResponse)
async def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: AsyncSession = Depends(get_db),
):
    user_query = select(User).filter(User.username == form_data.username)

    user_result = await db.execute(user_query)
    user = user_result.scalar_one_or_none()

    if not user or not verify_password(form_data.password, user.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="The username or password you entered is incorrect. Please try again.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    access_token = create_access_token(data={"sub": str(user.id)})
    return LoginResponse(access_token=access_token, token_type="bearer")
