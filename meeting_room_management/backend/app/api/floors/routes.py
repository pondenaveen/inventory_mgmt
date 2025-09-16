from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.utils.messages import Message
from . import crud, models, schemas
from app.database.base import get_db

router = APIRouter()

# Get all floors
@router.get("/", response_model=list[schemas.Floor])
def read_floors(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    floors = crud.get_floors(db, skip=skip, limit=limit)
    return floors

# Get Specific floor
@router.get("/{floor_id}", response_model=schemas.Floor)
def read_floor(floor_id: int, db: Session = Depends(get_db)):
    db_floor = crud.get_floor(db, floor_id=floor_id)
    if db_floor is None:
        raise HTTPException(status_code=404, detail=Message.FLOOR_NOT_FOUND)
    return db_floor

# Create floor
@router.post("/", response_model=schemas.Floor)
def create_floor(floor: schemas.FloorCreate, db: Session = Depends(get_db)):
    # Check if floor name already exists
    db_floor = crud.get_floor_by_name(db, name=floor.name)
    if db_floor:
        raise HTTPException(status_code=400, detail=Message.FLOOR_EXISTS)
    return crud.create_floor(db=db, floor=floor)


# Update floor
@router.put("/{floor_id}", response_model=schemas.Floor)
def update_floor(floor_id: int, floor: schemas.FloorUpdate, db: Session = Depends(get_db)):
    db_floor = crud.get_floor(db, floor_id=floor_id)
    if db_floor is None:
        raise HTTPException(status_code=404, detail=Message.FLOOR_NOT_FOUND)
    return crud.update_floor(db=db, floor_id=floor_id, floor=floor)

# Delete Floor
@router.delete("/{floor_id}")
def delete_floor(floor_id: int, db: Session = Depends(get_db)):
    db_floor = crud.get_floor(db, floor_id=floor_id)
    if db_floor is None:
        raise HTTPException(status_code=404, detail=Message.FLOOR_NOT_FOUND)
    crud.delete_floor(db=db, floor_id=floor_id)
    
    response = {
        "status": True,
        "message": Message.FLOOR_DELETED
    }
    return response

