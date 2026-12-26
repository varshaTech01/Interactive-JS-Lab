const canteenName = "Campus Canteen";
const gstRate = 5;
let cart = [];

// VARIABLES AND SCOPE

function showVariables() {
    var food = "Biryani";
    let quantity = 2;
    const price = 150;

    let result = "Canteen: " + canteenName;
    result += "<br>Food: " + food;
    result += "<br>Quantity: " + quantity;
    result += "<br>Price: Rs." + price;

    document.getElementById("variableResult").innerHTML = result;

    console.log(food, quantity, price);
}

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
// POPUP BOXES

function showAlert() {
    alert("Welcome to " + canteenName);
}

function showConfirm() {
    let answer = confirm("Do you want to continue?");

    if (answer) {
        alert("Thank you!");
    }
}

function showPrompt() {
    let name = prompt("Enter your name:");

    if (name) {
        document.getElementById("eventResult").innerHTML =
            "Welcome " + name;
    }
}