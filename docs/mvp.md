# MVP: Expense tracker

## Goal

An app for automatic expense tracking. It helps one person see what they spend money on each month, with as little manual sorting as possible.

## In scope

- Register a purchase with a description, date and amount
- Categorize each purchase automatically, using simple keyword rules on the description
- Use the category "Other" when no rule matches
- Let the user correct the category
- Show a list of all purchases
- Show the total per category for each month
- Store data locally on the device, behind a separate storage layer so that cloud sync can be added later without changing the screens

## Not in scope

These are possible later milestones:

- Income and budgeting
- Login and cloud sync
- Web version
- AI categorization, behind the same interface as the keyword rules
- Multiple users

## Done when

- A purchase with a description, date and amount can be registered and appears in the list
- A new purchase gets a category without the user choosing one
- Changing a category updates the monthly totals
- Purchases and corrected categories are still there after restarting the app
