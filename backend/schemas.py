import datetime
from pydantic import BaseModel

class PoolNavTable(BaseModel):
    pool_id:                int
    nav_at_data:            datetime.datetime
    nav:                    float

class Users(BaseModel):
    user_id:                int
    name:                   str

class UserCreate(BaseModel):
    name:   str

class NavData(BaseModel):
    date: datetime.datetime
    value: float

type NavTimeSeries = list[NavData]

class PoolName(BaseModel):
    pool_id:                int
    pool_name:              str
    pool_amount:            float
    total_share:            int
    current_nav:            float
    description:            str
    created_at:             datetime.datetime
    updated_at:             datetime.datetime

class PoolInvestors(BaseModel):
    pool_id:                int
    user_id:                int
    total_invested:         float
    current_amount:         int
    investor_shares:        float
    invested_at_nav:        float
    last_investment_date:   datetime.datetime
    status:                 str
    created_at:             datetime.datetime
    updated_at:             datetime.datetime

class Transaction(BaseModel):
    transaction_id:         int
    user_id:                int
    transaction_type:       str
    amount:                 float
    transaction_date:       datetime.datetime
    payment_method:         str
    status:                 str
    reference_id:           str


class Borrower(BaseModel):
    borrower_id:            int
    loan_id:                int
    borrowed_amount:        float
    interest_rate:          float
    loan_start_date:        datetime.datetime
    loan_due_date:          datetime.datetime
    npa:                    float
    status:                 str
    total_repaid:           float
    remaining_balance:      float

