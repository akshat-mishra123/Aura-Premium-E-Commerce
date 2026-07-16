document.addEventListener('DOMContentLoaded', () => {
  // Mock Product Database with rich attributes
  const products = [
    {
      id: 1,
      name: "AuraSound Max Headphones",
      description: "Next-generation active noise-cancelling wireless headphones with immersive 3D spatial audio.",
      price: 299.99,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80",
      category: "electronics",
      rating: 5,
      reviewsCount: 124,
      tag: "Best Seller"
    },
    {
      id: 2,
      name: "Vortex Smartwatch Series 5",
      description: "Always-on Retina display, advanced fitness metrics, heart rate tracking, and 50m water resistance.",
      price: 349.99,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=80",
      category: "wearables",
      rating: 4,
      reviewsCount: 89,
      tag: "New"
    },
    {
      id: 3,
      name: "Minimalist Leather Wallet",
      description: "Full-grain vegetable-tanned leather wallet with RFID blocking and quick-access card ejector.",
      price: 59.99,
      image: "https://images.unsplash.com/photo-1627124765135-56c6b9ef2fc2?w=500&auto=format&fit=crop&q=80",
      category: "accessories",
      rating: 4,
      reviewsCount: 215,
      tag: "Trending"
    },
    {
      id: 4,
      name: "Lumina Mechanical Keyboard",
      description: "Ultra-responsive hot-swappable switches, customizable RGB backlighting, and solid aluminum frame.",
      price: 129.99,
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=80",
      category: "electronics",
      rating: 5,
      reviewsCount: 56,
      tag: "Hot"
    },
    {
      id: 5,
      name: "Apex Wireless Earbuds",
      description: "True wireless earbuds with touch control, IPX7 waterproof rating, and 30 hours of playtime.",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=80",
      category: "wearables",
      rating: 4,
      reviewsCount: 342,
      tag: "Popular"
    },
    {
      id: 6,
      name: "Nomad Ergonomic Backpack",
      description: "Water-resistant travel pack with dedicated laptop compartment, hidden security pockets, and USB port.",
      price: 119.99,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=80",
      category: "accessories",
      rating: 5,
      reviewsCount: 178,
      tag: "Limited"
    },
    {
      id: 7,
      name: "Solaris Portable Power Bank",
      description: "20,000mAh ultra-fast charging battery pack with built-in solar panels and dual USB-C ports.",
      price: 49.99,
      image: "https://images.unsplash.com/photo-1609592424109-dd9892f1b17c?w=500&auto=format&fit=crop&q=80",
      category: "electronics",
      rating: 4,
      reviewsCount: 64,
      tag: "Essential"
    },
    {
      id: 8,
      name: "Aero MagSafe Phone Stand",
      description: "Sleek anodized aluminum desk stand with dual-axis rotation and magnetic wireless charging alignment.",
      price: 39.99,
      image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&auto=format&fit=crop&q=80",
      category: "accessories",
      rating: 5,
      reviewsCount: 95,
      tag: "Sleek"
    }
  ];

  // Cart state - loaded from localStorage if available
  let cart = JSON.parse(localStorage.getItem('aura_cart')) || [];

  // Filter state
  let activeCategory = 'all';
  let searchQuery = '';
  let activeSort = 'default';

  // DOM Elements
  const productsGrid = document.getElementById("products-grid");
  const productsCount = document.getElementById("products-count");
  const cartBtn = document.getElementById("cart-btn");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartOverlay = document.getElementById("cart-overlay");
  const closeCartBtn = document.getElementById("close-cart-btn");
  const cartItemsContainer = document.getElementById("cart-items-container");
  const cartBadge = document.getElementById("cart-badge");
  const cartSubtotal = document.getElementById("cart-subtotal");
  const cartTotalPrice = document.getElementById("cart-total-price");
  const cartFooter = document.getElementById("cart-footer");
  const checkoutActionBtn = document.getElementById("checkout-action-btn");
  const modalOverlay = document.getElementById("modal-overlay");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const searchInput = document.getElementById("search-input");
  const sortSelect = document.getElementById("sort-select");
  const categoryFilters = document.getElementById("category-filters");
  const toastContainer = document.getElementById("toast-container");

  // Local Storage helper
  function saveCart() {
    localStorage.setItem('aura_cart', JSON.stringify(cart));
  }

  // Toast notifications helper
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Select icon SVG based on type
    const icon = type === 'success' 
      ? `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--success);"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--accent-primary);"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
      
    toast.innerHTML = `
      ${icon}
      <span class="toast-message">${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Trigger slide-in transition
    setTimeout(() => {
      toast.classList.add('show');
    }, 10);
    
    // Slide-out and remove after duration
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.remove();
      }, 350);
    }, 3000);
  }

  // Rating stars generator
  function generateStarsHtml(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars += `<svg class="rating-star" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
      } else {
        stars += `<svg class="rating-star" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
      }
    }
    return stars;
  }

  // Render product catalogue using current active filter states
  function renderProducts() {
    // 1. Filter by category
    let filtered = products.filter(p => {
      if (activeCategory === 'all') return true;
      return p.category === activeCategory;
    });
    
    // 2. Filter by search input (checking name & description)
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q)
      );
    }
    
    // 3. Apply sorting rule
    if (activeSort === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (activeSort === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else {
      // Default / reset sorting sorting by ID
      filtered.sort((a, b) => a.id - b.id);
    }
    
    // Update heading count
    productsCount.textContent = `Showing ${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;
    
    // Empty state handling
    if (filtered.length === 0) {
      productsGrid.innerHTML = `
        <div class="no-products">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="15" y1="9" x2="9" y2="15"/>
            <line x1="9" y1="9" x2="15" y2="15"/>
          </svg>
          <h3>No Products Found</h3>
          <p>We couldn't find anything matching your filters or search keywords.</p>
        </div>
      `;
      return;
    }
    
    // Generate card templates
    productsGrid.innerHTML = filtered.map(product => `
      <div class="product-card">
        <div class="product-image-container">
          ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}
          <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy" />
        </div>
        <div class="product-info">
          <div class="product-rating">
            ${generateStarsHtml(product.rating)}
            <span class="rating-count">(${product.reviewsCount})</span>
          </div>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-desc">${product.description}</p>
          <div class="product-footer">
            <span class="product-price">$${product.price.toFixed(2)}</span>
            <button class="add-cart-btn" data-id="${product.id}">
              Add to Cart
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="8" cy="21" r="1"/>
                <circle cx="19" cy="21" r="1"/>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Add Item to Cart
  function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ id: productId, quantity: 1 });
    }
    
    saveCart();
    renderCart();
    showToast(`Added "${product.name}" to cart!`, 'success');
  }

  // Render Shopping Cart drawer contents
  function renderCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Update navigation cart badge UI
    cartBadge.textContent = totalItems;
    if (totalItems > 0) {
      cartBadge.classList.add('active');
    } else {
      cartBadge.classList.remove('active');
    }
    
    // Empty state handler inside drawer
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="empty-cart-drawer">
          <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="8" cy="21" r="1"/>
            <circle cx="19" cy="21" r="1"/>
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
          </svg>
          <p>Your shopping cart is currently empty.</p>
          <button class="shop-now-btn" id="shop-now-btn">Shop Now</button>
        </div>
      `;
      cartFooter.style.display = 'none';
      
      const shopNowBtn = document.getElementById("shop-now-btn");
      if (shopNowBtn) {
        shopNowBtn.addEventListener('click', closeCart);
      }
      return;
    }
    
    // Show summary footer when active
    cartFooter.style.display = 'block';
    
    // Generate active items templates
    cartItemsContainer.innerHTML = cart.map(item => {
      const product = products.find(p => p.id === item.id);
      if (!product) return '';
      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.name}" class="cart-item-img" />
          <div class="cart-item-details">
            <h4 class="cart-item-name">${product.name}</h4>
            <span class="cart-item-price">$${product.price.toFixed(2)}</span>
          </div>
          <div class="cart-item-actions">
            <div class="qty-selector">
              <button class="qty-btn dec-qty" data-id="${item.id}">-</button>
              <span class="qty-val">${item.quantity}</span>
              <button class="qty-btn inc-qty" data-id="${item.id}">+</button>
            </div>
            <button class="remove-item-btn" data-id="${item.id}" aria-label="Remove item">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 6h18"/>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                <line x1="10" y1="11" x2="10" y2="17"/>
                <line x1="14" y1="11" x2="14" y2="17"/>
              </svg>
            </button>
          </div>
        </div>
      `;
    }).join('');
    
    // Calculate total prices
    const subtotal = cart.reduce((sum, item) => {
      const product = products.find(p => p.id === item.id);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
    
    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    cartTotalPrice.textContent = `$${subtotal.toFixed(2)}`;
  }

  // Open/Close Cart Drawer Animation
  function openCart() {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  // --- EVENT LISTENERS ---

  // 1. Open and Close Cart
  cartBtn.addEventListener('click', openCart);
  closeCartBtn.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  // 2. Add to Cart (using Event Delegation on Products Grid)
  productsGrid.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.add-cart-btn');
    if (addBtn) {
      const productId = parseInt(addBtn.dataset.id);
      addToCart(productId);
    }
  });

  // 3. Cart Adjustments (Quantity increment, decrement, delete using Event Delegation)
  cartItemsContainer.addEventListener('click', (e) => {
    // Increase quantity
    const incBtn = e.target.closest('.inc-qty');
    if (incBtn) {
      const productId = parseInt(incBtn.dataset.id);
      const item = cart.find(i => i.id === productId);
      if (item) {
        item.quantity += 1;
        saveCart();
        renderCart();
      }
      return;
    }
    
    // Decrease quantity
    const decBtn = e.target.closest('.dec-qty');
    if (decBtn) {
      const productId = parseInt(decBtn.dataset.id);
      const item = cart.find(i => i.id === productId);
      if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) {
          cart = cart.filter(i => i.id !== productId);
        }
        saveCart();
        renderCart();
      }
      return;
    }
    
    // Delete item
    const removeBtn = e.target.closest('.remove-item-btn');
    if (removeBtn) {
      const productId = parseInt(removeBtn.dataset.id);
      const product = products.find(p => p.id === productId);
      cart = cart.filter(i => i.id !== productId);
      saveCart();
      renderCart();
      if (product) {
        showToast(`Removed "${product.name}" from cart.`, 'info');
      }
    }
  });

  // 4. Category Filtering
  categoryFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (btn) {
      categoryFilters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      renderProducts();
    }
  });

  // 5. Searching (with input debounce)
  let searchTimeout;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      searchQuery = e.target.value;
      renderProducts();
    }, 250);
  });

  // 6. Sorting Select
  sortSelect.addEventListener('change', (e) => {
    activeSort = e.target.value;
    renderProducts();
  });

  // 7. Checkout Process & Modal Trigger
  checkoutActionBtn.addEventListener('click', () => {
    // Clear shopping cart state
    cart = [];
    saveCart();
    renderCart();
    closeCart();
    
    // Trigger Success Modal
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  // 8. Close Success Modal
  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  
  modalCloseBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  // --- INITIALIZATION ---
  renderProducts();
  renderCart();
});