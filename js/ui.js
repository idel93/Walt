/**
 * UI module for the Walt finance app
 * Handles all user interface interactions
 */

class UI {
    // DOM elements
    static elements = {
        // Navigation
        navItems: document.querySelectorAll('nav li'),
        pages: document.querySelectorAll('.page'),
        
        // Dashboard elements
        totalIncome: document.getElementById('total-income'),
        totalExpenses: document.getElementById('total-expenses'),
        totalBalance: document.getElementById('total-balance'),
        budgetProgressContainer: document.getElementById('budget-progress-container'),
        recentTransactionsList: document.getElementById('recent-transactions-list'),
        
        // Transactions elements
        allTransactionsList: document.getElementById('all-transactions-list'),
        transactionSearch: document.getElementById('transaction-search'),
        categoryFilter: document.getElementById('category-filter'),
        typeFilter: document.getElementById('type-filter'),
        
        // Transaction modal
        transactionModal: document.getElementById('transaction-modal'),
        transactionForm: document.getElementById('transaction-form'),
        transactionModalTitle: document.getElementById('transaction-modal-title'),
        transactionId: document.getElementById('transaction-id'),
        transactionAmount: document.getElementById('transaction-amount'),
        transactionCategory: document.getElementById('transaction-category'),
        transactionDate: document.getElementById('transaction-date'),
        transactionDescription: document.getElementById('transaction-description'),
        
        // Budget elements
        budgetsList: document.getElementById('budgets-list'),
        
        // Budget modal
        budgetModal: document.getElementById('budget-modal'),
        budgetForm: document.getElementById('budget-form'),
        budgetModalTitle: document.getElementById('budget-modal-title'),
        budgetId: document.getElementById('budget-id'),
        budgetCategory: document.getElementById('budget-category'),
        budgetAmount: document.getElementById('budget-amount'),
        
        // Category elements
        categoriesList: document.getElementById('categories-list'),
        
        // Category modal
        categoryModal: document.getElementById('category-modal'),
        categoryForm: document.getElementById('category-form'),
        categoryModalTitle: document.getElementById('category-modal-title'),
        categoryId: document.getElementById('category-id'),
        categoryName: document.getElementById('category-name'),
        categoryColor: document.getElementById('category-color'),
        categoryIcon: document.getElementById('category-icon'),
        
        // Analytics elements
        monthSelector: document.getElementById('month-selector'),
        yearSelector: document.getElementById('year-selector'),
        
        // Buttons
        addTransactionBtn: document.getElementById('add-transaction-btn'),
        addTransactionBtn2: document.getElementById('add-transaction-btn-2'),
        addBudgetBtn: document.getElementById('add-budget-btn'),
        addCategoryBtn: document.getElementById('add-category-btn'),
        exportDataBtn: document.getElementById('export-data-btn'),
        importDataBtn: document.getElementById('import-data-btn'),
        resetDataBtn: document.getElementById('reset-data-btn'),
        
        // Theme toggle
        themeToggle: document.getElementById('theme-toggle-icon')
    };

    // Initialize UI
    static init() {
        this.setupEventListeners();
        this.loadCategories();
        this.setupDateSelectors();
        this.applyTheme();
        this.renderDashboard();
        this.renderTransactions();
        this.renderBudgets();
        this.renderCategories();
    }

    // Set up event listeners
    static setupEventListeners() {
        // Navigation
        this.elements.navItems.forEach(item => {
            item.addEventListener('click', () => {
                this.navigateTo(item.dataset.page);
            });
        });

        // Add transaction buttons
        this.elements.addTransactionBtn.addEventListener('click', () => {
            this.showTransactionModal();
        });
        
        this.elements.addTransactionBtn2.addEventListener('click', () => {
            this.showTransactionModal();
        });

        // Transaction form
        this.elements.transactionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveTransaction();
        });

        // Cancel transaction button
        document.getElementById('cancel-transaction').addEventListener('click', () => {
            this.hideTransactionModal();
        });

        // Add budget button
        this.elements.addBudgetBtn.addEventListener('click', () => {
            this.showBudgetModal();
        });

        // Budget form
        this.elements.budgetForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveBudget();
        });

        // Cancel budget button
        document.getElementById('cancel-budget').addEventListener('click', () => {
            this.hideBudgetModal();
        });

        // Add category button
        this.elements.addCategoryBtn.addEventListener('click', () => {
            this.showCategoryModal();
        });

        // Category form
        this.elements.categoryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveCategory();
        });

        // Cancel category button
        document.getElementById('cancel-category').addEventListener('click', () => {
            this.hideCategoryModal();
        });

        // Close modal buttons
        document.querySelectorAll('.close-modal').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.modal').forEach(modal => {
                    modal.classList.remove('active');
                });
            });
        });

        // Transaction search and filters
        this.elements.transactionSearch.addEventListener('input', () => {
            this.renderTransactions();
        });

        this.elements.categoryFilter.addEventListener('change', () => {
            this.renderTransactions();
        });

        this.elements.typeFilter.addEventListener('change', () => {
            this.renderTransactions();
        });

        // Analytics date selectors
        this.elements.monthSelector.addEventListener('change', () => {
            this.updateCharts();
        });

        this.elements.yearSelector.addEventListener('change', () => {
            this.updateCharts();
        });

        // Data management
        this.elements.exportDataBtn.addEventListener('click', () => {
            this.exportData();
        });

        this.elements.importDataBtn.addEventListener('click', () => {
            this.importData();
        });

        this.elements.resetDataBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
                Storage.resetData();
                this.init();
                this.showNotification('All data has been reset', 'success');
            }
        });

        // Theme toggle
        this.elements.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });

        // Set default date to today for new transactions
        this.elements.transactionDate.valueAsDate = new Date();
    }

    // Navigate to a page
    static navigateTo(pageId) {
        // Update active nav item
        this.elements.navItems.forEach(item => {
            item.classList.toggle('active', item.dataset.page === pageId);
        });

        // Show active page
        this.elements.pages.forEach(page => {
            page.classList.toggle('active', page.id === pageId);
        });

        // Update charts if navigating to analytics
        if (pageId === 'analytics') {
            this.updateCharts();
        }
    }

    // Load categories into select elements
    static loadCategories() {
        const categories = Storage.getCategories();
        
        // Clear existing options
        this.elements.transactionCategory.innerHTML = '';
        this.elements.budgetCategory.innerHTML = '';
        this.elements.categoryFilter.innerHTML = '<option value="all">All Categories</option>';
        
        // Add categories to selects
        categories.forEach(category => {
            // Transaction category select
            const transactionOption = document.createElement('option');
            transactionOption.value = category.id;
            transactionOption.textContent = category.name;
            this.elements.transactionCategory.appendChild(transactionOption);
            
            // Budget category select
            const budgetOption = document.createElement('option');
            budgetOption.value = category.id;
            budgetOption.textContent = category.name;
            this.elements.budgetCategory.appendChild(budgetOption);
            
            // Category filter select
            const filterOption = document.createElement('option');
            filterOption.value = category.id;
            filterOption.textContent = category.name;
            this.elements.categoryFilter.appendChild(filterOption);
        });
    }

    // Set up date selectors for analytics
    static setupDateSelectors() {
        // Set up year selector
        const currentYear = new Date().getFullYear();
        this.elements.yearSelector.innerHTML = '';
        
        for (let year = currentYear - 5; year <= currentYear + 5; year++) {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year;
            if (year === currentYear) {
                option.selected = true;
            }
            this.elements.yearSelector.appendChild(option);
        }
        
        // Set current month in month selector
        const currentMonth = new Date().getMonth();
        this.elements.monthSelector.value = currentMonth;
    }

    // Apply theme
    static applyTheme() {
        const theme = Storage.getTheme();
        document.body.classList.toggle('dark-theme', theme === 'dark');
        this.elements.themeToggle.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    // Toggle theme
    static toggleTheme() {
        const currentTheme = Storage.getTheme();
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        Storage.setTheme(newTheme);
        this.applyTheme();
    }

    // Render dashboard
    static renderDashboard() {
        const currentDate = new Date();
        const currentMonth = currentDate.getMonth();
        const currentYear = currentDate.getFullYear();
        
        // Get transactions for current month
        const transactions = Storage.getTransactionsByMonth(currentMonth, currentYear);
        
        // Calculate totals
        let totalIncome = 0;
        let totalExpenses = 0;
        
        transactions.forEach(transaction => {
            if (transaction.type === 'income') {
                totalIncome += transaction.amount;
            } else {
                totalExpenses += transaction.amount;
            }
        });
        
        const balance = totalIncome - totalExpenses;
        
        // Update summary cards
        this.elements.totalIncome.textContent = totalIncome.toFixed(2);
        this.elements.totalExpenses.textContent = totalExpenses.toFixed(2);
        this.elements.totalBalance.textContent = balance.toFixed(2);
        
        // Render budget progress
        this.renderBudgetProgress(transactions);
        
        // Render recent transactions
        this.renderRecentTransactions(transactions);
    }

    // Render budget progress
    static renderBudgetProgress(transactions) {
        const budgets = Storage.getBudgets();
        const categories = Storage.getCategories();
        
        // Clear container
        this.elements.budgetProgressContainer.innerHTML = '';
        
        // Calculate spending by category
        const categorySpending = {};
        
        transactions.forEach(transaction => {
            if (transaction.type === 'expense') {
                if (!categorySpending[transaction.categoryId]) {
                    categorySpending[transaction.categoryId] = 0;
                }
                categorySpending[transaction.categoryId] += transaction.amount;
            }
        });
        
        // Create progress bars for each budget
        budgets.forEach(budget => {
            const category = categories.find(c => c.id === budget.categoryId);
            if (!category) return;
            
            const spent = categorySpending[budget.categoryId] || 0;
            const percentage = Math.min((spent / budget.amount) * 100, 100);
            
            // Create budget progress element
            const budgetProgress = document.createElement('div');
            budgetProgress.className = 'budget-progress';
            
            // Create header with category name and amounts
            const header = document.createElement('div');
            header.className = 'budget-progress-header';
            
            const categoryName = document.createElement('div');
            categoryName.textContent = category.name;
            
            const amountInfo = document.createElement('div');
            amountInfo.textContent = `$${spent.toFixed(2)} / $${budget.amount.toFixed(2)}`;
            
            header.appendChild(categoryName);
            header.appendChild(amountInfo);
            
            // Create progress bar
            const progressBar = document.createElement('div');
            progressBar.className = 'budget-progress-bar';
            
            const progressFill = document.createElement('div');
            progressFill.className = 'budget-progress-fill';
            progressFill.style.width = `${percentage}%`;
            progressFill.style.backgroundColor = category.color;
            
            // Add warning/danger classes based on percentage
            if (percentage >= 90) {
                progressFill.classList.add('danger');
            } else if (percentage >= 75) {
                progressFill.classList.add('warning');
            }
            
            progressBar.appendChild(progressFill);
            
            // Assemble and add to container
            budgetProgress.appendChild(header);
            budgetProgress.appendChild(progressBar);
            
            this.elements.budgetProgressContainer.appendChild(budgetProgress);
        });
    }

    // Render recent transactions
    static renderRecentTransactions(transactions) {
        const categories = Storage.getCategories();
        
        // Clear container
        this.elements.recentTransactionsList.innerHTML = '';
        
        // Get 5 most recent transactions
        const recentTransactions = transactions.slice(0, 5);
        
        if (recentTransactions.length === 0) {
            this.elements.recentTransactionsList.innerHTML = '<p class="no-data">No transactions for this month</p>';
            return;
        }
        
        // Create transaction items
        recentTransactions.forEach(transaction => {
            const category = categories.find(c => c.id === transaction.categoryId);
            if (!category) return;
            
            const transactionItem = this.createTransactionItem(transaction, category);
            this.elements.recentTransactionsList.appendChild(transactionItem);
        });
    }

    // Render all transactions
    static renderTransactions() {
        const transactions = Storage.getTransactions();
        const categories = Storage.getCategories();
        
        // Clear container
        this.elements.allTransactionsList.innerHTML = '';
        
        // Get filter values
        const searchTerm = this.elements.transactionSearch.value.toLowerCase();
        const categoryFilter = this.elements.categoryFilter.value;
        const typeFilter = this.elements.typeFilter.value;
        
        // Filter transactions
        const filteredTransactions = transactions.filter(transaction => {
            // Search term filter
            const category = categories.find(c => c.id === transaction.categoryId);
            const matchesSearch = 
                transaction.description.toLowerCase().includes(searchTerm) ||
                (category && category.name.toLowerCase().includes(searchTerm));
            
            // Category filter
            const matchesCategory = categoryFilter === 'all' || transaction.categoryId === categoryFilter;
            
            // Type filter
            const matchesType = typeFilter === 'all' || transaction.type === typeFilter;
            
            return matchesSearch && matchesCategory && matchesType;
        });
        
        if (filteredTransactions.length === 0) {
            this.elements.allTransactionsList.innerHTML = '<p class="no-data">No transactions found</p>';
            return;
        }
        
        // Create transaction items
        filteredTransactions.forEach(transaction => {
            const category = categories.find(c => c.id === transaction.categoryId);
            if (!category) return;
            
            const transactionItem = this.createTransactionItem(transaction, category, true);
            this.elements.allTransactionsList.appendChild(transactionItem);
        });
    }

    // Create transaction item element
    static createTransactionItem(transaction, category, showActions = false) {
        const transactionItem = document.createElement('div');
        transactionItem.className = 'transaction-item';
        transactionItem.dataset.id = transaction.id;
        
        // Transaction info
        const transactionInfo = document.createElement('div');
        transactionInfo.className = 'transaction-info';
        
        // Icon
        const icon = document.createElement('div');
        icon.className = 'transaction-icon';
        icon.style.backgroundColor = category.color;
        icon.innerHTML = `<i class="fas ${category.icon}"></i>`;
        
        // Details
        const details = document.createElement('div');
        details.className = 'transaction-details';
        
        const title = document.createElement('h4');
        title.textContent = transaction.description;
        
        const subtitle = document.createElement('p');
        subtitle.textContent = `${category.name} • ${new Date(transaction.date).toLocaleDateString()}`;
        
        details.appendChild(title);
        details.appendChild(subtitle);
        
        transactionInfo.appendChild(icon);
        transactionInfo.appendChild(details);
        
        // Amount
        const amount = document.createElement('div');
        amount.className = `transaction-amount ${transaction.type}`;
        amount.textContent = transaction.type === 'income' ? `+$${transaction.amount.toFixed(2)}` : `-$${transaction.amount.toFixed(2)}`;
        
        // Actions
        let actions;
        if (showActions) {
            actions = document.createElement('div');
            actions.className = 'transaction-actions';
            
            const editBtn = document.createElement('button');
            editBtn.className = 'action-btn edit';
            editBtn.innerHTML = '<i class="fas fa-edit"></i>';
            editBtn.addEventListener('click', () => {
                this.editTransaction(transaction.id);
            });
            
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'action-btn delete';
            deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
            deleteBtn.addEventListener('click', () => {
                this.deleteTransaction(transaction.id);
            });
            
            actions.appendChild(editBtn);
            actions.appendChild(deleteBtn);
        }
        
        // Assemble
        transactionItem.appendChild(transactionInfo);
        transactionItem.appendChild(amount);
        if (showActions) {
            transactionItem.appendChild(actions);
        }
        
        return transactionItem;
    }

    // Show transaction modal
    static showTransactionModal(transactionId = null) {
        // Reset form
        this.elements.transactionForm.reset();
        this.elements.transactionId.value = '';
        this.elements.transactionDate.valueAsDate = new Date();
        
        if (transactionId) {
            // Edit mode
            const transaction = Storage.getTransactions().find(t => t.id === transactionId);
            if (!transaction) return;
            
            this.elements.transactionModalTitle.textContent = 'Edit Transaction';
            this.elements.transactionId.value = transaction.id;
            
            // Set form values
            document.querySelector(`input[name="type"][value="${transaction.type}"]`).checked = true;
            this.elements.transactionAmount.value = transaction.amount;
            this.elements.transactionCategory.value = transaction.categoryId;
            this.elements.transactionDate.value = transaction.date;
            this.elements.transactionDescription.value = transaction.description;
        } else {
            // Add mode
            this.elements.transactionModalTitle.textContent = 'Add Transaction';
        }
        
        // Show modal
        this.elements.transactionModal.classList.add('active');
    }

    // Hide transaction modal
    static hideTransactionModal() {
        this.elements.transactionModal.classList.remove('active');
    }

    // Save transaction
    static saveTransaction() {
        // Get form values
        const id = this.elements.transactionId.value;
        const type = document.querySelector('input[name="type"]:checked').value;
        const amount = parseFloat(this.elements.transactionAmount.value);
        const categoryId = this.elements.transactionCategory.value;
        const date = this.elements.transactionDate.value;
        const description = this.elements.transactionDescription.value;
        
        if (id) {
            // Update existing transaction
            const updatedTransaction = {
                id,
                type,
                amount,
                categoryId,
                date,
                description
            };
            
            Storage.updateTransaction(updatedTransaction);
            this.showNotification('Transaction updated successfully', 'success');
        } else {
            // Create new transaction
            const newTransaction = Transaction.create(type, amount, categoryId, date, description);
            Storage.addTransaction(newTransaction);
            this.showNotification('Transaction added successfully', 'success');
        }
        
        // Hide modal and refresh UI
        this.hideTransactionModal();
        this.renderDashboard();
        this.renderTransactions();
        this.updateCharts();
    }

    // Edit transaction
    static editTransaction(id) {
        this.showTransactionModal(id);
    }

    // Delete transaction
    static deleteTransaction(id) {
        if (confirm('Are you sure you want to delete this transaction?')) {
            Storage.deleteTransaction(id);
            this.showNotification('Transaction deleted successfully', 'success');
            this.renderDashboard();
            this.renderTransactions();
            this.updateCharts();
        }
    }

    // Render budgets
    static renderBudgets() {
        const budgets = Storage.getBudgets();
        const categories = Storage.getCategories();
        
        // Clear container
        this.elements.budgetsList.innerHTML = '';
        
        if (budgets.length === 0) {
            this.elements.budgetsList.innerHTML = '<p class="no-data">No budgets set</p>';
            return;
        }
        
        // Get current month transactions
        const currentDate = new Date();
        const currentMonth = currentDate.getMonth();
        const currentYear = currentDate.getFullYear();
        const transactions = Storage.getTransactionsByMonth(currentMonth, currentYear);
        
        // Calculate spending by category
        const categorySpending = {};
        
        transactions.forEach(transaction => {
            if (transaction.type === 'expense') {
                if (!categorySpending[transaction.categoryId]) {
                    categorySpending[transaction.categoryId] = 0;
                }
                categorySpending[transaction.categoryId] += transaction.amount;
            }
        });
        
        // Create budget cards
        budgets.forEach(budget => {
            const category = categories.find(c => c.id === budget.categoryId);
            if (!category) return;
            
            const spent = categorySpending[budget.categoryId] || 0;
            const percentage = Math.min((spent / budget.amount) * 100, 100);
            const remaining = Math.max(budget.amount - spent, 0);
            
            // Create budget card
            const budgetCard = document.createElement('div');
            budgetCard.className = 'budget-card';
            budgetCard.dataset.id = budget.id;
            
            // Card header
            const header = document.createElement('div');
            header.className = 'budget-card-header';
            
            const title = document.createElement('div');
            title.className = 'budget-card-title';
            
            const icon = document.createElement('div');
            icon.className = 'budget-card-icon';
            icon.style.backgroundColor = category.color;
            icon.innerHTML = `<i class="fas ${category.icon}"></i>`;
            
            const name = document.createElement('h4');
            name.textContent = category.name;
            
            title.appendChild(icon);
            title.appendChild(name);
            
            const actions = document.createElement('div');
            actions.className = 'budget-card-actions';
            
            const editBtn = document.createElement('button');
            editBtn.className = 'action-btn edit';
            editBtn.innerHTML = '<i class="fas fa-edit"></i>';
            editBtn.addEventListener('click', () => {
                this.editBudget(budget.id);
            });
            
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'action-btn delete';
            deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
            deleteBtn.addEventListener('click', () => {
                this.deleteBudget(budget.id);
            });
            
            actions.appendChild(editBtn);
            actions.appendChild(deleteBtn);
            
            header.appendChild(title);
            header.appendChild(actions);
            
            // Card amount
            const amountInfo = document.createElement('div');
            amountInfo.className = 'budget-card-amount';
            
            const spentAmount = document.createElement('div');
            spentAmount.textContent = `Spent: $${spent.toFixed(2)}`;
            
            const budgetAmount = document.createElement('div');
            budgetAmount.textContent = `Budget: $${budget.amount.toFixed(2)}`;
            
            amountInfo.appendChild(spentAmount);
            amountInfo.appendChild(budgetAmount);
            
            // Progress bar
            const progressBar = document.createElement('div');
            progressBar.className = 'budget-progress-bar';
            
            const progressFill = document.createElement('div');
            progressFill.className = 'budget-progress-fill';
            progressFill.style.width = `${percentage}%`;
            progressFill.style.backgroundColor = category.color;
            
            // Add warning/danger classes based on percentage
            if (percentage >= 90) {
                progressFill.classList.add('danger');
            } else if (percentage >= 75) {
                progressFill.classList.add('warning');
            }
            
            progressBar.appendChild(progressFill);
            
            // Remaining amount
            const remainingAmount = document.createElement('div');
            remainingAmount.className = 'budget-card-remaining';
            remainingAmount.textContent = `Remaining: $${remaining.toFixed(2)}`;
            
            // Assemble and add to container
            budgetCard.appendChild(header);
            budgetCard.appendChild(amountInfo);
            budgetCard.appendChild(progressBar);
            budgetCard.appendChild(remainingAmount);
            
            this.elements.budgetsList.appendChild(budgetCard);
        });
    }

    // Show budget modal
    static showBudgetModal(budgetId = null) {
        // Reset form
        this.elements.budgetForm.reset();
        this.elements.budgetId.value = '';
        
        if (budgetId) {
            // Edit mode
            const budget = Storage.getBudgets().find(b => b.id === budgetId);
            if (!budget) return;
            
            this.elements.budgetModalTitle.textContent = 'Edit Budget';
            this.elements.budgetId.value = budget.id;
            
            // Set form values
            this.elements.budgetCategory.value = budget.categoryId;
            this.elements.budgetAmount.value = budget.amount;
        } else {
            // Add mode
            this.elements.budgetModalTitle.textContent = 'Add Budget';
        }
        
        // Show modal
        this.elements.budgetModal.classList.add('active');
    }

    // Hide budget modal
    static hideBudgetModal() {
        this.elements.budgetModal.classList.remove('active');
    }

    // Save budget
    static saveBudget() {
        // Get form values
        const id = this.elements.budgetId.value;
        const categoryId = this.elements.budgetCategory.value;
        const amount = parseFloat(this.elements.budgetAmount.value);
        
        if (id) {
            // Update existing budget
            const updatedBudget = {
                id,
                categoryId,
                amount
            };
            
            Storage.updateBudget(updatedBudget);
            this.showNotification('Budget updated successfully', 'success');
        } else {
            // Create new budget
            const newBudget = Budget.create(categoryId, amount);
            Storage.addBudget(newBudget);
            this.showNotification('Budget added successfully', 'success');
        }
        
        // Hide modal and refresh UI
        this.hideBudgetModal();
        this.renderDashboard();
        this.renderBudgets();
    }

    // Edit budget
    static editBudget(id) {
        this.showBudgetModal(id);
    }

    // Delete budget
    static deleteBudget(id) {
        if (confirm('Are you sure you want to delete this budget?')) {
            Storage.deleteBudget(id);
            this.showNotification('Budget deleted successfully', 'success');
            this.renderDashboard();
            this.renderBudgets();
        }
    }

    // Render categories
    static renderCategories() {
        const categories = Storage.getCategories();
        
        // Clear container
        this.elements.categoriesList.innerHTML = '';
        
        // Create category items
        categories.forEach(category => {
            const categoryItem = document.createElement('div');
            categoryItem.className = 'category-item';
            categoryItem.dataset.id = category.id;
            
            const colorIndicator = document.createElement('div');
            colorIndicator.className = 'category-color';
            colorIndicator.style.backgroundColor = category.color;
            
            const icon = document.createElement('i');
            icon.className = `fas ${category.icon}`;
            icon.style.color = category.color;
            
            const name = document.createElement('div');
            name.className = 'category-name';
            name.textContent = category.name;
            
            const actions = document.createElement('div');
            actions.className = 'category-actions';
            
            const editBtn = document.createElement('button');
            editBtn.className = 'action-btn edit';
            editBtn.innerHTML = '<i class="fas fa-edit"></i>';
            editBtn.addEventListener('click', () => {
                this.editCategory(category.id);
            });
            
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'action-btn delete';
            deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
            deleteBtn.addEventListener('click', () => {
                this.deleteCategory(category.id);
            });
            
            actions.appendChild(editBtn);
            actions.appendChild(deleteBtn);
            
            categoryItem.appendChild(colorIndicator);
            categoryItem.appendChild(icon);
            categoryItem.appendChild(name);
            categoryItem.appendChild(actions);
            
            this.elements.categoriesList.appendChild(categoryItem);
        });
    }

    // Show category modal
    static showCategoryModal(categoryId = null) {
        // Reset form
        this.elements.categoryForm.reset();
        this.elements.categoryId.value = '';
        
        if (categoryId) {
            // Edit mode
            const category = Storage.getCategories().find(c => c.id === categoryId);
            if (!category) return;
            
            this.elements.categoryModalTitle.textContent = 'Edit Category';
            this.elements.categoryId.value = category.id;
            
            // Set form values
            this.elements.categoryName.value = category.name;
            this.elements.categoryColor.value = category.color;
            this.elements.categoryIcon.value = category.icon;
        } else {
            // Add mode
            this.elements.categoryModalTitle.textContent = 'Add Category';
            
            // Set default color
            this.elements.categoryColor.value = '#' + Math.floor(Math.random() * 16777215).toString(16);
        }
        
        // Show modal
        this.elements.categoryModal.classList.add('active');
    }

    // Hide category modal
    static hideCategoryModal() {
        this.elements.categoryModal.classList.remove('active');
    }

    // Save category
    static saveCategory() {
        // Get form values
        const id = this.elements.categoryId.value;
        const name = this.elements.categoryName.value;
        const color = this.elements.categoryColor.value;
        const icon = this.elements.categoryIcon.value;
        
        if (id) {
            // Update existing category
            const updatedCategory = {
                id,
                name,
                color,
                icon
            };
            
            Storage.updateCategory(updatedCategory);
            this.showNotification('Category updated successfully', 'success');
        } else {
            // Create new category
            const newCategory = Category.create(name, color, icon);
            Storage.addCategory(newCategory);
            this.showNotification('Category added successfully', 'success');
        }
        
        // Hide modal and refresh UI
        this.hideCategoryModal();
        this.loadCategories();
        this.renderDashboard();
        this.renderTransactions();
        this.renderBudgets();
        this.renderCategories();
        this.updateCharts();
    }

    // Edit category
    static editCategory(id) {
        this.showCategoryModal(id);
    }

    // Delete category
    static deleteCategory(id) {
        if (confirm('Are you sure you want to delete this category? All transactions in this category will be reassigned.')) {
            Storage.deleteCategory(id);
            this.showNotification('Category deleted successfully', 'success');
            this.loadCategories();
            this.renderDashboard();
            this.renderTransactions();
            this.renderBudgets();
            this.renderCategories();
            this.updateCharts();
        }
    }

    // Export data
    static exportData() {
        const data = Storage.exportData();
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `walt_data_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showNotification('Data exported successfully', 'success');
    }

    // Import data
    static importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            
            const reader = new FileReader();
            reader.onload = (event) => {
                const result = Storage.importData(event.target.result);
                
                if (result) {
                    this.showNotification('Data imported successfully', 'success');
                    this.init();
                } else {
                    this.showNotification('Error importing data', 'error');
                }
            };
            
            reader.readAsText(file);
        });
        
        input.click();
    }

    // Show notification
    static showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Add to body
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Update charts
    static updateCharts() {
        // This will be implemented in charts.js
        if (typeof Charts !== 'undefined') {
            Charts.updateCharts();
        }
    }
}