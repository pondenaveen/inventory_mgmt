from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import and_


from app.api.meeting_rooms.models import MeetingRoomModel
from app.api.user.models import UserModel
from . import schemas
from .models import BookingModel

# Get all Bookings
def get_bookings(db: Session, skip: int = 0, limit: int = 100):
    return db.query(BookingModel).offset(skip).limit(limit).all()

# Get Booking by ID
def get_booking(db: Session, booking_id: int):
    return db.query(BookingModel).filter(BookingModel.id == booking_id).first()

# Check if booking is available
def check_booking_availability(db: Session, booking: schemas.BookingCreate):
    # There should be no booking with the same meeting room id and between the same start and end time
    conflicting_bookings = db.query(BookingModel).filter(
        and_(
            BookingModel.meeting_room_id == booking.meeting_room_id,
            BookingModel.start_time < booking.end_time, 
            BookingModel.end_time > booking.start_time
        )
    ).first()
    
    if conflicting_bookings:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, 
                            detail=f'Meeting Room with id {booking.meeting_room_id} is not available between {booking.start_time} and {booking.end_time}')

   

def create_booking(db: Session, booking: schemas.BookingCreate):
    # Check User ID
    user = db.query(UserModel).filter(UserModel.id == booking.user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f'User with id {booking.user_id} not found')
    # Check Meeting Room ID
    meeting_room = db.query(MeetingRoomModel).filter(MeetingRoomModel.id == booking.meeting_room_id).first()
    if not meeting_room:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f'Meeting Room with id {booking.meeting_room_id} not found')
    # Check if booking is available
    check_booking_availability(db, booking)
    
    db_booking = BookingModel(**booking.dict())
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)
    return db_booking

# Update model
def update_booking(db: Session, booking_id: int, booking: schemas.BookingUpdate):
    db_booking = db.query(BookingModel).filter(BookingModel.id == booking_id)
    if db_booking.first() is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f'Booking with id {booking_id} not found')
    db_booking.update(booking.dict())
    db.commit()
    return get_booking(db, booking_id)

# Delete Booking
def delete_booking(db: Session, booking_id: int):
    db_booking = db.query(BookingModel).filter(BookingModel.id == booking_id).first()
    if db_booking is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f'Booking with id {booking_id} not found')
    db.delete(db_booking)
    db.commit()
    return db_booking


# Get Meeting Room Bookings
def get_meeting_room_bookings(db: Session, meeting_room_id: int, skip: int = 0, limit: int = 100):
    db_meeting_room = db.query(MeetingRoomModel).filter(MeetingRoomModel.id == meeting_room_id).first()
    if db_meeting_room is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"Meeting Room with id {meeting_room_id} not found")

    return db.query(BookingModel).filter(BookingModel.meeting_room_id == meeting_room_id).offset(skip).limit(limit).all()


# Get User Bookings
def get_user_bookings(db: Session, user_id: int, skip: int = 0, limit: int = 100):
    db_user = db.query(UserModel).filter(UserModel.id == user_id).first()
    if db_user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"User with id {user_id} not found")
    return db.query(BookingModel).filter(BookingModel.user_id == user_id).offset(skip).limit(limit).all()