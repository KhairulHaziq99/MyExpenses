// IMPORT MODULES

import { loadTransactions } from "./storage.js";

import {
    addTransaction,
    deleteTransaction,
    editTransaction
} from "./transaction.js";

import { updateDashboard } from "./dashboard.js";


// LOAD EXISTING TRANSACTIONS

let transactions = loadTransactions();

// TRACK WHICH TRANSACTION IS BEING EDITED
let editingTransactionId = null;


// OPEN TRANSACTION FORM

function openTransactionForm() {

    const form = document.getElementById("transactionForm");

    if (form.style.display === "block") {

        closeTransactionForm();

    } else {

        editingTransactionId = null;

        document.getElementById("addTransactionForm").reset();

        document.getElementById("date").value =
            new Date().toLocaleDateString("en-CA");

        form.style.display = "block";

    }
}


// CLOSE TRANSACTION FORM

function closeTransactionForm() {

    document.getElementById("transactionForm").style.display = "none";

    editingTransactionId = null;

    document.getElementById("addTransactionForm").reset();

}


// OPEN EDIT TRANSACTION FORM

function handleEditTransaction(id) {

    const transaction = transactions.find(
        transaction => transaction.id === id
    );

    if (!transaction) {
        alert("Transaction not found.");
        return;
    }

    // REMEMBER TRANSACTION ID
    editingTransactionId = id;

    // FILL FORM WITH EXISTING DATA
    document.getElementById("type").value =
        transaction.type;

    document.getElementById("amount").value =
        transaction.amount;

    document.getElementById("category").value =
        transaction.category;

    document.getElementById("date").value =
        transaction.date;

    document.getElementById("description").value =
        transaction.description || "";

    // OPEN FORM
    document.getElementById("transactionForm").style.display = "block";

    // CHANGE BUTTON TEXT
    const saveButton = document.querySelector(
        '#addTransactionForm button[type="submit"]'
    );

    if (saveButton) {
        saveButton.textContent = "Save Changes";
    }

}


// SAVE NEW OR EDITED TRANSACTION

function saveTransaction(event) {

    event.preventDefault();

    const type = document.getElementById("type").value;

    const amountInput = document.getElementById("amount").value;

    const amount = Number(amountInput);

    const category = document.getElementById("category").value;

    const date = document.getElementById("date").value;

    const description =
        document.getElementById("description").value.trim();


    // VALIDATE INPUT

    if (
        amountInput.trim() === "" ||
        !Number.isFinite(amount) ||
        amount <= 0 ||
        amount > 999999999999 ||
        !date
    ) {

        alert("Please enter a valid amount and date.");

        return;
    }


    const transactionData = {

        type: type,

        amount: Math.round(amount * 100) / 100,

        category: category,

        date: date,

        description: description

    };


    try {

        if (editingTransactionId !== null) {

            // UPDATE EXISTING TRANSACTION

            transactions = editTransaction(
                transactions,
                editingTransactionId,
                transactionData
            );

        } else {

            // ADD NEW TRANSACTION

            const transaction = {

                id: crypto.randomUUID
                    ? crypto.randomUUID()
                    : Date.now().toString() + Math.random(),

                ...transactionData

            };

            transactions = addTransaction(
                transactions,
                transaction
            );

        }

    } catch (error) {

        alert("Unable to save transaction.");

        return;
    }


    // UPDATE DASHBOARD

    refreshDashboard();


    // RESET FORM

    const wasEditing = editingTransactionId !== null;

    closeTransactionForm();

    const saveButton = document.querySelector(
        '#addTransactionForm button[type="submit"]'
    );

    if (saveButton) {
        saveButton.textContent = "Save Transaction";
    }

    alert(
        wasEditing
            ? "Transaction updated successfully!"
            : "Transaction saved successfully!"
    );

}


// DELETE TRANSACTION

function handleDeleteTransaction(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this transaction?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        transactions = deleteTransaction(transactions, id);

    } catch (error) {

        alert("Unable to delete transaction.");

        return;
    }

    refreshDashboard();

}


// REFRESH DASHBOARD

function refreshDashboard() {

    updateDashboard(
        transactions,
        handleDeleteTransaction,
        handleEditTransaction
    );

}


// CONNECT BUTTONS

document.getElementById("addTransactionForm")
    .addEventListener("submit", saveTransaction);


// MAKE FUNCTIONS AVAILABLE TO HTML BUTTONS

window.openTransactionForm = openTransactionForm;

window.closeTransactionForm = closeTransactionForm;


// INITIALIZE APPLICATION

refreshDashboard();