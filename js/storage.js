// STORAGE KEY
const STORAGE_KEY = "myExpensesTransactions";

// LOAD TRANSACTIONS
export function loadTransactions() {

    try {
        const data = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        return Array.isArray(data) ? data : [];

    } catch (error) {
        console.error("Error loading transactions:", error);
        return [];
    }
}

// SAVE TRANSACTIONS
export function saveTransactions(transactions) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(transactions)
    );

}