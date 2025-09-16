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
 
# Get all assets
@router.get("/", response_model=list[schema.Asset]) #,dependencies=[Depends(get_current_user), Depends(ADMIN_OR_OWNER_RESOURCES)])
async def get_all_assets( db: Session = Depends(get_db)):
    assets = curd.get_assets(db)
    return assets
 
 
@router.get("/logs/assets", response_model=list[schema.Asset]) #,dependencies=[Depends(get_current_user), Depends(ADMIN_OR_OWNER_RESOURCES)])
async def get_all_assets( db: Session = Depends(get_db)):
    assets = curd.get_logs_assets(db)
    return assets
 
@router.get("/delete/assets", response_model=list[schema.Asset]) #,dependencies=[Depends(get_current_user), Depends(ADMIN_OR_OWNER_RESOURCES)])
async def get_all_assets( db: Session = Depends(get_db)):
    assets = curd.get_delete_assets(db)
    return assets
 
 
 
@router.get("/active", response_model=list[schema.Asset]) #,dependencies=[Depends(get_current_user), Depends(ADMIN_OR_OWNER_RESOURCES)])
async def get_active_assets(skip: int = 0, db: Session = Depends(get_db)):
    active = curd.get_active_assets(db)
    return active
 
# Get Specific asset
@router.get("/{asset_id}", response_model=schema.Asset )#,dependencies=[Depends(get_current_user), Depends(ADMIN_OR_OWNER_RESOURCES)])
async def get_asset_by_id(asset_id: int, db: Session = Depends(get_db)):
    db_asset = curd.get_asset(db, asset_id=asset_id)
    if db_asset is None:
        raise HTTPException(status_code=404, detail=Message.Asset_NOT_FOUND)
    return db_asset
 
@router.get("/total/count", response_model=dict)#,dependencies=[Depends(get_current_user), Depends(ADMIN_OR_OWNER_RESOURCES)])
def get_count_assets(db: Session = Depends(get_db)):
    try:
        asset_count = curd.asset_count(db)
        return {"count_of_assets": asset_count}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
 
 
# Create asset
@router.post("/", response_model=schema.Asset)#,dependencies=[Depends(get_current_user), Depends(ADMIN_ONLY_RESOURCES)])
async def create_asset(asset: schema.AssetCreate, db: Session = Depends(get_db)):
    try:
        # Attempt to insert the building record
        db_asset = curd.create_assets(db=db, asset=asset)
        db.commit()
        db.refresh(db_asset)
        return db_asset
    except IntegrityError as e:
        # Handle duplicate entry error
        db.rollback()
        # Extract the error message from the exception
        error_message = str(e.orig)
        raise HTTPException(status_code=400, detail=error_message)
 
 
 
 
 
# Update asset
@router.put("/{asset_id}", response_model=schema.Asset) #,dependencies=[Depends(get_current_user), Depends(ADMIN_ONLY_RESOURCES)])
async def update_asset(asset_id: int, asset: schema.AssetUpdate, db: Session = Depends(get_db)):
    db_asset = curd.get_asset(db, asset_id=asset_id)
    if db_asset is None:
        raise HTTPException(status_code=404, detail=Message.Asset_NOT_FOUND)
    return curd.update_asset(db=db, asset_id=asset_id, asset=asset)
 
 
 
@router.put("/is_neglated/{asset_id}", response_model=schema.Asset) #,dependencies=[Depends(get_current_user), Depends(ADMIN_ONLY_RESOURCES)])
async def update_asset(asset_id: int, asset: schema.AssetDelete, db: Session = Depends(get_db)):
    db_asset = curd.get_asset(db, asset_id=asset_id)
    if db_asset is None:
        raise HTTPException(status_code=404, detail=Message.Asset_NOT_FOUND)
    return curd.update_asset_is_neglated(db=db, asset_id=asset_id, asset=asset)
 
# Delete asset
@router.delete("/{asset_id}")#,dependencies=[Depends(get_current_user), Depends(ADMIN_ONLY_RESOURCES)])
async def delete_asset(asset_id: int, db: Session = Depends(get_db)):
    db_asset = curd.get_asset(db, asset_id=asset_id)
    if db_asset is None:
        raise HTTPException(status_code=404, detail=Message.Asset_NOT_FOUND)
    curd.delete_assets(db=db, asset_id=asset_id)
   
    response = {
        "status": True,
        "message": Message.Asset_DELETED
    }
    return response
 
 
@router.post("/upload", response_model=List[schema.Asset])
async def upload_assets(file: UploadFile = File(...), db: Session = Depends(get_db)):
    # Determine the file type and read the file accordingly
    if file.filename.endswith('.csv'):
        df = pd.read_csv(file.file)
    elif file.filename.endswith(('.xls', '.xlsx')):
        df = pd.read_excel(file.file)
    else:
        raise HTTPException(status_code=400, detail="File must be a CSV or Excel")

    # Define the required columns
    required_columns = [
        'asset_name', 'make', 'model', 'serial_number', 'asset_type',
        'remarks', 'asset_status', 'quantities', 'unit_cost', 'total_cost',
        'vendor', 'inward_date',  'warranty_date'
    ]
    
    # Ensure all required columns are in the dataframe
    missing_columns = [col for col in required_columns if col not in df.columns]
    if missing_columns:
        raise HTTPException(status_code=400, detail=f"Missing columns: {', '.join(missing_columns)}")

    assets = []
    for _, row in df.iterrows():
        try:
            asset_name = f"4CT_{row['asset_name']}"  
            asset = schema.AssetCreate(
                asset_name=asset_name,
                make=row.get('make', ''),
                model=row.get('model', ''),
                serial_number=row.get('serial_number', ''),
                asset_type=row.get('asset_type', ''),
                remarks=row.get('remarks', ''),
                asset_status=row.get('asset_status', ''),
                quantities=row.get('quantities', ''),
                unit_cost=row.get('unit_cost', ''),
                total_cost=row.get('total_cost', ''),
                vendor=row.get('vendor', ''),
                inward_date=row.get('inward_date', ''),
                warranty_date=row.get('warranty_date', ''),
                #lost_date=row.get('lost_date', ''),
                #is_active=row.get('is_active', '')
            )
            assets.append(asset)
        except ValueError as e:
            raise HTTPException(status_code=400, detail=f"Invalid data: {str(e)}")

    created_assets = []
    for asset in assets:
        try:
            db_asset = curd.create_assets(db=db, asset=asset)
            db.commit()
            db.refresh(db_asset)
            created_assets.append(db_asset)
        except IntegrityError as e:
            db.rollback()
            error_message = str(e.orig)
            raise HTTPException(status_code=400, detail=error_message)

    return created_assets
 
 
 
 
@router.get("/assets/type_counts", response_model=dict)
def get_asset_type_counts_endpoint(db: Session = Depends(get_db)):
    try:
        asset_counts = curd.get_asset_type_counts(db)
        return asset_counts
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))