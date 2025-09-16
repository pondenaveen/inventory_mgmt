import datetime
from pydantic import BaseModel
from typing import Optional

class OfficeBase(BaseModel):
    Asset_id : int
    location : str
    remarks : str
    status : str 
    created_by : str
    last_Checkhed : str
    asset_status : str
    

class OfficeCreate(OfficeBase):
    pass

class OfficeUpdate(OfficeBase):
    updated_by : str
    is_neglated : bool = False


class OfficeDelete(BaseModel):
    updated_by : str
    asset_status : str
    is_neglated : bool = False
    is_active : bool = False


class OfficeDemap(BaseModel):
    updated_by : str
    asset_status : str
    is_active : bool = True

class Office(OfficeBase):
    Asset_id : Optional[int]
    location : Optional[str]
    remarks : Optional[str]
    status : Optional[str] 
    created_by : Optional[str]
    last_Checkhed : Optional[str]
    asset_status : Optional[str]
    updated_by : Optional[str]
    is_neglated : Optional[bool] = False
    is_active : Optional[bool] = False
    id: Optional[int]
    created_at: datetime.datetime= datetime.datetime.now()
    modified_at: datetime.datetime = datetime.datetime.now()
    
    

    class Config:
        orm_mode = True