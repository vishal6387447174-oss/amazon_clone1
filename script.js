const products = [
    {
        id: 1,
        name: "Apple iPhone 15, 128GB, Blue",
        category: "electronics",
        price: 69999,
        mrp: 79900,
        rating: 4.6,
        reviews: 18429,
        deal: true,
        prime: true,
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=700&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "HP Pavilion 15 Laptop, Intel Core i5, 16GB RAM",
        category: "electronics",
        price: 58990,
        mrp: 72999,
        rating: 4.3,
        reviews: 8932,
        deal: true,
        prime: true,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=700&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
        category: "electronics",
        price: 26990,
        mrp: 34990,
        rating: 4.7,
        reviews: 15872,
        deal: false,
        prime: true,
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=700&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Samsung Galaxy Watch 6 Classic Bluetooth",
        category: "electronics",
        price: 21999,
        mrp: 36999,
        rating: 4.2,
        reviews: 4211,
        deal: true,
        prime: true,
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=700&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Men's Regular Fit Cotton Casual Shirt",
        category: "fashion",
        price: 799,
        mrp: 1999,
        rating: 4.1,
        reviews: 6234,
        deal: true,
        prime: false,
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=700&auto=format&fit=crop"
    },
    {
        id: 6,
        name: "Women's Running Shoes with Cushioned Sole",
        category: "fashion",
        price: 1499,
        mrp: 3499,
        rating: 4.0,
        reviews: 7018,
        deal: true,
        prime: true,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=700&auto=format&fit=crop"
    },
    {
        id: 7,
        name: "Modern Wooden Coffee Table for Living Room",
        category: "home",
        price: 6499,
        mrp: 9999,
        rating: 4.4,
        reviews: 1276,
        deal: false,
        prime: true,
        image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=700&auto=format&fit=crop"
    },
    {
        id: 8,
        name: "Stainless Steel Cookware Set, 5 Pieces",
        category: "home",
        price: 2399,
        mrp: 4999,
        rating: 4.5,
        reviews: 5219,
        deal: true,
        prime: true,
        image: "https://images.unsplash.com/photo-1584990347449-a23444dc0f1f?q=80&w=700&auto=format&fit=crop"
    },
    {
        id: 9,
        name: "Hydrating Face Serum with Vitamin C",
        category: "beauty",
        price: 499,
        mrp: 899,
        rating: 4.2,
        reviews: 9501,
        deal: true,
        prime: false,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=700&auto=format&fit=crop"
    },
    {
        id: 10,
        name: "Atomic Habits by James Clear, Paperback",
        category: "books",
        price: 449,
        mrp: 799,
        rating: 4.8,
        reviews: 42518,
        deal: false,
        prime: true,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=700&auto=format&fit=crop"
    },
    {
        id: 11,
        name: "Canon EOS Mirrorless Camera with Starter Lens",
        category: "electronics",
        price: 52990,
        mrp: 64990,
        rating: 4.4,
        reviews: 3188,
        deal: true,
        prime: true,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=700&auto=format&fit=crop"
    },
    {
        id: 12,
        name: "Ergonomic Office Chair with Adjustable Lumbar Support",
        category: "home",
        price: 8999,
        mrp: 14999,
        rating: 4.1,
        reviews: 2847,
        deal: true,
        prime: true,
        image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=700&auto=format&fit=crop"
    }
];

const heroSlides = [
    {
        title: "Fresh deals across mobiles, fashion, home and more",
        eyebrow: "Great Indian shopping experience",
        image: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?q=80&w=1800&auto=format&fit=crop",
        category: "deals"
    },
    {
        title: "Upgrade your work setup with top electronics",
        eyebrow: "Laptops, headphones, cameras and smart devices",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1800&auto=format&fit=crop",
        category: "electronics"
    },
    {
        title: "Style your home with everyday essentials",
        eyebrow: "Furniture, kitchen, decor and storage",
        image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1800&auto=format&fit=crop",
        category: "home"
    }
];

let state = {
    cart: readStorage("amazonCloneCart", []),
    user: readStorage("amazonCloneUser", null),
    category: "all",
    search: "",
    sort: "featured",
    heroIndex: 0,
    authMode: "login"
};

const els = {
    productGrid: document.getElementById("productGrid"),
    electronicsRow: document.getElementById("electronicsRow"),
    resultTitle: document.getElementById("resultTitle"),
    searchForm: document.getElementById("searchForm"),
    searchInput: document.getElementById("searchInput"),
    categorySelect: document.getElementById("categorySelect"),
    sortSelect: document.getElementById("sortSelect"),
    secondaryNav: document.getElementById("secondaryNav"),
    cartButton: document.getElementById("cartButton"),
    closeCart: document.getElementById("closeCart"),
    cartDrawer: document.getElementById("cartDrawer"),
    overlay: document.getElementById("overlay"),
    cartItems: document.getElementById("cartItems"),
    cartCount: document.getElementById("cartCount"),
    totalPrice: document.getElementById("totalPrice"),
    cartSavings: document.getElementById("cartSavings"),
    checkoutButton: document.getElementById("checkoutButton"),
    accountButton: document.getElementById("accountButton"),
    quickSignIn: document.getElementById("quickSignIn"),
    authModal: document.getElementById("authModal"),
    closeAuth: document.getElementById("closeAuth"),
    loginForm: document.getElementById("loginForm"),
    signupForm: document.getElementById("signupForm"),
    switchAuth: document.getElementById("switchAuth"),
    authTitle: document.getElementById("authTitle"),
    helloText: document.getElementById("helloText"),
    toast: document.getElementById("toast"),
    heroSlide: document.getElementById("heroSlide"),
    prevHero: document.getElementById("prevHero"),
    nextHero: document.getElementById("nextHero"),
    heroShopButton: document.getElementById("heroShopButton"),
    backTop: document.getElementById("backTop"),
    locationButton: document.getElementById("locationButton"),
    menuToggle: document.getElementById("menuToggle")
};

document.addEventListener("DOMContentLoaded", init);

function init() {
    bindEvents();
    renderHero();
    renderProducts();
    renderElectronicsRow();
    renderCart();
    renderUser();
    setInterval(nextHero, 7000);
}

function bindEvents() {
    els.searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        state.search = els.searchInput.value.trim().toLowerCase();
        state.category = els.categorySelect.value;
        renderProducts();
        document.getElementById("products").scrollIntoView({ behavior: "smooth" });
    });

    els.sortSelect.addEventListener("change", () => {
        state.sort = els.sortSelect.value;
        renderProducts();
    });

    els.secondaryNav.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-category]");
        if (!button) return;
        setCategory(button.dataset.category);
    });

    document.querySelectorAll("[data-category]").forEach((item) => {
        item.addEventListener("click", (event) => {
            const category = event.currentTarget.dataset.category;
            if (category) setCategory(category);
        });
    });

    els.cartButton.addEventListener("click", openCart);
    els.closeCart.addEventListener("click", closePanels);
    els.overlay.addEventListener("click", closePanels);
    els.accountButton.addEventListener("click", openAuth);
    els.quickSignIn.addEventListener("click", openAuth);
    els.closeAuth.addEventListener("click", closePanels);
    els.switchAuth.addEventListener("click", switchAuthMode);
    els.loginForm.addEventListener("submit", login);
    els.signupForm.addEventListener("submit", signup);
    els.checkoutButton.addEventListener("click", checkout);
    els.prevHero.addEventListener("click", previousHero);
    els.nextHero.addEventListener("click", nextHero);
    els.heroShopButton.addEventListener("click", () => setCategory(heroSlides[state.heroIndex].category));
    els.backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    els.locationButton.addEventListener("click", () => showToast("Location updated for demo delivery."));
    els.menuToggle.addEventListener("click", () => els.secondaryNav.scrollIntoView({ behavior: "smooth" }));
}

function renderProducts() {
    const filtered = getFilteredProducts();
    els.productGrid.innerHTML = "";

    if (!filtered.length) {
        els.productGrid.innerHTML = `<p class="empty-message">No products found. Try another search.</p>`;
        els.resultTitle.textContent = "No matching results";
        return;
    }

    els.resultTitle.textContent = getResultTitle(filtered.length);
    filtered.forEach((product) => {
        els.productGrid.append(createProductCard(product));
    });
}

function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div>
            <div class="badge-row">
                ${product.deal ? `<span class="badge">Limited time deal</span>` : ""}
                ${product.prime ? `<span class="badge prime">prime</span>` : ""}
            </div>
            <h3>${product.name}</h3>
            <div class="rating">${stars(product.rating)} <span>${formatNumber(product.reviews)}</span></div>
            <div class="price">${formatCurrency(product.price)}</div>
            <div class="mrp">M.R.P.: <s>${formatCurrency(product.mrp)}</s> (${discount(product)}% off)</div>
            <p class="delivery">FREE delivery by tomorrow on eligible orders</p>
        </div>
        <div class="product-actions">
            <button class="add-cart">Add to Cart</button>
            <button class="wishlist" aria-label="Add to wishlist"><i class="fa-regular fa-heart"></i></button>
        </div>
    `;

    card.querySelector(".add-cart").addEventListener("click", () => addToCart(product.id));
    card.querySelector(".wishlist").addEventListener("click", () => showToast("Saved to wishlist."));
    return card;
}

function renderElectronicsRow() {
    els.electronicsRow.innerHTML = "";
    products
        .filter((product) => product.category === "electronics")
        .slice(0, 8)
        .forEach((product) => {
            const item = document.createElement("article");
            item.className = "row-item";
            item.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <strong>${product.name}</strong>
                <span>${formatCurrency(product.price)}</span>
            `;
            item.addEventListener("click", () => {
                state.search = product.name.split(" ")[0].toLowerCase();
                els.searchInput.value = product.name.split(" ")[0];
                setCategory(product.category);
            });
            els.electronicsRow.append(item);
        });
}

function getFilteredProducts() {
    let filtered = [...products];

    if (state.category !== "all") {
        filtered = state.category === "deals"
            ? filtered.filter((product) => product.deal)
            : filtered.filter((product) => product.category === state.category);
    }

    if (state.search) {
        filtered = filtered.filter((product) => product.name.toLowerCase().includes(state.search));
    }

    if (state.sort === "low") filtered.sort((a, b) => a.price - b.price);
    if (state.sort === "high") filtered.sort((a, b) => b.price - a.price);
    if (state.sort === "rating") filtered.sort((a, b) => b.rating - a.rating);

    return filtered;
}

function setCategory(category) {
    state.category = category;
    els.categorySelect.value = category === "deals" ? "all" : category;
    if (category !== "all" && category !== "deals") {
        state.search = "";
        els.searchInput.value = "";
    }
    renderProducts();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

function getResultTitle(count) {
    const labels = {
        all: "Top picks for you",
        deals: "Today's Deals",
        electronics: "Electronics and mobiles",
        fashion: "Fashion essentials",
        home: "Home and kitchen",
        beauty: "Beauty picks",
        books: "Books"
    };
    return `${labels[state.category] || "Results"} (${count})`;
}

function addToCart(id) {
    const product = products.find((item) => item.id === id);
    const existing = state.cart.find((item) => item.id === id);

    if (existing) existing.quantity += 1;
    else state.cart.push({ id: product.id, quantity: 1 });

    saveCart();
    showToast(`${product.name} added to cart.`);
}

function renderCart() {
    els.cartItems.innerHTML = "";
    const cartProducts = state.cart.map((item) => ({
        ...products.find((product) => product.id === item.id),
        quantity: item.quantity
    })).filter((item) => item.id);

    if (!cartProducts.length) {
        els.cartItems.innerHTML = `<p class="empty-message">Your Amazon Cart is empty.</p>`;
    }

    cartProducts.forEach((item) => {
        const row = document.createElement("article");
        row.className = "cart-item";
        row.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div>
                <h3>${item.name}</h3>
                <div class="price">${formatCurrency(item.price)}</div>
                <div class="qty-row">
                    <button aria-label="Decrease quantity">-</button>
                    <span>Qty: ${item.quantity}</span>
                    <button aria-label="Increase quantity">+</button>
                    <button class="remove-btn">Delete</button>
                </div>
            </div>
        `;
        const [decrease, increase] = row.querySelectorAll(".qty-row button");
        decrease.addEventListener("click", () => changeQuantity(item.id, -1));
        increase.addEventListener("click", () => changeQuantity(item.id, 1));
        row.querySelector(".remove-btn").addEventListener("click", () => removeFromCart(item.id));
        els.cartItems.append(row);
    });

    const totalQuantity = cartProducts.reduce((sum, item) => sum + item.quantity, 0);
    const total = cartProducts.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const mrpTotal = cartProducts.reduce((sum, item) => sum + item.mrp * item.quantity, 0);

    els.cartCount.textContent = totalQuantity;
    els.totalPrice.textContent = formatCurrency(total);
    els.cartSavings.textContent = totalQuantity
        ? `You saved ${formatCurrency(mrpTotal - total)} on this order.`
        : "Free delivery available on eligible items.";
}

function changeQuantity(id, amount) {
    const item = state.cart.find((cartItem) => cartItem.id === id);
    if (!item) return;
    item.quantity += amount;
    if (item.quantity <= 0) removeFromCart(id);
    else saveCart();
}

function removeFromCart(id) {
    state.cart = state.cart.filter((item) => item.id !== id);
    saveCart();
}

function saveCart() {
    writeStorage("amazonCloneCart", state.cart);
    renderCart();
}

function openCart() {
    els.cartDrawer.classList.add("open");
    els.cartDrawer.setAttribute("aria-hidden", "false");
    els.overlay.classList.add("active");
}

function openAuth() {
    els.authModal.classList.add("open");
    els.authModal.setAttribute("aria-hidden", "false");
    els.overlay.classList.add("active");
}

function closePanels() {
    els.cartDrawer.classList.remove("open");
    els.cartDrawer.setAttribute("aria-hidden", "true");
    els.authModal.classList.remove("open");
    els.authModal.setAttribute("aria-hidden", "true");
    els.overlay.classList.remove("active");
}

function switchAuthMode() {
    state.authMode = state.authMode === "login" ? "signup" : "login";
    const isSignup = state.authMode === "signup";
    els.loginForm.classList.toggle("hidden", isSignup);
    els.signupForm.classList.toggle("hidden", !isSignup);
    els.authTitle.textContent = isSignup ? "Create account" : "Sign in";
    els.switchAuth.textContent = isSignup ? "Already have an account? Sign in" : "Create your account";
}

function signup(event) {
    event.preventDefault();
    const user = {
        name: document.getElementById("signupName").value.trim(),
        email: document.getElementById("signupEmail").value.trim(),
        password: document.getElementById("signupPassword").value
    };

    state.user = user;
    writeStorage("amazonCloneUser", user);
    renderUser();
    closePanels();
    showToast("Account created successfully.");
}

function login(event) {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const savedUser = readStorage("amazonCloneUser", null);

    if (!savedUser) {
        showToast("No saved account found. Create an account first.");
        switchAuthMode();
        return;
    }

    if (savedUser.email === email && savedUser.password === password) {
        state.user = savedUser;
        renderUser();
        closePanels();
        showToast("Signed in successfully.");
    } else {
        showToast("Invalid email or password.");
    }
}

function renderUser() {
    els.helloText.textContent = state.user ? `Hello, ${state.user.name.split(" ")[0]}` : "Hello, sign in";
}

function checkout() {
    if (!state.cart.length) {
        showToast("Your cart is empty.");
        return;
    }
    if (!state.user) {
        showToast("Please sign in before checkout.");
        openAuth();
        return;
    }
    state.cart = [];
    saveCart();
    closePanels();
    showToast("Order placed successfully.");
}

function renderHero() {
    const slide = heroSlides[state.heroIndex];
    els.heroSlide.style.setProperty("--hero-image", `url("${slide.image}")`);
    els.heroSlide.querySelector("p").textContent = slide.eyebrow;
    els.heroSlide.querySelector("h1").textContent = slide.title;
}

function nextHero() {
    state.heroIndex = (state.heroIndex + 1) % heroSlides.length;
    renderHero();
}

function previousHero() {
    state.heroIndex = (state.heroIndex - 1 + heroSlides.length) % heroSlides.length;
    renderHero();
}

function stars(value) {
    const rounded = Math.round(value);
    return "★★★★★".slice(0, rounded) + "☆☆☆☆☆".slice(0, 5 - rounded);
}

function discount(product) {
    return Math.round(((product.mrp - product.price) / product.mrp) * 100);
}

function formatCurrency(value) {
    return `Rs. ${value.toLocaleString("en-IN")}`;
}

function formatNumber(value) {
    return value.toLocaleString("en-IN");
}

function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => els.toast.classList.remove("show"), 2400);
}

function readStorage(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch {
        return fallback;
    }
}

function writeStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}
