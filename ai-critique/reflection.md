# Reflection Report

## 1. Where did the AI help and where did it make mistakes?
The AI was a massive time-saver for the boring stuff. It spat out the initial HTML layout and basic cart math in seconds.
However, it failed in edge cases and security.
It didn't sanitize inputs (causing XSS vulnerabilities), allowed discounts on empty carts, ignored accessibility (missing keyboard focus for errors), and used a flawed randomizer leading to duplicate Order IDs.


## 2. How did improved prompts change the results?
Initially,broad prompts like "Write a shopping cart" yielded superficial code that only worked for ideal scenarios. 
When I shifted to a strict reviewer role—using specific prompts like "sanitize inputs" and "implement focus management"—the AI stopped generating basic scripts and started providing robust, production-ready solutions.


## 3. What would you always check before trusting AI code?
Before trusting AI code, I always check three things: 
1. Security (ensuring user inputs are sanitized).
2. Edge cases (testing empty states or invalid inputs).
3. Accessibility (verifying keyboard navigation). 


## 4. Why is it important to be careful about what you paste into AI tools?
Pasting sensitive data (like API keys or credentials) into AI tools poses severe privacy and security risks. 
Additionally, pasting unstructured, massive code blocks can confuse the AI, leading to inaccurate results. 
Providing clean, focused context ensures safer and more precise outputs.