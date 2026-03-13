document.getElementById("transfer-btn").addEventListener("click", function () {
    const userNumber = getValueFromInput("tranfer-user-Number");
    if (userNumber.length != 11) {
        alert('Invalid account number');
        return;
    };

    const transferAmount = getValueFromInput("transfer-amount");
    

    const newBalance = getBalance() - Number(transferAmount);
    if(newBalance < 0){
        alert('Insufficient Amount');
        return;
    }

    const pin = getValueFromInput("transfer-pin");
    if (pin == '1234') {
        alert(`Money ${transferAmount} transferred to ${userNumber}
    at ${new Date()}`);
        setBalance(newBalance);
        // transaction history
        const history = document.getElementById("history-container");
        const newHistory = document.createElement("div");

        newHistory.innerHTML = `<div class="transaction-card p-5 bg-base-100">
            Money ${transferAmount} transferred to ${userNumber}
    at ${new Date()}
            </div>`;
            history.append(newHistory);
    }
    else {
        alert('Invalid Pin');
        return;
    }
});