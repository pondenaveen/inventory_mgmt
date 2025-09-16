from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime,Text,ForeignKey,UniqueConstraint
from sqlalchemy.dialects.mysql import TINYINT
from sqlalchemy.orm import relationship
from app.database.base import Base, BaseModel



class AssetModel(Base, BaseModel):
    __tablename__ = "sdb_asset"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    asset_name = Column(String(100))
    make = Column(String(100), nullable=True)
    model = Column(String(100), nullable=True)
    serial_number = Column(String(100), nullable=True)
    asset_type =  Column(String(100), nullable=True)
    remarks= Column(String(1024), nullable=True)
    asset_status = Column(String(100), nullable=True)
    quantities = Column(String(100), nullable=True)
    unit_cost = Column(String(100), nullable=True)
    total_cost = Column(String(100), nullable=True)
    vendor = Column(String(100), nullable=True)
    inward_date = Column(String(100), nullable=True)
    lost_date = Column(String(100), nullable=True)
    warranty_date = Column(String(100), nullable=True)
    is_active = Column(TINYINT(1), nullable=False, default=1)
    is_neglated = Column(TINYINT(1), nullable=False, default=0)
    
    sdb_office = relationship("OfficeModel", back_populates="sdb_asset")
    sdb_office_logs = relationship("OfficeLogsModel", back_populates="sdb_asset")
    
    def __repr__(self):
        return f"<User (id={self.id}, email={self.asset_name}, is_active={self.is_active})>"


class AssetLogsModel(Base, BaseModel):
    __tablename__ = "sdb_asset_logs"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    asset_name = Column(String(100))
    make = Column(String(100), nullable=True)
    model = Column(String(100), nullable=True)
    serial_number = Column(String(100), nullable=True)
    asset_type =  Column(String(100), nullable=True)
    remarks= Column(String(1024), nullable=True)
    asset_status = Column(String(100), nullable=True)
    quantities = Column(String(100), nullable=True)
    unit_cost = Column(String(100), nullable=True)
    total_cost = Column(String(100), nullable=True)
    vendor = Column(String(100), nullable=True)
    inward_date = Column(String(100), nullable=True)
    warranty_date = Column(String(100), nullable=True)
    lost_date = Column(String(100), nullable=True)
    is_active = Column(TINYINT(1), nullable=False, default=1)
    is_neglated = Column(TINYINT(1), nullable=False, default=0)
    
    
    
    def __repr__(self):
        return f"<User (id={self.id}, email={self.asset_name}, is_active={self.is_active})>"