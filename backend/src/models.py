from datetime import UTC, datetime, timedelta
import uuid

from sqlalchemy import (
    CheckConstraint,
    Column,
    DateTime,
    ForeignKey,
    Integer,
    String,
)
from sqlalchemy.types import UUID

from config import CHECKIN_SESSION_EXPIRE_SECONDS
from database import Base
from utils.random import generate_checkin_session_secret, generate_ibeacon_major_minor


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    username = Column(String(30), unique=True, nullable=False)
    display_name = Column(String(50), nullable=False)
    password = Column(String(60), nullable=False)


class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True)
    display_name = Column(String(50), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    start_time = Column(DateTime(timezone=True), nullable=False, index=True)


class UserEvent(Base):
    __tablename__ = "users_events"

    user_id = Column(Integer, ForeignKey("users.id"), primary_key=True)
    event_id = Column(Integer, ForeignKey("events.id"), primary_key=True, index=True)


class CheckinSession(Base):
    __tablename__ = "checkin_sessions"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    event_id = Column(Integer, ForeignKey("events.id"), nullable=False, index=True)
    secret = Column(String(6), default=generate_checkin_session_secret, nullable=False, unique=True)
    major = Column(Integer, default=generate_ibeacon_major_minor, nullable=False)
    minor = Column(Integer, default=generate_ibeacon_major_minor, nullable=False)
    expires_at = Column(
        DateTime(timezone=True),
        nullable=False,
        default=lambda: datetime.now(UTC) + timedelta(seconds=CHECKIN_SESSION_EXPIRE_SECONDS),
    )

    __table_args__ = (
        CheckConstraint("major >= 0 AND major <= 65535", name="check_major_unsigned_16bit"),
        CheckConstraint("minor >= 0 AND minor <= 65535", name="check_minor_unsigned_16bit"),
    )
