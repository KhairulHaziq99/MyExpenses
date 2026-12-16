// IMPORT MODULES

import { loadTransactions } from "./storage.js";

import {
    addTransaction,
    deleteTransaction
} from "./transaction.js";

import { updateDashboard } from "./dashboard.js";


// LOAD EXISTING TRANSACTIONS

let transactions = loadTransactions();


// OPEN TRANSACTION FORM

function openTransactionForm() {

    const form = document.getElementById("transactionForm");

    if (form.style.display === "block") {

        form.style.display = "none";

    } else {

        form.style.display = "block";

        document.getElementById("date").value =
            new Date().toLocaleDateString("en-CA");

    }

}


// CLOSE TRANSACTION FORM

function closeTransactionForm() {

    document.getElementById("transactionForm").style.display = "none";

}


// SAVE NEW TRANSACTION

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


    // CREATE TRANSACTION OBJECT

    const transaction = {

        id: crypto.randomUUID
            ? crypto.randomUUID()
            : Date.now().toString() + Math.random(),

        type: type,

        amount: Math.round(amount * 100) / 100,

        category: category,

        date: date,

        description: description

    };


    // SAVE TRANSACTION

    try {

        transactions = addTransaction(transactions, transaction);

    } catch (error) {

        alert("Unable to save transaction.");

        return;

    }


    // UPDATE DASHBOARD

    refreshDashboard();


    // RESET FORM

    document.getElementById("addTransactionForm").reset();

    closeTransactionForm();

    alert("Transaction saved successfully!");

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

    updateDashboard(transactions, handleDeleteTransaction);

}


// CONNECT BUTTONS

document.getElementById("addTransactionForm")
    .addEventListener("submit", saveTransaction);


// MAKE FUNCTIONS AVAILABLE TO HTML BUTTONS

window.openTransactionForm = openTransactionForm;

window.closeTransactionForm = closeTransactionForm;


// INITIALIZE APPLICATION

refreshDashboard();