from sqlalchemy.orm import Session,joinedload
from fastapi import HTTPException, status,UploadFile
from .schema import AssetCreate,AssetUpdate ,AssetDelete
from app.api.assets.models import AssetModel , AssetLogsModel
from app.api.office.models import OfficeModel
import os
from sqlalchemy import func , and_,not_
import datetime
from sqlalchemy.exc import SQLAlchemyError
from app.core.security import asset_type_lower
 
# Get all assets
def get_assets(db: Session):
    return db.query(AssetModel).filter(AssetModel.is_neglated == 0).order_by(AssetModel.id.desc()).all()
 
def get_logs_assets(db: Session):
    return db.query(AssetLogsModel).all()
 
def get_delete_assets(db: Session):
    return db.query(AssetModel).filter(AssetModel.is_neglated == 1).all()
 
 
# def get_active_assets(db: Session):
#    return db.query(AssetModel).filter(and_(AssetModel.is_active == 1, AssetModel.is_neglated == 0, AssetModel.asset_status == "free_to_assign")).all()
 
def get_active_assets(db: Session):
    # Subquery to filter out assets that are marked inactive in OfficeModel
    inactive_assets_subquery = db.query(OfficeModel.Asset_id).filter(
        OfficeModel.is_active == 1
    ).subquery()
 
    # Main query to get active assets
    active_assets = db.query(AssetModel).filter(
        and_(
            AssetModel.is_active == 1,
            AssetModel.is_neglated == 0,
            AssetModel.asset_status == "Free To Assign",
            not_(AssetModel.id.in_(inactive_assets_subquery))
        )
    ).all()
 
    return active_assets

# Get a single asset
def get_asset(db: Session, asset_id: int):
    return db.query(AssetModel).filter(AssetModel.id == asset_id).first()
 
# Get a Single asset By Name
def get_assets_by_name(db: Session, name: str):
    return db.query(AssetModel).filter(AssetModel.asset_name == name).first()
 
def asset_count(db: Session):
    return db.query(AssetModel).count()
 
   
# Create a new asset
# def create_assets(db: Session, asset: AssetCreate):
#     asset_type_lower = asset_type_lower(asset.asset_type)
 
#     db_asset = AssetModel(**asset.dict())
#     db_asset_log = AssetLogsModel(**asset.dict())
#     db_asset["asset_type"] = asset_type_lower
#     db_asset_log["asset_type"] = asset_type_lower
#     db.add(db_asset)
#     db.add(db_asset_log)
#     db.commit()
#     db.refresh(db_asset)
#     return db_asset
 
def create_assets(db: Session, asset: AssetCreate):
    asset_type_lower = asset.asset_type.lower()  
 
    db_asset = AssetModel(**asset.dict())
    db_asset_log = AssetLogsModel(**asset.dict())
    db_asset.asset_type = asset_type_lower  
    db_asset_log.asset_type = asset_type_lower
    db.add(db_asset)
    db.add(db_asset_log)
    db.commit()
    db.refresh(db_asset)
    return db_asset
 
 
def update_asset(db: Session, asset_id: int, asset: AssetUpdate):
    try:
        # Query the existing asset
        existing_asset_query = db.query(AssetModel).filter(AssetModel.id == asset_id)
        existing_asset = existing_asset_query.first()
       
        if not existing_asset:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"Asset with id {asset_id} not found")
 
       
        updated_data = asset.dict(exclude_unset=True)  
        existing_asset_query.update(updated_data, synchronize_session=False)
       
       
        log_data = {
            "asset_name": updated_data.get("asset_name", existing_asset.asset_name),
            "make": updated_data.get("make", existing_asset.make),
            "model": updated_data.get("model", existing_asset.model),
            "serial_number": updated_data.get("serial_number", existing_asset.serial_number),
            "asset_type": updated_data.get("asset_type", existing_asset.asset_type),
            "remarks": updated_data.get("remarks", existing_asset.remarks),
            "asset_status": updated_data.get("asset_status", existing_asset.asset_status),
            "quantities": updated_data.get("quantities", existing_asset.quantities),
            "unit_cost": updated_data.get("unit_cost", existing_asset.unit_cost),
            "total_cost": updated_data.get("total_cost", existing_asset.total_cost),
            "vendor": updated_data.get("vendor", existing_asset.vendor),
            "inward_date": updated_data.get("inward_date", existing_asset.inward_date),
            "lost_date": updated_data.get("lost_date", existing_asset.lost_date),
            "is_active": updated_data.get("is_active", existing_asset.is_active),
            "is_neglated": updated_data.get("is_neglated", existing_asset.is_neglated),
            "warranty_date" : updated_data.get("warranty_date", existing_asset.warranty_date),
            "created_at": datetime.datetime.now(),
            "modified_at": datetime.datetime.now()  
        }
       
       
        new_log_entry = AssetLogsModel(**log_data)
        db.add(new_log_entry)
       
       
        db.commit()
       
       
        db.refresh(existing_asset)
       
        return existing_asset
   
    except SQLAlchemyError as e:
       
        db.rollback()
        raise e
   
 
 
def update_asset_is_neglated(db: Session, asset_id: int, asset: AssetDelete):
    try:
        # Query the existing asset
        existing_asset_query = db.query(AssetModel).filter(AssetModel.id == asset_id)
        existing_asset = existing_asset_query.first()
       
        if not existing_asset:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"Asset with id {asset_id} not found")
 
       
        office_asset = db.query(OfficeModel).filter(OfficeModel.Asset_id == asset_id, OfficeModel.is_active == True).first()
       
        if office_asset:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Asset is active in the office and cannot be neglated.")
       
       
        updated_data = {"is_neglated": asset.is_neglated}
        existing_asset_query.update(updated_data, synchronize_session=False)
       
       
        log_data = {
            "asset_name": existing_asset.asset_name,
            "make": existing_asset.make,
            "model": existing_asset.model,
            "serial_number": existing_asset.serial_number,
            "asset_type": existing_asset.asset_type,
            "remarks": existing_asset.remarks,
            "asset_status": existing_asset.asset_status,
            "quantities": existing_asset.quantities,
            "unit_cost": existing_asset.unit_cost,
            "total_cost": existing_asset.total_cost,
            "vendor": existing_asset.vendor,
            "inward_date": existing_asset.inward_date,
            "lost_date": existing_asset.lost_date,
            "is_active": existing_asset.is_active,
            "is_neglated": asset.is_neglated,  # Update the log with the new is_neglated value
            "warranty_date": existing_asset.warranty_date,
            "created_at": datetime.datetime.now(),
            "modified_at": datetime.datetime.now()
        }
       
        # Create and add new log entry
        new_log_entry = AssetLogsModel(**log_data)
        db.add(new_log_entry)
       
        # Commit the changes
        db.commit()
       
        # Refresh the existing asset to get the latest state
        db.refresh(existing_asset)
       
        return existing_asset
   
    except SQLAlchemyError as e:
        db.rollback()
        raise e
 
# Delete an existing asset
def delete_assets(db: Session, asset_id: int):
    db_asset = db.query(AssetModel).filter(AssetModel.id == asset_id).first()
    if db_asset is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f'asset with id {asset_id} not found')
    db.delete(db_asset)
    db.commit()
    return db_asset
 
 
def get_asset_type_counts(db: Session):
    
    assets = db.query(AssetModel).all()
    
    
    asset_type_counts = {}

   
    for asset in assets:
        asset_type = asset.asset_type
        if asset_type in asset_type_counts:
            asset_type_counts[asset_type] += 1
        else:
            asset_type_counts[asset_type] = 1
    
    return asset_type_counts