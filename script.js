const canteenName = "Campus Canteen";
const gstRate = 5;
let cart = [];



// FUNCTIONS

function calculateTotal(price, qty) {
    return price * qty;
}

const calculateGST = amount => amount * gstRate / 100;

function showFunctions() {
    let total = calculateTotal(100, 2);
    let gst = calculateGST(total);

    document.getElementById("functionResult").innerHTML =
        "Total: Rs." + total +
        "<br>GST: Rs." + gst;
}

// ADD TO CART

function addToCart(name, price) {
    let found = false;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].qty++;
            found = true;
        }
    }

    if (found === false) {
        cart.push({
            name: name,
            price: price,
            qty: 1
        });
    }

    displayCart();
}

// DISPLAY CART

function displayCart() {
    let total = 0;
    let result = "";

    for (let i = 0; i < cart.length; i++) {
        let amount = cart[i].price * cart[i].qty;
        total += amount;

        result += cart[i].name;
        result += " - Rs." + cart[i].price;
        result += " x " + cart[i].qty;

        result += "<button onclick='changeQty(" + i + ",1)'>+</button>";
        result += "<button onclick='changeQty(" + i + ",-1)'>-</button>";
        result += "<button onclick='removeItem(" + i + ")'>Remove</button>";
        result += "<br><br>";
    }

    let gst = calculateGST(total);
    let finalAmount = total + gst;

    result += "Subtotal: Rs." + total;
    result += "<br>GST: Rs." + gst.toFixed(2);
    result += "<br>Final Bill: Rs." + finalAmount.toFixed(2);

    if (cart.length === 0) {
        result = "Your cart is empty.";
    }

    document.getElementById("cart").innerHTML = result;
}

// CHANGE QUANTITY

function changeQty(index, value) {
    cart[index].qty += value;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

// REMOVE ITEM

function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}

// PLACE ORDER

function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        let answer = confirm("Confirm your order?");

        if (answer) {
            let name = prompt("Enter your name:");

            if (name) {
                alert("Thank you " + name + "! Order placed.");
                cart = [];
                displayCart();
            }
        }
    }
}
// Typewriter Effect

var typewriter = new Typewriter('#typing-text', {
    loop: true,
    delay: 60
});

typewriter
    .typeString('Welcome to Campus Canteen!')
    .pauseFor(1500)
    .deleteAll()
    .typeString('Order Your Favourite Food!')
    .pauseFor(1500)
    .deleteAll()
    .typeString('Fresh Food, Happy Campus!')
    .pauseFor(1500)
    .deleteAll()
    .start();


// Particles Effect

particlesJS("particles-js", {
    particles: {
        number: {
            value: 50
        },
        color: {
            value: "#ffffff"
        },
        shape: {
            type: "circle"
        },
        opacity: {
            value: 1
        },
        size: {
            value: 6
        },
        move: {
            enable: true,
            speed: 2
        },
        line_linked: {
            enable: true,
            distance: 130,
            color: "#ffffff",
            opacity: 0.3,
            width: 1
        }
    }
});

// Vanilla Tilt Effect
VanillaTilt.init(document.querySelectorAll(".food"), {
    max: 10,
    speed: 400
});
// PAGE LOADED EVENT

document.addEventListener("DOMContentLoaded", function() {
    console.log("Campus Canteen Loaded");
      gsap.from("header h1", {
        opacity: 0,
        y: -40,
        duration: 1.5
    });

    
    // AOS ANIMATION
    AOS.init({
    duration: 1000,
    once: true
    });

});