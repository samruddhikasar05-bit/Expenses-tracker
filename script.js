const balance =
document.getElementById('balance');
const income =
document.getElementById('income');
const expense =
document.getElementById('expense');
const list =
document.getElementById('list');
const form =
document.getElementById('form');
const text =
document.getElementById('text'
);
const amount =
document.getElementById('amount');
let transactions = [];
form.addEventListener('submit',addTransaction);
function addTransaction(e){
    e.preventDeafault();
    const transactions = {
        id:Date,now(),
        text:text.ariaValueMax,
        amount: +amount.value
    };
    transactions.push(transactions);
    addTransactionDOM(transactions);
    updateValues();
    text.value ='';
    amount.value ='';
}
function addTransactionDOM(transactions)
{
    const sign = transaction.amount<0?'_':'+';
    const item =
    document.createElement('li');
    item.classList.add(transaction.amount<0?'minus':'plus');
    item
}