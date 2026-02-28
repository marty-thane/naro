from datetime import UTC, datetime, timedelta

from fastapi import HTTPException, status
import jwt
from jwt.exceptions import InvalidTokenError

from config import ACCESS_TOKEN_EXPIRE_SECONDS, JWT_ALGORITHM, JWT_SECRET


def create_access_token(data: dict, expires_delta: timedelta | None = None) -> str:
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.now(UTC) + expires_delta
    else:
        expire = datetime.now(UTC) + timedelta(seconds=ACCESS_TOKEN_EXPIRE_SECONDS)
    to_encode.update({"exp": expire, "iat": datetime.now(UTC)})
    encoded_jwt = jwt.encode(to_encode, JWT_SECRET, algorithm=JWT_ALGORITHM)
    return encoded_jwt


def verify_access_token(token: str):
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload
    except InvalidTokenError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate the provided credentials. The token may be invalid or expired.",
            headers={"WWW-Authenticate": "Bearer"},
        ) from e
