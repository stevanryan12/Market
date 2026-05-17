// Data Produk Simulasi
const products = [
    {
        id: 1,
        title: "Mastering UI/UX Design",
        category: "E-Book",
        price: "Rp 150.000",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        title: "Minimalist Dashboard Admin",
        category: "Template UI",
        price: "Rp 250.000",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        title: "Cinematic Lightroom Presets",
        category: "Preset",
        price: "Rp 99.000",
        image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        title: "Web Development Bootcamp",
        category: "E-Course",
        price: "Rp 500.000",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        title: "Startup Pitch Deck",
        category: "Template",
        price: "Rp 120.000",
        image: "https://images.unsplash.com/photo-1557425955-df376b5903c8?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        title: "Social Media Icons Pack",
        category: "Asset",
        price: "Rp 50.000",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=600&q=80"
    }
];

// Elemen DOM
const productGrid = document.getElementById('productGrid');
const cartCount = document.querySelector('.cart-count');
let cartItems = 0;

// Render Produk ke Grid
function renderProducts() {
    productGrid.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <span class="product-category">${product.category}</span>
            <h3 class="product-title">${product.title}</h3>
            <div class="product-price">${product.price}</div>
            <button class="btn-add-cart" onclick="addToCart('${product.title}')">
                <i class="fas fa-cart-plus"></i> Beli
            </button>
        `;
        productGrid.appendChild(card);
    });
}

// Tambah ke Keranjang
function addToCart(productName) {
    cartItems++;
    cartCount.textContent = cartItems;
    
    // Animasi keranjang
    cartCount.style.transform = 'scale(1.5)';
    setTimeout(() => {
        cartCount.style.transform = 'scale(1)';
    }, 200);

    // Tampilkan Notifikasi
    showNotification(`<strong>${productName}</strong><br>Berhasil ditambahkan ke keranjang! 🎉`);
}

// Sistem Notifikasi Pop-up
function showNotification(message) {
    // Hapus notifikasi lama jika ada
    const oldNotif = document.querySelector('.notification');
    if (oldNotif) {
        oldNotif.remove();
    }

    const notif = document.createElement('div');
    notif.className = 'notification';
    notif.innerHTML = `
        <i class="fas fa-check-circle" style="color: var(--primary); font-size: 1.5rem;"></i>
        <div>${message}</div>
    `;
    
    document.body.appendChild(notif);

    // Animasi masuk
    setTimeout(() => {
        notif.classList.add('show');
    }, 10);

    // Hilangkan setelah 3 detik
    setTimeout(() => {
        notif.classList.remove('show');
        setTimeout(() => {
            notif.remove();
        }, 400); // Tunggu animasi selesai
    }, 3000);
}

// Inisialisasi Mula
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});
