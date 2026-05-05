from sqlalchemy import Column, Row, Integer, String, DateTime
from datetime import datetime, date
from database import Base

class User(Base):
    __tablename__ = "profile_users"

    id = Column(String, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    password= Column(String)
    email= Column(String, unique=True, index=True)
    phoneNumber = Column(String, unique=True, index=True)
    birthdate = Column(DateTime)
    created_at = Column(DateTime, default=datetime.utcnow)
