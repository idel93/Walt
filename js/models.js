/**
 * Models for the Walt finance app
 */

// Transaction model
class Transaction {
    constructor(id, type, amount, categoryId, date, description) {
        this.id = id;
        this.type = type; // 'income' or 'expense'
        this.amount = parseFloat(amount);
        this.categoryId = categoryId;
        this.date = date;
        this.description = description;
    }

    static create(type, amount, categoryId, date, description) {
        const id = 'txn_' + Date.now() + Math.floor(Math.random() * 1000);
        return new Transaction(id, type, amount, categoryId, date, description);
    }
}

// Category model
class Category {
    constructor(id, name, color, icon) {
        this.id = id;
        this.name = name;
        this.color = color;
        this.icon = icon;
    }

    static create(name, color, icon) {
        const id = 'cat_' + Date.now() + Math.floor(Math.random() * 1000);
        return new Category(id, name, color, icon);
    }
}

// Budget model
class Budget {
    constructor(id, categoryId, amount) {
        this.id = id;
        this.categoryId = categoryId;
        this.amount = parseFloat(amount);
    }

    static create(categoryId, amount) {
        const id = 'bdg_' + Date.now() + Math.floor(Math.random() * 1000);
        return new Budget(id, categoryId, amount);
    }
}

// Default categories
const DEFAULT_CATEGORIES = [
    {
        id: 'cat_1',
        name: 'Groceries',
        color: '#4cc9f0',
        icon: 'fa-shopping-cart'
    },
    {
        id: 'cat_2',
        name: 'Rent',
        color: '#f72585',
        icon: 'fa-home'
    },
    {
        id: 'cat_3',
        name: 'Utilities',
        color: '#4361ee',
        icon: 'fa-bolt'
    },
    {
        id: 'cat_4',
        name: 'Transportation',
        color: '#3f37c9',
        icon: 'fa-car'
    },
    {
        id: 'cat_5',
        name: 'Entertainment',
        color: '#f8961e',
        icon: 'fa-gamepad'
    },
    {
        id: 'cat_6',
        name: 'Dining Out',
        color: '#f94144',
        icon: 'fa-utensils'
    },
    {
        id: 'cat_7',
        name: 'Salary',
        color: '#90be6d',
        icon: 'fa-money-bill-wave'
    },
    {
        id: 'cat_8',
        name: 'Investments',
        color: '#43aa8b',
        icon: 'fa-hand-holding-usd'
    }
];

// Sample transactions for demonstration
const SAMPLE_TRANSACTIONS = [
    {
        id: 'txn_1',
        type: 'income',
        amount: 3000,
        categoryId: 'cat_7',
        date: new Date().toISOString().split('T')[0],
        description: 'Monthly Salary'
    },
    {
        id: 'txn_2',
        type: 'expense',
        amount: 800,
        categoryId: 'cat_2',
        date: new Date().toISOString().split('T')[0],
        description: 'Apartment Rent'
    },
    {
        id: 'txn_3',
        type: 'expense',
        amount: 120,
        categoryId: 'cat_1',
        date: new Date().toISOString().split('T')[0],
        description: 'Weekly Groceries'
    },
    {
        id: 'txn_4',
        type: 'expense',
        amount: 50,
        categoryId: 'cat_4',
        date: new Date().toISOString().split('T')[0],
        description: 'Gas'
    },
    {
        id: 'txn_5',
        type: 'expense',
        amount: 35,
        categoryId: 'cat_6',
        date: new Date().toISOString().split('T')[0],
        description: 'Dinner with friends'
    },
    {
        id: 'txn_6',
        type: 'income',
        amount: 200,
        categoryId: 'cat_8',
        date: new Date().toISOString().split('T')[0],
        description: 'Dividend Payment'
    }
];

// Sample budgets for demonstration
const SAMPLE_BUDGETS = [
    {
        id: 'bdg_1',
        categoryId: 'cat_1',
        amount: 300
    },
    {
        id: 'bdg_2',
        categoryId: 'cat_2',
        amount: 800
    },
    {
        id: 'bdg_3',
        categoryId: 'cat_4',
        amount: 200
    },
    {
        id: 'bdg_4',
        categoryId: 'cat_5',
        amount: 150
    },
    {
        id: 'bdg_5',
        categoryId: 'cat_6',
        amount: 200
    }
];