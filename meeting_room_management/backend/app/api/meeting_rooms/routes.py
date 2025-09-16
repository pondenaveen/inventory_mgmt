from app.utils.messages import Message
from app.database.base import get_db
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.bookings.schemas import Booking
from . import crud, models, schemas

router = APIRouter()

# Get all meeting rooms
@router.get("/", response_model=list[schemas.MeetingRoom])
def read_meeting_rooms(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    meeting_rooms = crud.get_meeting_rooms(db, skip=skip, limit=limit)
    return meeting_rooms

# Get Specific meeting room
@router.get("/{meeting_room_id}", response_model=schemas.MeetingRoom)
def read_meeting_room(meeting_room_id: int, db: Session = Depends(get_db)):
    db_meeting_room = crud.get_meeting_room(db, meeting_room_id=meeting_room_id)
    if db_meeting_room is None:
        raise HTTPException(status_code=404, detail=Message.ROOM_NOT_FOUND)
    return db_meeting_room

# Create meeting room
@router.post("/", response_model=schemas.MeetingRoom)
def create_meeting_room(meeting_room: schemas.MeetingRoomCreate, db: Session = Depends(get_db)):
    db_room = crud.get_meeting_room_by_name(db, name=meeting_room.name)
    if db_room:
        raise HTTPException(status_code=400, detail=Message.ROOM_EXISTS)
    return crud.create_meeting_room(db=db, meeting_room=meeting_room)

# Update meeting room
@router.put("/{meeting_room_id}", response_model=schemas.MeetingRoom)
def update_meeting_room(meeting_room_id: int, meeting_room: schemas.MeetingRoomUpdate, db: Session = Depends(get_db)):
    db_meeting_room = crud.get_meeting_room(db, meeting_room_id=meeting_room_id)
    if db_meeting_room is None:
        raise HTTPException(status_code=404, detail=Message.ROOM_NOT_FOUND)
    return crud.update_meeting_room(db=db, meeting_room_id=meeting_room_id, meeting_room=meeting_room)

# Delete meeting room
@router.delete("/{meeting_room_id}")
def delete_meeting_room(meeting_room_id: int, db: Session = Depends(get_db)):
    db_meeting_room = crud.get_meeting_room(db, meeting_room_id=meeting_room_id)
    if db_meeting_room is None:
        raise HTTPException(status_code=404, detail=Message.ROOM_NOT_FOUND)
    crud.delete_meeting_room(db=db, meeting_room_id=meeting_room_id)
    
    response = {
        "status": True,
        "message": Message.ROOM_DELETED
    }

    return response
