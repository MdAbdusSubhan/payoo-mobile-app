

function getValueFromInput(id) {
    const input = document.getElementById(id);
    const value = input.value;
    return value;
}


function getBalance() {
    const balanceElement = document.getElementById('balance');
    const balance = balanceElement.innerText;
    return Number(balance);
}


function setBalance(value){
    const balanceElement = document.getElementById('balance');
    balanceElement.innerText = value;
}


function showOnly(id){
    const addMoney = document.getElementById('add-money');
    const cashOut = document.getElementById('cashout');
    const history = document.getElementById('history');
    const transfer = document.getElementById('transfer');
    const payBill = document.getElementById('pay-bill');
    const getBonus = document.getElementById('get-bonus');

    addMoney.classList.add("hidden");
    cashOut.classList.add("hidden");
    history.classList.add("hidden");
    transfer.classList.add("hidden");
    payBill.classList.add("hidden");
    getBonus.classList.add("hidden");

    const selected = document.getElementById(id);
    selected.classList.remove("hidden");
}