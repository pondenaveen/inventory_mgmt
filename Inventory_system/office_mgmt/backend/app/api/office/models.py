from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime,Text,ForeignKey,UniqueConstraint
from sqlalchemy.dialects.mysql import TINYINT
from sqlalchemy.orm import relationship
from app.database.base import Base, BaseModel



class OfficeModel(Base, BaseModel):
    __tablename__ = "sdb_office"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    Asset_id = Column(Integer, ForeignKey("sdb_asset.id"), nullable=False)
    location = Column(String(255), nullable=False)
    remarks = Column(String(1024), nullable=True)
    status = Column(String(255), nullable=True)
    created_by = Column(String(255), nullable=True)
    last_Checkhed = Column(String(255), nullable=True)
    updated_by = Column(String(255), nullable=True)
    asset_status = Column(String(255), nullable=True)
    is_neglated = Column(TINYINT(1), nullable=False, default=0)
    is_active = Column(TINYINT(1), nullable=False, default=1)

    sdb_asset = relationship("AssetModel", back_populates="sdb_office")
    def __repr__(self):
        return f"<User (id={self.id}, email={self.location}, is_active={self.is_active})>"


class OfficeLogsModel(Base, BaseModel):
    __tablename__ = "sdb_office_logs"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    Asset_id = Column(Integer, ForeignKey("sdb_asset.id"), nullable=False)
    location = Column(String(255), nullable=False)
    remarks = Column(String(1024), nullable=True)
    status = Column(String(255), nullable=True)
    created_by = Column(String(255), nullable=True)
    last_Checkhed = Column(String(255), nullable=True)
    updated_by = Column(String(255), nullable=True)
    asset_status = Column(String(255), nullable=True)
    is_neglated = Column(TINYINT(1), nullable=False, default=0)
    is_active = Column(TINYINT(1), nullable=False, default=1)

    sdb_asset = relationship("AssetModel", back_populates="sdb_office_logs")
    
    def __repr__(self):
        return f"<User (id={self.id}, email={self.location}, is_active={self.is_active})>"