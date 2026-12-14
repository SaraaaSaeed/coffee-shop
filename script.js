
let cart = [];

const cartItems = document.getElementById("cart-items");
const totalElement = document.getElementById("total");
const cartCount = document.getElementById("cart-count");

// Add product to cart

function addToCart(name, price) {

    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
}

// Update shopping cart

function updateCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        const emptyMessage = document.createElement("li");
        emptyMessage.className = "empty-cart";
        emptyMessage.textContent = "Your cart is empty. Start shopping!";
        cartItems.appendChild(emptyMessage);
    }

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;
        count += item.quantity;

        const li = document.createElement("li");
        li.className = "cart-item";

        const info = document.createElement("span");
        info.textContent =
            `${item.name} x ${item.quantity} - ${item.price * item.quantity} $`;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.className = "remove-btn";

        removeButton.addEventListener("click", () => {
            removeFromCart(index);
        });

        li.appendChild(info);
        li.appendChild(removeButton);

        cartItems.appendChild(li);
    });

    totalElement.textContent = total + " $";
    cartCount.textContent = count;
}

// Remove product

function removeFromCart(index) {

    cart[index].quantity--;

    if (cart[index].quantity === 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// Clear cart

function clearCart() {

    cart = [];
    updateCart();
}

// Connect buttons

document.querySelectorAll(".add-btn").forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        addToCart(name, price);
    });
});

document.getElementById("clear-cart")
    .addEventListener("click", clearCart);

// Initial cart

updateCart();
