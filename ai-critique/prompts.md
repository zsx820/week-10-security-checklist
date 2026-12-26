# Part 1: Prompting

## Prompt 1 (short, no context)
> Add a student discount code feature to my campus shop website.

### AI response 1
Added a client-side student discount code feature to your campus shop — no backend required.
How it works

Code STUDENT10 = 10% off. Enter it in the new "Student discount code" box and click Apply (or press Enter). Case-insensitive, ignores surrounding spaces, and shows a clear error for invalid codes.
A discount line displays the amount saved (e.g. Student discount (STUDENT10, 10%): −¥2.70) and the total updates immediately — including for items added afterwards.
Remove drops the discount while keeping the order; Clear order and a successful checkout reset both the order and the code. The order confirmation now includes the savings (e.g. saved ¥0.60 (total ¥5.40)).
To change the code or percentage, edit DISCOUNT_CODES at the top of script.js.

Files changed (in C:\Users\张善翔\OneDrive\Desktop\week05\campus-shop-main)

index.html — added discount UI; fixed malformed/duplicate tags and the duplicate #message element; added #products and #order so your existing desktop two-column CSS actually applies.
script.js — replaced the duplicate submit handlers and showMessage definitions with one clean implementation; fixed the "Total: ¥Total: ¥12" bug; uses integer-cent math and textContent (safe against HTML injection, consistent with your Week 7 reflection).
style.css — styled the discount box, status states, discount line and message box; fixed the undefined var(--blue) in .secondary; added a 2-column phone grid for the product cards.
README.md — documented the feature and how to extend it.

Verification:​ tested in headless Edge — invalid code, valid lowercase/spaced code, adding items after discount, remove, clear, full checkout with savings, and XSS-safe name handling all passed; checked desktop and mobile layouts visually.
One caveat worth noting for your portfolio: since the site is static, the code is visible in browser JavaScript. A real shop would validate discount codes on the server.


# Prompt 2: Add Student Discount Feature (With Context)

**Task**: Add a client-side student discount code feature to my existing campus shop website. No backend integration is required.

**Requirements**:
1. **UI Component**: Add a new "Student discount code" input box and an "Apply" button.
2. **Interaction**: The discount should be applied when the user clicks "Apply" or presses "Enter".
3. **Discount Logic**: 
   - Implement a hardcoded discount code: `STUDENT10` (Case-insensitive).
   - It should provide a 10% discount.
   - Display the amount saved (e.g., "Student discount (STUDENT10, 10%): -$1.70") and update the Total price immediately.
4. **State Management**: 
   - Allow removing the discount while keeping the current order items.
   - Clearing the entire order must reset both the discount state and the input field.

**Context & Rules**:
- **Design Rule**: The new UI components must match the existing CSS styles. Do not use inline styles; reuse existing classes from `style.css`.
- **Security Rule**: To prevent XSS (Cross-Site Scripting) vulnerabilities, DO NOT use `innerHTML` to render user inputs or dynamic messages. You must use `textContent` instead.
- **Code Context**: The current discount configurations are stored in the `DISCOUNT_CODES` object at the top of `script.js`. Please integrate the new logic with this existing structure.

### Comparison & Improvement
Compared to Prompt 1, Prompt 2 introduces explicit **Context and Rules** (Design, Security, and Code Context). 

**Reason for improvement**: 
In Prompt 1, the AI lacked project-specific constraints, which often leads to generic code that might break existing UI designs or introduce security flaws (like using `innerHTML`).
By providing specific security rules (forcing the use of `textContent`) and design constraints in Prompt 2, the AI is guided to generate code that is not only functionally correct but also secure and visually consistent with the existing codebase.
