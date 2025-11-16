class AdminPanel {
    constructor() {
        this.currentUser = JSON.parse(localStorage.getItem('kenyol_current_user'));
        this.products = JSON.parse(localStorage.getItem('kenyol_products')) || [];
        this.users = JSON.parse(localStorage.getItem('kenyol_users')) || [];
        this.editingProductId = null;

        this.init();
    }

    init() {
        this.checkAuth();
        this.setupEventListeners();
        this.loadDashboard();
        this.loadProducts();
        this.loadUsers();
    }

    checkAuth() {
        if (!this.currentUser || this.currentUser.role !== 'admin') {
            alert('Admin erişimi için giriş yapmalısınız!');
            window.location.href = 'index.html';
            return;
        }
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                if (item.classList.contains('back-to-site')) return;
                
                e.preventDefault();
                this.showSection(item.getAttribute('data-section'));
                
                document.querySelectorAll('.nav-item').forEach(nav => {
                    nav.classList.remove('active');
                });
                item.classList.add('active');
            });
        });

        // Product form
        document.getElementById('productForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveProduct();
        });
    }

    showSection(sectionId) {
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionId).classList.add('active');
    }

    loadDashboard() {
        document.getElementById('totalProducts').textContent = this.products.length;
        document.getElementById('totalUsers').textContent = this.users.length;
    }

    loadProducts() {
        const productsList = document.getElementById('productsList');
        
        if (this.products.length === 0) {
            productsList.innerHTML = '<p>Henüz ürün eklenmemiş</p>';
            return;
        }

        productsList.innerHTML = this.products.map(product => `
            <div class="product-item">
                <div class="product-info">
                    <h4>${product.name}</h4>
                    <p class="product-price">₺${product.price.toLocaleString('tr-TR')}</p>
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="admin.editProduct(${product.id})">
                        Düzenle
                    </button>
                    <button class="btn" onclick="admin.deleteProduct(${product.id})">
                        Sil
                    </button>
                </div>
            </div>
        `).join('');
    }

    loadUsers() {
        const usersList = document.getElementById('usersList');
        
        if (this.users.length === 0) {
            usersList.innerHTML = '<p>Henüz kullanıcı yok</p>';
            return;
        }

        usersList.innerHTML = this.users.map(user => `
            <div class="user-item">
                <strong>${user.email}</strong>
                <span>(${user.role})</span>
            </div>
        `).join('');
    }

    saveProduct() {
        const name = document.getElementById('productName').value;
        const price = parseFloat(document.getElementById('productPrice').value);
        const description = document.getElementById('productDescription').value;
        const image = document.getElementById('productImage').value;

        const product = {
            id: this.editingProductId || Date.now(),
            name,
            price,
            description,
            image,
            category: 'elektronik',
            createdAt: new Date().toISOString()
        };

        if (this.editingProductId) {
            // Update existing product
            const index = this.products.findIndex(p => p.id === this.editingProductId);
            this.products[index] = product;
        } else {
            // Add new product
            this.products.push(product);
        }

        localStorage.setItem('kenyol_products', JSON.stringify(this.products));
        this.loadProducts();
        this.loadDashboard();
        this.resetProductForm();
        
        alert(`Ürün ${this.editingProductId ? 'güncellendi' : 'eklendi'}!`);
    }

    editProduct(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        this.editingProductId = productId;
        
        document.getElementById('productName').value = product.name;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productDescription').value = product.description;
        document.getElementById('productImage').value = product.image;

        this.showSection('products');
    }

    deleteProduct(productId) {
        if (!confirm('Bu ürünü silmek istediğinizden emin misiniz?')) return;

        this.products = this.products.filter(p => p.id !== productId);
        localStorage.setItem('kenyol_products', JSON.stringify(this.products));
        this.loadProducts();
        this.loadDashboard();
        alert('Ürün silindi!');
    }

    resetProductForm() {
        document.getElementById('productForm').reset();
        this.editingProductId = null;
    }
}

// Initialize admin panel
const admin = new AdminPanel();

// Global functions
function logout() {
    localStorage.removeItem('kenyol_current_user');
    window.location.href = 'index.html';
}

window.admin = admin;
window.logout = logout;
window.resetProductForm = () => admin.resetProductForm();