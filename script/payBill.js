document.getElementById('pay-bill-btn').addEventListener('click', function () {
    const billGateway = getValueFromInput('pay-bill-gatway');
    if (billGateway == 'Select Utility') {
        alert('Please, select a payment gateway');
        return;
    }

    const accountNumber = getValueFromInput('pay-bill-number');
    if (accountNumber.length != 11) {
        alert('Invalid account number');
        return
    }


    const amount = getValueFromInput('pay-bill-amount');

    const newBalance = getBalance() - Number(amount);
    if(newBalance < 0){
        alert('Insufficient Amount');
        return;
    }


    const pin = getValueFromInput("pay-bill-pin");
    if (pin == '1234') {
        alert(`Money ${amount} has been paid for ${billGateway}
    at ${new Date()}`);
        setBalance(newBalance);
        // transaction history
        const history = document.getElementById("history-container");
        const newHistory = document.createElement("div");

        newHistory.innerHTML = `<div class="transaction-card p-5 bg-base-100">
            Money ${amount} has been paid for ${billGateway}
    at ${new Date()}
            </div>`;
            history.append(newHistory);
    }
    else {
        alert('Invalid Pin');
        return;
    }

});