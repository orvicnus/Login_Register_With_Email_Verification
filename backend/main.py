from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from sqlalchemy import create_engine, Column, Boolean, Row, Integer, String, DateTime
from sqlalchemy.orm import sessionmaker, declarative_base
from passlib.context import CryptContext
from datetime import datetime, date
from email_utils import send_verification_email
import uuid

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=['http://localhost:5173'],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

DATABASE_URL = "sqlite:///./user.db"

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread" : False}
)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()

pwd_context = CryptContext(schemes=["bcrypt"], deprecated='auto')

def hash_password(password : str):
    return pwd_context.hash(password)

def verify_password(plain_password:str, hashed_password:str):
    return pwd_context.verify(plain_password, hashed_password)

def is_password_strong(password:str):
    if len(password) < 8:
        return False
    if not any(char.isupper() for char in password):
        return False
    if not any(char.islower() for char in password):
        return False
    if not any(char.isnumeric() for char in password):
        return False
    if not any(char.isalnum() for char in password):
        return False
    if not any(char.isdigit() for char in password):
        return False
    return True

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username=Column(String, unique=False, index=True)
    password=Column(String)
    email=Column(String, unique=True, index=True)
    phoneNumber=Column(String)
    birthdate=Column(DateTime)

    is_verified = Column(Boolean, default=False)
    verification_token = Column(String, nullable=True)

    createdTime=Column(DateTime, default=datetime.utcnow)

Base.metadata.create_all(bind=engine)

class RegisterData(BaseModel):
    username:str
    password:str
    email:EmailStr
    phoneNumber:str
    birthdate:date

class LoginData(BaseModel):
    username:str
    password:str

@app.get("/")
def root():
    return {"message" : "Backend Has Been Successfuly Connected"}

@app.post("/register")
async def register(data : RegisterData):
    db = SessionLocal()

    try:
        if not is_password_strong(data.password):
            db.close()
            raise HTTPException(
                status_code=400,
                detail="Password harus minimal 8 karakter, memiliki huruf besar, huruf kecil, angka, dan simbol"
            )
        
        existing_user = db.query(User).filter(User.username == data.username).first()
        existing_email = db.query(User).filter(User.email == data.email).first()

        if existing_user:
            db.close()
            raise HTTPException(
                status_code=400,
                detail="Username telah digunakan"
            )
        
        if existing_email:
            db.close()
            raise HTTPException(
                status_code=400,
                detail="Email Telah Digunakan"
            )
        
        verification_token = str(uuid.uuid4())

        new_user = User(
            username=data.username,
            password=hash_password(data.password),
            email=data.email,
            phoneNumber=data.phoneNumber,
            birthdate=data.birthdate,
            is_verified=False,
            verification_token=verification_token
        )

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        await send_verification_email(data.email, verification_token)

        return{
            "success" : True,
            "message" : "Register Berhasil, silahkan verifikasi email dengan check emailmu"
        }

    finally:
        db.close()

@app.get("/verify-email")
def verify_email(token:str):
    db = SessionLocal()

    try:
        user = db.query(User).filter(User.verification_token == token).first()
        
        if not user:
            raise HTTPException(
                status_code=400,
                detail="Token Verifikasi Tidak Valid"
            )
        
        user.is_verified = True
        user.verification_token = None

        db.commit()

        return{
            "success" : True,
            "message" : "Email Sudah Diverifikasi"
        }
    finally:
        db.close()

@app.post("/login")
def login(data: LoginData):

    db = SessionLocal()

    try:
        user = db.query(User).filter(User.username == data.username).first()

        if not user:
            db.close()
            return{
                "success" : False,
                "message" : "Login Gagal : UserName Tidak Ada"
            }
        
        password_valid = verify_password(data.password, user.password)

        if not password_valid:
            return{
                "success" : False,
                "message" : "Password Salah"
            }
        
        if not user.is_verified:
            return{
                "success": False,
                "message" : "Harap Verifikasi Email Terlebih Dahulu"
            }
        
        return{
            "success" : True,
            "message" : "Login Berhasil"
        }
    
    finally:
        db.close()