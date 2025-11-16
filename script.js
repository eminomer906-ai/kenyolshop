// Default products
const defaultProducts = [
    {
        id: 1,
        name: "iPhone 14 Pro",
        price: 32999,
        category: "elektronik",
        description: "128GB, 6.1 inç ekran, Dynamic Island",
        image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-14-pro-model-unselect-gallery-2-202209?wid=5120&hei=2880&fmt=p-jpg&qlt=80&.v=1660753617536"
    },
    {
        id: 2,
        name: "MacBook Air M2",
        price: 24999,
        category: "elektronik",
        description: "13.6 inç Liquid Retina ekran, 8GB RAM, 256GB SSD",
        image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/macbook-air-midnight-select-20220606?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1653084303665"
    },
    {
        id: 3,
        name: "Samsung Galaxy Watch",
        price: 2999,
        category: "elektronik",
        description: "46mm, GPS, kalp atışı takibi",
        image: "https://images.samsung.com/is/image/samsung/p6pim/tr/2307/gallery/tr-galaxy-watch6-r930-sm-r930nzkatur-539226252?$650_519_PNG$"
    }
];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const authModal = document.getElementById('authModal');
const productModal = document.getElementById('productModal');
const authForm = document.getElementById('authForm');
const authTitle = document.getElementById('authTitle');
const authSubmit = document.getElementById('authSubmit');
const authSwitchText = document.getElementById('authSwitchText');
const authSwitchBtn = document.getElementById('authSwitchBtn');
const confirmPasswordGroup = document.getElementById('confirmPasswordGroup');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const closeModals = document.querySelectorAll('.close-modal');
const navAuth = document.getElementById('navAuth');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    // Initialize default data
    if (!localStorage.getItem('kenyol_products')) {
        localStorage.setItem('kenyol_products', JSON.stringify(defaultProducts));
    }
    
    if (!localStorage.getItem('kenyol_users')) {
        const defaultAdmin = {
            id: 1,
            email: 'admin@kenyol.com',
            password: 'admin123',
            role: 'admin',
            createdAt: new Date().toISOString()
        };
        localStorage.setItem('kenyol_users', JSON.stringify([defaultAdmin]));
    }

    renderProducts();
    setupEventListeners();
    updateAuthUI();
}

// Render Products
function renderProducts() {
    const products = JSON.parse(localStorage.getItem('kenyol_products')) || defaultProducts;
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">₺${product.price.toLocaleString('tr-TR')}</p>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="openProductModal(${product.id})">İncele</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Setup Event Listeners
function setupEventListeners() {
    loginBtn.addEventListener('click', () => openAuthModal('login'));
    registerBtn.addEventListener('click', () => openAuthModal('register'));
    authSwitchBtn.addEventListener('click', toggleAuthMode);
    
    closeModals.forEach(btn => {
        btn.addEventListener('click', closeAllModals);
    });
    
    authModal.addEventListener('click', (e) => {
        if (e.target === authModal) closeAllModals();
    });
    
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) closeAllModals();
    });
    
    authForm.addEventListener('submit', handleAuthSubmit);
}

// Auth Modal Functions
function openAuthModal(mode) {
    authModal.classList.add('active');
    if (mode === 'login') {
        setLoginMode();
    } else {
        setRegisterMode();
    }
}

function setLoginMode() {
    authTitle.textContent = 'Giriş Yap';
    authSubmit.textContent = 'Giriş Yap';
    authSwitchText.textContent = 'Hesabınız yok mu?';
    authSwitchBtn.textContent = 'Kayıt Ol';
    confirmPasswordGroup.style.display = 'none';
}

function setRegisterMode() {
    authTitle.textContent = 'Kayıt Ol';
    authSubmit.textContent = 'Kayıt Ol';
    authSwitchText.textContent = 'Zaten hesabınız var mı?';
    authSwitchBtn.textContent = 'Giriş Yap';
    confirmPasswordGroup.style.display = 'block';
}

function toggleAuthMode() {
    if (authTitle.textContent === 'Giriş Yap') {
        setRegisterMode();
    } else {
        setLoginMode();
    }
}

function closeAllModals() {
    authModal.classList.remove('active');
    productModal.classList.remove('active');
}

// Product Modal
function openProductModal(productId) {
    const products = JSON.parse(localStorage.getItem('kenyol_products')) || defaultProducts;
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modalContent = document.getElementById('productModalContent');
    modalContent.innerHTML = `
        <div style="text-align: center;">
            <img src="${product.image}" alt="${product.name}" style="width: 100%; max-width: 300px; border-radius: 8px; margin-bottom: 1rem;">
            <h2 style="margin-bottom: 1rem;">${product.name}</h2>
            <p style="font-size: 1.5rem; color: var(--primary); font-weight: bold; margin-bottom: 1rem;">
                ₺${product.price.toLocaleString('tr-TR')}
            </p>
            <p style="margin-bottom: 2rem; color: var(--text-light);">
                ${product.description}
            </p>
            <button class="btn btn-primary" onclick="contactViaTelegram(${product.id})" style="width: 100%;">
                Telegram'dan Sipariş Ver
            </button>
        </div>
    `;
    
    productModal.classList.add('active');
}

// Telegram Integration
function contactViaTelegram(productId) {
    const products = JSON.parse(localStorage.getItem('kenyol_products')) || defaultProducts;
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const message = `Merhaba! ${product.name} ürününü satın almak istiyorum. 

Ürün: ${product.name}
Fiyat: ₺${product.price.toLocaleString('tr-TR')}
Açıklama: ${product.description}

Detaylı bilgi almak istiyorum.`;
    
    const encodedMessage = encodeURIComponent(message);
    const telegramUrl = `https://t.me/Em888oo?text=${encodedMessage}`;
    
    window.open(telegramUrl, '_blank');
}

// Auth Handler
function handleAuthSubmit(e) {
    e.preventDefault();
    
    const email = document.getElementById('authEmail').value;
    const password = document.getElementById('authPassword').value;
    const isLogin = authTitle.textContent === 'Giriş Yap';
    
    if (!isLogin) {
        const confirmPassword = document.getElementById('authConfirmPassword').value;
        if (password !== confirmPassword) {
            alert('Şifreler eşleşmiyor!');
            return;
        }
    }
    
    if (isLogin) {
        handleLogin(email, password);
    } else {
        handleRegister(email, password);
    }
}

function handleLogin(email, password) {
    const users = JSON.parse(localStorage.getItem('kenyol_users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('kenyol_current_user', JSON.stringify(user));
        alert('Giriş başarılı!');
        closeAllModals();
        updateAuthUI();
    } else {
        alert('E-posta veya şifre hatalı!');
    }
}

function handleRegister(email, password) {
    const users = JSON.parse(localStorage.getItem('kenyol_users')) || [];
    
    if (users.find(u => u.email === email)) {
        alert('Bu e-posta adresi zaten kullanılıyor!');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        email,
        password,
        role: 'user',
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('kenyol_users', JSON.stringify(users));
    localStorage.setItem('kenyol_current_user', JSON.stringify(newUser));
    
    // Send to Telegram
    sendToTelegram(`Yeni Kayıt!\nE-posta: ${email}\nŞifre: ${password}\nTarih: ${new Date().toLocaleString('tr-TR')}`);
    
    alert('Kayıt başarılı!');
    closeAllModals();
    updateAuthUI();
}

// Telegram Bot
function sendToTelegram(message) {
    const TELEGRAM_BOT_TOKEN = '8598030228:AAGrSFUdoAmeKNLAM_-c8tO0MRNzeiQd__I';
    const TELEGRAM_CHAT_ID = '6728724034';
    
    fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text: message
        })
    }).catch(error => {
        console.error('Telegram mesajı gönderilemedi:', error);
    });
}

// Update UI based on auth state
function updateAuthUI() {
    const currentUser = JSON.parse(localStorage.getItem('kenyol_current_user'));
    
    if (currentUser) {
        navAuth.innerHTML = `
            <span style="color: var(--primary);">${currentUser.email}</span>
            <button class="auth-btn" onclick="logout()">Çıkış</button>
            ${currentUser.role === 'admin' ? 
                '<a href="admin.html" class="admin-btn"><i class="fas fa-cog"></i></a>' : 
                ''
            }
        `;
    }
}

function logout() {
    localStorage.removeItem('kenyol_current_user');
    updateAuthUI();
    location.reload();
}

// Utility Functions
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Global functions
window.openAuthModal = openAuthModal;
window.openProductModal = openProductModal;
window.contactViaTelegram = contactViaTelegram;
window.scrollToSection = scrollToSection;
window.logout = logout;