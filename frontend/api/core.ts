export interface Investor {
  total_invested: number;
  current_amount: number;
  shares: number;
  invested_at_nav: number;
  last_investment_date: string;
}

export interface Borrower{

}

export interface RecentTxn{
    name: string,
    transaction_type: string,
    amoutn: number,
    transaction_date: string
}
export interface Pool{
    name: string;
    amount: number;
    current_nav: number;
    active_loans: number;
    investors: number;
    created_at: string;
    updated_at: string;
}

const base = "http://10.1.0.188:8000/";
export async function getInvestorDetails(){
    const investorId = 1; //fetch it from the local storage
    const url = base+"investor/"+investorId;
    const d = await fetch(base+"investor/"+investorId);
    return await d.json() as Investor;
}

export async function getBorrowerDetails(): Promise<Borrower>{
    const borrowerId = 1; //fetch it from the local storage
    const response = (await fetch(base+"borrower/"+borrowerId));
    return await response.json() as Borrower; 
}

export async function addInvestment(amount: number){
    const investorId = 1; //fetch it from the local storage
    const transaction = JSON.stringify({user_id: investorId, amount: amount, transaction_type: "invest"});
    const response = await fetch(base+"invest/", {method: "PUT", body:transaction, headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },});
}

export async function borrowLoan(amount: number){
    const investorId = 1; //fetch it from the local storage
    const due_date = new Date().toISOString();//MAYBE WHERE AN ERROR LIES
    const interest_rate = 10;
    const transaction = JSON.stringify({user_id: investorId, amount: amount, load_due: due_date, interest_rate:interest_rate});
    const response = await fetch(base+"borrow/", {method: "PUT", body:transaction, headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },});
}

export async function getPool():Promise<Pool>{
    const response = (await fetch(base+"pool/"));
    return await response.json() as Pool;
}