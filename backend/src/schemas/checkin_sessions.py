from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field, conint


class _EventSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    display_name: str = Field(min_length=1, max_length=50)


class CreateCheckinSessionRequest(BaseModel):
    event_id: conint(gt=0)


class CreateCheckinSessionResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    secret: str = Field(min_length=6, max_length=6)
    major: conint(ge=0, le=65535)
    minor: conint(ge=0, le=65535)
    expires_at: datetime


class GetCheckinSessionResponse(BaseModel):
    id: UUID
    event: _EventSchema
    expires_at: datetime


class SubmitCheckinRequest(BaseModel):
    major: conint(ge=0, le=65535)
    minor: conint(ge=0, le=65535)
