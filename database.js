// Database simulation using localStorage
class Database {
    constructor() {
        this.init();
    }
    
    init() {
        // Initialize default data if not exists
        if (!localStorage.getItem('kenyol_products')) {
            localStorage.setItem('kenyol_products', JSON.stringify([]));
        }
        
        if (!localStorage.getItem('kenyol_users')) {
            localStorage.setItem('kenyol_users', JSON.stringify([]));
        }
        
        if (!localStorage.getItem('kenyol_orders')) {
            localStorage.setItem('kenyol_orders', JSON.stringify([]));
        }
        
        if (!localStorage.getItem('kenyol_activities')) {
            localStorage.setItem('kenyol_activities', JSON.stringify([]));
        }
        
        if (!localStorage.getItem('kenyol_settings')) {
            localStorage.setItem('kenyol_settings', JSON.stringify({
                siteName: 'Kenyol',
                siteDescription: 'En kaliteli ürünler, en uygun fiyatlarla',
                telegramBot: '@Em888oo'
            }));
        }
    }
    
    // Products
    getProducts() {
        return JSON.parse(localStorage.getItem('kenyol_products')) || [];
    }
    
    saveProducts(products) {
        localStorage.setItem('kenyol_products', JSON.stringify(products));
        // Sync with main site
        localStorage.setItem('products', JSON.stringify(products));
    }
    
    // Users
    getUsers() {
        return JSON.parse(localStorage.getItem('kenyol_users')) || [];
    }
    
    saveUsers(users) {
        localStorage.setItem('kenyol_users', JSON.stringify(users));
    }
    
    // Orders
    getOrders() {
        return JSON.parse(localStorage.getItem('kenyol_orders')) || [];
    }
    
    saveOrders(orders) {
        localStorage.setItem('kenyol_orders', JSON.stringify(orders));
    }
    
    // Activities
    getActivities() {
        return JSON.parse(localStorage.getItem('kenyol_activities')) || [];
    }
    
    saveActivities(activities) {
        localStorage.setItem('kenyol_activities', JSON.stringify(activities));
    }
    
    // Settings
    getSettings() {
        return JSON.parse(localStorage.getItem('kenyol_settings')) || {};
    }
    
    saveSettings(settings) {
        localStorage.setItem('kenyol_settings', JSON.stringify(settings));
    }
    
    // Add new activity
    addActivity(action, type = 'system', user = null) {
        const activities = this.getActivities();
        const activity = {
            id: Date.now(),
            action,
            type,
            user,
            timestamp: new Date().toISOString()
        };
        
        activities.push(activity);
        
        // Keep only last 50 activities
        if (activities.length > 50) {
            activities.splice(0, activities.length - 50);
        }
        
        this.saveActivities(activities);
        return activity;
    }
}

// Initialize database
const db = new Database();

// Make database available globally
window.db = db;