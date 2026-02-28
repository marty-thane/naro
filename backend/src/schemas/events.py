from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field, conint


class _UserSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: conint(gt=0)
    display_name: str = Field(min_length=1, max_length=50)


class _EventSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: conint(gt=0)
    display_name: str = Field(min_length=1, max_length=50)
    start_time: datetime


class CreateEventRequest(BaseModel):
    display_name: str = Field(min_length=1, max_length=50)
    start_time: datetime


class GetOrganizedEventsResponse(BaseModel):
    events: list[_EventSchema]


class GetAttendedEventsResponse(BaseModel):
    events: list[_EventSchema]


class GetOrganizedEventDetailsResponse(BaseModel):
    display_name: str = Field(min_length=1, max_length=50)
    start_time: datetime
    attendees: list[_UserSchema]
