/**
 * Bella Vista - Menu & Wishlist Module
 * Handles menu dataset, special dishes rendering, category filtering,
 * and LocalStorage-backed wishlist persistence.
 */

const MENU_ITEMS = [
  {
    id: "margherita-pizza",
    name: "Margherita Pizza",
    category: "Pizza",
    price: 680,
    rating: 4.9,
    dietary: "Vegetarian",
    special: true,
    image: "images/dish-margherita.jpg",
    description:
      "48-hour fermented dough topped with San Marzano tomatoes, fresh buffalo mozzarella, sweet basil, and extra virgin olive oil."
  },
  {
    id: "truffle-mushroom-pasta",
    name: "Truffle Mushroom Pasta",
    category: "Pasta",
    price: 920,
    rating: 4.9,
    dietary: "Vegetarian",
    special: true,
    image: "images/dish-truffle-pasta.jpg",
    description:
      "Hand-cut egg tagliatelle tossed with wild porcini mushrooms, aged Parmigiano crema, and freshly shaved black truffle."
  },
  {
    id: "classic-lasagna",
    name: "Classic Lasagna",
    category: "Pasta",
    price: 860,
    rating: 4.8,
    dietary: "Chef Classic",
    special: true,
    image: "images/dish-lasagna.jpg",
    description:
      "Slow-simmered Bolognese ragù layered between delicate pasta sheets, velvety béchamel, and golden bubbling mozzarella."
  },
  {
    id: "creamy-alfredo-pasta",
    name: "Creamy Alfredo Pasta",
    category: "Pasta",
    price: 780,
    rating: 4.8,
    dietary: "Vegetarian",
    special: true,
    image: "images/dish-alfredo.jpg",
    description:
      "Silky fettuccine emulsified with cultured Alpine butter, 24-month aged Parmigiano-Reggiano, cracked black pepper, and herbs."
  },
  {
    id: "bruschetta",
    name: "Bruschetta",
    category: "Starters",
    price: 450,
    rating: 4.7,
    dietary: "Vegan",
    special: true,
    image: "images/dish-bruschetta.jpg",
    description:
      "Charred artisanal sourdough rubbed with roasted garlic and crowned with vine-ripened heirloom tomatoes, basil, and olive oil."
  },
  {
    id: "tiramisu",
    name: "Tiramisu",
    category: "Desserts",
    price: 490,
    rating: 5.0,
    dietary: "Signature",
    special: true,
    image: "images/dish-tiramisu.jpg",
    description:
      "Espresso-soaked savoiardi biscuits layered with whipped mascarpone mousse and finished with dark Valrhona cocoa."
  },
  {
    id: "arancini-di-riso",
    name: "Sicilian Arancini",
    category: "Starters",
    price: 520,
    rating: 4.7,
    dietary: "Vegetarian",
    special: false,
    image: "images/dish-arancini.jpg",
    description:
      "Crisp golden saffron risotto spheres stuffed with molten fior di latte mozzarella over spiced tomato arrabbiata."
  },
  {
    id: "diavola-pizza",
    name: "Diavola Wood-Fired Pizza",
    category: "Pizza",
    price: 790,
    rating: 4.8,
    dietary: "Spicy",
    special: false,
    image: "images/gallery-pizza-prep.jpg",
    description:
      "Blistered Neapolitan crust with San Marzano sauce, smoky Calabrian chili oil, aged provolone, and charred oregano."
  },
  {
    id: "ossobuco-special",
    name: "Ossobuco alla Milanese",
    category: "Main Course",
    price: 1450,
    rating: 4.9,
    dietary: "Chef's Special",
    special: false,
    image: "images/dish-ossobuco.jpg",
    description:
      "Six-hour Barolo-braised veal shank served over creamy saffron Carnaroli risotto with bright lemon-herb gremolata."
  },
  {
    id: "seafood-risotto",
    name: "Risotto ai Frutti di Mare",
    category: "Main Course",
    price: 1280,
    rating: 4.8,
    dietary: "Coastal",
    special: false,
    image: "images/dish-risotto.jpg",
    description:
      "Velvety saffron risotto simmered in shellfish bisque with grilled tiger prawns, mussels, calamari, and lemon zest."
  },
  {
    id: "panna-cotta",
    name: "Vanilla Bean Panna Cotta",
    category: "Desserts",
    price: 440,
    rating: 4.7,
    dietary: "Gluten-Free",
    special: false,
    image: "images/dish-tiramisu.jpg",
    description:
      "Silky Piedmontese cream infused with Madagascar vanilla bean, served with warm berry compote and toasted pistachio."
  },
  {
    id: "espresso-martini-negroni",
    name: "Italian Espresso Martini",
    category: "Beverages",
    price: 580,
    rating: 4.9,
    dietary: "Signature Bar",
    special: false,
    image: "images/dish-espresso-martini.jpg",
    description:
      "Double-shot artisanal Italian espresso shaken chilled with vanilla essence and dark roast crema (zero-proof option available)."
  },
  {
    id: "blood-orange-spritz",
    name: "Sicilian Blood Orange Spritz",
    category: "Beverages",
    price: 390,
    rating: 4.8,
    dietary: "Zero-Proof",
    special: false,
    image: "images/dish-espresso-martini.jpg",
    description:
      "Sparkling mineral water layered with cold-pressed Sicilian blood orange, rosemary sprig, and botanical bitters."
  }
];

const WISHLIST_STORAGE_KEY = "bella_vista_wishlist";

/**
 * Retrieve wishlist item IDs from LocalStorage.
 * @returns {string[]}
 */
function getWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Persist wishlist IDs to LocalStorage and update navbar badge.
 * @param {string[]} ids
 */
function saveWishlist(ids) {
  localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
  updateWishlistBadge(ids.length);
}

/**
 * Update the wishlist counter badge in the navbar.
 * @param {number} count
 */
function updateWishlistBadge(count) {
  const badge = document.getElementById("wishlist-count");
  if (badge) {
    badge.textContent = String(count);
  }
}

/**
 * Format a numeric price in Indian Rupees.
 * @param {number} amount
 * @returns {string}
 */
function formatINR(amount) {
  return `\u20B9${amount.toLocaleString("en-IN")}`;
}

/**
 * Build HTML markup for a single dish card.
 * @param {object} item
 * @param {string[]} wishlistIds
 * @param {boolean} animate
 * @returns {string}
 */
function createDishCardHTML(item, wishlistIds, animate = false) {
  const isWishlisted = wishlistIds.includes(item.id);
  const heartClass = isWishlisted ? "fa-solid fa-heart" : "fa-regular fa-heart";
  const wishBtnClass = isWishlisted ? "wishlist-btn wishlisted" : "wishlist-btn";

  return `
    <article class="dish-card ${animate ? "filter-enter" : ""}" data-id="${item.id}">
      <div class="dish-media">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <span class="dish-category-tag">${item.category}</span>
        <button
          type="button"
          class="${wishBtnClass}"
          data-wishlist-id="${item.id}"
          aria-label="${isWishlisted ? "Remove from wishlist" : "Add to wishlist"}: ${item.name}"
          aria-pressed="${isWishlisted}"
        >
          <i class="${heartClass}" aria-hidden="true"></i>
        </button>
      </div>
      <div class="dish-body">
        <div class="dish-meta-row">
          <span class="dish-rating" aria-label="Rated ${item.rating} out of 5">
            <i class="fa-solid fa-star" aria-hidden="true"></i> ${item.rating.toFixed(1)}
          </span>
          <span class="dish-dietary">${item.dietary}</span>
        </div>
        <h3 class="dish-title">${item.name}</h3>
        <p class="dish-desc">${item.description}</p>
        <div class="dish-footer">
          <span class="dish-price">${formatINR(item.price)}</span>
          <button
            type="button"
            class="btn-add-cart"
            data-add-cart-id="${item.id}"
            aria-label="Add ${item.name} to cart"
          >
            <i class="fa-solid fa-plus" aria-hidden="true"></i>
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  `;
}

/**
 * Render the 6 Special Dishes section.
 */
function renderSpecialDishes() {
  const container = document.getElementById("special-dishes-grid");
  if (!container) return;

  const wishlist = getWishlist();
  const specials = MENU_ITEMS.filter((item) => item.special);
  container.innerHTML = specials
    .map((item) => createDishCardHTML(item, wishlist, false))
    .join("");
}

/**
 * Render the Complete Food Menu filtered by category or wishlist.
 * @param {string} category
 */
function renderMenuGrid(category = "All") {
  const container = document.getElementById("menu-grid");
  const emptyState = document.getElementById("menu-empty-state");
  if (!container || !emptyState) return;

  const wishlist = getWishlist();
  let filtered = MENU_ITEMS;

  if (category === "Wishlist") {
    filtered = MENU_ITEMS.filter((item) => wishlist.includes(item.id));
  } else if (category !== "All") {
    filtered = MENU_ITEMS.filter((item) => item.category === category);
  }

  if (filtered.length === 0) {
    container.innerHTML = "";
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");
    container.innerHTML = filtered
      .map((item) => createDishCardHTML(item, wishlist, true))
      .join("");
  }
}

/**
 * Toggle an item in the wishlist and sync all visible heart buttons.
 * @param {string} itemId
 */
function toggleWishlistItem(itemId) {
  const wishlist = getWishlist();
  const index = wishlist.indexOf(itemId);
  const item = MENU_ITEMS.find((entry) => entry.id === itemId);

  if (index > -1) {
    wishlist.splice(index, 1);
    if (window.showToast && item) {
      window.showToast(`Removed ${item.name} from wishlist`);
    }
  } else {
    wishlist.push(itemId);
    if (window.showToast && item) {
      window.showToast(`Saved ${item.name} to wishlist`);
    }
  }

  saveWishlist(wishlist);

  // Sync all heart icons for this item across Special Dishes & Complete Menu
  document.querySelectorAll(`[data-wishlist-id="${itemId}"]`).forEach((btn) => {
    const active = wishlist.includes(itemId);
    btn.classList.toggle("wishlisted", active);
    btn.setAttribute("aria-pressed", String(active));
    const icon = btn.querySelector("i");
    if (icon) {
      icon.className = active ? "fa-solid fa-heart" : "fa-regular fa-heart";
    }
  });

  // If user is currently viewing the Wishlist tab, re-render dynamically
  const activeTab = document.querySelector(".filter-btn.active");
  if (activeTab && activeTab.dataset.category === "Wishlist") {
    renderMenuGrid("Wishlist");
  }
}

/**
 * Activate a menu category filter button and update the grid.
 * @param {string} category
 */
function selectMenuCategory(category) {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    const isMatch = btn.dataset.category === category;
    btn.classList.toggle("active", isMatch);
    btn.setAttribute("aria-selected", String(isMatch));
  });

  const navWishlistBtn = document.getElementById("wishlist-filter-btn");
  if (navWishlistBtn) {
    navWishlistBtn.classList.toggle("active-filter", category === "Wishlist");
  }

  renderMenuGrid(category);
}

/**
 * Initialize menu rendering, category tabs, and wishlist interactions.
 */
function initMenuModule() {
  updateWishlistBadge(getWishlist().length);
  renderSpecialDishes();
  renderMenuGrid("All");

  // Category tab clicks
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectMenuCategory(btn.dataset.category || "All");
    });
  });

  // Navbar wishlist button scrolls to menu and filters by Wishlist
  const navWishlistBtn = document.getElementById("wishlist-filter-btn");
  if (navWishlistBtn) {
    navWishlistBtn.addEventListener("click", () => {
      selectMenuCategory("Wishlist");
      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Event delegation for Add to Cart & Wishlist buttons inside dish grids
  document.addEventListener("click", (event) => {
    const wishBtn = event.target.closest("[data-wishlist-id]");
    if (wishBtn) {
      toggleWishlistItem(wishBtn.dataset.wishlistId);
      return;
    }

    const addCartBtn = event.target.closest("[data-add-cart-id]");
    if (addCartBtn && typeof window.addToCart === "function") {
      window.addToCart(addCartBtn.dataset.addCartId);
    }
  });
}

window.MENU_ITEMS = MENU_ITEMS;
window.formatINR = formatINR;
window.selectMenuCategory = selectMenuCategory;
window.initMenuModule = initMenuModule;
