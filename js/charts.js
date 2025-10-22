/**
 * Charts module for the Walt finance app
 * Handles all data visualization using Chart.js
 */

class Charts {
    // Chart instances
    static charts = {
        monthlyOverview: null,
        dailySpending: null,
        categoryBreakdown: null
    };

    // Chart colors
    static colors = {
        income: 'rgba(46, 204, 113, 0.7)',
        expense: 'rgba(231, 76, 60, 0.7)',
        balance: 'rgba(52, 152, 219, 0.7)',
        background: 'rgba(255, 255, 255, 0.1)',
        grid: 'rgba(0, 0, 0, 0.05)'
    };

    // Initialize charts
    static init() {
        this.setupChartDefaults();
        this.updateCharts();
    }

    // Set up Chart.js defaults
    static setupChartDefaults() {
        // Set global chart defaults
        Chart.defaults.font.family = "'Poppins', sans-serif";
        Chart.defaults.font.size = 12;
        Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(0, 0, 0, 0.7)';
        Chart.defaults.plugins.tooltip.padding = 10;
        Chart.defaults.plugins.tooltip.cornerRadius = 4;
        Chart.defaults.plugins.tooltip.titleFont = { weight: 'bold' };
        Chart.defaults.plugins.legend.position = 'bottom';
        Chart.defaults.plugins.legend.labels.padding = 15;
        Chart.defaults.plugins.legend.labels.usePointStyle = true;
    }

    // Update all charts
    static updateCharts() {
        // Get selected month and year
        const monthSelector = document.getElementById('month-selector');
        const yearSelector = document.getElementById('year-selector');
        
        const selectedMonth = parseInt(monthSelector.value);
        const selectedYear = parseInt(yearSelector.value);
        
        // Update chart titles with selected month and year
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        const monthYearText = `${monthNames[selectedMonth]} ${selectedYear}`;
        
        document.getElementById('monthly-overview-title').textContent = `Monthly Overview - ${monthYearText}`;
        document.getElementById('daily-spending-title').textContent = `Daily Spending - ${monthYearText}`;
        document.getElementById('category-breakdown-title').textContent = `Category Breakdown - ${monthYearText}`;
        
        // Update charts
        this.updateMonthlyOverviewChart(selectedMonth, selectedYear);
        this.updateDailySpendingChart(selectedMonth, selectedYear);
        this.updateCategoryBreakdownChart(selectedMonth, selectedYear);
    }

    // Update monthly overview chart
    static updateMonthlyOverviewChart(month, year) {
        // Get transactions for selected month
        const transactions = Storage.getTransactionsByMonth(month, year);
        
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
        
        // Prepare chart data
        const data = {
            labels: ['Income', 'Expenses', 'Balance'],
            datasets: [{
                data: [totalIncome, totalExpenses, balance],
                backgroundColor: [
                    this.colors.income,
                    this.colors.expense,
                    this.colors.balance
                ],
                borderWidth: 0,
                borderRadius: 4
            }]
        };
        
        // Chart options
        const options = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `$${context.raw.toFixed(2)}`;
                        }
                    }
                }
            }
        };
        
        // Create or update chart
        const ctx = document.getElementById('monthly-overview-chart').getContext('2d');
        
        if (this.charts.monthlyOverview) {
            this.charts.monthlyOverview.data = data;
            this.charts.monthlyOverview.update();
        } else {
            this.charts.monthlyOverview = new Chart(ctx, {
                type: 'bar',
                data: data,
                options: options
            });
        }
    }

    // Update daily spending chart
    static updateDailySpendingChart(month, year) {
        // Get transactions for selected month
        const transactions = Storage.getTransactionsByMonth(month, year);
        
        // Get days in month
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        // Initialize daily spending array
        const dailySpending = Array(daysInMonth).fill(0);
        
        // Calculate daily spending
        transactions.forEach(transaction => {
            if (transaction.type === 'expense') {
                const day = new Date(transaction.date).getDate() - 1; // 0-indexed
                dailySpending[day] += transaction.amount;
            }
        });
        
        // Prepare chart data
        const data = {
            labels: Array.from({ length: daysInMonth }, (_, i) => i + 1), // Day numbers
            datasets: [{
                label: 'Daily Spending',
                data: dailySpending,
                backgroundColor: this.colors.expense,
                borderWidth: 0,
                borderRadius: 4
            }]
        };
        
        // Chart options
        const options = {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    grid: {
                        color: this.colors.grid
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: this.colors.grid
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + value;
                        }
                    }
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        title: function(context) {
                            const dayNum = context[0].label;
                            const date = new Date(year, month, dayNum);
                            return date.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
                        },
                        label: function(context) {
                            return `Spent: $${context.raw.toFixed(2)}`;
                        }
                    }
                }
            }
        };
        
        // Create or update chart
        const ctx = document.getElementById('daily-spending-chart').getContext('2d');
        
        if (this.charts.dailySpending) {
            this.charts.dailySpending.data = data;
            this.charts.dailySpending.options = options;
            this.charts.dailySpending.update();
        } else {
            this.charts.dailySpending = new Chart(ctx, {
                type: 'bar',
                data: data,
                options: options
            });
        }
    }

    // Update category breakdown chart
    static updateCategoryBreakdownChart(month, year) {
        // Get transactions for selected month
        const transactions = Storage.getTransactionsByMonth(month, year);
        const categories = Storage.getCategories();
        
        // Calculate spending by category
        const categorySpending = {};
        const categoryColors = {};
        
        // Initialize categories
        categories.forEach(category => {
            categorySpending[category.id] = 0;
            categoryColors[category.id] = category.color;
        });
        
        // Calculate spending
        transactions.forEach(transaction => {
            if (transaction.type === 'expense' && categorySpending[transaction.categoryId] !== undefined) {
                categorySpending[transaction.categoryId] += transaction.amount;
            }
        });
        
        // Filter out categories with no spending
        const filteredCategories = categories.filter(category => categorySpending[category.id] > 0);
        
        // Prepare chart data
        const data = {
            labels: filteredCategories.map(category => category.name),
            datasets: [{
                data: filteredCategories.map(category => categorySpending[category.id]),
                backgroundColor: filteredCategories.map(category => category.color),
                borderWidth: 0
            }]
        };
        
        // Calculate total spending
        const totalSpending = Object.values(categorySpending).reduce((sum, amount) => sum + amount, 0);
        
        // Chart options
        const options = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const value = context.raw;
                            const percentage = ((value / totalSpending) * 100).toFixed(1);
                            return `$${value.toFixed(2)} (${percentage}%)`;
                        }
                    }
                }
            }
        };
        
        // Create or update chart
        const ctx = document.getElementById('category-breakdown-chart').getContext('2d');
        
        if (this.charts.categoryBreakdown) {
            this.charts.categoryBreakdown.data = data;
            this.charts.categoryBreakdown.options = options;
            this.charts.categoryBreakdown.update();
        } else {
            this.charts.categoryBreakdown = new Chart(ctx, {
                type: 'doughnut',
                data: data,
                options: options
            });
        }
        
        // Update category breakdown table
        this.updateCategoryBreakdownTable(filteredCategories, categorySpending, totalSpending);
    }

    // Update category breakdown table
    static updateCategoryBreakdownTable(categories, categorySpending, totalSpending) {
        const tableBody = document.getElementById('category-breakdown-table').querySelector('tbody');
        tableBody.innerHTML = '';
        
        // Sort categories by spending (descending)
        const sortedCategories = [...categories].sort((a, b) => {
            return categorySpending[b.id] - categorySpending[a.id];
        });
        
        // Create table rows
        sortedCategories.forEach(category => {
            const spending = categorySpending[category.id];
            const percentage = ((spending / totalSpending) * 100).toFixed(1);
            
            const row = document.createElement('tr');
            
            // Category cell
            const categoryCell = document.createElement('td');
            categoryCell.className = 'category-cell';
            
            const colorIndicator = document.createElement('div');
            colorIndicator.className = 'color-indicator';
            colorIndicator.style.backgroundColor = category.color;
            
            const categoryName = document.createElement('span');
            categoryName.textContent = category.name;
            
            categoryCell.appendChild(colorIndicator);
            categoryCell.appendChild(categoryName);
            
            // Amount cell
            const amountCell = document.createElement('td');
            amountCell.className = 'amount-cell';
            amountCell.textContent = `$${spending.toFixed(2)}`;
            
            // Percentage cell
            const percentageCell = document.createElement('td');
            percentageCell.className = 'percentage-cell';
            percentageCell.textContent = `${percentage}%`;
            
            // Add cells to row
            row.appendChild(categoryCell);
            row.appendChild(amountCell);
            row.appendChild(percentageCell);
            
            // Add row to table
            tableBody.appendChild(row);
        });
    }
}