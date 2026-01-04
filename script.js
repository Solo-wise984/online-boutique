// 1. Dynamic Greeting
const greetingElement = document.getElementById('dynamic-greeting');
const hours = new Date().getHours();
const today = new Date().toLocaleDateString();
let timeText = "Good Morning";

if (hours >= 12 && hours < 17) timeText = "Good Afternoon";
if (hours >= 17) timeText = "Good Evening";

if(greetingElement) {
    greetingElement.innerText = `${timeText}! Today is ${today}`;
}

// 2. Shopping Cart Logic
let count = 0;
const cartDisplay = document.getElementById('cart-count');
const addButtons = document.querySelectorAll('.add-to-cart');

addButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        count++;
        cartDisplay.innerText = count;
        alert("Item added to cart!");
    });
});

// 3. Theme Toggle
const toggleBtn = document.getElementById('theme-toggle');
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
});

// 4. Simple Form Validation (for contact.html)
function validateForm() {
    const email = document.getElementById('email').value;
    if (!email.includes('@')) {
        alert("Please enter a valid email address.");
        return false;
    }
    return true;
}