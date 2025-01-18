from sqlalchemy import Integer, String, ForeignKey, DateTime, DECIMAL, Text, Boolean
from sqlalchemy.orm import relationship, Mapped, mapped_column
from database import Base

class PoolNavTable(Base):
    __tablename__               = 'pool_nav_table'

    pool_id: Mapped[int]        = mapped_column(Integer, primary_key=True, index=True) # = 1
    nav_at_date                 = mapped_column(DateTime)
    nav: Mapped[float]          = mapped_column(DECIMAL(10,4), nullable=False)

class Users(Base):
    __tablename__               = 'users'

    user_id: Mapped[int]        = mapped_column(Integer, nullable=False, primary_key=True, index=True)
    pool_id: Mapped[int]        = mapped_column(Integer, nullable=False, server_default='1') # = 1
    name: Mapped[str]           = mapped_column(String)
    
    __mapper_args__ = {"polymorphic_identity": "user"}
    pools: Mapped[list["PoolName"]] = relationship(back_populates="user")
    
    def __repr__(self):
        return f"User {'user_id':self.user_id, 'name':self.name}"

class PoolName(Base):
    __tablename__               = "pool_name"

    pool_id: Mapped[int]        = mapped_column(Integer, ForeignKey("users.pool_id"), primary_key=True, nullable=False) # = 1
    pool_name: Mapped[str]      = mapped_column(String(255), server_default='lakshmi_chit_fund')
    pool_amount: Mapped[float]  = mapped_column(DECIMAL(20, 4), nullable=False, server_default='0.0')
    total_share: Mapped[int]    = mapped_column(Integer, nullable=False)  
    current_nav: Mapped[float]  = mapped_column(DECIMAL(10, 4), nullable=False)
    # inception_date            = mapped_column(DateTime)
    description: Mapped[str]    = mapped_column(String)
    created_at                  = mapped_column(DateTime, nullable=False, server_default="CURRENT_TIMESTAMP")
    updated_at                  = mapped_column( DateTime, nullable=False, server_default="CURRENT_TIMESTAMP", onupdate="CURRENT_TIMESTAMP")


    # def __repr__(self):
    #     return f"Pool {PoolInvestors.user_id}"

class PoolInvestors(Users):
    __tablename__                   = "pool_investors"
    
    user_id: Mapped[int]            = mapped_column(Integer, ForeignKey("users.user_id"), primary_key=True, nullable=False)
    total_invested: Mapped[float]   = mapped_column(DECIMAL, nullable=False, server_default='0.0')
    current_amount: Mapped[int]     = mapped_column(Integer)
    investor_shares: Mapped[float]  = mapped_column(DECIMAL, nullable=False, server_default='0.0')
    invested_at_nav: Mapped[float]  = mapped_column(DECIMAL, nullable=False)
    last_investment_date            = mapped_column(DateTime)
    status: Mapped[str]             = mapped_column(String(20), nullable=False, server_default="active")
    created_at                      = mapped_column(DateTime, nullable=False, server_default="CURRENT_TIMESTAMP")
    updated_at                      = mapped_column(DateTime, nullable=False, server_default="CURRENT_TIMESTAMP", onupdate="CURRENT_TIMESTAMP")
    
    user: Mapped["Users"] = relationship(back_populates="pools")

class Transaction(Users):
    __tablename__                   = "transactions"

    transaction_id: Mapped[int]     = mapped_column(Integer, primary_key=True, index=True) # uuid
    user_id:Mapped[int]             = mapped_column(Integer, ForeignKey("users.user_id"), nullable=False)  # Assuming you have a "users" table
    transaction_type                = mapped_column(String(50), nullable=False)
    amount: Mapped[float]           = mapped_column(DECIMAL(10, 2), nullable=False)
    transaction_date                = mapped_column(DateTime, nullable=False, server_default="CURRENT_TIMESTAMP")
    payment_method: Mapped[str]     = mapped_column(String(50))
    status: Mapped[str]             = mapped_column(String(20), nullable=False, server_default='pending')
    reference_id: Mapped[str]       = mapped_column(String(255), unique=True)

class Borrower(Base):
    __tablename__                   = "borrowers"

    borrower_id: Mapped[int]        = mapped_column(Integer, primary_key=True, index=True)
    loan_id: Mapped[int]            = mapped_column(Integer) # = Column(Integer, ForeignKey("loans.loan_id"), nullable=False)  # Assuming you have a "loans" table
    borrowed_amount: Mapped[float]  = mapped_column(DECIMAL(20, 4), nullable=False)
    interest_rate: Mapped[float]    = mapped_column(DECIMAL(5, 4), nullable=False)
    loan_start_date                 = mapped_column(DateTime, nullable=False)
    loan_due_date                   = mapped_column(DateTime, nullable=False)
    npa: Mapped[bool]               = mapped_column(Boolean, server_default="false")
    status: Mapped[str]             = mapped_column(String(20), nullable=False, server_default='active')
    total_repaid: Mapped[float]     = mapped_column(DECIMAL(20, 4), nullable=False, server_default='0.0')
    remaining_balance: Mapped[float]= mapped_column(DECIMAL(20, 4), nullable=False)  # Consider adding a calculated field or a method to compute this

