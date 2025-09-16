from sqlalchemy.orm import Session
from sqlalchemy import update
from fastapi import HTTPException, status
from app.core.security import hash_password, verify_password
from .models import UserModel,UserLogModel
from .schemas import UserUpdate, UserCreate,UserPassword
from sqlalchemy.exc import SQLAlchemyError
import datetime
# Get all the Users
def get_users(db: Session):
    return db.query(UserModel).filter(UserModel.is_neglated == 0).order_by(UserModel.id.desc()).all()

def get_delete_users(db: Session):
    return db.query(UserModel).filter(UserModel.is_neglated == 1).order_by(UserModel.modified_at.desc()).all()

def get_log_users(db: Session):
    return db.query(UserLogModel).order_by(UserLogModel.id.desc()).all()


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
    

    hashed_password = hash_password(user.password)
    user_data = user.dict()
    user_data["password"] = hashed_password

    new_user = UserModel(**user_data)
    new_log_user =UserLogModel(**user_data)
    db.add(new_user)
    db.add(new_log_user)
    db.commit()
    db.refresh(new_user)
    return new_user




def update_user(db: Session, user_id: int, user: UserUpdate):
    try:
        # Query the existing user
        existing_user_query = db.query(UserModel).filter(UserModel.id == user_id)
        existing_user = existing_user_query.first()
        
        if not existing_user:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"User with id {user_id} not found")
        
        # Update the user details
        updated_data = user.dict()
        existing_user_query.update(updated_data, synchronize_session=False)
        
        # Prepare data for the log entry
        log_data = {
            "email": updated_data.get("email", existing_user.email),
            "first_name": updated_data.get("first_name", existing_user.first_name),
            "last_name": updated_data.get("last_name", existing_user.last_name),
            "password": updated_data.get("password", existing_user.password),
            "dept": updated_data.get("dept", existing_user.dept),
            "emp_id": updated_data.get("emp_id", existing_user.emp_id),
            "mobile": updated_data.get("mobile", existing_user.mobile),
            "dob": updated_data.get("dob", existing_user.dob),
            "doj": updated_data.get("doj", existing_user.doj),
            "gender": updated_data.get("gender", existing_user.gender),
            "role": updated_data.get("role", existing_user.role),
            "position": updated_data.get("rpositionole", existing_user.position),
            "is_active": updated_data.get("is_active", existing_user.is_active),
            "is_neglated": updated_data.get("is_neglated", existing_user.is_neglated),
            "created_at": datetime.datetime.now(),
            "modified_at": datetime.datetime.now()
        }
        
        # Create a new log entry
        new_log_entry = UserLogModel(**log_data)
        db.add(new_log_entry)
        
        # Commit the transaction
        db.commit()
        
        # Refresh the updated user to reflect the latest state
        db.refresh(existing_user)
        
        return existing_user
    
    except SQLAlchemyError as e:
        # Rollback the transaction if an error occurs
        db.rollback()
        raise e

def update_password(db: Session, user_id: int, user: UserPassword):
    try:
        # Retrieve the existing user
        existing_user = db.query(UserModel).filter(UserModel.id == user_id).first()
        
        if not existing_user:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"User with id {user_id} not found")

        # Validate password and confirm_password match
        if user.password != user.confirm_password:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Password and Confirm Password do not match")

        # Hash the new password
        hashed_password = hash_password(user.password)

        # Update the user's password
        existing_user.password = hashed_password
        
        # Create a log entry for the password update
        log_data = {
            "email": existing_user.email,
            "first_name": existing_user.first_name,
            "last_name": existing_user.last_name,
            "password": hashed_password,  # Store the new hashed password in the log
            "dept": existing_user.dept,
            "emp_id": existing_user.emp_id,
            "mobile": existing_user.mobile,
            "dob": existing_user.dob,
            "doj": existing_user.doj,
            "gender": existing_user.gender,
            "role": existing_user.role,
            "position" : exisiting_user.position,
            "is_active": existing_user.is_active,
            "is_neglated": existing_user.is_neglated,
            "created_at": datetime.datetime.now(),
            "modified_at": datetime.datetime.now()
            }
        
        new_log_entry = UserLogModel(**log_data)
        db.add(new_log_entry)

        # Commit the transaction
        db.commit()
        
        # Refresh the updated user to reflect the latest state
        db.refresh(existing_user)
        
        return existing_user
    
    except SQLAlchemyError as e:
        # Rollback the transaction if an error occurs
        db.rollback()
        raise e



# Delete an existing user
def delete_user(db: Session, user_id: int):
    existing_user = db.query(UserModel).filter(UserModel.id == user_id)
    if not existing_user.first():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"user with id {user_id} not found")
    existing_user.delete(synchronize_session=False)
    db.commit()


def update_user_is_neglated(db: Session, user_id: int, user: UserUpdate):
    try:
        # Query the existing user
        existing_user_query = db.query(UserModel).filter(UserModel.id == user_id)
        existing_user = existing_user_query.first()
       
        if not existing_user:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"User with id {user_id} not found")
       
        # Update the user details
        updated_data = {"is_neglated": user.is_neglated}
        existing_user_query.update(updated_data, synchronize_session=False)
       
        # Prepare data for the log entry
        log_data = {
            "email": updated_data.get("email", existing_user.email),
            "first_name": updated_data.get("first_name", existing_user.first_name),
            "last_name": updated_data.get("last_name", existing_user.last_name),
            "password": updated_data.get("password", existing_user.password),
            "dept": updated_data.get("dept", existing_user.dept),
            "emp_id": updated_data.get("emp_id", existing_user.emp_id),
            "mobile": updated_data.get("mobile", existing_user.mobile),
            "dob": updated_data.get("dob", existing_user.dob),
            "doj": updated_data.get("doj", existing_user.doj),
            "gender": updated_data.get("gender", existing_user.gender),
            "role": updated_data.get("role", existing_user.role),
            "position" : updated_data.get("position", existing_user.position),
            "is_active": updated_data.get("is_active", existing_user.is_active),
            "is_neglated": updated_data.get("is_neglated", existing_user.is_neglated),
            "created_at": datetime.datetime.now(),
            "modified_at": datetime.datetime.now()
        }
       
        # Create a new log entry
        new_log_entry = UserLogModel(**log_data)
        db.add(new_log_entry)
       
        # Commit the transaction
        db.commit()
       
        # Refresh the updated user to reflect the latest state
        db.refresh(existing_user)
       
        return existing_user
   
    except SQLAlchemyError as e:
        # Rollback the transaction if an error occurs
        db.rollback()
        raise e