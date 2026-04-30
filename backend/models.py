from sqlalchemy import Column, Integer, String, Date, create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

DATABASE_URL= "sqlite:///./izin.db"

engine = create_engine(DATABASE_URL, connect_args = {"check_same_thread" : False})
SessionLocal = sessionmaker(bind = engine)

class Base(DeclarativeBase):
    pass

class LeaveRequest(Base):
    __tablename__ = "izin_talepleri"
    
    id = Column(Integer, primary_key = True, index = True)
    personel_adi = Column(String, nullable = False)
    izin_tipi = Column(String, nullable=False)
    baslangic_tarihi = Column(Date, nullable= False)
    bitis_tarihi = Column(Date, nullable= False)
    aciklama = Column(String, nullable= True)
    durum = Column(String, default = "Beklemede")
    
Base.metadata.create_all(bind= engine)