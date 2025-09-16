from datetime import timedelta
from typing import List

from app.core import security
from app.core.config import settings
from app.database.base import get_db
from app.utils.messages import Message
from app.utils.deps import get_current_user, ADMIN_ONLY_RESOURCES
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from . import crud, schemas

# Create API Router Instance
router = APIRouter()

# Get current user
@router.get("/me", response_model=schemas.User)
async def read_users_me(current_user: schemas.User = Depends(get_current_user)):
    return current_user

# Get all user
@router.get("/", response_model=List[schemas.User])
async def read_users(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    users = crud.get_users(db, skip=skip, limit=limit)
    return users

# Get Specific user
@router.get("/{user_id}", response_model=schemas.User)
async def read_user(user_id: int, db: Session = Depends(get_db)):
    db_user = crud.get_user(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail=Message.USER_NOT_FOUND)
    return db_user

# Create user
@router.post("/", response_model=schemas.User, status_code=status.HTTP_201_CREATED)
async def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    # Check if user email already exists
    db_user = crud.get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=Message.USER_EXISTS)

    try:
        created_user = crud.create_user(db=db, user=user)
    except ValueError as e:
        if str(e) == "Role not found":
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=Message.ROLE_NOT_FOUND)
        else:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))

    return created_user

# Update user
@router.put("/{user_id}", response_model=schemas.User)
async def update_user(user_id: int, user: schemas.UserUpdate, db: Session = Depends(get_db)):
    db_user = crud.get_user(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail=Message.USER_NOT_FOUND)
    return crud.update_user(db=db, user_id=user_id, user=user)


# Delete user
@router.delete("/{user_id}", dependencies=[Depends(get_current_user), Depends(ADMIN_ONLY_RESOURCES)])
async def delete_user(user_id: int, db: Session = Depends(get_db)):
    db_user = crud.get_user(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail=Message.USER_NOT_FOUND)
    crud.delete_user(db=db, user_id=user_id)

    response = {
        "status": True,
        "message": Message.USER_DELETED
    }

    return response

@router.post("/login", response_model=schemas.Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = crud.authenticate_user(db, email=form_data.username, password=form_data.password)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail=Message.INVALID_CREDENTIALS)
    
    return {
        "access_token": security.create_access_token(user.id),
        "token_type": "bearer",
        "expire_in": timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES),
        "refresh_token": security.create_refresh_token(user.id),
    }


@router.post("/logout")
async def logout(current_user: schemas.User = Depends(get_current_user)):
    return {"message": "Logout Successful"}




