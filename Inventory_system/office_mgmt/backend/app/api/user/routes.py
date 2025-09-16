from datetime import timedelta
from typing import List
from app.core import security
from app.core.config import settings
from app.database.base import get_db
from app.utils.messages import Message
from app.utils.deps import get_current_user, ADMIN_ONLY_RESOURCES,USER_ONLY_RESOURCES,ADMIN_OR_OWNER_RESOURCES
from fastapi import APIRouter, Depends, HTTPException, status , UploadFile,File
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from . import crud, schemas
import pandas as pd
import os
from fastapi.responses import FileResponse
# Create API Router Instance
router = APIRouter()


@router.get("/download")
async def download_user_template():
    file_path = os.path.join("app", "static", "templates", "user_template.csv")
    
    if os.path.exists(file_path):
        return FileResponse(
            file_path,
            filename="user_template.csv",
            media_type='application/octet-stream',
            headers={"Content-Disposition": "attachment; filename=user_template.csv"}
        )
    else:
        raise HTTPException(status_code=404, detail="File not found")

# Get current user
@router.get("/me", response_model=schemas.User)
async def read_users_me(current_user: schemas.User = Depends(get_current_user)):
    return current_user

@router.get("/delete/users", response_model=List[schemas.User],dependencies=[Depends(get_current_user), Depends(ADMIN_OR_OWNER_RESOURCES)])
async def read_users( db: Session = Depends(get_db)):
    users = crud.get_delete_users(db)
    return users


# Get all user
@router.get("/logs", response_model=List[schemas.User],dependencies=[Depends(get_current_user), Depends(ADMIN_OR_OWNER_RESOURCES)])
async def read_users( db: Session = Depends(get_db)):
    users = crud.get_log_users(db)
    return users


@router.get("/", response_model=List[schemas.User]) #,dependencies=[Depends(get_current_user), Depends(ADMIN_OR_OWNER_RESOURCES)])
async def read_users( db: Session = Depends(get_db)):
    users = crud.get_users(db)
    return users


# Get Specific user
@router.get("/{user_id}", response_model=schemas.User,dependencies=[Depends(get_current_user), Depends(ADMIN_OR_OWNER_RESOURCES)])
async def read_user(user_id: int, db: Session = Depends(get_db)):
    db_user = crud.get_user(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail=Message.USER_NOT_FOUND)
    return db_user

# Create user
@router.post("/", response_model=schemas.User, status_code=status.HTTP_201_CREATED) #,dependencies=[Depends(get_current_user), Depends(ADMIN_ONLY_RESOURCES)]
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
@router.put("/{user_id}", response_model=schemas.User,dependencies=[Depends(get_current_user), Depends(ADMIN_ONLY_RESOURCES)])
async def update_user(user_id: int, user: schemas.UserUpdate, db: Session = Depends(get_db)):
    db_user = crud.get_user(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail=Message.USER_NOT_FOUND)
    return crud.update_user(db=db, user_id=user_id, user=user)

@router.put("/{user_id}/password", response_model=dict)
async def update_user_password(user_id: int, user: schemas.UserPassword, db: Session = Depends(get_db)):
    db_user = crud.get_user(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail=Message.USER_NOT_FOUND)

    # Check if password and confirm_password match
    if user.password != user.confirm_password:
        raise HTTPException(status_code=400, detail="Password and Confirm Password do not match")

    crud.update_password(db=db, user_id=user_id, user=user)
    return {"message": "Updated successfully"}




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
        "role" : user.role,
    }

@router.post("/logout")
async def logout(current_user: schemas.User = Depends(get_current_user)):
    return {"message": "Logout Successful"}



@router.post("/upload", response_model=List[schemas.User])
async def upload_users(file: UploadFile = File(...), db: Session = Depends(get_db)):
    # Determine the file type and read the file accordingly
    if file.filename.endswith('.csv'):
        df = pd.read_csv(file.file)
    elif file.filename.endswith(('.xls', '.xlsx')):
        df = pd.read_excel(file.file)
    else:
        raise HTTPException(status_code=400, detail="File must be a CSV or Excel")

    # Define the required columns
    required_columns = [
        'email', 'first_name', 'last_name', 'dept', 'emp_id',
        'mobile', 'dob', 'doj', 'gender', 'is_active', 'role', 'password','position'
    ]
    
    # Ensure all required columns are in the dataframe
    missing_columns = [col for col in required_columns if col not in df.columns]
    if missing_columns:
        raise HTTPException(status_code=400, detail=f"Missing columns: {', '.join(missing_columns)}")

    users = []
    for _, row in df.iterrows():
        try:
            user = schemas.UserCreate(
                email=row['email'],
                first_name=row.get('first_name', ''),
                last_name=row.get('last_name', ''),
                dept=row.get('dept', ''),
                emp_id=row.get('emp_id', ''),
                mobile=row.get('mobile', ''),
                dob=row.get('dob',''),
                doj=row.get('doj',''),
                gender=row.get('gender', ''),
                is_active=bool(row.get('is_active', True)),
                role=row.get('role', ''),
                position = row.get('position',''),
                password=row.get('password')
            )
            users.append(user)
        except ValueError as e:
            raise HTTPException(status_code=400, detail=f"Invalid data: {str(e)}")

    created_users = []
    for user in users:
        try:
            db_user = crud.create_user(db=db, user=user)
            db.commit()
            db.refresh(db_user)
            created_users.append(db_user)
        except IntegrityError as e:
            db.rollback()
            error_message = str(e.orig)
            raise HTTPException(status_code=400, detail=error_message)

    return created_users


@router.put("/is_neglated/{user_id}", response_model=schemas.User,dependencies=[Depends(get_current_user), Depends(ADMIN_ONLY_RESOURCES)])
async def update_user(user_id: int, user: schemas.UserDelete, db: Session = Depends(get_db)):
    db_user = crud.get_user(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail=Message.USER_NOT_FOUND)
    return crud.update_user(db=db, user_id=user_id, user=user)