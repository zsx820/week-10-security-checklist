Fix1:corrctness
function applyDiscount() {
    if (items.length === 0) {
        showDiscountStatus("Your cart is empty. Please add items first.", true);
        return;
    }
    //  ...
}

Fix2:maintainability
// Before fixxing
 const orderId = Math.floor(Math.random() * 900) + 100;

// After fixxing
const orderId = Date.now().toString();



Fix3:accessibility
function showDiscountStatus(message, isError) {
    const statusEl = document.getElementById('discount-status');
    statusEl.textContent = message;
    statusEl.classList.toggle('error', isError);
    statusEl.hidden = false;
    
    statusEl.setAttribute('tabindex', '-1');
    statusEl.focus(); 
}


Fix4: security
// Before fixxing
let confirmation = "Thanks " + name + "! Order #" + orderId +
    " will be ready at " + pickup + ".";

// After fixxing
const safeName = name.replace(/[<>&"'`]/g, (match) => {
    const escapeMap = { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;', '`': '&#96;' };
    return escapeMap[match];
  });
  let confirmation = "Thanks " + safeName + "! Order #" + orderId +
    " will be ready at " + pickup + ".";