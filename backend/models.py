from sqlalchemy.ext.hybrid import hybrid_property
from sqlalchemy import Integer, String, ForeignKey, DateTime, DECIMAL, Text, Boolean
from sqlalchemy.orm import relationship, Mapped, mapped_column
from .database import Base
from datetime import datetime

class Nav(Base):
    __tablename__               = 'nav'

    id: Mapped[int]        = mapped_column(Integer, primary_key=True) # = 1
    ts :Mapped[DateTime]= mapped_column(DateTime)
    value: Mapped[float]          = mapped_column(DECIMAL(10,4), nullable=False)

class User(Base):
    __tablename__               = 'user'

    id: Mapped[int]        = mapped_column(Integer, primary_key=True, index=True)
    pool_id: Mapped[int]        = mapped_column(Integer, nullable=False, server_default='1') # = 1
    name: Mapped[str]           = mapped_column(String)
    transactions  = relationship("Transaction", back_populates="user")
    __mapper_args__ = {"polymorphic_identity": "user"}
    
    def __repr__(self):
        return f"User {self.name} {self.id}"

class Pool(Base):
    __tablename__               = "pool"

    id: Mapped[int]        = mapped_column(Integer, primary_key=True, nullable=False) # = 1
    name: Mapped[str]      = mapped_column(String(255), server_default='lakshmi_chit_fund')
    amount: Mapped[float]  = mapped_column(DECIMAL(20,4), nullable=False, server_default='0.0')
    borrowed: Mapped[float]= mapped_column(DECIMAL(20, 4), nullable=False, server_default='0.0')
    # total_shares: Mapped[int]    = mapped_column(Integer, nullable=False)  
    current_nav: Mapped[float]  = mapped_column(DECIMAL(10, 4), nullable=False, server_default= '1.0')
    description: Mapped[str]    = mapped_column(String)
    created_at                  = mapped_column(DateTime, nullable=False, server_default=str(datetime.now()))
    updated_at                  = mapped_column(DateTime, nullable=False, server_default=str(datetime.now()), onupdate=datetime.now())
    # total_principal_repaid
    # total_interest_collected
    # @hybrid_property
    # def shares(self):
    #     return int(self.amount//self.current_nav)
    # def __repr__(self):
    #     return f"Pool {PoolInvestors.user_id}"

class Investor(User):
    __tablename__                   = "investor"
    
    id: Mapped[int]            = mapped_column(Integer, ForeignKey("user.id"), primary_key=True, nullable=False)
    invested: Mapped[float]   = mapped_column(DECIMAL, nullable=False, server_default='0.0')
    shares: Mapped[int]  = mapped_column(Integer, nullable=False, server_default='0')
    invested_at_nav: Mapped[float]  = mapped_column(DECIMAL, nullable=False)
    status: Mapped[str]             = mapped_column(String(20), nullable=False, server_default="active")
    __mapper_args__ = {"polymorphic_identity": "investor"}


    #user: Mapped["User"] = relationship(back_populates="User")

class Transaction(Base):
    __tablename__                   = "transaction"

    id: Mapped[int]     = mapped_column(Integer, primary_key=True, index=True) # uuid
    user_id:Mapped[int]             = mapped_column(Integer, ForeignKey("user.id"), nullable=False)  # Assuming you have a "users" table
    transaction_type                = mapped_column(String(50), nullable=False)
    amount: Mapped[float]           = mapped_column(DECIMAL(10, 2), nullable=False)
    date                = mapped_column(DateTime, nullable=False, server_default=str(datetime.now()))
    user = relationship("User", back_populates="transactions")
    #payment_method: Mapped[str]     = mapped_column(String(50))
    #status: Mapped[str]             = mapped_column(String(20), nullable=False, server_default='pending')
    #reference_id: Mapped[str]       = mapped_column(String(255), unique=True)

class Borrower(User):
    __tablename__                   = "borrower"

    id: Mapped[int]            = mapped_column(Integer, ForeignKey("user.id"), primary_key=True, nullable=False)
    # id: Mapped[int]        = mapped_column(Integer, primary_key=True, index   =True)
    #loan_id: Mapped[int]            = mapped_column(Integer) # = Column(Integer, ForeignKey("loans.loan_id"), nullable=False)  # Assuming you have a "loans" table
    principal: Mapped[float]  = mapped_column(DECIMAL(20, 4), nullable=False)
    interest_rate: Mapped[float]    = mapped_column(DECIMAL(5, 4), nullable=False) #per anum
    loan_start_date                 = mapped_column(DateTime, nullable=False)
    loan_due_date                   = mapped_column(DateTime, nullable=False)
    #npa: Mapped[bool]               = mapped_column(Boolean, server_default="false")
    status: Mapped[str]             = mapped_column(String(20), nullable=False, server_default='active')
    paid: Mapped[float]     = mapped_column(DECIMAL(20, 4), nullable=False, server_default='0.0')
    interest_amt: Mapped[float]  = mapped_column(DECIMAL(20, 4), nullable=False)
    last_payment_date       = mapped_column(DateTime, nullable=False)
    # user:Mapped["User"] = relationship(back_populates="Borrower")
    __mapper_args__ = {"polymorphic_identity": "borrower"}
    
    @hybrid_property
    def remaining_balance(self)->float:
        return self.borrowed_amount-self.paid
    
    @hybrid_property
    def owed(self):
        dailyinterest = self.interest_rate/365
        time = (self.loan_due_date-self.loan_start_date).days
        return (self.principal+(dailyinterest*self.principal*time))

