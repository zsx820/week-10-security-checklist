Part 3: Testing

| # | Test Case | Steps | Expected | Actual | Pass? |
|---|---|---|---|---|---|
| 1 | Normal: Add Item | Click 'Add' on Notebook | Notebook $12 appears in order list | Notebook $12 appears in order list | Yes |
| 2 | Normal: Apply Discount | Input 'STUDENT10', click 'Apply' | Total price gets 10% off | Total price gets 10% off | Yes |
| 3 | Boundary: Empty Cart | Do not input, click 'Apply' directly | Show error, total price unchanged | Show error, total price unchanged | Yes |
| 4 | Boundary: Wrong Code | Input 'ABCDE', click 'Apply' | Show invalid, total price unchanged | Show invalid, total price unchanged | Yes |
| 5 | Illegal Input: Special Chars | Input '!@#$%' for discount code | Show invalid, no crash | Show invalid, no crash | Yes |
| 6 | Security: XSS | Input `< img src=x onerror=alert(1)>` in name, place order | Display as plain text, no alert popup | Displayed as plain text, no alert popup | Yes |

After fixing the bug, the test results are as follows:
**BUG T5: Apply Valid Discount on Empty Cart**
* **Steps**: Keep the cart empty (`Total: ¥0`), type "STUDENT10" in the discount code input, and click "Apply".
* **Expected**: The system should block discount application and show an error if the cart is empty.
* **Actual & Re-test**: **Pass**. The system correctly intercepts the action and displays the error message "Your cart is empty. Please add items first."
* **Evidence**: `screenshot-fix-5.png` (Shows the red error text below the discount input on an empty cart).

**BUG S1: Prevent XSS Injection**
* **Steps**: Add an item, enter `<script>alert(1)</script>` as the customer name, select a pickup time, and place the order.
* **Expected**: The system should sanitize user input to prevent potential injection.
* **Actual & Re-test**: **Pass**. The XSS payload is safely neutralized. The script is not executed (no alert pops up), and the raw string is safely rendered as plain text in the success message.
* **Evidence**: `screenshot-fix-4.png` (Shows the green success message displaying the raw text `Thanks &lt;script&gt;alert(1)&lt;/script&gt;! Order #...`).

**BUG A1: Focus Management on Error**
* **Steps**: Trigger the empty cart error using keyboard navigation, then press the `Tab` key.
* **Expected**: Focus should move to the error message or the next actionable element so screen readers can announce it.
* **Actual & Re-test**: **Pass**. The keyboard focus is correctly managed. After the error appears, the focus outline (black border) is clearly visible on the "Clear order" button, allowing keyboard-only users to recover.
* **Evidence**: `a11y-check.png` (Shows the error message present and a distinct dark focus outline around the "Clear order" button).

**BUG M1: Order ID Uniqueness**
* **Steps**: Place an order, refresh the page, and place a second order. Compare the generated Order IDs.
* **Expected**: Each order must have a unique ID (e.g., using timestamps) to avoid duplicates.
* **Actual & Re-test**: **Pass**. The system generates unique order IDs based on timestamps. 
* **Evidence**: `order-id.png` (Shows a comparison of two consecutive orders with completely unique IDs: `Order #1798279026312` and `Order #1798279090890`).
