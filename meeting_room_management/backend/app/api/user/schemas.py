import datetime
from pydantic import BaseModel, EmailStr
from typing import Optional
from app.api.role.schemas import Role


# class UserBase(BaseModel):
#     email: EmailStr
#     first_name: str
#     last_name: str
#     is_active: bool = True


# class UserCreate(UserBase):
#     role_id: int = 2
#     password: str


# class UserUpdate(UserBase):
#     email: Optional[str] = None
#     first_name: Optional[str] = None
#     last_name: Optional[str] = None
#     role_id: Optional[int] = None
#     is_active: Optional[bool] = None


# class User(UserBase):
#     id: int
#     role: Role
#     created_at: datetime.datetime = datetime.datetime.now()
#     updated_at: datetime.datetime = datetime.datetime.now()

#     class Config:
#         orm_mode = True


# # Token Schema
# class Token(BaseModel):
#     access_token: str
#     token_type: str
#     expire_in: datetime.timedelta
#     refresh_token: str

# class TokenData(BaseModel):
#     username: Optional[str] = None


# class TokenPayload(BaseModel):
#     sub: Optional[str] = None
#     exp: Optional[str] = None



import datetime
from pydantic import BaseModel, EmailStr
from typing import Optional
from app.api.role.schemas import Role


class UserBase(BaseModel):
    email: str
    first_name: Optional[str]
    last_name: Optional[str]
    is_active: Optional[bool] = True


class UserCreate(UserBase):
    role_id: int = 2
    password: str


class UserUpdate(UserBase):
    email: Optional[str]
    first_name: Optional[str]
    last_name: Optional[str]
    role_id: Optional[int]
    is_active: Optional[bool]


class User(UserBase):
    id: int
    role: Optional[Role]
    created_at: Optional[datetime.datetime] = datetime.datetime.now()
    updated_at: datetime.datetime = datetime.datetime.now()

    class Config:
        orm_mode = True


# Token Schema
class Token(BaseModel):
    access_token: str
    token_type: str
    expire_in: datetime.timedelta
    refresh_token: str

class TokenData(BaseModel):
    username: Optional[str] = None


class TokenPayload(BaseModel):
    sub: Optional[str] = None
    exp: Optional[str] = None
