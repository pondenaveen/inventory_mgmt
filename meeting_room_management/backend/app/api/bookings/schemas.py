from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from app.api.bookings.enums import BookingStatus
from app.api.meeting_rooms.schemas import MeetingRoom
from app.api.user.schemas import User

class BookingBase(BaseModel):
    user_id: int
    meeting_room_id: int
    start_time: Optional[datetime]
    end_time: Optional[datetime]
    status: Optional[BookingStatus]
    notes: Optional[str]

class BookingCreate(BookingBase):
    pass

class BookingUpdate(BookingBase):
    pass

class Booking(BookingBase):
    id: int
    user: Optional[User]
    meeting_room: Optional[MeetingRoom]
    created_at: datetime
    modified_at: datetime

    class Config:
        orm_mode = True


