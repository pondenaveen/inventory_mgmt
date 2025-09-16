from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Time
from sqlalchemy.orm import relationship

from app.database.base import Base, BaseModel


class MeetingRoomModel(Base, BaseModel):
    __tablename__ = "meeting_rooms"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(length=24), nullable=False, unique=True)
    description = Column(String(length=255), nullable=True)
    floor_id = Column(Integer, ForeignKey("floors.id"), nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    default_start_time = Column(Time, nullable=False)
    default_end_time = Column(Time, nullable=False)

    floor = relationship("FloorModel", back_populates="meeting_room")
    booking = relationship("BookingModel", back_populates="meeting_room")

    def __repr__(self):
        return f"<MeetingRoom {self.name}>"