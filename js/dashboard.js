// FORMAT MONEY
export function formatMoney(amount) {

    return "RM " + Number(amount).toLocaleString("en-MY", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

}


// UPDATE DASHBOARD
export function updateDashboard(transactions, onDelete) {

    let income = 0;
    let expense = 0;

    transactions.forEach(function(transaction) {

        const amount = Number(transaction.amount);

        if (!Number.isFinite(amount)) {
            return;
        }

        if (transaction.type === "income") {
            income += amount;
        }

        else if (transaction.type === "expense") {
            expense += amount;
        }

    });


    // CALCULATE BALANCE
    const balance = income - expense;


    // UPDATE TOTALS
    document.getElementById("totalBalance").textContent =
        formatMoney(balance);

    document.getElementById("totalIncome").textContent =
        formatMoney(income);

    document.getElementById("totalExpense").textContent =
        formatMoney(expense);


    // DISPLAY TRANSACTIONS
    displayTransactions(transactions, onDelete);

}


// DISPLAY TRANSACTION HISTORY
export function displayTransactions(transactions, onDelete) {

    const transactionList =
        document.getElementById("transactionList");

    transactionList.innerHTML = "";


    // NO TRANSACTIONS
    if (transactions.length === 0) {

        const message = document.createElement("p");

        message.textContent = "No transactions yet.";

        transactionList.appendChild(message);

        return;
    }


    // SORT TRANSACTIONS BY DATE
    const sortedTransactions = [...transactions].sort(
        (a, b) => b.date.localeCompare(a.date)
    );


    // CREATE TRANSACTION ITEMS
    sortedTransactions.forEach(function(transaction) {

        const item = document.createElement("div");
        item.className = "transaction-item";


        // TRANSACTION INFORMATION
        const info = document.createElement("div");
        info.className = "transaction-info";

        const title = document.createElement("strong");
        title.textContent = transaction.category;

        const details = document.createElement("small");

        details.textContent =
            transaction.date +
            (transaction.description
                ? " | " + transaction.description
                : "");

        info.appendChild(title);
        info.appendChild(details);


        // TRANSACTION AMOUNT
        const right = document.createElement("div");
        right.style.textAlign = "right";

        const amount = document.createElement("div");
        amount.className = "transaction-amount";

        amount.classList.add(
            transaction.type === "income" ? "income" : "expense"
        );

        amount.textContent =
            (transaction.type === "income" ? "+" : "-") +
            formatMoney(transaction.amount);


        // DELETE BUTTON
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {

            onDelete(transaction.id);

        });


        // BUILD TRANSACTION ITEM
        right.appendChild(amount);
        right.appendChild(deleteButton);

        item.appendChild(info);
        item.appendChild(right);

        transactionList.appendChild(item);

    });

}