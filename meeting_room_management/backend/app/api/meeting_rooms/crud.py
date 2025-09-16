from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.api.floors.models import FloorModel
from . import schemas
from .models import MeetingRoomModel


# Get all Meeting Rooms
def get_meeting_rooms(db: Session, skip: int = 0, limit: int = 100):
    return db.query(MeetingRoomModel).offset(skip).limit(limit).all()

# Get a single Meeting Room
def get_meeting_room(db: Session, meeting_room_id: int):
    return db.query(MeetingRoomModel).filter(MeetingRoomModel.id == meeting_room_id).first()

# Get a single Meeting Room by name
def get_meeting_room_by_name(db: Session, name: str):
    return db.query(MeetingRoomModel).filter(MeetingRoomModel.name == name).first()

# Create Meeting Room
def create_meeting_room(db: Session, meeting_room: schemas.MeetingRoomCreate):
    # Check Floor ID 
    floor = db.query(FloorModel).filter(FloorModel.id == meeting_room.floor_id).first()
    if not floor:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"Floor with id {meeting_room.floor_id} not found")
    
    db_meeting_room = MeetingRoomModel(**meeting_room.dict())
    db.add(db_meeting_room)
    db.commit()
    db.refresh(db_meeting_room)
    return db_meeting_room

# Update Meeting Room
def update_meeting_room(db: Session, meeting_room_id: int, meeting_room: schemas.MeetingRoomUpdate):
    db_meeting_room = db.query(MeetingRoomModel).filter(MeetingRoomModel.id == meeting_room_id)
    if db_meeting_room.first() is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"Meeting Room with id {meeting_room_id} not found")

    db_meeting_room.update(meeting_room.dict())
    db.commit()
    return get_meeting_room(db, meeting_room_id)

# Delete Meeting Room
def delete_meeting_room(db: Session, meeting_room_id: int):
    db_meeting_room = db.query(MeetingRoomModel).filter(MeetingRoomModel.id == meeting_room_id).first()
    if db_meeting_room is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"Meeting Room with id {meeting_room_id} not found")

    db.delete(db_meeting_room)
    db.commit()
    return db_meeting_room