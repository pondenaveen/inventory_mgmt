from typing import List
from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session
from app.utils.messages import Message
from app.database.base import get_db 
from . import crud, schemas


# Create API Router Instance
router = APIRouter()

# Get all role
@router.get("/", response_model=List[schemas.Role])
async def read_roles(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    roles = crud.get_roles(db, skip=skip, limit=limit)
    return roles


# Get Specific role
@router.get("/{role_id}", response_model=schemas.Role)
async def read_role(role_id: int, db: Session = Depends(get_db)):
    db_role = crud.get_role(db, role_id=role_id)
    if db_role is None:
        raise HTTPException(status_code=404, detail=Message.ROLE_NOT_FOUND)
    return db_role

# Create role
@router.post("/", response_model=schemas.Role, status_code=status.HTTP_201_CREATED)
async def create_role(role: schemas.RoleCreate, db: Session = Depends(get_db)):
    # Check if role name already exists
    db_role = crud.get_role_by_name(db, name=role.name)
    if db_role:
        raise HTTPException(status_code=400, detail=Message.ROLE_EXISTS)
    return crud.create_role(db=db, role=role)

# Update role
@router.put("/{role_id}", response_model=schemas.Role)
async def update_role(role_id: int, role: schemas.RoleUpdate, db: Session = Depends(get_db)):
    db_role = crud.get_role(db, role_id=role_id)
    if db_role is None:
        raise HTTPException(status_code=404, detail=Message.ROLE_NOT_FOUND)
    return crud.update_role(db=db, role_id=role_id, role=role)


# Delete role
@router.delete("/{role_id}")
async def delete_role(role_id: int, db: Session = Depends(get_db)):
    db_role = crud.get_role(db, role_id=role_id)
    if db_role is None:
        raise HTTPException(status_code=404, detail=Message.ROLE_NOT_FOUND)
    crud.delete_role(db=db, role_id=role_id)

    response = {
        "status": True,
        "message": Message.ROLE_DELETED
    }

    return response