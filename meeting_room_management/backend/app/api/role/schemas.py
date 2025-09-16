import datetime
from pydantic import BaseModel


class RoleBase(BaseModel):
    name: str 
    is_active: bool = True


class RoleCreate(RoleBase):
    pass


class Role(RoleBase):
    id: int 
    created_at: datetime.datetime = datetime.datetime.now()
    updated_at: datetime.datetime = datetime.datetime.now()

    class Config:
        orm_mode = True

class RoleUpdate(BaseModel):
    name: str
    is_active: bool

    class Config:
        orm_mode = True