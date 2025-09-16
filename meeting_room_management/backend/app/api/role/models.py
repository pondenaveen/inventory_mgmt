from datetime import datetime
from sqlalchemy import Column, DateTime, String, Integer
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.mysql import TINYINT

from app.database.base import Base, BaseModel


class RoleModel(Base, BaseModel):

    __tablename__ = "role"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(length=24), nullable=False, unique=True)
    is_active = Column(TINYINT, default=True)

    user = relationship("UserModel", back_populates="role")

    def __repr__(self):
        return f"<role(id={self.id}, name={self.name}, is_active={self.is_active})>"
