// 1. Find the parts of the page we need to work with
const addButtons = document.querySelectorAll(".add");
const orderList = document.querySelector("#order-list");
const totalText = document.querySelector("#total");
const discountCodeInput = document.querySelector("#discount-code");
const applyDiscountButton = document.querySelector("#apply-discount");
const removeDiscountButton = document.querySelector("#remove-discount");
const discountStatus = document.querySelector("#discount-status");
const discountLine = document.querySelector("#discount-line");
const discountLabel = document.querySelector("#discount-label");
const discountAmountText = document.querySelector("#discount-amount");
const clearButton = document.querySelector("#clear");
const form = document.querySelector("#order-form");
const message = document.querySelector("#message");

// 2. Student discount codes and the order state
const DISCOUNT_CODES = {
  STUDENT10: 0.10 // 10% off for students
};

let items = [];         // each added item: { name, price }
let appliedCode = null; // the code currently applied, or null
let discountRate = 0;   // 0.10 when STUDENT10 is applied

// 3. Helper: format cents as a price string (1080 -> "10.80", 1200 -> "12")
function formatMoney(cents) {
  const value = cents / 100;
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

// 4. Recalculate the subtotal, discount and final total, then update the page
function updateTotals() {
  const subtotalCents = items.reduce(function (sum, item) {
    return sum + Math.round(item.price * 100);
  }, 0);
  const discountCents = Math.round(subtotalCents * discountRate);
  const totalCents = subtotalCents - discountCents;

  totalText.textContent = formatMoney(totalCents);

  if (appliedCode !== null) {
    discountLabel.textContent = "Student discount (" + appliedCode + ", " +
      Math.round(discountRate * 100) + "%):";
    discountAmountText.textContent = formatMoney(discountCents);
    discountLine.hidden = false;
    removeDiscountButton.hidden = false;
  } else {
    discountLine.hidden = true;
    removeDiscountButton.hidden = true;
  }

  return { subtotalCents: subtotalCents, discountCents: discountCents, totalCents: totalCents };
}

// 5. When any "Add" button is clicked, add that item to the order
addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    // The first time, remove the "Nothing added yet." line
    if (items.length === 0) {
      orderList.innerHTML = "";
    }

    // Make a new list item and put it on the page
    const li = document.createElement("li");
    li.textContent = name + "  ¥" + price;
    orderList.appendChild(li);

    items.push({ name: name, price: price });
    updateTotals();
  });
});

// 6. Apply a student discount code
function applyDiscount() {
  const code = discountCodeInput.value.trim().toUpperCase();

  if (items.length === 0) {
        showDiscountStatus("Your cart is empty. Please add items first.", "error");
        return;
    }

  if (code === "") {
    showDiscountStatus("Please enter a discount code.", "error");
    return;
  }

  if (appliedCode === code) {
    showDiscountStatus("Code " + code + " is already applied.", "success");
    return;
  }

  // Check our own object instead of using innerHTML, so odd input stays safe
  if (!Object.prototype.hasOwnProperty.call(DISCOUNT_CODES, code)) {
    showDiscountStatus("Invalid code. Try STUDENT10 for 10% off.", "error");
    return;
  }

  appliedCode = code;
  discountRate = DISCOUNT_CODES[code];
  updateTotals();
  showDiscountStatus("Code " + code + " applied: " +
    Math.round(discountRate * 100) + "% off your order.", "success");
}

applyDiscountButton.addEventListener("click", applyDiscount);
discountCodeInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault(); // apply the code instead of submitting the order
    applyDiscount();
  }
});

// 7. Remove an applied discount without clearing the order
removeDiscountButton.addEventListener("click", function () {
  appliedCode = null;
  discountRate = 0;
  discountCodeInput.value = "";
  updateTotals();
  showDiscountStatus("Discount removed.", "success");
});

// 8. Clear the order and start again (also resets the discount)
function clearOrder() {
  items = [];
  appliedCode = null;
  discountRate = 0;
  discountCodeInput.value = "";
  discountStatus.hidden = true;
  message.hidden = true;

  orderList.textContent = "";
  const empty = document.createElement("li");
  empty.className = "empty";
  empty.textContent = "Nothing added yet.";
  orderList.appendChild(empty);

  updateTotals();
}

clearButton.addEventListener("click", clearOrder);

// 9. When the form is submitted, check it and show a confirmation
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the browser reloading the page

  const name = document.querySelector("#name").value.trim();
  const pickup = document.querySelector("#pickup").value;

  if (items.length === 0) {
    showMessage("Please add at least one item first.", "error");
    return;
  }

  if (name === "") {
    showMessage("Please enter your name.", "error");
    return;
  }

  if (pickup === "") {
    showMessage("Please choose a time.", "error");
    return;
  }

  if (name.length > 30) {
    showMessage("Please use a name of 30 characters or fewer.", "error");
    return;
  }

  const totals = updateTotals();
  const orderId = Date.now().toString(); 

  const safeName = name.replace(/[<>&"'`]/g, (match) => {
    const escapeMap = { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;', '`': '&#96;' };
    return escapeMap[match];
  });
  let confirmation = "Thanks " + safeName + "! Order #" + orderId +
    " will be ready at " + pickup + ".";

  if (appliedCode !== null) {
    confirmation += " Student discount " + appliedCode + " saved ¥" +
      formatMoney(totals.discountCents) + " (total ¥" +
      formatMoney(totals.totalCents) + ").";
  }

  clearOrder();
  form.reset();
  showMessage(confirmation, "success");
});

// 10. Show a message box
function showMessage(text, type) {
  message.textContent = text;
  message.className = "message " + type;
  message.hidden = false;

  discountStatus.setAttribute('tabindex', '-1');
  discountStatus.focus();
}

// 11. Show a message under the discount code box
function showDiscountStatus(text, type) {
  discountStatus.textContent = text;
  discountStatus.className = "discount-status " + type;
  discountStatus.hidden = false;
}
