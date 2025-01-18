# from multiprocessing.resource_tracker import getfd
from . import models, schemas
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from contextlib import asynccontextmanager

from .database import engine, SessionLocal 
from .models import Base
from .utils import get_db
from .crud import readPool, createPool, createTransaction, createUser,createBorrowTxn,createBorrower,createInvestor, createRepayment


@asynccontextmanager
async def lifespan(app: FastAPI):
    models.Base.metadata.create_all(bind=engine)
    db = next(get_db())
    createPool(db)
    createInvestor(db, name="a")
    createInvestor(db, name="b")
    createInvestor(db, name="c")
    createInvestor(db, name="d")
    createInvestor(db, name="e")
    createBorrower(db, name="x")
    createBorrower(db, name="y")
    createBorrower(db, name="z")
    createBorrower(db, name="u")
    createBorrower(db, name="v")
    createUser(db, name="Suresh")
    yield

app = FastAPI(lifespan=lifespan)



@app.get("/")
async def root():
    return {"message": "Hello from FastAPI!"}


# @app.post("/users/", response_model=schemas.Users)
# def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
#     db_user = db.query(models.Users).filter(models.Users.name == user.name).first()
#     # if db_user:
#     #     raise HTTPException(status_code=400, detail="Name already registered")
#     db_user = models.Users(**user.dict())

#     db.add(db_user)
#     db.commit()
#     db.refresh(db_user)

#     return db_user


@app.get("/pool")
def get_pool(db: Session = Depends(get_db)):
    return readPool(db)
    
@app.put("/invest/")
def create_investment(transaction: schemas.Transaction, db: Session = Depends(get_db)):
    createTransaction(db, transaction)

@app.put("/borrow/")
def create_investment(transaction: schemas.newTransactionBorrow, db: Session = Depends(get_db)):
    return createBorrowTxn(db, transaction)

@app.put("/repay/")
def repayAmt(repayment: schemas.repayment, db: Session = Depends(get_db)):
    return createRepayment(db, repayment)