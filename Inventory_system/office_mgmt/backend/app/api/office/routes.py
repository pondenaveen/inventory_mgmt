from fastapi import APIRouter, Depends, HTTPException,UploadFile,File
from sqlalchemy.orm import Session
from app.database.base import get_db
from app.utils.messages import Message
from . import schema, curd
from sqlalchemy.exc import IntegrityError
from typing import List
from fastapi.responses import StreamingResponse
from io import BytesIO
import os 
from tempfile import NamedTemporaryFile
from fastapi.responses import FileResponse
from app.utils.deps import  get_current_user,ADMIN_ONLY_RESOURCES,ADMIN_OR_OWNER_RESOURCES
import pandas as pd
router = APIRouter()

# Get all Offices
@router.get("/", response_model=list[schema.Office]) #,dependencies=[Depends(get_current_user), Depends(ADMIN_OR_OWNER_RESOURCES)])
async def get_all_offices( db: Session = Depends(get_db)):
    offices = curd.get_offices(db)
    return offices


@router.get("/logs/Offices", response_model=list[schema.Office]) #,dependencies=[Depends(get_current_user), Depends(ADMIN_OR_OWNER_RESOURCES)])
async def get_all_offices( db: Session = Depends(get_db)):
    offices = curd.get_logs_offices(db)
    return offices

@router.get("/delete/Offices", response_model=list[schema.Office]) #,dependencies=[Depends(get_current_user), Depends(ADMIN_OR_OWNER_RESOURCES)])
async def get_all_delete_offices( db: Session = Depends(get_db)):
    offices = curd.get_delete_offices(db)
    return offices



@router.get("/active", response_model=list[schema.Office]) #,dependencies=[Depends(get_current_user), Depends(ADMIN_OR_OWNER_RESOURCES)])
async def get_active_offices(skip: int = 0, db: Session = Depends(get_db)):
    active = curd.get_active_offices(db)
    return active




@router.get("/demap", response_model=list[schema.Office]) #,dependencies=[Depends(get_current_user), Depends(ADMIN_OR_OWNER_RESOURCES)])
async def get_active_offices(skip: int = 0, db: Session = Depends(get_db)):
    inactive = curd.get_inactive_offices(db)
    return inactive

# Get Specific Office
@router.get("/{office_id}", response_model=schema.Office )#,dependencies=[Depends(get_current_user), Depends(ADMIN_OR_OWNER_RESOURCES)])
async def get_office_by_id(office_id: int, db: Session = Depends(get_db)):
    db_office = curd.get_office(db, office_id=office_id)
    if db_office is None:
        raise HTTPException(status_code=404, detail=Message.Data_NOT_FOUND)
    return db_office

@router.get("/total/count", response_model=dict)#,dependencies=[Depends(get_current_user), Depends(ADMIN_OR_OWNER_RESOURCES)]) 
def get_count_offices(db: Session = Depends(get_db)):
    try:
        office_count = curd.office_count(db)
        return {"count_of_Offices": office_count}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# Create Office
@router.post("/", response_model=schema.Office)#,dependencies=[Depends(get_current_user), Depends(ADMIN_ONLY_RESOURCES)])
async def create_office(office: schema.OfficeCreate, db: Session = Depends(get_db)):
    try:
        # Attempt to insert the building record
        db_office = curd.create_offices(db=db, office=office)
        db.commit()
        db.refresh(db_office)
        return db_office
    except IntegrityError as e:
        # Handle duplicate entry error
        db.rollback()
        # Extract the error message from the exception
        error_message = str(e.orig)
        raise HTTPException(status_code=400, detail=error_message)





# Update Office
@router.put("/{office_id}", response_model=schema.Office) #,dependencies=[Depends(get_current_user), Depends(ADMIN_ONLY_RESOURCES)])
async def update_office(office_id: int, office: schema.OfficeUpdate, db: Session = Depends(get_db)):
    db_office = curd.get_office(db, office_id=office_id)
    if db_office is None:
        raise HTTPException(status_code=404, detail=Message.Data_NOT_FOUND)
    return curd.update_office(db=db, office_id=office_id, office=office)



@router.put("/is_neglated/{office_id}", response_model=schema.Office) #,dependencies=[Depends(get_current_user), Depends(ADMIN_ONLY_RESOURCES)])
async def update_office(office_id: int, office: schema.OfficeDelete, db: Session = Depends(get_db)):
    db_office = curd.get_office(db, office_id=office_id)
    if db_office is None:
        raise HTTPException(status_code=404, detail=Message.Data_NOT_FOUND)
    return curd.update_office_is_neglated(db=db, office_id=office_id, office=office)




@router.put("/is_demap/{office_id}", response_model=schema.Office) #,dependencies=[Depends(get_current_user), Depends(ADMIN_ONLY_RESOURCES)])
async def update_office(office_id: int, office: schema.OfficeDemap, db: Session = Depends(get_db)):
    db_office = curd.get_office(db, office_id=office_id)
    if db_office is None:
        raise HTTPException(status_code=404, detail=Message.Data_NOT_FOUND)
    return curd.update_office_demap(db=db, office_id=office_id, office=office)

    

# Delete Office
@router.delete("/{office_id}")#,dependencies=[Depends(get_current_user), Depends(ADMIN_ONLY_RESOURCES)])
async def delete_office(office_id: int, db: Session = Depends(get_db)):
    db_office = curd.get_office(db, office_id=office_id)
    if db_office is None:
        raise HTTPException(status_code=404, detail=Message.Data_NOT_FOUND)
    curd.delete_offices(db=db, office_id=office_id)
    
    response = {
        "status": True,
        "message": Message.Data_DELETED
    }
    return response






