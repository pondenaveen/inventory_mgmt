from sqlalchemy.orm import Session,joinedload
from fastapi import HTTPException, status,UploadFile
from . import schema
from .models import OfficeModel , OfficeLogsModel
from app.api.assets.models import AssetModel,AssetLogsModel
import os
from sqlalchemy import func , and_
import datetime
from sqlalchemy.exc import SQLAlchemyError


# Get all offices
def get_offices(db: Session):
    return db.query(OfficeModel).filter(OfficeModel.is_neglated == 0).distinct.all()

def get_logs_offices(db: Session):
    return db.query(OfficeLogsModel).order_by(OfficeLogsModel.id.desc()).all()


def get_delete_offices(db: Session):
    return db.query(OfficeModel).filter(OfficeModel.is_neglated == 1).order_by(OfficeModel.modified_at.desc()).all()



def get_active_offices(db: Session):
   return db.query(OfficeModel).filter(and_(OfficeModel.is_active == 1, OfficeModel.is_neglated == 0)).all()

def get_inactive_offices(db: Session):
    return db.query(OfficeModel).filter(OfficeModel.is_active == 0).order_by(OfficeModel.modified_at.desc()).all()

# Get a single office
def get_office(db: Session, office_id: int):
    return db.query(OfficeModel).filter(OfficeModel.id == office_id).first()

# Get a Single office By Name
# def get_offices_by_name(db: Session, name: str):
#     return db.query(OfficeModel).filter(OfficeModel.office_name == name).first()

def office_count(db: Session):
    return db.query(OfficeModel).count()

def create_offices(db: Session, office: schema.OfficeCreate):
    # Check if the asset_id already exists in OfficeModel and is_active == 1
    existing_office = db.query(OfficeModel).filter(
        OfficeModel.Asset_id == office.Asset_id,
        OfficeModel.is_active == 1
    ).first()

    if existing_office:
        # Asset is already present and active, prevent adding this asset
        raise HTTPException(status_code=400, detail="Asset with this ID is already present and active.")
    else:
        # Asset is not present or not active, proceed with adding the new office entry
        db_office = OfficeModel(**office.dict())
        
        # Create an OfficeLogsModel entry
        db_office_log = OfficeLogsModel(**office.dict())

        # Add and commit the office and its log
        db.add(db_office)
        db.add(db_office_log)
        db.commit()
        db.refresh(db_office)

        # Determine the correct asset status
        actual_asset_status = "In Use" if office.asset_status == "Idle" else office.asset_status

        # Query the corresponding asset in AssetModel
        asset_query = db.query(AssetModel).filter(AssetModel.id == office.Asset_id)
        asset = asset_query.first()

        if asset:
            # Update the asset_status in AssetModel
            asset_query.update({"asset_status": actual_asset_status}, synchronize_session=False)

            # Create an entry in AssetLogsModel
            asset_log_data = {
                "asset_name": asset.asset_name,
                "make": asset.make,
                "model": asset.model,
                "serial_number": asset.serial_number,
                "asset_type": asset.asset_type,
                "remarks": asset.remarks,
                "asset_status": actual_asset_status, 
                "quantities": asset.quantities,
                "unit_cost": asset.unit_cost,
                "total_cost": asset.total_cost,
                "vendor": asset.vendor,
                "inward_date": asset.inward_date,
                "warranty_date": asset.warranty_date,
                "lost_date": asset.lost_date,
                "is_active": asset.is_active,
                "is_neglated": asset.is_neglated,
                "created_at": datetime.datetime.now(),
                "modified_at": datetime.datetime.now()
            }

            new_asset_log_entry = AssetLogsModel(**asset_log_data)
            db.add(new_asset_log_entry)

        # Commit all changes
        db.commit()

        return db_office

def update_office(db: Session, office_id: int, office: schema.OfficeUpdate):
    try:
        # Query the existing office
        existing_office_query = db.query(OfficeModel).filter(OfficeModel.id == office_id)
        existing_office = existing_office_query.first()
        
        if not existing_office:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"Office with ID {office_id} not found")

        # Extract updated data and apply it to the office model
        updated_data = office.dict(exclude_unset=True)
        
        # Check if the asset_status needs to be transformed
        if "asset_status" in updated_data and updated_data["asset_status"] == "Idle":
            updated_data["asset_status"] = "In Use"
        
        # Update the OfficeModel
        existing_office_query.update(updated_data, synchronize_session=False)
        
        # Log data for OfficeLogsModel
        log_data = {
            "Asset_id": updated_data.get("Asset_id", existing_office.Asset_id),
            "location": updated_data.get("location", existing_office.location),
            "remarks": updated_data.get("remarks", existing_office.remarks),
            "status": updated_data.get("status", existing_office.status),
            "created_by": updated_data.get("created_by", existing_office.created_by),
            "last_Checkhed": updated_data.get("last_Checkhed", existing_office.last_Checkhed),
            "asset_status": updated_data.get("asset_status", existing_office.asset_status),
            "updated_by": updated_data.get("updated_by", existing_office.updated_by),
            "is_neglated": updated_data.get("is_neglated", existing_office.is_neglated),
            "created_at": datetime.datetime.now(),
            "modified_at": datetime.datetime.now()
        }
        
        new_log_entry = OfficeLogsModel(**log_data)
        db.add(new_log_entry)

        # Update the AssetModel with the corrected asset_status
        asset_query = db.query(AssetModel).filter(AssetModel.id == existing_office.Asset_id)
        asset = asset_query.first()

        if asset:
            asset_query.update({"asset_status": updated_data.get("asset_status", asset.asset_status)}, synchronize_session=False)
            
            # Log data for AssetLogsModel
            asset_log_data = {
                "asset_name": asset.asset_name,
                "make": asset.make,
                "model": asset.model,
                "serial_number": asset.serial_number,
                "asset_type": asset.asset_type,
                "remarks": asset.remarks,
                "asset_status": updated_data.get("asset_status", asset.asset_status),
                "quantities": asset.quantities,
                "unit_cost": asset.unit_cost,
                "total_cost": asset.total_cost,
                "vendor": asset.vendor,
                "inward_date": asset.inward_date,
                "warranty_date": asset.warranty_date,
                "lost_date": asset.lost_date,
                "is_active": asset.is_active,
                "is_neglated": asset.is_neglated,
                "created_at": datetime.datetime.now(),
                "modified_at": datetime.datetime.now()
            }

            new_asset_log_entry = AssetLogsModel(**asset_log_data)
            db.add(new_asset_log_entry)

        db.commit()
        db.refresh(existing_office)
        
        return existing_office
    
    except SQLAlchemyError as e:
        db.rollback()
        raise e






    
def update_office_is_neglated(db: Session, office_id: int, office: schema.OfficeDelete):
    try:
        # Query the existing office
        existing_office_query = db.query(OfficeModel).filter(OfficeModel.id == office_id)
        existing_office = existing_office_query.first()
        
        if not existing_office:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"office with id {office_id} not found")

        # Update the is_neglated, is_active, updated_by, and asset_status fields
        updated_data = {
            "is_neglated": office.is_neglated,
            "is_active": office.is_active,
            "updated_by": office.updated_by,
            "asset_status": office.asset_status
        }
        existing_office_query.update(updated_data, synchronize_session=False)
        
        # Prepare log data for OfficeLogsModel with all fields from the existing office
        log_data = {
            "Asset_id": existing_office.Asset_id,
            "location": existing_office.location,
            "remarks": existing_office.remarks,
            "status": existing_office.status,
            "created_by": existing_office.created_by,
            "last_Checkhed": existing_office.last_Checkhed,
            "asset_status": office.asset_status,  # Use updated asset_status
            "updated_by": office.updated_by,  # Use updated updated_by
            "is_active": office.is_active,  # Use updated is_active
            "is_neglated": office.is_neglated,  # Use updated is_neglated
            "created_at": datetime.datetime.now(),
            "modified_at": datetime.datetime.now()
        }
        
        # Create and add new log entry for OfficeLogsModel
        new_log_entry = OfficeLogsModel(**log_data)
        db.add(new_log_entry)

        # Update the AssetModel with only the asset_status
        asset_query = db.query(AssetModel).filter(AssetModel.id == existing_office.Asset_id)
        asset = asset_query.first()

        if asset:
            asset_query.update({"asset_status": office.asset_status}, synchronize_session=False)
            
            # Log data for AssetLogsModel
            asset_log_data = {
                "asset_name": asset.asset_name,
                "make": asset.make,
                "model": asset.model,
                "serial_number": asset.serial_number,
                "asset_type": asset.asset_type,
                "remarks": asset.remarks,
                "asset_status": office.asset_status,  # Use updated asset_status
                "quantities": asset.quantities,
                "unit_cost": asset.unit_cost,
                "total_cost": asset.total_cost,
                "vendor": asset.vendor,
                "inward_date": asset.inward_date,
                "warranty_date": asset.warranty_date,
                "lost_date": asset.lost_date,
                "is_active": asset.is_active,
                "is_neglated": asset.is_neglated,
                "created_at": datetime.datetime.now(),
                "modified_at": datetime.datetime.now()
            }

            new_asset_log_entry = AssetLogsModel(**asset_log_data)
            db.add(new_asset_log_entry)

        # Commit the changes
        db.commit()
        
        # Refresh the existing office to get the latest state
        db.refresh(existing_office)
        
        return existing_office
    
    except SQLAlchemyError as e:
        db.rollback()
        raise e



def update_office_demap(db: Session, office_id: int, office: schema.OfficeDemap):
    try:
        # Query the existing office
        existing_office_query = db.query(OfficeModel).filter(OfficeModel.id == office_id)
        existing_office = existing_office_query.first()
        
        if not existing_office:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"Office with id {office_id} not found")

        # Update the is_active, updated_by, and asset_status fields in OfficeModel
        updated_data = {
            "is_active": office.is_active,
            "updated_by": office.updated_by,
            "asset_status": office.asset_status
        }
        existing_office_query.update(updated_data, synchronize_session=False)
        
        # Prepare log data for OfficeLogsModel with all fields from the existing office
        log_data = {
            "Asset_id": existing_office.Asset_id,
            "location": existing_office.location,
            "remarks": existing_office.remarks,
            "status": existing_office.status,
            "created_by": existing_office.created_by,
            "last_Checkhed": existing_office.last_Checkhed,
            "asset_status": office.asset_status,  # Use updated asset_status
            "updated_by": office.updated_by,  # Use updated updated_by
            "is_active": office.is_active,  # Use updated is_active
            "is_neglated": existing_office.is_neglated,  
            "created_at": datetime.datetime.now(),
            "modified_at": datetime.datetime.now()
        }
        
        # Create and add new log entry for OfficeLogsModel
        new_log_entry = OfficeLogsModel(**log_data)
        db.add(new_log_entry)

        # Update the AssetModel with only the asset_status
        asset_query = db.query(AssetModel).filter(AssetModel.id == existing_office.Asset_id)
        asset = asset_query.first()

        if asset:
            asset_query.update({"asset_status": office.asset_status}, synchronize_session=False)
            
            # Log data for AssetLogsModel
            asset_log_data = {
                "asset_name": asset.asset_name,
                "make": asset.make,
                "model": asset.model,
                "serial_number": asset.serial_number,
                "asset_type": asset.asset_type,
                "remarks": asset.remarks,
                "asset_status": office.asset_status,  # Use updated asset_status
                "quantities": asset.quantities,
                "unit_cost": asset.unit_cost,
                "total_cost": asset.total_cost,
                "vendor": asset.vendor,
                "inward_date": asset.inward_date,
                "warranty_date": asset.warranty_date,
                "lost_date": asset.lost_date,
                "is_active": asset.is_active,
                "is_neglated": asset.is_neglated,
                "created_at": datetime.datetime.now(),
                "modified_at": datetime.datetime.now()
            }

            new_asset_log_entry = AssetLogsModel(**asset_log_data)
            db.add(new_asset_log_entry)

        # Commit the changes
        db.commit()
        
        # Refresh the existing office to get the latest state
        db.refresh(existing_office)
        
        return existing_office
    
    except SQLAlchemyError as e:
        db.rollback()
        raise e



# Delete an existing office
def delete_offices(db: Session, office_id: int):
    db_office = db.query(OfficeModel).filter(OfficeModel.id == office_id).first()
    if db_office is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f'office with id {office_id} not found')
    db.delete(db_office)
    db.commit()
    return db_office 






