from sqlalchemy import Column, String, Boolean, Integer
from app.database.base import Base, BaseModel
from sqlalchemy.orm import relationship
from app.api.meeting_rooms.models import MeetingRoomModel

class FloorModel(Base, BaseModel):
    __tablename__ = "floors"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(length=24), nullable=False, unique=True)
    is_active = Column(Boolean, default=True, nullable=False)

    meeting_room = relationship("MeetingRoomModel", back_populates="floor")

    def __repr__(self):
        return f"<Floor {self.name}>"