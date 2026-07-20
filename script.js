document.addEventListener("DOMContentLoaded", function () {

    const STORAGE_KEY = "fonewizeCart";

    function loadCart() {
        try {
            const savedCart = JSON.parse(localStorage.getItem(STORAGE_KEY));
            return Array.isArray(savedCart) ? savedCart : [];
        } catch (error) {
            return [];
        }
    }

    let cart = loadCart();

    const cartCountElement = document.getElementById("cart-count");
    const addToCartButtons = document.querySelectorAll(".product-card button");
    const cartItemsContainer = document.getElementById("cart-items");
    const cartTotalElement = document.getElementById("cart-total");
    const clearCartButton = document.getElementById("clear-cart");
    const checkoutForm = document.getElementById("checkout-form");
    const searchInput = document.getElementById("search-input");
    const productCards = document.querySelectorAll(".product-card");

    function saveCart() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    }

    function updateCartCount() {
        if (cartCountElement) {
            cartCountElement.textContent = cart.length;
        }
    }

    function getPriceNumber(priceText) {
        return Number(
            String(priceText).replace(/[^0-9.]/g, "")
        ) || 0;
    }

    function displayCartItems() {

        if (!cartItemsContainer) {
            return;
        }

        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {
            cartItemsContainer.innerHTML =
                "<p>Your cart is currently empty.</p>";

            if (cartTotalElement) {
                cartTotalElement.textContent = "£0.00";
            }

            return;
        }

        let total = 0;

        cart.forEach(function (product, index) {

            total += getPriceNumber(product.price);

            const cartItem = document.createElement("div");
            cartItem.className = "cart-item";

            cartItem.innerHTML = `
                <img src="${product.image}" alt="${product.name}">

                <div class="cart-item-details">
                    <h3>${product.name}</h3>
                    <p>${product.price}</p>
                </div>

                <button
                    type="button"
                    class="remove-button"
                    data-index="${index}">
                    Remove
                </button>
            `;

            cartItemsContainer.appendChild(cartItem);
        });

        if (cartTotalElement) {
            cartTotalElement.textContent = "£" + total.toFixed(2);
        }

        const removeButtons =
            document.querySelectorAll(".remove-button");

        removeButtons.forEach(function (button) {
            button.addEventListener("click", function () {

                const index = Number(button.dataset.index);

                cart.splice(index, 1);

                saveCart();
                updateCartCount();
                displayCartItems();
            });
        });
    }

    addToCartButtons.forEach(function (button) {
        button.addEventListener("click", function () {

            const card = button.closest(".product-card");

            if (!card) {
                return;
            }

            const product = {
                name: card.querySelector("h3").textContent.trim(),
                price: card.querySelector(".price").textContent.trim(),
                image: card.querySelector("img").getAttribute("src")
            };

            cart.push(product);

            saveCart();
            updateCartCount();

            alert(product.name + " added to cart!");
        });
    });

    if (clearCartButton) {
        clearCartButton.addEventListener("click", function () {

            cart = [];

            saveCart();
            updateCartCount();
            displayCartItems();
        });
    }

    if (checkoutForm) {
        checkoutForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (cart.length === 0) {
                alert(
                    "Your cart is empty. Please add a phone before checkout."
                );

                window.location.href = "products.html";
                return;
            }

            cart = [];
            saveCart();

            window.location.href = "order-success.html";
        });
    }

    const brandFilter = document.getElementById("brand-filter");

function filterProducts() {

    const searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const selectedBrand = brandFilter
        ? brandFilter.value.toLowerCase()
        : "all";

    productCards.forEach(function (card) {

        const productName =
            card.querySelector("h3")
                .textContent
                .toLowerCase();

        const matchesSearch =
            productName.includes(searchText);

        const matchesBrand =
            selectedBrand === "all" ||
            productName.includes(selectedBrand);

        if (matchesSearch && matchesBrand) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }

    });
}

if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}

if (brandFilter) {
    brandFilter.addEventListener("change", filterProducts);
}
// View Details buttons

productCards.forEach(function (card) {

    const productName =
        card.querySelector("h3").textContent.trim();

    const productPrice =
        card.querySelector(".price").textContent.trim();

    const productImage =
        card.querySelector("img").getAttribute("src");

    const detailsButton = document.createElement("a");

    detailsButton.textContent = "View Details";

    detailsButton.className = "view-details-btn";

    detailsButton.href =
        "product-details.html?name=" +
        encodeURIComponent(productName) +
        "&price=" +
        encodeURIComponent(productPrice) +
        "&image=" +
        encodeURIComponent(productImage);

    card.appendChild(detailsButton);

});

    updateCartCount();
    displayCartItems();
// Contact Form

const contactForm = document.querySelector("form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        alert("✅ Thank you! Your message has been sent successfully.");

        contactForm.reset();
    });
}
// Load selected product details

const detailsName = document.getElementById("details-name");
const detailsPrice = document.getElementById("details-price");
const detailsImage = document.getElementById("details-image");
const detailsBrand = document.getElementById("details-brand");
const detailsAddButton = document.getElementById("details-add-to-cart");

if (detailsName && detailsPrice && detailsImage) {

    const urlParameters = new URLSearchParams(window.location.search);

    const selectedName = urlParameters.get("name");
    const selectedPrice = urlParameters.get("price");
    const selectedImage = urlParameters.get("image");

    if (selectedName) {
        detailsName.textContent = selectedName;

        if (detailsBrand) {
            detailsBrand.textContent = selectedName.split(" ")[0];
        }
    }

    if (selectedPrice) {
        detailsPrice.textContent = selectedPrice;
    }

    if (selectedImage) {
        detailsImage.src = selectedImage;
        detailsImage.alt = selectedName || "Selected smartphone";
    }
}

// Add selected product to cart from details page

if (detailsAddButton) {
    detailsAddButton.addEventListener("click", function () {

        const product = {
            name: detailsName.textContent.trim(),
            price: detailsPrice.textContent.trim(),
            image: detailsImage.getAttribute("src")
        };

        cart.push(product);
        saveCart();
        updateCartCount();

        alert(product.name + " added to cart!");
    });
}
});