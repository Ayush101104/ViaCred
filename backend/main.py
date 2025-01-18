# from multiprocessing.resource_tracker import getfd
import models, schemas
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session

from database import engine, SessionLocal 
from models import Base, PoolNavTable
from utils import get_db

Base.metadata.create_all(bind=engine)

app = FastAPI()

@app.get("/")
async def root():
    return {"message": "Hello from FastAPI!"}

@app.post("/users/", response_model=schemas.Users)
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.Users).filter(models.Users.name == user.name).first()
    # if db_user:
    #     raise HTTPException(status_code=400, detail="Name already registered")
    db_user = models.Users(**user.dict())

    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    return db_user

@app.get("/pool_nav_data")
def get_pool_nav_data(db: Session = Depends(get_db)):
    #returns NavTimeSeries
    data = db.query(PoolNavTable).all()
    result = [row.to_dict() for row in data]
    return result


