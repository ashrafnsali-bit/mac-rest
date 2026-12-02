// ============================================================
// MAC rest — منطق التفاعل (القائمة، السلة، الفروع، الحركات)
// ============================================================

(() => {
  'use strict';

  /* ---------------- عناصر DOM ---------------- */
  const menuGrid = document.getElementById('menu-grid');
  const menuFilters = document.getElementById('menu-filters');
  const offersGrid = document.getElementById('offers-grid');
  const branchesGrid = document.getElementById('branches-grid');

  const cartBtn = document.getElementById('cart-btn');
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartOverlay = document.getElementById('cart-overlay');
  const closeCart = document.getElementById('close-cart');
  const cartItems = document.getElementById('cart-items');
  const cartCount = document.getElementById('cart-count');
  const cartTotal = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-btn');
  const emptyCart = cartItems.querySelector('.empty-cart');
  const cartFooter = document.getElementById('cart-footer');

  const header = document.getElementById('header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');

  const yearEl = document.getElementById('year');

  /* ---------------- الحالة ---------------- */
  let cart = []; // { id, name, price, image, qty }

  /* -------------=== تهيئة ===------------- */
  function init() {
    renderYear();
    renderMenu();
    renderFilters();
    renderOffers();
    renderBranches();
    setupHeaderScroll();
    setupMobileNav();
    setupCartEvents();
    setupCheckout();
    setupContactForm();
    setupScrollReveal();
  }

  /* -------------=== السنة في التذييل ===------------- */
  function renderYear() {
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  /* -------------=== عرض الفلاتر ===------------- */
  function renderFilters() {
    const categories = ['الكل', ...new Set(MENU_ITEMS.map(i => i.category))];
    menuFilters.innerHTML = categories.map(cat => `
      <button class="filter-btn${cat === 'الكل' ? ' active' : ''}" data-cat="${cat}">
        ${cat}
      </button>
    `).join('');

    menuFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMenu(btn.dataset.cat);
    });
  }

  /* -------------=== عرض قائمة الطعام ===------------- */
  function renderMenu(category = 'الكل') {
    const filtered = category === 'الكل'
      ? MENU_ITEMS
      : MENU_ITEMS.filter(i => i.category === category);

    menuGrid.innerHTML = filtered.map(item => {
      const inCart = cart.find(c => c.id === item.id);
      const added = !!inCart;
      return `
        <article class="menu-card reveal" data-id="${item.id}">
          <div class="menu-img">
            <img src="${item.image}" alt="${item.name}" loading="lazy"
              onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop'">
            ${item.badge ? `<span class="menu-badge">${item.badge}</span>` : ''}
          </div>
          <div class="menu-info">
            <span class="menu-category">${item.category}</span>
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
          </div>
          <div class="menu-footer">
            <span class="menu-price">${item.price.toFixed(2)} ريال</span>
            <button class="add-btn${added ? ' added' : ''}" data-id="${item.id}" aria-label="أضف ${item.name}">
              ${added ? '✓' : '<i class="fa-solid fa-plus"></i>'}
            </button>
          </div>
        </article>
      `;
    }).join('');

    // أحداث الأزراب بعد الإضافة
    menuGrid.querySelectorAll('.add-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = Number(btn.dataset.id);
        addToCart(id);
      });
    });

    // إعادة تفعيل الحركات
    setupScrollReveal();
  }

  /* -------------=== عرض العروض ===------------- */
  function renderOffers() {
    offersGrid.innerHTML = OFFERS.map(o => `
      <div class="offer-card reveal">
        <img src="${o.image}" alt="${o.title}" loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1526734492513-7e7d8f7c9f7e?q=80&w=800&auto=format&fit=crop'">
        <div class="offer-content">
          <span class="offer-tag">${o.tag}</span>
          <h3>${o.title}</h3>
          <p>${o.desc}</p>
          <a href="#menu" class="btn btn-outline" style="color:var(--white); border-color:var(--white);">اطلب الآن</a>
        </div>
      </div>
    `).join('');
    setupScrollReveal();
  }

  /* -------------=== عرض الفروع ===------------- */
  function renderBranches() {
    branchesGrid.innerHTML = BRANCHES.map(b => `
      <div class="branch-card reveal">
        <div class="branch-head">
          <div class="branch-icon"><i class="fa-solid ${b.icon}"></i></div>
          <div>
            <h3>${b.name}</h3>
            <p>${b.area}</p>
          </div>
        </div>
        <p><i class="fa-solid fa-location-dot" style="margin-right:6px; color:var(--gray); font-size:0.85rem;"></i>${b.address}</p>
        <p><i class="fa-solid fa-phone" style="margin-right:6px; color:var(--gray); font-size:0.85rem;"></i>${b.phone}</p>
        <p><i class="fa-solid fa-clock" style="margin-right:6px; color:var(--gray); font-size:0.85rem;"></i>${b.hours}</p>
        <div class="branch-tag"><i class="fa-solid fa-location-pin"></i> متاح للتوصيل</div>
      </div>
    `).join('');
    setupScrollReveal();
  }

  /* -------------=== إدارة السلة ===------------- */
  function addToCart(id) {
    const item = MENU_ITEMS.find(i => i.id === id);
    if (!item) return;

    const existing = cart.find(c => c.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: item.id, name: item.name, price: item.price, image: item.image, qty: 1 });
    }

    saveCart();
    renderCart();
    showToast(`تم إضافة <strong>${item.name}</strong> إلى سلة طلباتك`);
    updateAddButton(id, true);
  }

  function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    saveCart();
    renderCart();
    updateAddButton(id, false);
  }

  function changeQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
    else {
      saveCart();
      renderCart();
    }
  }

  function saveCart() {
    try { localStorage.setItem('macrest_cart', JSON.stringify(cart)); } catch (e) {}
    try {
      const stored = JSON.parse(localStorage.getItem('macrest_cart') || '[]');
      cart = stored.length ? stored : cart;
    } catch (e) {}
  }

  function loadCart() {
    try {
      const stored = JSON.parse(localStorage.getItem('macrest_cart') || '[]');
      if (Array.isArray(stored)) cart = stored;
    } catch (e) {}
    renderCart();
  }

  function renderCart() {
    const totalQty = cart.reduce((sum, c) => sum + c.qty, 0);
    const totalPrice = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

    cartCount.textContent = totalQty;
    cartCount.classList.toggle('visible', totalQty > 0);
    cartTotal.textContent = totalPrice.toFixed(2) + ' ريال';

    if (cart.length === 0) {
      emptyCart.style.display = 'flex';
      cartFooter.style.display = 'none';
      cartItems.innerHTML = '';
      cartItems.appendChild(emptyCart);
    } else {
      emptyCart.style.display = 'none';
      cartFooter.style.display = 'block';
      cartItems.innerHTML = '';
      cart.innerHTML = '';
      cart.forEach(item => {
        const el = document.createElement('div');
        el.className = 'cart-item reveal';
        el.innerHTML = `
          <img src="${item.image}" alt="${item.name}" loading="lazy"
            onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop'">
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <div class="price">${(item.price * item.qty).toFixed(2)} ريال</div>
          </div>
          <div class="cart-item-controls">
            <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
            <span class="qty">${item.qty}</span>
            <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
            <button class="remove-item" data-id="${item.id}" aria-label="أزل ${item.name}">×</button>
          </div>
        `;
        cartItems.appendChild(el);
      });
      setupCartItemEvents();
      setupScrollReveal();
    }
  }

  function setupCartItemEvents() {
    cartItems.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        changeQty(Number(btn.dataset.id), Number(btn.dataset.delta));
      });
    });
    cartItems.querySelectorAll('.remove-item').forEach(btn => {
      btn.addEventListener('click', () => {
        removeFromCart(Number(btn.dataset.id));
      });
    });
  }

  function updateAddButton(id, added) {
    document.querySelectorAll(`.menu-card[data-id="${id}"] .add-btn`).forEach(btn => {
      btn.classList.toggle('added', added);
      btn.innerHTML = added ? '✓' : '<i class="fa-solid fa-plus"></i>';
    });
  }

  function setupCartEvents() {
    cartBtn.addEventListener('click', () => {
      cartSidebar.classList.add('open');
      cartOverlay.classList.add('visible');
      document.body.style.overflow = 'hidden';
    });

    const closeSidebar = () => {
      cartSidebar.classList.remove('open');
      cartOverlay.classList.remove('visible');
      document.body.style.overflow = '';
    };

    closeCart.addEventListener('click', closeSidebar);
    cartOverlay.addEventListener('click', closeSidebar);
  }

  function setupCheckout() {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        showToast('سلة طلباتك فارغة');
        return;
      }
      alert('شكراً لطلبك! سيتم التواصل معك لتأكيد التوصيل إلى أقرب فرع في جدة.\nالمجموع: ' + cartTotal.textContent);
      cart = [];
      saveCart();
      renderCart();
      const closeSidebar = () => {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('visible');
        document.body.style.overflow = '';
      };
      closeSidebar();
    });
  }

  /* -------------=== إشعار الإضافة ===------------- */
  function showToast(html) {
    toastMsg.innerHTML = html;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }

  /* -------------=== ترويسة متحركة عند التمرير ===------------- */
  function setupHeaderScroll() {
    let lastScroll = window.scrollY;
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY > 50;
      if (scrolled) header.classList.add('scrolled');
      else header.classList.remove('scrolled');

      const currentScroll = window.scrollY;
      if (currentScroll > lastScroll && currentScroll > 100) {
        header.style.transform = 'translateY(-100%)';
      } else {
        header.style.transform = 'translateY(0)';
      }
      lastScroll = currentScroll;
    }, { passive: true });
  }

  /* -------------=== القائمة المحمولة ===------------- */
  function setupMobileNav() {
    navToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      navToggle.classList.toggle('open');
      document.body.style.overflow = open ? 'hidden' : '';
    });

    navMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* -------------=== نموذج الاتصال ===------------- */
  function setupContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      console.log('رسالة جديدة:', Object.fromEntries(data));
      showToast('تم إرسال رسالتنا بنجاح، سنتواصل معك قريباً.');
      form.reset();
    });
  }

  /* -------------=== ظهور العناصر عند التمرير ===------------- */
  function setupScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => observer.observe(el));
  }

  /* -------------=== تشغيل التطبيق ===------------- */
  init();
  loadCart();

})();
