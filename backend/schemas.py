from pydantic import BaseModel
from datetime import date
from enum import Enum

class LeaveStatus(str, Enum):
    onaylandi = "Onaylandı"
    reddedildi = "Reddedildi"

class CreateLeaveRequest(BaseModel):
    personel_adi : str
    izin_tipi : str
    baslangic_tarihi: date
    bitis_tarihi : date
    aciklama : str | None = None
    
class UpdateLeaveStatus(BaseModel):
    durum: LeaveStatus
    
class ResponseLeaveRequest(CreateLeaveRequest):
    id: int
    durum: str
    
    class Config:
        from_attributes = True