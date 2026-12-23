// CAMPUS CANTEEN
// MODULE 1: VARIABLES AND SCOPE

const canteenName = "Campus Canteen";
const gstRate = 5;
let cart = [];

function showVariables() {
    var food = "Biryani";
    let quantity = 2;
    const price = 150;

    let result = "Canteen: " + canteenName;
    result += "<br>Food: " + food;
    result += "<br>Quantity: " + quantity;
    result += "<br>Price: Rs. " + price;

    if (true) {
        let discount = 20;
        result += "<br>Discount: Rs. " + discount;
    }

    function innerDisplay() {
        console.log(canteenName);
    }

    innerDisplay();
    document.getElementById("variableResult").innerHTML = result;
    console.log(food, quantity, price);
}

// Global scope
let collegeName = "My College";

function showGlobalScope() {
    console.log(collegeName);
}

// MODULE 2: FUNCTIONS

function calculateTotal(price, qty) {
    return price * qty;
}

const calculateGST = function(amount) {
    return amount * gstRate / 100;
};

const calculateDiscount = amount => amount * 10 / 100;

function welcome() {
    return "Welcome to " + canteenName;
}

function showMessage() {
    console.log("Thank you for visiting.");
}

function showFunctions() {
    let total = calculateTotal(100, 2);
    let gst = calculateGST(total);
    let discount = calculateDiscount(total);

    document.getElementById("functionResult").innerHTML =
        "Total: Rs. " + total +
        "<br>GST: Rs. " + gst +
        "<br>Discount: Rs. " + discount +
        "<br>" + welcome();

    showMessage();

    setTimeout(function() {
        console.log("Function completed");
    }, 500);
}

// IIFE
(function() {
    console.log(canteenName + " is ready");
})();

// MODULE 3: EVENTS

function showEventMessage(message) {
    let output = document.getElementById("eventResult");

    if (output) {
        output.innerHTML = message;
    }
}

function triggerEvent() {
    showEventMessage("Button click event is working!");
}

function doubleClickDemo() {
    showEventMessage("Double click event is working!");
}

function mouseOverDemo() {
    showEventMessage("Mouse is over the box.");
}

function mouseOutDemo() {
    showEventMessage("Mouse left the box.");
}

function mouseDownDemo() {
    showEventMessage("Mouse button pressed.");
}

function mouseUpDemo() {
    showEventMessage("Mouse button released.");
}

function mouseMoveDemo() {
    showEventMessage("Mouse is moving.");
}

// Keyboard events
document.addEventListener("keydown", function(event) {
    console.log("Key pressed: " + event.key);
});

document.addEventListener("keyup", function(event) {
    console.log("Key released: " + event.key);
});

// Window events
window.addEventListener("load", function() {
    console.log("Page loaded");
});

window.addEventListener("resize", function() {
    console.log("Window resized");
});

window.addEventListener("scroll", function() {
    console.log("Page scrolled");
});

// MODULE 4: FORM EVENTS

function formDemo() {
    let input = document.getElementById("eventInput");
    let output = document.getElementById("eventResult");

    if (input && output) {
        output.innerHTML = "You entered: " + input.value;
    }
}

function focusDemo() {
    showEventMessage("Input field focused.");
}

function blurDemo() {
    showEventMessage("Input field lost focus.");
}

function changeDemo() {
    showEventMessage("Input value changed.");
}

let orderForm = document.getElementById("orderForm");

if (orderForm) {
    orderForm.addEventListener("submit", function(event) {
        event.preventDefault();
        showEventMessage("Form submitted successfully.");
    });
}

// MODULE 5: EVENT HANDLING

let eventButton = document.getElementById("eventBtn");

if (eventButton) {
    eventButton.addEventListener("click", triggerEvent);
}

let propertyButton = document.getElementById("propertyBtn");

if (propertyButton) {
    propertyButton.onclick = function() {
        showEventMessage("DOM event property is working.");
    };
}

// Programmatic click
function autoClick() {
    if (eventButton) {
        eventButton.click();
    }
}

// Remove event
function removeEvent() {
    if (eventButton) {
        eventButton.removeEventListener("click", triggerEvent);
        showEventMessage("Event removed.");
    }
}

// Dispatch event
function dispatchDemo() {
    let custom = new Event("myEvent");
    document.dispatchEvent(custom);
}

document.addEventListener("myEvent", function() {
    showEventMessage("Custom event triggered.");
});

// Custom event
function customEvent() {
    let update = new CustomEvent("cartUpdate");
    document.dispatchEvent(update);
}

document.addEventListener("cartUpdate", function() {
    console.log("Cart updated");
});

// MODULE 6: POPUP BOXES

function showAlert() {
    alert("Welcome to " + canteenName);
}

function showConfirm() {
    let answer = confirm("Do you want to continue?");

    if (answer) {
        alert("You selected OK.");
    } else {
        alert("You selected Cancel.");
    }
}

function showPrompt() {
    let customer = prompt("Enter your name:");

    if (customer) {
        document.getElementById("popupResult").innerHTML =
            "Welcome " + customer;
    }
}

// MODULE 7: FOOD MENU AND CART

function addToCart(name, price) {
    let found = cart.find(function(item) {
        return item.name === name;
    });

    if (found) {
        found.qty++;
    } else {
        cart.push({
            name: name,
            price: price,
            qty: 1
        });
    }

    displayCart();
    customEvent();
}

// Display cart
function displayCart() {
    let cartBox = document.getElementById("cart");

    if (!cartBox) {
        return;
    }

    let subtotal = 0;
    let result = "";

    if (cart.length === 0) {
        cartBox.innerHTML = "Your cart is empty.";
        return;
    }

    cart.forEach(function(item, index) {
        let itemTotal = item.price * item.qty;
        subtotal += itemTotal;

        result += "<div class='cart-item'>";
        result += "<span>" + item.name + "</span>";
        result += "<span>Rs. " + item.price + "</span>";
        result += "<span>Qty: " + item.qty + "</span>";

        result += "<button onclick='changeQty(" + index + ",1)'>+</button>";
        result += "<button onclick='changeQty(" + index + ",-1)'>-</button>";
        result += "<button onclick='removeItem(" + index + ")'>Remove</button>";

        result += "<span>Total: Rs. " + itemTotal + "</span>";
        result += "</div>";
    });

    let gst = calculateGST(subtotal);
    let discount = calculateDiscount(subtotal);
    let finalAmount = subtotal + gst - discount;

    result += "<hr>";
    result += "<p>Subtotal: Rs. " + subtotal.toFixed(2) + "</p>";
    result += "<p>GST: Rs. " + gst.toFixed(2) + "</p>";
    result += "<p>Discount: Rs. " + discount.toFixed(2) + "</p>";
    result += "<h3>Final Bill: Rs. " + finalAmount.toFixed(2) + "</h3>";

    cartBox.innerHTML = result;
}

// Change quantity
function changeQty(index, amount) {
    if (!cart[index]) {
        return;
    }

    cart[index].qty += amount;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}

// Clear cart
function clearCart() {
    cart = [];
    displayCart();
}

// Place order
function placeOrder() {
    if (cart.length === 0) {
        alert("Please add food items first.");
        return;
    }

    let answer = confirm("Do you want to place this order?");

    if (answer) {
        let customer = prompt("Enter your name:");

        if (customer && customer.trim() !== "") {
            alert("Thank you " + customer + "! Your order is placed.");
            clearCart();
        }
    }
}

// MODULE 8: EXTRA EVENTS

let foodSearch = document.getElementById("foodSearch");

if (foodSearch) {
    foodSearch.addEventListener("input", function() {
        console.log("Food search: " + foodSearch.value);
    });
}

let menuItems = document.querySelectorAll(".food-card");

menuItems.forEach(function(card) {
    card.addEventListener("mouseover", function() {
        card.style.transform = "scale(1.02)";
    });

    card.addEventListener("mouseout", function() {
        card.style.transform = "scale(1)";
    });
});

// MODULE 9: PAGE INITIALIZATION

document.addEventListener("DOMContentLoaded", function() {
    console.log("Welcome to Campus Canteen");
    showGlobalScope();

    let result = document.getElementById("cart");

    if (result && cart.length === 0) {
        result.innerHTML = "Your cart is empty.";
    }
});