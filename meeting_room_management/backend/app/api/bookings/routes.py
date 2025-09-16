from app.database.base import get_db
from app.utils.messages import Message
from fastapi import APIRouter, Depends, HTTPException,Request
from sqlalchemy.orm import Session

from app.api.meeting_rooms.crud import get_meeting_room
from . import crud, schemas

from fastapi.responses import JSONResponse

from app.api.bookings.crud import create_booking

router = APIRouter()


# Get all bookings
@router.get("/", response_model=list[schemas.Booking])
def read_bookings(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    bookings = crud.get_bookings(db, skip=skip, limit=limit)
    return bookings

# Get booking by id
@router.get("/{booking_id}", response_model=schemas.Booking)
def read_booking(booking_id: int, db: Session = Depends(get_db)):
    db_booking = crud.get_booking(db, booking_id=booking_id)
    if db_booking is None:
        raise HTTPException(status_code=404, detail=Message.BOOKING_NOT_FOUND)
    return db_booking

# Create New booking
@router.post("/", response_model=schemas.Booking)
def create_booking(booking: schemas.BookingCreate, db: Session = Depends(get_db)):
    return crud.create_booking(db=db, booking=booking)

# Update booking by id
@router.put("/{booking_id}", response_model=schemas.Booking)
def update_booking(booking_id: int, booking: schemas.BookingUpdate, db: Session = Depends(get_db)):
    db_booking = crud.get_booking(db, booking_id=booking_id)
    if db_booking is None:
        raise HTTPException(status_code=404, detail=Message.BOOKING_NOT_FOUND)
    return crud.update_booking(db=db, booking_id=booking_id, booking=booking)


# Delete booking by id
@router.delete("/{booking_id}")
def delete_booking(booking_id: int, db: Session = Depends(get_db)):
    db_booking = crud.get_booking(db, booking_id=booking_id)
    if db_booking is None:
        raise HTTPException(status_code=404, detail=Message.BOOKING_NOT_FOUND)
    crud.delete_booking(db=db, booking_id=booking_id)
    response = {
        "status": True,
        "message": Message.BOOKING_DELETED
    }

    return response

# Get all bookings for a meeting room
@router.get("/{meeting_room_id}", response_model=list[schemas.Booking])
def read_meeting_room_bookings(meeting_room_id: int, db: Session = Depends(get_db)):
    db_meeting_room = get_meeting_room(db, meeting_room_id=meeting_room_id)
    if db_meeting_room is None:
        raise HTTPException(status_code=404, detail=Message.ROOM_NOT_FOUND)
    return crud.get_meeting_room_bookings(db, meeting_room_id=meeting_room_id)


# Get all booking for a user
@router.get("/{user_id}", response_model=list[schemas.Booking])
def read_user_bookings(user_id: int, db: Session = Depends(get_db)):
    return crud.get_user_bookings(db, user_id=user_id)


@router.post("/submit")
async def submit(request: Request):
    form_data = await request.form()
    booking_data = {
        "id": form_data["id"],
        "user_id": form_data["user_id"],
        "meeting_room_id": form_data["meeting_room_id"],
        "status": form_data["status"],
        "start_time": form_data["start_time"],
        "end_time": form_data["end_time"],
        "created_at": form_data["created_at"],
        "modified_at": form_data["modified_at"]
    }
   
    created_booking = create_booking(booking_data)
    return JSONResponse(content=created_booking)

