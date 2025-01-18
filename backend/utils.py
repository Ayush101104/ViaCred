from .database import SessionLocal
import random
import uuid
from fastapi import HTTPException, status
from sqlalchemy.orm import Session

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()