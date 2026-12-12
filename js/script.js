const accountKey = "jpp_demo_account";
const sessionKey = "jpp_demo_session";
let loginMode = localStorage.getItem(accountKey) ? "login" : "register";
const loginScreen = document.getElementById("loginScreen");
const loginForm = document.getElementById("loginForm");
const loginUsername = document.getElementById("loginUsername");
const loginPassword = document.getElementById("loginPassword");
const loginError = document.getElementById("loginError");
function updateLoginView() {
    const registering = loginMode === "register";
    document.getElementById("loginTitle").textContent = registering ? "Create your account" : "Welcome back!";
    document.getElementById("loginDescription").textContent = registering ? "Create a local demo account to enter the shop." : "Log in to continue to Jan's Plushie Paradise.";
    document.getElementById("loginSubmit").textContent = registering ? "Create Account ♡" : "Log In ♡";
    document.getElementById("loginHint").style.display = registering ? "block" : "none";
    loginPassword.autocomplete = registering ? "new-password" : "current-password";
    document.getElementById("loginSwitch").innerHTML = registering ? 'Already have an account? <button type="button" id="switchLoginMode">Log in</button>' : 'First time here? <button type="button" id="switchLoginMode">Create an account</button>';
    document.getElementById("switchLoginMode").addEventListener("click", () => { loginMode = registering ? "login" : "register"; loginError.textContent = ""; loginForm.reset(); updateLoginView(); });
}
function createSalt() {
    return Array.from(crypto.getRandomValues(new Uint8Array(16))).map(byte => byte.toString(16).padStart(2, "0")).join("");
}
async function hashPassword(value, saltHex) {
    if (!window.crypto || !crypto.subtle) throw new Error("Secure password hashing is unavailable in this browser. Try opening the project with VS Code Live Server.");
    const salt = new Uint8Array(saltHex.match(/.{2}/g).map(byte => parseInt(byte, 16)));
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(value), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 150000, hash: "SHA-256" }, key, 256);
    return Array.from(new Uint8Array(bits)).map(byte => byte.toString(16).padStart(2, "0")).join("");
}
function unlockShop(username) {
    localStorage.setItem(sessionKey, username);
    loginScreen.classList.add("hidden");
    document.body.classList.remove("login-locked");
}
document.getElementById("togglePassword").addEventListener("click", () => {
    const showing = loginPassword.type === "text"; loginPassword.type = showing ? "password" : "text";
    document.getElementById("togglePassword").textContent = showing ? "◉" : "◎";
});
document.getElementById("switchLoginMode").addEventListener("click", () => { loginMode = loginMode === "register" ? "login" : "register"; updateLoginView(); });
loginForm.addEventListener("submit", async event => {
    event.preventDefault(); loginError.textContent = "";
    const username = loginUsername.value.trim(); const password = loginPassword.value;
    if (username.length < 3) { loginError.textContent = "Username must be at least 3 characters."; return; }
    if (loginMode === "register" && (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password))) { loginError.textContent = "Use 8+ characters with uppercase, lowercase, and a number."; return; }
    try {
        const account = JSON.parse(localStorage.getItem(accountKey) || "null");
        if (loginMode === "register") {
            if (account) { loginError.textContent = "An account already exists in this browser. Please log in."; return; }
            const salt = createSalt();
            const passwordHash = await hashPassword(password, salt);
            localStorage.setItem(accountKey, JSON.stringify({ username, salt, passwordHash }));
            unlockShop(username);
        } else {
            if (!account || account.username.toLowerCase() !== username.toLowerCase()) { loginError.textContent = "Incorrect username or password."; return; }
            const passwordHash = await hashPassword(password, account.salt);
            if (account.passwordHash !== passwordHash) { loginError.textContent = "Incorrect username or password."; return; }
            unlockShop(account.username);
        }
    } catch (error) { loginError.textContent = error.message; }
});
updateLoginView();
if (localStorage.getItem(sessionKey)) loginScreen.classList.add("hidden");
else document.body.classList.add("login-locked");

const products = [
    {
        id: 1,
        name: "Aphmau Plushie",
        category: "YouTuber",
        description: "A soft and adorable gaming-inspired plushie.",
        price: 800,
        image: "images/aphmau-plushie.jpg",
        stock: 7,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 2,
        name: "Hibiki Tachibana Plushie",
        category: "Anime",
        description: "A lovely plushie inspired by Symphogear!",
        price: 750,
        image: "images/hibiki-plushie.jpg",
        stock: 6,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 3,
        name: "LaurenzSide Plushie",
        category: "YouTuber",
        description: "A fun plushie for LaurenzSide fans!",
        price: 780,
        image: "images/laurenzside-plushie.jpg",
        stock: 4,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 4,
        name: "Hatsune Miku Plushie",
        category: "Fandom",
        description: "A cute Vocaloid companion for your collection!",
        price: 650,
        image: "images/miku-plushie.jpg",
        stock: 10,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 5,
        name: "Phosphophyllite Plushie",
        category: "Anime",
        description: "A little gem from Land of the Lustrous.",
        price: 750,
        image: "images/phos-plushie.jpg",
        stock: 5,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 6,
        name: "Kasane Teto Plushie",
        category: "Fandom",
        description: "Your favorite chimera deserves a hug!",
        price: 600,
        image: "images/teto-plushie.jpg",
        stock: 8,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 7,
        name: "Yuuna Yuuki Plushie",
        category: "Anime",
        description: "A cheerful hero ready for a hug!",
        price: 750,
        image: "images/yuukiyuuna-plushie.jpg",
        stock: 5,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 8,
        name: "Momo Chiyoda Plushie",
        category: "Anime",
        description: "A cute demon girl companion!",
        price: 750,
        image: "images/momo-plushie.jpg",
        stock: 5,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 9,
        name: "Madoka Kaname Plushie",
        category: "Anime",
        description: "A magical girl full of hope!",
        price: 750,
        image: "images/madoka-plushie.jpg",
        stock: 5,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 10,
        name: "Sakura Kinomoto Plushie",
        category: "Anime",
        description: "A lovely cardcaptor ready to brighten your collection!",
        price: 750,
        image: "images/sakura-kinomoto-plushie.jpg",
        stock: 5,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 11,
        name: "Cinnabar Plushie",
        category: "Anime",
        description: "A mysterious gem from Land of the Lustrous.",
        price: 750,
        image: "images/cinnabar-plushie.jpg",
        stock: 5,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 12,
        name: "Tsubasa Kazanari Plushie",
        category: "Anime",
        description: "A powerful Symphogear wielder!",
        price: 750,
        image: "images/tsubasa-plushie.jpg",
        stock: 5,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 13,
        name: "Kagamine Rin Plushie",
        category: "Fandom",
        description: "A cheerful virtual singer!",
        price: 650,
        image: "images/rin-plushie.jpg",
        stock: 8,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 14,
        name: "Kagamine Len Plushie",
        category: "Fandom",
        description: "A bright and energetic virtual singer!",
        price: 650,
        image: "images/len-plushie.jpg",
        stock: 8,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 15,
        name: "Megurine Luka Plushie",
        category: "Fandom",
        description: "A graceful virtual singer for your collection!",
        price: 650,
        image: "images/luka-plushie.jpg",
        stock: 8,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 16,
        name: "Kasane Teto Alternate Plushie",
        category: "Fandom",
        description: "Another adorable Teto design for dedicated fans!",
        price: 600,
        image: "images/teto-variant-plushie.jpg",
        stock: 6,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 17,
        name: "Sakura Miku Plushie",
        category: "Fandom",
        description: "A cherry-blossom-themed version of the virtual singer!",
        price: 700,
        image: "images/sakura-miku-plushie.jpg",
        stock: 7,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 18,
        name: "Sakura Miko Plushie",
        category: "YouTuber",
        description: "A cute Hololive shrine maiden!",
        price: 800,
        image: "images/sakura-miko-plushie.jpg",
        stock: 5,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 19,
        name: "Gawr Gura Plushie",
        category: "YouTuber",
        description: "A little shark from Hololive!",
        price: 800,
        image: "images/gawr-gura-plushie.jpg",
        stock: 5,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 20,
        name: "Elira Pendora Plushie",
        category: "YouTuber",
        description: "A sunny dragon girl from NIJISANJI EN!",
        price: 800,
        image: "images/elira-pendora-plushie.jpg",
        stock: 5,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 21,
        name: "Aphmau MeeMeows Plushie",
        category: "YouTuber",
        description: "An adorable cat plushie inspired by Aphmau's MeeMeows!",
        price: 750,
        image: "images/aphmau-meemeows-plushie.jpg",
        stock: 6,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 22,
        name: "Anya Forger Plushie",
        category: "Anime",
        description: "A precious little telepath from Spy x Family!",
        price: 750,
        image: "images/anya-plushie.jpg",
        stock: 5,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 23,
        name: "Power Plushie",
        category: "Anime",
        description: "A chaotic fiend from Chainsaw Man!",
        price: 750,
        image: "images/power-plushie.jpg",
        stock: 5,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    },
    {
        id: 24,
        name: "Marin Kitagawa Plushie",
        category: "Anime",
        description: "A cheerful cosplay-loving girl from My Dress-Up Darling!",
        price: 750,
        image: "images/marin-plushie.jpg",
        stock: 5,
        sizes: ["Small (15 cm)", "Medium (25 cm)", "Large (35 cm)"]
    }
];

let cart = [];
let selectedCategory = "All";
let pendingOrder = null;
const confirmModal = document.getElementById("confirmModal");
const noticeModal = document.getElementById("noticeModal");
function showNotice(title, message) { document.getElementById("noticeTitle").textContent = title; document.getElementById("noticeMessage").textContent = message; noticeModal.classList.add("show"); }
function closeNotice() { noticeModal.classList.remove("show"); }
const productGrid = document.getElementById("productGrid");
const featuredGrid = document.getElementById("featuredGrid");
const cartItems = document.getElementById("cartItems");
const searchInput = document.getElementById("searchInput");
const totalItems = document.getElementById("totalItems");
const totalPrice = document.getElementById("totalPrice");
const cartCount = document.getElementById("cartCount");
const checkoutBtn = document.getElementById("checkoutBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const productModal = document.getElementById("productModal");
const productModalContent = document.getElementById("productModalContent");
const checkoutModal = document.getElementById("checkoutModal");
const checkoutForm = document.getElementById("checkoutForm");
const receiptSection = document.getElementById("receiptSection");
const receiptDetails = document.getElementById("receiptDetails");
const receiptProducts = document.getElementById("receiptProducts");
const receiptTotal = document.getElementById("receiptTotal");
const checkoutTotal = document.getElementById("checkoutTotal");
const confirmOrderBtn = document.getElementById("confirmOrderBtn");

function formatPrice(price) {
    return "₱" + Number(price).toFixed(2);
}

function generateOrderNumber() {
    return "JPP-" + Date.now().toString().slice(-8);
}

function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.id = product.id;

    const image = document.createElement("img");
    image.className = "product-image";
    image.src = product.image;
    image.alt = product.name;
    image.addEventListener("click", () => openProductDetails(product.id));

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    const stock = document.createElement("p");
    stock.className = "product-stock";
    stock.textContent = "Available: " + product.stock;

    const detailsButton = document.createElement("button");
    detailsButton.className = "details-button";
    detailsButton.textContent = "View Details";
    detailsButton.addEventListener("click", () => openProductDetails(product.id));

    const addButton = document.createElement("button");
    addButton.className = "add-button";
    addButton.disabled = product.stock === 0;
    addButton.textContent = product.stock === 0 ? "Out of Stock" : "Add to Cart ♡";
    addButton.addEventListener("click", () => openProductDetails(product.id));

    card.append(image, category, name, description, price, stock, detailsButton, addButton);
    return card;
}

function displayProducts() {
    const searchText = searchInput.value.trim().toLowerCase();
    const filtered = products.filter(product => {
        const categoryMatch = selectedCategory === "All" || product.category === selectedCategory;
        const searchMatch = product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText) ||
            product.description.toLowerCase().includes(searchText);
        return categoryMatch && searchMatch;
    });

    productGrid.innerHTML = "";
    if (!filtered.length) {
        productGrid.innerHTML = '<p class="no-products">No plushies found. Try another search! ♡</p>';
        return;
    }
    filtered.forEach(product => productGrid.appendChild(createProductCard(product)));
}

function displayFeatured() {
    featuredGrid.innerHTML = "";

    const featuredProducts = products.slice(0, 5);

    for (let set = 0; set < 2; set++) {
        const group = document.createElement("div");
        group.className = "featured-set";

        featuredProducts.forEach(product => {
            const card = createProductCard(product);

            if (set === 1) {
                card.setAttribute("aria-hidden", "true");
                card.inert = true;
                card.classList.add("featured-duplicate");
            }

            group.appendChild(card);
        });

        featuredGrid.appendChild(group);
    }
}

function openProductDetails(id) {
    const product = products.find(item => item.id === id);
    if (!product) return;
    productModalContent.innerHTML = `
        <div class="detail-layout">
            <img class="detail-image" src="${product.image}" alt="${product.name}">
            <div class="detail-info">
                <span class="product-category">${product.category}</span><h2>${product.name}</h2>
                <p class="detail-description">${product.description}</p><p class="detail-price">${formatPrice(product.price)}</p>
                <div class="detail-spec"><span>Available quantity</span><strong>${product.stock} pcs</strong></div>
                ${product.sizes && product.sizes.length ? `<label class="detail-label" for="detailSize">Choose a size</label><select id="detailSize" class="detail-select"><option value="">Select size</option>${product.sizes.map(size => `<option value="${size}">${size}</option>`).join("")}</select>` : `<p class="detail-spec">Size: One size</p>`}
                <label class="detail-label" for="detailQuantity">Quantity</label><input class="detail-quantity" id="detailQuantity" type="number" min="1" max="${product.stock}" value="1" ${product.stock === 0 ? "disabled" : ""}>
                <p class="detail-note">All sizes use the listed product price. Stock is shared across sizes.</p>
                <button class="checkout-button detail-add" ${product.stock === 0 ? "disabled" : ""}>${product.stock === 0 ? "Out of Stock" : "Add to Cart ♡"}</button>
            </div></div>`;
    productModalContent.querySelector(".detail-add").addEventListener("click", () => {
        const sizeSelect = document.getElementById("detailSize");
        const size = sizeSelect ? sizeSelect.value : "One size";
        const quantity = Number(document.getElementById("detailQuantity").value);
        if (sizeSelect && !size) { showNotice("Choose a size", "Please select an available size before adding this plushie to your cart."); return; }
        if (!Number.isInteger(quantity) || quantity < 1 || quantity > product.stock) { showNotice("Check the quantity", "Please enter a quantity within the available stock."); return; }
        addToCart(id, size, quantity); closeProductDetails(); openCart();
    });
    productModal.classList.add("show"); productModal.setAttribute("aria-hidden", "false");
}

function closeProductDetails() {
    productModal.classList.remove("show");
    productModal.setAttribute("aria-hidden", "true");
}

function openCart() {
    document.getElementById("cartBubble").classList.add("hidden");
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("show");
    cartDrawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
}

function closeCart() {
    document.getElementById("cartBubble").classList.remove("hidden");
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("show");
    cartDrawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
}

function addToCart(id, size, quantity) {
    const product = products.find(item => item.id === id);
    if (!product || quantity < 1 || product.stock < quantity) return;
    const existing = cart.find(item => item.id === id && item.size === size);
    product.stock -= quantity;
    if (existing) existing.quantity += quantity;
    else cart.push({ id, size, quantity });
    displayProducts(); displayFeatured(); displayCart();
}

function removeFromCart(id, size) {
    const item = cart.find(entry => entry.id === id && entry.size === size);
    const product = products.find(entry => entry.id === id);
    if (!item || !product) return;
    product.stock += item.quantity;
    cart = cart.filter(entry => !(entry.id === id && entry.size === size));
    displayProducts(); displayFeatured(); displayCart();
}

function changeQuantity(id, size, amount) {
    const item = cart.find(entry => entry.id === id && entry.size === size);
    const product = products.find(entry => entry.id === id);
    if (!item || !product || (amount > 0 && product.stock <= 0)) return;
    item.quantity += amount; product.stock -= amount;
    if (item.quantity <= 0) cart = cart.filter(entry => !(entry.id === id && entry.size === size));
    displayProducts(); displayFeatured(); displayCart();
}

function displayCart() {
    cartItems.innerHTML = "";
    let count = 0;
    let total = 0;

    if (!cart.length) {
        const empty = document.createElement("p");
        empty.className = "empty-cart";
        empty.textContent = "Your cart is currently empty. ♡";
        cartItems.appendChild(empty);
    }

    cart.forEach(entry => {
        const product = products.find(item => item.id === entry.id);
        if (!product) return;
        const subtotal = product.price * entry.quantity;
        count += entry.quantity;
        total += subtotal;

        const row = document.createElement("div");
        row.className = "cart-item";
        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;
        const details = document.createElement("div");
        details.className = "cart-item-details";
        const name = document.createElement("h4");
        name.textContent = product.name;
        const price = document.createElement("p");
        price.textContent = formatPrice(product.price) + " each · Size: " + entry.size;
        const sub = document.createElement("p");
        sub.textContent = "Subtotal: " + formatPrice(subtotal);
        details.append(name, price, sub);

        const actions = document.createElement("div");
        actions.className = "cart-actions";
        const minus = document.createElement("button");
        minus.className = "quantity-button";
        minus.textContent = "−";
        minus.addEventListener("click", () => changeQuantity(product.id, entry.size, -1));
        const qty = document.createElement("span");
        qty.textContent = entry.quantity;
        const plus = document.createElement("button");
        plus.className = "quantity-button";
        plus.textContent = "+";
        plus.disabled = product.stock === 0;
        plus.addEventListener("click", () => changeQuantity(product.id, entry.size, 1));
        const remove = document.createElement("button");
        remove.className = "remove-button";
        remove.textContent = "Remove";
        remove.addEventListener("click", () => removeFromCart(product.id, entry.size));
        actions.append(minus, qty, plus, remove);
        row.append(image, details, actions);
        cartItems.appendChild(row);
    });

    totalItems.textContent = count;
    totalPrice.textContent = formatPrice(total);
    cartCount.textContent = count;
    document.getElementById("edgeCartCount").textContent = count;
    checkoutBtn.disabled = cart.length === 0;
}

function calculateCartTotal() {
    return cart.reduce((sum, entry) => {
        const product = products.find(item => item.id === entry.id);
        return sum + product.price * entry.quantity;
    }, 0);
}

function openCheckout() {
    if (!cart.length) return;
    checkoutTotal.textContent = formatPrice(calculateCartTotal());
    closeCart();
    checkoutModal.classList.add("show");
}

function closeCheckoutModal() {
    checkoutModal.classList.remove("show");
}

function addReceiptInfo(label, value) {
    const row = document.createElement("div");
    row.className = "receipt-info-row";
    const left = document.createElement("span");
    left.textContent = label;
    const right = document.createElement("span");
    right.textContent = value;
    row.append(left, right);
    receiptDetails.appendChild(row);
}

function addReceiptTotal(label, value, grand = false) {
    const row = document.createElement("div");
    row.className = "receipt-total-row" + (grand ? " grand-total" : "");
    const left = document.createElement("span");
    left.textContent = label;
    const right = document.createElement("span");
    right.textContent = value;
    row.append(left, right);
    receiptTotal.appendChild(row);
}

function createReceipt(order) {
    receiptDetails.innerHTML = "";
    receiptProducts.innerHTML = "";
    receiptTotal.innerHTML = "";
    addReceiptInfo("Order Number:", order.orderNumber);
    addReceiptInfo("Date:", new Date(order.date).toLocaleString());
    addReceiptInfo("Customer:", order.name);
    addReceiptInfo("Address:", order.address);
    addReceiptInfo("Email:", order.email);
    addReceiptInfo("Payment:", order.payment);

    const heading = document.createElement("div");
    heading.className = "receipt-product-heading";
    heading.innerHTML = "<span>Product</span><span>Subtotal</span>";
    receiptProducts.appendChild(heading);

    order.items.forEach(entry => {
        const row = document.createElement("div");
        row.className = "receipt-product-row";
        const label = document.createElement("span");
        label.textContent = entry.name + " · " + entry.size + " × " + entry.quantity;
        const amount = document.createElement("span");
        amount.textContent = formatPrice(entry.price * entry.quantity);
        row.append(label, amount);
        receiptProducts.appendChild(row);
    });
    addReceiptTotal("Total Items:", order.totalItems);
    addReceiptTotal("Grand Total:", formatPrice(order.total), true);
    addReceiptTotal("Payment Status:", "Pending / Demo Order");
}

function completeCheckout(event) {
    event.preventDefault();
    if (!cart.length) return;

    const order = {
        orderNumber: generateOrderNumber(),
        date: new Date().toISOString(),
        name: document.getElementById("customerName").value.trim(),
        address: document.getElementById("customerAddress").value.trim(),
        email: document.getElementById("customerEmail").value.trim(),
        payment: document.getElementById("paymentMethod").value,
        items: cart.map(entry => {
            const product = products.find(item => item.id === entry.id);
            return { name: product.name, size: entry.size, price: product.price, quantity: entry.quantity };
        }),
        totalItems: cart.reduce((sum, entry) => sum + entry.quantity, 0),
        total: calculateCartTotal()
    };

    if (!order.name || !order.address || !order.email || !order.payment) {
        showNotice("Almost there!", "Please complete all checkout information before continuing.");
        return;
    }
    pendingOrder = order;
    document.getElementById("confirmSummary").textContent = "Customer: " + order.name + " · Payment: " + order.payment + " · Total: " + formatPrice(order.total) + ". Please review your details before placing this demo order.";
    confirmModal.classList.add("show");
}

function finalizeOrder() {
    if (!pendingOrder) return;
    const order = pendingOrder; pendingOrder = null; confirmModal.classList.remove("show");
    confirmOrderBtn.disabled = true;
    createReceipt(order);
    cart = [];
    displayProducts();
    displayFeatured();
    displayCart();
    checkoutForm.reset();
    closeCheckoutModal();
    receiptSection.dataset.hasReceipt = "true";
    receiptSection.classList.add("open");
    receiptSection.setAttribute("aria-hidden", "false");
    document.getElementById("receiptBubble").classList.add("hidden");
    confirmOrderBtn.disabled = false;
    showNotice("Order placed!", "Your order has been placed successfully. Your receipt is ready on the side of the page. ♡");
}
function closeReceipt() {
    receiptSection.classList.remove("open"); receiptSection.setAttribute("aria-hidden", "true");
    if (receiptSection.dataset.hasReceipt === "true") document.getElementById("receiptBubble").classList.remove("hidden");
}

document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("cartBubble").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
document.getElementById("closeProduct").addEventListener("click", closeProductDetails);
productModal.addEventListener("click", event => {
    if (event.target === productModal) closeProductDetails();
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeCart();
        closeProductDetails();
        closeCheckoutModal();
        closeReceipt();
        closeNotice();
        confirmModal.classList.remove("show");
    }
});
document.querySelectorAll(".shop-controls .category-btn").forEach(button => {
    button.addEventListener("click", function() {
        document.querySelector(".category-btn.active")?.classList.remove("active");
        this.classList.add("active");
        selectedCategory = this.dataset.category;
        displayProducts();
    });
});
searchInput.addEventListener("input", displayProducts);
checkoutBtn.addEventListener("click", openCheckout);
document.getElementById("closeCheckout").addEventListener("click", closeCheckoutModal);
checkoutModal.addEventListener("click", event => {
    if (event.target === checkoutModal) closeCheckoutModal();
});
checkoutForm.addEventListener("submit", completeCheckout);
document.getElementById("printReceiptBtn").addEventListener("click", () => window.print());
document.getElementById("backToShopBtn").addEventListener("click", closeReceipt);
document.getElementById("receiptBubble").addEventListener("click", () => { receiptSection.classList.add("open"); receiptSection.setAttribute("aria-hidden", "false"); document.getElementById("receiptBubble").classList.remove("hidden"); });
document.getElementById("closeReceipt").addEventListener("click", closeReceipt);
document.getElementById("cancelConfirm").addEventListener("click", () => { pendingOrder = null; confirmModal.classList.remove("show"); });
document.getElementById("acceptConfirm").addEventListener("click", finalizeOrder);
document.getElementById("closeNotice").addEventListener("click", closeNotice);


displayFeatured();
displayProducts();
displayCart();
