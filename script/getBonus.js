document.getElementById("bonus-btn").addEventListener("click", function(){
    const bonusCupon = getValueFromInput('bonus-cupon');
    if (bonusCupon == 'Offer500') {
        alert("Congratulation! Bonus Added")
        const bonus = 500;
        const newBalance = getBalance() + Number(bonus);
        setBalance(newBalance);

        const history = document.getElementById("history-container");
        const newHistory = document.createElement("div");

        newHistory.innerHTML = `<div class="transaction-card p-5 bg-base-100">
            Congratulation! Bonus ${bonus} Added
    at ${new Date()}
            </div>`;
            history.append(newHistory);
    }
    else{
        alert("Please, enter a valid coupon");
    };

    

})