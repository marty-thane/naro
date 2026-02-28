from pydantic import BaseModel, Field


class LoginResponse(BaseModel):
    access_token: str = Field(min_length=1)
    token_type: str


class SignupRequest(BaseModel):
    username: str = Field(min_length=1, max_length=30, pattern=r"^[a-zA-Z0-9_]+$")
    display_name: str = Field(min_length=1, max_length=50)
    password: str = Field(min_length=8, max_length=72)
