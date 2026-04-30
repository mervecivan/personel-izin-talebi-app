from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from models import SessionLocal, LeaveRequest
from schemas import CreateLeaveRequest, ResponseLeaveRequest, UpdateLeaveStatus
from pydantic import BaseModel

class Days(BaseModel):
    name: str
    choice: bool

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:5173"],
    allow_methods = ["*"],
    allow_headers = ["*"]
)

def get_db():
    db = SessionLocal()
    try: 
        yield db
    finally:
        db.close()

@app.post("/izin-talebi", response_model=ResponseLeaveRequest)
def create_leave_request(request: CreateLeaveRequest, db: Session= Depends(get_db)):
    if request.bitis_tarihi < request.baslangic_tarihi:
        raise HTTPException(status_code=400, detail= "Bitiş tarihi başlangıç tarihinden önce olamaz.")
    
    
    new_request = LeaveRequest(**request.model_dump())
    db.add(new_request)
    db.commit()
    db.refresh(new_request)
    return new_request

@app.get("/izin-talepleri", response_model=list[ResponseLeaveRequest])
def get_leave_requests(db: Session= Depends(get_db)):
    return db.query(LeaveRequest).all()


@app.put("/izin-durum/{id}", response_model=ResponseLeaveRequest)
def izin_durumu_guncelle(id: int, body: UpdateLeaveStatus, db: Session = Depends(get_db)):
    request = db.query(LeaveRequest).filter(LeaveRequest.id == id).first()

    if not request:
        raise HTTPException(status_code=404, detail="Talep bulunamadı.")

    if request.durum != "Beklemede":
        raise HTTPException(status_code=400, detail="Yalnızca beklemedeki talepler güncellenebilir.")

    request.durum = body.durum
    db.commit()
    db.refresh(request)
    return request