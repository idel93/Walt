/**
 * Main JavaScript file for the Walt finance app
 * Initializes the application and sets up event listeners
 */

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize storage
    Storage.init();
    
    // Initialize UI
    UI.init();
    
    // Initialize Charts
    Charts.init();
    
    // Show dashboard by default
    UI.navigateTo('dashboard');
    
    console.log('Walt finance app initialized successfully');
});