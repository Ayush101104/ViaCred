import datetime
from pydantic import BaseModel

class NavData(BaseModel):
    id:                int
    ts:            datetime.datetime
    value:                    float

class Users(BaseModel):
    user_id:                int
    name:                   str

class NavData(BaseModel):
    date: datetime.datetime
    value: float

type NavTimeSeries = list[NavData]

class Pool(BaseModel):
    name:              str
    amount:            float
    shares:            int
    current_nav:            float
    active_loans: int
    investors: int
    created_at:             datetime.datetime
    updated_at:             datetime.datetime

class Investor(BaseModel):
    total_invested:         float
    current_amount:         float
    shares:        int
    invested_at_nav:        float
    last_investment_date:   datetime.datetime

class Transaction(BaseModel):
    user_id: int
    transaction_type:       str
    amount:                 float
    transaction_date:       datetime.datetime
    #payment_method:         str
    #status:                 str
    #reference_id:           str


class Borrower(BaseModel):
    #borrower_id:            int
    #loan_id:                int
    borrowed_amount:        float
    interest_rate:          float
    loan_start_date:        datetime.datetime
    loan_due_date:          datetime.datetime
    #npa:                    float
    #status:                 str
    total_repaid:           float
    remaining_balance:      float
    owed: float

class newTransaction(BaseModel):
    user_id: float
    amount: float
    transaction_type: str