import secrets
import string

from config import CHECKIN_SESSION_SECRET_LENGTH


def _generate_numerical_string(length: int) -> str:
    return "".join(secrets.choice(string.digits) for _ in range(length))


def _generate_unsigned_int(bits: int) -> int:
    if bits < 1:
        raise ValueError("bits must be a positive integer")

    return secrets.randbelow(1 << bits)


def generate_checkin_session_secret() -> str:
    return _generate_numerical_string(CHECKIN_SESSION_SECRET_LENGTH)


def generate_ibeacon_major_minor() -> int:
    return _generate_unsigned_int(16)
