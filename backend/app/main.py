from fastapi import FastAPI
from app.sms_service import send_sms

app = FastAPI()

@app.get("/")
def root():
    return {"status": "Backend running"}

@app.get("/test-sms")
def test_sms():
    send_sms(
        to="+919321616004",  # VERIFIED number
        message="🚨 Test SMS from HerWay SMS Demo 🚨"
    )
    return {"status": "SMS sent"}
