/**
 * Storage module for the Walt finance app
 * Handles data persistence using localStorage
 */

class Storage {
    // Keys for localStorage
    static KEYS = {
        TRANSACTIONS: 'walt_transactions',
        CATEGORIES: 'walt_categories',
        BUDGETS: 'walt_budgets',
        THEME: 'walt_theme'
    };

    // Initialize storage with default data if empty
    static init() {
        // Initialize categories
        if (!localStorage.getItem(this.KEYS.CATEGORIES)) {
            localStorage.setItem(this.KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
        }

        // Initialize transactions with sample data if empty
        if (!localStorage.getItem(this.KEYS.TRANSACTIONS)) {
            localStorage.setItem(this.KEYS.TRANSACTIONS, JSON.stringify(SAMPLE_TRANSACTIONS));
        }

        // Initialize budgets with sample data if empty
        if (!localStorage.getItem(this.KEYS.BUDGETS)) {
            localStorage.setItem(this.KEYS.BUDGETS, JSON.stringify(SAMPLE_BUDGETS));
        }
    }

    // Get all transactions
    static getTransactions() {
        const transactions = JSON.parse(localStorage.getItem(this.KEYS.TRANSACTIONS) || '[]');
        return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    // Get transactions for a specific month and year
    static getTransactionsByMonth(month, year) {
        const transactions = this.getTransactions();
        return transactions.filter(transaction => {
            const date = new Date(transaction.date);
            return date.getMonth() === month && date.getFullYear() === year;
        });
    }

    // Add a new transaction
    static addTransaction(transaction) {
        const transactions = this.getTransactions();
        transactions.push(transaction);
        localStorage.setItem(this.KEYS.TRANSACTIONS, JSON.stringify(transactions));
    }

    // Update an existing transaction
    static updateTransaction(updatedTransaction) {
        const transactions = this.getTransactions();
        const index = transactions.findIndex(t => t.id === updatedTransaction.id);
        
        if (index !== -1) {
            transactions[index] = updatedTransaction;
            localStorage.setItem(this.KEYS.TRANSACTIONS, JSON.stringify(transactions));
            return true;
        }
        
        return false;
    }

    // Delete a transaction
    static deleteTransaction(id) {
        const transactions = this.getTransactions();
        const filteredTransactions = transactions.filter(t => t.id !== id);
        
        if (filteredTransactions.length !== transactions.length) {
            localStorage.setItem(this.KEYS.TRANSACTIONS, JSON.stringify(filteredTransactions));
            return true;
        }
        
        return false;
    }

    // Get all categories
    static getCategories() {
        return JSON.parse(localStorage.getItem(this.KEYS.CATEGORIES) || '[]');
    }

    // Get a category by ID
    static getCategoryById(id) {
        const categories = this.getCategories();
        return categories.find(category => category.id === id);
    }

    // Add a new category
    static addCategory(category) {
        const categories = this.getCategories();
        categories.push(category);
        localStorage.setItem(this.KEYS.CATEGORIES, JSON.stringify(categories));
    }

    // Update an existing category
    static updateCategory(updatedCategory) {
        const categories = this.getCategories();
        const index = categories.findIndex(c => c.id === updatedCategory.id);
        
        if (index !== -1) {
            categories[index] = updatedCategory;
            localStorage.setItem(this.KEYS.CATEGORIES, JSON.stringify(categories));
            return true;
        }
        
        return false;
    }

    // Delete a category
    static deleteCategory(id) {
        const categories = this.getCategories();
        const filteredCategories = categories.filter(c => c.id !== id);
        
        if (filteredCategories.length !== categories.length) {
            localStorage.setItem(this.KEYS.CATEGORIES, JSON.stringify(filteredCategories));
            
            // Also update transactions that use this category
            const transactions = this.getTransactions();
            const updatedTransactions = transactions.map(t => {
                if (t.categoryId === id) {
                    // Set to first available category or null if none
                    t.categoryId = filteredCategories.length > 0 ? filteredCategories[0].id : null;
                }
                return t;
            });
            
            localStorage.setItem(this.KEYS.TRANSACTIONS, JSON.stringify(updatedTransactions));
            
            // Also delete budgets for this category
            this.deleteBudgetByCategory(id);
            
            return true;
        }
        
        return false;
    }

    // Get all budgets
    static getBudgets() {
        return JSON.parse(localStorage.getItem(this.KEYS.BUDGETS) || '[]');
    }

    // Get budget for a specific category
    static getBudgetByCategory(categoryId) {
        const budgets = this.getBudgets();
        return budgets.find(budget => budget.categoryId === categoryId);
    }

    // Add a new budget
    static addBudget(budget) {
        const budgets = this.getBudgets();
        // Check if budget for this category already exists
        const existingIndex = budgets.findIndex(b => b.categoryId === budget.categoryId);
        
        if (existingIndex !== -1) {
            // Update existing budget
            budgets[existingIndex] = budget;
        } else {
            // Add new budget
            budgets.push(budget);
        }
        
        localStorage.setItem(this.KEYS.BUDGETS, JSON.stringify(budgets));
    }

    // Update an existing budget
    static updateBudget(updatedBudget) {
        const budgets = this.getBudgets();
        const index = budgets.findIndex(b => b.id === updatedBudget.id);
        
        if (index !== -1) {
            budgets[index] = updatedBudget;
            localStorage.setItem(this.KEYS.BUDGETS, JSON.stringify(budgets));
            return true;
        }
        
        return false;
    }

    // Delete a budget
    static deleteBudget(id) {
        const budgets = this.getBudgets();
        const filteredBudgets = budgets.filter(b => b.id !== id);
        
        if (filteredBudgets.length !== budgets.length) {
            localStorage.setItem(this.KEYS.BUDGETS, JSON.stringify(filteredBudgets));
            return true;
        }
        
        return false;
    }

    // Delete budgets for a specific category
    static deleteBudgetByCategory(categoryId) {
        const budgets = this.getBudgets();
        const filteredBudgets = budgets.filter(b => b.categoryId !== categoryId);
        
        if (filteredBudgets.length !== budgets.length) {
            localStorage.setItem(this.KEYS.BUDGETS, JSON.stringify(filteredBudgets));
            return true;
        }
        
        return false;
    }

    // Get theme preference
    static getTheme() {
        return localStorage.getItem(this.KEYS.THEME) || 'light';
    }

    // Set theme preference
    static setTheme(theme) {
        localStorage.setItem(this.KEYS.THEME, theme);
    }

    // Export all data as JSON
    static exportData() {
        const data = {
            transactions: this.getTransactions(),
            categories: this.getCategories(),
            budgets: this.getBudgets()
        };
        
        return JSON.stringify(data);
    }

    // Import data from JSON
    static importData(jsonData) {
        try {
            const data = JSON.parse(jsonData);
            
            if (data.transactions) {
                localStorage.setItem(this.KEYS.TRANSACTIONS, JSON.stringify(data.transactions));
            }
            
            if (data.categories) {
                localStorage.setItem(this.KEYS.CATEGORIES, JSON.stringify(data.categories));
            }
            
            if (data.budgets) {
                localStorage.setItem(this.KEYS.BUDGETS, JSON.stringify(data.budgets));
            }
            
            return true;
        } catch (error) {
            console.error('Error importing data:', error);
            return false;
        }
    }

    // Reset all data
    static resetData() {
        localStorage.removeItem(this.KEYS.TRANSACTIONS);
        localStorage.removeItem(this.KEYS.CATEGORIES);
        localStorage.removeItem(this.KEYS.BUDGETS);
        this.init();
    }
}