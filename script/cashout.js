document.getElementById('cashout-btn').addEventListener('click', function(){
    
    const cashoutNumber = getValueFromInput('cashout-Number');
    if(cashoutNumber.length != 11){
        alert('Invalid Agent Number')
        return;
    }

    const cashoutAmount = getValueFromInput('cashout-amount');
    
    const currentBalance = getBalance();

    const newBalance = currentBalance - Number(cashoutAmount);
    if(newBalance < 0){
        alert('Insufficient Amount');
        return;
    }
    
    const pin = getValueFromInput('cashout-pin');
    if(pin === '1234'){
        alert('Cash Out Successful');
        setBalance(newBalance);


        const history = document.getElementById("history-container");
        const newHistory = document.createElement("div");

        newHistory.innerHTML = `<div class="transaction-card p-5 bg-base-100">
            Cashout Successfully ${cashoutAmount} from ${cashoutNumber}
    at ${new Date()}
            </div>`;
            history.append(newHistory);
    }
    else{
        alert('Invalid Pin');
        return
    }
});







// document.getElementById('cashout-btn').addEventListener('click', function(){
//     const cashoutNumberInput = document.getElementById('cashout-Number');
//     const cashoutNumber = cashoutNumberInput.value;
//     if(cashoutNumber.length != 11){
//         alert('Invalid Agent Number')
//         return;
//     }


//     const cashoutAmountInput = document.getElementById('cashout-amount');
//     const cashoutAmount = cashoutAmountInput.value;
    
//     const balanceElement = document.getElementById('balance');
//     const balance = balanceElement.innerText;

//     const newBalance = Number(balance) - Number(cashoutAmount);
//     if(newBalance < 0){
//         alert('Insufficient Amount');
//         return;
//     }

//     const pinInput = document.getElementById('cashout-pin');
//     const pin = pinInput.value;
//     if(pin === '1234'){
//         alert('Cash Out Successful');
//         balanceElement.innerText = newBalance;
//     }
//     else{
//         alert('Invalid Pin');
//         return
//     }


// })