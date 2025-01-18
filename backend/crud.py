from .utils import get_db
from sqlalchemy.orm import Session
from sqlalchemy import update
from fastapi import HTTPException
from . import schemas, models
from decimal import *
from datetime import datetime

def createTransaction(db: Session, transcation: schemas.newTransaction):
    db_transaction = models.Transaction(user_id= transcation.user_id, transaction_type= transcation.transaction_type, amount= transcation.amount)
        #todo auth 
    db_Pool = db.query(models.Pool).where(models.Pool.id==1).one()
    
    if transcation.transaction_type == 'invest':
        # updete create_transaction, +pool_amt, +invested,
        db_Pool.amount+= Decimal.from_float(transcation.amount)
        #db.query(models.Investor).where(id==transcation.user_id).one().invested+= transcation.amount
        investor = db.query(models.Investor).where(models.Investor.id==transcation.user_id).one()
        
        # if not investor:
        #     investor = models.Investor(id=transcation.user_id, invested=0,shares=0,invested_at_nav=0, status="active")
        
        investor.invested+=Decimal.from_float(transcation.amount)
        investor.shares+=int(Decimal.from_float(transcation.amount)//db_Pool.current_nav)
        investor.invested_at_nav=db_Pool.current_nav
        db.add(investor)
        
    db.add(db_transaction)
    db.commit()

def createBorrowTxn(db:Session,transaction :schemas.newTransactionBorrow):
        #pool borrow inc, borrower principal amount
        db_Pool =db.query(models.Pool).where(models.Pool.id==  1).one()
        db_Pool.borrowed+=Decimal.from_float(transaction.amount)

        db_Borrow = db.query(models.Borrower).where(models.Borrower.id == transaction.user_id).one_or_none()
        if db_Borrow.principal > 0:
            db.rollback()
            raise HTTPException(status_code=400,detail="Already Borrowed")

        # newBorrower = models.Borrower(id=transaction.user_id,principal=Decimal.from_float(transaction.amount),interest_rate=transaction.interest_rate,loan_due_date=transaction.loan_due,loan_start_date=datetime.now(),status="active")
        db_Borrow.principal = Decimal.from_float(transaction.amount)
        
        # db.add(newBorrower)
        db.commit()
        # db.refresh(newBorrower)
        return {"message":"Success"}


def createPool(db: Session):
    db_pool = models.Pool(amount = 0, current_nav= 1, description='test')
    db.add(db_pool)
    db.commit()

def readPool(db: Session):
    db_Pool = db.query(models.Pool).where(models.Pool.id==1).one()
    active_loans = db.query(models.Borrower).where(models.Borrower.status=='active').count()
    investors = db.query(models.Investor).where(models.Investor.invested>0).count()
    return schemas.Pool(
        name= db_Pool.name,
        amount=Decimal(db_Pool.amount),
        # shares=db_Pool.shares,
        current_nav=db_Pool.current_nav,
        active_loans=active_loans,
        investors= investors,
        created_at=db_Pool.created_at,
        updated_at=db_Pool.updated_at
    )

def createUser(db: Session, name: str):
    db_user = models.Investor(pool_id=1, name=name, invested_at_nav=0)
    # db_user = models.User(pool_id=1, name=name)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)



# temp users 
def createInvestor(db: Session, name: str):
    db_user = models.Investor(pool_id=1, name=name, invested_at_nav=0)
    # db_user = models.User(pool_id=1, name=name)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)

def createBorrower(db: Session, name: str):
    db_user = models.Borrower(pool_id=1, name=name,principal=Decimal.from_float(0),interest_rate=10,loan_due_date=datetime.now(),loan_start_date=datetime.now(),status="active", last_payment_date=datetime.now(), interest_amt=Decimal.from_float(0))
    # db_user = models.User(pool_id=1, name=name)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)

def createRepayment(db: Session, repayment: schemas.repayment):
    # paid inc, pool(borrow--), 
    # [nav + (nav%)]
    repay = Decimal(repayment.amount)
    print('djfdskfndjnfkdafkjadbfkadsbfkbasjfka', repay)
    db_Borrow = db.query(models.Borrower).where(models.Borrower.id == repayment.user_id).one()
    print('fsadasfdsgfsfdgadsgadsgas',db_Borrow)
    db_Borrow.paid+= repay

    db_Pool = db.query(models.Pool).where(models.Pool.id==1).one()

    #nav
    prev_amt = db_Pool.amount
    previous_nav = db_Pool.current_nav

    # time = (datetime.now()-db_Borrow.last_payment_date).days
    time =30
    print("current time",time)
    repayment_interest = (db_Borrow.interest_rate/365) * 365 
    interestAmount = db_Borrow.principal*repayment_interest/100
    principalAmt = repay - interestAmount  
    print("principal amount",principalAmt)

    db_Pool.borrowed-= principalAmt
    db_Pool.amount+= interestAmount

    updated_amt = db_Pool.amount

    percent_change = ((updated_amt-prev_amt)/ updated_amt)*100
    print("percent change is ",percent_change,"amount in shares",db_Pool.amount)
    db_Pool.current_nav = (previous_nav + previous_nav*percent_change) 
    try:
        db.commit()
    except:
        db.rollback()
        raise HTTPException(status_code=400,detail="error in createRepayment")
