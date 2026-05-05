import os
from dotenv import load_dotenv
from fastapi_mail import FastMail, MessageSchema, ConnectionConfig

load_dotenv()

conf = ConnectionConfig(
    MAIL_USERNAME=os.getenv("MAIL_USERNAME"),
    MAIL_PASSWORD=os.getenv("MAIL_PASSWORD"),
    MAIL_FROM=os.getenv("MAIL_FROM"),
    MAIL_PORT=int(os.getenv("MAIL_PORT")),
    MAIL_SERVER=os.getenv("MAIL_SERVER"),
    MAIL_STARTTLS=True,
    MAIL_SSL_TLS=False,
    USE_CREDENTIALS=True,
    VALIDATE_CERTS=True
)

async def send_verification_email(email: str, token: str):
    verification_link = f"http://localhost:8000/verify-email?token={token}"

    message = MessageSchema(
        subject="Verifikasi Email Waldzy MarketPlace",
        recipients=[email],
        body=f"""
        <h2>Verifikasi Email</h2>
        <p>Terimakasih Sudah Mendaftar</p>
        <p> Klik Link Untuk Verifikasi dan Mengaktifkan Akun Kamu :</p>
        <a href="{verification_link}">Verifikasi Email</a>
        """,
        subtype="html"
    )
    fm = FastMail(conf)
    await fm.send_message(message)