# from pydantic import BaseModel
# from typing import Optional
# from datetime import datetime, time
# from app.api.floors.schemas import Floor

# class MeetingRoomBase(BaseModel):
#     name: str
#     description: Optional[str]
#     floor_id: int
#     is_active: bool
#     default_start_time: time
#     default_end_time: time

# class MeetingRoomCreate(MeetingRoomBase):
#     pass

# class MeetingRoomUpdate(MeetingRoomBase):
#     pass

# class MeetingRoom(MeetingRoomBase):
#     id: int
#     floor: Floor
#     created_at: datetime 
#     modified_at: datetime
#     class Config:
#         orm_mode = True




from pydantic import BaseModel
from typing import Optional
from datetime import datetime, time
from app.api.floors.schemas import Floor

class MeetingRoomBase(BaseModel):
    name: str
    description: Optional[str]
    floor_id: int
    is_active: bool
    default_start_time: time
    default_end_time: time

class MeetingRoomCreate(MeetingRoomBase):
    pass

class MeetingRoomUpdate(MeetingRoomBase):
    pass

class MeetingRoom(MeetingRoomBase):
    id: int
    floor: Optional[Floor]  # Optional field for the associated floor
    created_at: datetime 
    modified_at: datetime

    class Config:
        orm_mode = True
