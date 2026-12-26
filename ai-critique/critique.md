Part4: code critique

Based on the testing and code review of the AI-generated discount feature,
I found the following issues:


1. Correctness 
Flawed State Management

Location: script.js, Lines 77-101
The  applyDiscount function (Lines 77-101) lacks empty cart validation. 
Unlike the form submission logic (Lines 147-150), it does not check items.length. 
This decoupling allows users to apply discounts to an empty cart, resulting in illogical UI states like a "-$0" discount (as shown in test-2.png).


2. Security 
Superficial Protection with Injection Risks

Location: script.js, Lines 91, 169, 185
While the AI safely used textContent (Lines 185, 192) and Object.prototype.
hasOwnProperty.call() (Line 91) to prevent basic XSS and prototype pollution, it failed to sanitize user inputs. 
Directly concatenating the raw name variable (Line 169) without character filtering leaves the application vulnerable to injection attacks in real-world backend scenarios.


3. Maintainability 
Hardcoded Magic Numbers

Location: script.js, Line 168
The order generation logic relies on a hardcoded formula: 
Math.floor(Math.random() * 900) + 100 (Line 168). This unprofessional approach limits order numbers to a 100-999 range, creating a high risk of duplicates. 
A robust UUID or timestamp-based generator should be used instead.


4. Accessibility
Missing Live Regions for Dynamic Updates

Location: script.js, Lines 184-195
The AI dynamically updates the UI to show success or error messages by changing textContent and toggling the hidden property. 
However, it fails to use ARIA live regions. For users relying on screen readers,
these crucial dynamic state changes will go completely unnoticed because the screen reader will not automatically announce the updated text.
