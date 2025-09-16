from datetime import datetime
from sqlalchemy import Column, DateTime, String, Integer, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.mysql import TINYINT

from app.database.base import Base, BaseModel

class UserModel(Base, BaseModel):

    __tablename__ = "user"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    email = Column(String(255), unique=True, index=True)
    first_name = Column(String(255))
    last_name = Column(String(255))
    password = Column(String(1024))
    role_id = Column(Integer, ForeignKey("role.id"))
    is_active = Column(TINYINT, default=True)

    role = relationship("RoleModel", back_populates="user")
    booking = relationship("BookingModel", back_populates="user")

    def __repr__(self):
        return f"<User (id={self.id}, email={self.email}, is_active={self.is_active})>"
