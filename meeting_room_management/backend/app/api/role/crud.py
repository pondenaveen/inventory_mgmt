from sqlalchemy.orm import Session
from sqlalchemy import update
from fastapi import HTTPException, status

from .models import RoleModel
from .schemas import RoleUpdate, RoleCreate

# Get all the roles
def get_roles(db: Session, skip: int = 0, limit: int = 100):
    return db.query(RoleModel).offset(skip).limit(limit).all()


# Get a single role
def get_role(db: Session, role_id: int):
    return db.query(RoleModel).get(role_id)


# Get a single role by name %s
def get_role_by_name(db: Session, name: str):
    return db.query(RoleModel).filter(RoleModel.name.contains(name)).all()


# Create a new role
def create_role(db: Session, role: RoleCreate):
    new_role = RoleModel(**role.dict())
    db.add(new_role)
    db.commit()
    db.refresh(new_role)
    return new_role


# Update an existing role
def update_role(db: Session, role_id: int, role: RoleUpdate):
    existing_role = db.query(RoleModel).filter(RoleModel.id == role_id)
    if not existing_role.first():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"ROle with id {role_id} not found")
    existing_role.update(role.dict())
    db.commit()
    return existing_role.first()


# Delete an existing role
def delete_role(db: Session, role_id: int):
    existing_role = db.query(RoleModel).filter(RoleModel.id == role_id)
    if not existing_role.first():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"Role with id {role_id} not found")
    existing_role.delete(synchronize_session=False)
    db.commit()