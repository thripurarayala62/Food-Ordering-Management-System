
const foods = [
    { id: 1, name: "Margherita Pizza", price: 199, category: "Pizza", emoji: "🍕" },
    { id: 2, name: "Cheese Burger", price: 149, category: "Burger", emoji: "🍔" },
    { id: 3, name: "Veg Pizza", price: 179, category: "Pizza", emoji: "🍕" },
    { id: 4, name: "French Fries", price: 99, category: "Burger", emoji: "🍟" },
    { id: 5, name: "Cold Coffee", price: 89, category: "Drinks", emoji: "🥤" },
    { id: 6, name: "Chocolate Cake", price: 129, category: "Dessert", emoji: "🍰" },
    { id: 7, name: "Fresh Juice", price: 79, category: "Drinks", emoji: "🧃" },
    { id: 8, name: "Ice Cream", price: 69, category: "Dessert", emoji: "🍨" },
    { id: 9, name: "Chicken Burger", price: 189, category: "Burger", emoji: "🍔" }
];

let cart = [];
let orders = [];
let selectedCategory = "All";

function displayMenu() {
    const list = document.getElementById("foodList");
    const search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    const filtered = foods.filter(food =>
        (selectedCategory === "All" || food.category === selectedCategory) &&
        food.name.toLowerCase().includes(search)
    );

    if (filtered.length === 0) {
        list.textContent = "No food items found.";
        return;
    }

    filtered.forEach(food => {
        const card = document.createElement("div");
        card.className = "food-card";

        const emoji = document.createElement("div");
        emoji.className = "food-image";
        emoji.textContent = food.emoji;

        const name = document.createElement("h3");
        name.textContent = food.name;

        const price = document.createElement("p");
        price.textContent = "₹" + food.price;

        const button = document.createElement("button");
        button.textContent = "Add to Cart";
        button.onclick = () => addToCart(food.id);

        card.append(emoji, name, price, button);
        list.appendChild(card);
    });
}

function filterCategory(category) {
    selectedCategory = category;
    displayMenu();
}

function addToCart(id) {
    const food = foods.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...food, quantity: 1 });
    }

    displayCart();
}

function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    displayCart();
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty!";
    }

    cart.forEach(item => {
        total += item.price * item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item";

        const details = document.createElement("span");
        details.textContent =
            `${item.emoji} ${item.name} - ₹${item.price} × ${item.quantity}`;

        const controls = document.createElement("div");

        const minus = document.createElement("button");
        minus.textContent = "-";
        minus.onclick = () => changeQuantity(item.id, -1);

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.onclick = () => changeQuantity(item.id, 1);

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.className = "remove";
        remove.onclick = () => removeItem(item.id);

        controls.append(minus, plus, remove);
        row.append(details, controls);
        cartItems.appendChild(row);
    });

    document.getElementById("total").textContent = total;
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Please add food items first!");
        return;
    }

    const order = {
        id: Date.now(),
        items: cart.map(item => ({ ...item })),
        total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    };

    orders.unshift(order);
    cart = [];

    displayCart();
    displayOrders();

    alert("Your order has been placed successfully!");
}

function displayOrders() {
    const history = document.getElementById("orderHistory");
    history.innerHTML = "";

    if (orders.length === 0) {
        history.textContent = "No orders placed yet.";
        return;
    }

    orders.forEach(order => {
        const card = document.createElement("div");
        card.className = "order-card";

        const heading = document.createElement("h3");
        heading.textContent = "Order #" + order.id;

        const items = document.createElement("p");
        items.textContent = order.items.map(item =>
            `${item.name} (${item.quantity})`
        ).join(", ");

        const total = document.createElement("p");
        total.textContent = "Total: ₹" + order.total;

        const status = document.createElement("p");
        status.textContent = "Status: Order Placed";

        card.append(heading, items, total, status);
        history.appendChild(card);
    });
}

displayMenu();
displayCart();
displayOrders();
