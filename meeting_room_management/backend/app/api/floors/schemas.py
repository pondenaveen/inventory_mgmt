from datetime import datetime
from pydantic import BaseModel

class FloorBase(BaseModel):
    name: str
    is_active: bool

class FloorCreate(FloorBase):
    pass

class FloorUpdate(FloorBase):
    pass

class Floor(FloorBase):
    id: int
    created_at: datetime 
    modified_at: datetime

    class Config:
        orm_mode = True
