// ===============================
// PRODUCT DATA
// ===============================

const products = [
    {
        id: 1,
        name: "Laptop",
        price: 55000,
        category: "electronics",
        image: "images/Screenshot 2026-08-23 174909.png",
        description: "Powerful laptop for study and professional work."
    },

    {
        id: 2,
        name: "Smartphone",
        price: 25000,
        category: "electronics",
        image: "images/Screenshot 2026-08-23 174941.png",
        description: "Modern smartphone with powerful performance."
    },

    {
        id: 3,
        name: "Headphones",
        price: 3000,
        category: "accessories",
        image: "images/Screenshot 2026-08-23 175002.png",
        description: "Wireless headphones with clear sound quality."
    },

    {
        id: 4,
        name: "Smart Watch",
        price: 5000,
        category: "accessories",
        image: "images/Screenshot 2026-08-23 175030.png",
        description: "Smart watch with useful everyday features."
    }
];


// ===============================
// CART
// ===============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];


// ===============================
// DOM ELEMENTS
// ===============================

const productContainer =
    document.getElementById("productContainer");

const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

const cartCount =
    document.getElementById("cartCount");

const cartContainer =
    document.getElementById("cartContainer");

const detailsContainer =
    document.getElementById("detailsContainer");


// ===============================
// DISPLAY PRODUCTS
// ===============================

function displayProducts(productList) {

    productContainer.innerHTML = "";

    if (productList.length === 0) {
        productContainer.innerHTML =
            "<p>No products found.</p>";
        return;
    }

    productList.forEach(function(product) {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
            >

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <p class="price">
                ₹${product.price}
            </p>

            <button onclick="viewProduct(${product.id})">
                View Details
            </button>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productContainer.appendChild(card);
    });
}


// ===============================
// SEARCH + FILTER
// ===============================

function filterProducts() {

    const searchText =
        searchInput.value.toLowerCase();

    const category =
        categoryFilter.value;

    const filteredProducts =
        products.filter(function(product) {

            const matchesSearch =
                product.name
                    .toLowerCase()
                    .includes(searchText);

            const matchesCategory =
                category === "all" ||
                product.category === category;

            return matchesSearch && matchesCategory;
        });

    displayProducts(filteredProducts);
}


searchInput.addEventListener(
    "input",
    filterProducts
);


categoryFilter.addEventListener(
    "change",
    filterProducts
);


// ===============================
// PRODUCT DETAILS
// ===============================

function viewProduct(id) {

    const product =
        products.find(function(product) {
            return product.id === id;
        });

    if (!product) {
        return;
    }

    detailsContainer.innerHTML = `
        <div class="details">

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div>
                <h2>${product.name}</h2>

                <p>${product.description}</p>

                <h3>₹${product.price}</h3>

                <br>

                <button
                    class="btn"
                    onclick="addToCart(${product.id})"
                >
                    Add to Cart
                </button>
            </div>

        </div>
    `;

    navigate("productDetails");
}


// ===============================
// ADD TO CART
// ===============================

function addToCart(id) {

    const product =
        products.find(function(product) {
            return product.id === id;
        });

    if (!product) {
        return;
    }

    cart.push(product);

    saveCart();

    updateCartCount();

    alert(product.name + " added to cart!");
}


// ===============================
// SAVE CART
// ===============================

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
}


// ===============================
// UPDATE CART COUNT
// ===============================

function updateCartCount() {

    cartCount.textContent = cart.length;
}


// ===============================
// DISPLAY CART
// ===============================

function displayCart() {

    cartContainer.innerHTML = "";

    if (cart.length === 0) {

        cartContainer.innerHTML =
            "<p>Your cart is empty.</p>";

        return;
    }

    cart.forEach(function(product, index) {

        const item =
            document.createElement("div");

        item.className = "cart-item";

        item.innerHTML = `
            <div>
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
            </div>

            <button
                onclick="removeFromCart(${index})"
            >
                Remove
            </button>
        `;

        cartContainer.appendChild(item);
    });


    const total =
        cart.reduce(function(sum, product) {
            return sum + product.price;
        }, 0);


    const totalElement =
        document.createElement("h2");

    totalElement.textContent =
        "Total: ₹" + total;

    cartContainer.appendChild(totalElement);
}


// ===============================
// REMOVE FROM CART
// ===============================

function removeFromCart(index) {

    cart.splice(index, 1);

    saveCart();

    updateCartCount();

    displayCart();
}


// ===============================
// CLIENT-SIDE ROUTING
// ===============================

function navigate(page) {

    window.location.hash = page;
}


function handleRouting() {

    let page =
        window.location.hash.substring(1);


    if (!page) {
        page = "home";
    }


    const pages =
        document.querySelectorAll(".page");


    pages.forEach(function(section) {

        section.classList.remove("active");
    });


    const selectedPage =
        document.getElementById(page);


    if (selectedPage) {

        selectedPage.classList.add("active");

    } else {

        document.getElementById("home")
            .classList.add("active");
    }


    if (page === "products") {

        displayProducts(products);
    }


    if (page === "cart") {

        displayCart();
    }
}


// Listen for URL changes

window.addEventListener(
    "hashchange",
    handleRouting
);


// ===============================
// INITIAL LOAD
// ===============================

displayProducts(products);

updateCartCount();

handleRouting();