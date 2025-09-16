from sqlalchemy.orm import Session
from sqlalchemy import update
from fastapi import HTTPException, status

from app.api.role.models import RoleModel
from app.core.security import hash_password, verify_password
from .models import UserModel
from .schemas import UserUpdate, UserCreate

# Get all the Users
def get_users(db: Session, skip: int = 0, limit: int = 100):
    return db.query(UserModel).offset(skip).limit(limit).all()


# Get a single user
def get_user(db: Session, user_id: int):
    return db.query(UserModel).get(user_id)


# Get a single user by email %s
def get_user_by_email(db: Session, email: str):
    return db.query(UserModel).filter(UserModel.email.contains(email)).first()


# Authenticate User
def authenticate_user(db: Session, email: str, password: str):
    user = get_user_by_email(db, email)
    if not user:
        return False
    if not verify_password(password, user.password):
        return False
    return user


# Create a new user
def create_user(db: Session, user: UserCreate):
    role = db.query(RoleModel).filter(RoleModel.id == user.role_id).first()
    if not role:
        raise ValueError("Role not found")

    hashed_password = hash_password(user.password)
    user_data = user.dict()
    user_data["password"] = hashed_password

    new_user = UserModel(**user_data)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


# Update an existing user
def update_user(db: Session, user_id: int, user: UserUpdate):
    existing_user = db.query(UserModel).filter(UserModel.id == user_id)
    if not existing_user.first():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"user with id {user_id} not found")
    existing_user.update(user.dict())
    db.commit()
    return existing_user.first()


# Delete an existing user
def delete_user(db: Session, user_id: int):
    existing_user = db.query(UserModel).filter(UserModel.id == user_id)
    if not existing_user.first():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"user with id {user_id} not found")
    existing_user.delete(synchronize_session=False)
    db.commit()