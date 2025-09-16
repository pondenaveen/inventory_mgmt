import datetime
from pydantic import BaseModel
from typing import Optional
 
class AssetBase(BaseModel):
    asset_name : str
    make : str
    model :str
    serial_number : str
    asset_type : str
    remarks : str
    asset_status : str
    quantities : str
    unit_cost : str
    total_cost : str
    vendor : str
    inward_date : str
    warranty_date : str
    #lost_date : str
    #is_active : bool
   
 
class AssetCreate(AssetBase):
    pass
 
class AssetUpdate(AssetBase):
    lost_date : str = None
    is_neglated : bool = False
 
 
class AssetDelete(BaseModel):
    is_neglated : bool = False
 
class Asset(AssetBase):
    asset_name : Optional[str] = None
    make : Optional[str] = None
    model :Optional[str] = None
    serial_number : Optional[str] = None
    asset_type : Optional[str] = None
    remarks : Optional[str] = None
    asset_status : Optional[str] = None
    quantities : Optional[str] = None
    unit_cost : Optional[str] = None
    total_cost : Optional[str] = None
    vendor : Optional[str] = None
    inward_date : Optional[str] = None
    lost_date : Optional[str] = None
    warranty_date : Optional[str] = None
    #is_active: Optional[bool] = None
    is_neglated : Optional[bool] = False
    id: Optional[int]
    created_at: datetime.datetime= datetime.datetime.now()
    modified_at: datetime.datetime = datetime.datetime.now()
   
 
    class Config:
        orm_mode = True