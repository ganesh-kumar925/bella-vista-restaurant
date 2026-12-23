/**
 * Bella Vista - Shopping Cart Module
 * Handles cart state, LocalStorage persistence, quantity controls,
 * subtotal/tax/total calculations, and drawer accessibility.
 */

const CART_STORAGE_KEY = "bella_vista_cart";
const DEMO_TAX_RATE = 0.05;

let cartState = [];

/**
 * Load cart items from LocalStorage.
 */
function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    cartState = raw ? JSON.parse(raw) : [];
  } catch {
    cartState = [];
  }
}

/**
 * Save cart items to LocalStorage.
 */
function saveCartToStorage() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartState));
}

/**
 * Add an item to the shopping cart by ID.
 * @param {string} itemId
 */
function addToCart(itemId) {
  const menuItem = (window.MENU_ITEMS || []).find((item) => item.id === itemId);
  if (!menuItem) return;

  const existing = cartState.find((entry) => entry.id === itemId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cartState.push({
      id: menuItem.id,
      name: menuItem.name,
      price: menuItem.price,
      image: menuItem.image,
      quantity: 1
    });
  }

  saveCartToStorage();
  renderCart();

  if (typeof window.showToast === "function") {
    window.showToast(`Added ${menuItem.name} to your cart`);
  }
}

/**
 * Update quantity of a cart item (+1 or -1). Removes if quantity reaches 0.
 * @param {string} itemId
 * @param {number} delta
 */
function updateCartQuantity(itemId, delta) {
  const index = cartState.findIndex((entry) => entry.id === itemId);
  if (index === -1) return;

  cartState[index].quantity += delta;
  if (cartState[index].quantity <= 0) {
    cartState.splice(index, 1);
  }

  saveCartToStorage();
  renderCart();
}

/**
 * Remove an item completely from the cart.
 * @param {string} itemId
 */
function removeFromCart(itemId) {
  cartState = cartState.filter((entry) => entry.id !== itemId);
  saveCartToStorage();
  renderCart();
}

/**
 * Clear all items from the cart.
 */
function clearCart() {
  cartState = [];
  saveCartToStorage();
  renderCart();
}

/**
 * Render cart items, counters, subtotal, tax, and total amount.
 */
function renderCart() {
  const container = document.getElementById("cart-items-container");
  const footer = document.getElementById("cart-footer");
  const countBadge = document.getElementById("cart-count");
  const subtotalEl = document.getElementById("cart-subtotal");
  const taxEl = document.getElementById("cart-tax");
  const totalEl = document.getElementById("cart-total");

  if (!container || !footer || !countBadge) return;

  const totalItems = cartState.reduce((sum, item) => sum + item.quantity, 0);
  countBadge.textContent = String(totalItems);

  if (cartState.length === 0) {
    footer.classList.add("hidden");
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>
        <h3>Your cart is empty</h3>
        <p>Explore our Italian kitchen and add dishes to begin your order.</p>
      </div>
    `;
    return;
  }

  footer.classList.remove("hidden");

  const format = window.formatINR || ((n) => `\u20B9${n}`);
  container.innerHTML = cartState
    .map(
      (item) => `
      <div class="cart-item" data-cart-item-id="${item.id}">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h3>${item.name}</h3>
          <p class="cart-item-price">${format(item.price)} &times; ${item.quantity}</p>
          <div class="qty-controls">
            <button
              type="button"
              class="qty-btn"
              data-qty-action="decrease"
              data-id="${item.id}"
              aria-label="Decrease quantity of ${item.name}"
            >&minus;</button>
            <span aria-live="polite">${item.quantity}</span>
            <button
              type="button"
              class="qty-btn"
              data-qty-action="increase"
              data-id="${item.id}"
              aria-label="Increase quantity of ${item.name}"
            >+</button>
          </div>
        </div>
        <button
          type="button"
          class="cart-remove-btn"
          data-remove-id="${item.id}"
          aria-label="Remove ${item.name} from cart"
        >
          <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
        </button>
      </div>
    `
    )
    .join("");

  const subtotal = cartState.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * DEMO_TAX_RATE);
  const total = subtotal + tax;

  if (subtotalEl) subtotalEl.textContent = format(subtotal);
  if (taxEl) taxEl.textContent = format(tax);
  if (totalEl) totalEl.textContent = format(total);
}

/**
 * Open or close the shopping cart drawer.
 * @param {boolean} shouldOpen
 */
function toggleCartDrawer(shouldOpen) {
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("cart-backdrop");
  const triggerBtn = document.getElementById("cart-toggle-btn");
  if (!drawer || !backdrop) return;

  drawer.classList.toggle("open", shouldOpen);
  backdrop.classList.toggle("hidden", !shouldOpen);
  drawer.setAttribute("aria-hidden", String(!shouldOpen));
  if (triggerBtn) triggerBtn.setAttribute("aria-expanded", String(shouldOpen));
  document.body.style.overflow = shouldOpen ? "hidden" : "";
}

/**
 * Initialize cart state, drawer events, and Chef's Special order button.
 */
function initCartModule() {
  loadCartFromStorage();
  renderCart();

  const toggleBtn = document.getElementById("cart-toggle-btn");
  const closeBtn = document.getElementById("cart-close-btn");
  const backdrop = document.getElementById("cart-backdrop");
  const clearBtn = document.getElementById("cart-clear-btn");
  const checkoutBtn = document.getElementById("cart-checkout-btn");
  const chefsBtn = document.getElementById("order-chefs-special-btn");
  const itemsContainer = document.getElementById("cart-items-container");

  toggleBtn?.addEventListener("click", () => toggleCartDrawer(true));
  closeBtn?.addEventListener("click", () => toggleCartDrawer(false));
  backdrop?.addEventListener("click", () => toggleCartDrawer(false));

  clearBtn?.addEventListener("click", () => {
    clearCart();
    window.showToast?.("Cart cleared");
  });

  checkoutBtn?.addEventListener("click", () => {
    if (cartState.length === 0) return;
    clearCart();
    toggleCartDrawer(false);
    window.showToast?.("Demo order placed! Thank you for dining with Bella Vista.");
  });

  chefsBtn?.addEventListener("click", () => {
    addToCart("ossobuco-special");
    toggleCartDrawer(true);
  });

  itemsContainer?.addEventListener("click", (event) => {
    const qtyBtn = event.target.closest("[data-qty-action]");
    if (qtyBtn) {
      const delta = qtyBtn.dataset.qtyAction === "increase" ? 1 : -1;
      updateCartQuantity(qtyBtn.dataset.id, delta);
      return;
    }

    const removeBtn = event.target.closest("[data-remove-id]");
    if (removeBtn) {
      removeFromCart(removeBtn.dataset.removeId);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      toggleCartDrawer(false);
    }
  });
}

window.addToCart = addToCart;
window.initCartModule = initCartModule;
