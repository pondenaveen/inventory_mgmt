from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from . import schemas
from .models import FloorModel

# Get all floors
def get_floors(db: Session, skip: int = 0, limit: int = 100):
    return db.query(FloorModel).offset(skip).limit(limit).all()

# Get a single Floor
def get_floor(db: Session, floor_id: int):
    return db.query(FloorModel).filter(FloorModel.id == floor_id).first()

# Get a Single Floor By Name
def get_floor_by_name(db: Session, name: str):
    return db.query(FloorModel).filter(FloorModel.name == name).first()

# Create a new floor
def create_floor(db: Session, floor: schemas.FloorCreate):
    db_floor = FloorModel(**floor.dict())
    db.add(db_floor)
    db.commit()
    db.refresh(db_floor)
    return db_floor

# Update an existing floor
def update_floor(db: Session, floor_id: int, floor: schemas.FloorUpdate):
    db_floor = db.query(FloorModel).filter(FloorModel.id == floor_id)
    if db_floor.first() is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f'Floor with id {floor_id} not found')
    db_floor.update(floor.dict())
    db.commit()
    return get_floor(db, floor_id)

# Delete an existing floor
def delete_floor(db: Session, floor_id: int):
    db_floor = db.query(FloorModel).filter(FloorModel.id == floor_id).first()
    if db_floor is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f'Floor with id {floor_id} not found')
    db.delete(db_floor)
    db.commit()
    return db_floor
