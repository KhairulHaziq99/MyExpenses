import { saveTransactions } from "./storage.js";

// ADD NEW TRANSACTION
export function addTransaction(transactions, transaction) {

    const updatedTransactions = [
        transaction,
        ...transactions
    ];

    saveTransactions(updatedTransactions);

    return updatedTransactions;
}


// DELETE TRANSACTION
export function deleteTransaction(transactions, id) {

    const updatedTransactions = transactions.filter(
        transaction => transaction.id !== id
    );

    saveTransactions(updatedTransactions);

    return updatedTransactions;
}