document.getElementById('add-money-btn').addEventListener('click', function () {
    const bankAccount = getValueFromInput('add-money-bank');
    if (bankAccount == 'Select bank') {
        alert('Please, select a bank');
        return;
    }

    const accountNumber = getValueFromInput('add-money-bank-number');
    if (accountNumber.length != 11) {
        alert('Invalid account number');
        return
    }


    const amount = getValueFromInput('add-money-amount');

    const newBalance = getBalance() + Number(amount);


    const pin = getValueFromInput("add-money-pin");
    if (pin == '1234') {
        alert(`Money ${amount} added successfully from ${bankAccount}
    at ${new Date()}`);
        setBalance(newBalance);
        // transaction history
        const history = document.getElementById("history-container");
        const newHistory = document.createElement("div");

        newHistory.innerHTML = `<div class="transaction-card p-5 bg-base-100">
            Money ${amount} added to ${accountNumber} successfully from ${bankAccount}
    at ${new Date()}
            </div>`;
            history.append(newHistory);
    }
    else {
        alert('Invalid Pin');
        return;
    }

});