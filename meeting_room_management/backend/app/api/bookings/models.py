from sqlalchemy import Column, DateTime
from sqlalchemy import Enum as SqlEnum
from sqlalchemy import ForeignKey, Integer, String
from sqlalchemy.orm import relationship

from app.database.base import Base, BaseModel

from .enums import BookingStatus


class BookingModel(Base, BaseModel):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("user.id"), nullable=False)
    meeting_room_id = Column(Integer, ForeignKey("meeting_rooms.id"), nullable=False)
    start_time = Column(DateTime, nullable=False)
    end_time = Column(DateTime, nullable=False)
    notes = Column(String(length=1024), nullable=True)
    status = Column(SqlEnum(BookingStatus), nullable=False, default="success")
    
    
    meeting_room = relationship("MeetingRoomModel", back_populates="booking")
    user = relationship("UserModel", back_populates="booking")

    def __repr__(self):
        return f"<Booking {self.id}>"