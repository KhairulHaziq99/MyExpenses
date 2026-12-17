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


// EDIT TRANSACTION
export function editTransaction(transactions, id, updatedData) {

    const updatedTransactions = transactions.map(transaction => {

        if (transaction.id === id) {

            return {
                ...transaction,
                ...updatedData,
                id: transaction.id
            };

        }

        return transaction;

    });

    saveTransactions(updatedTransactions);

    return updatedTransactions;
}