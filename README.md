# Pink Market

Angular class project adapted from TaskFlow to a product catalogue.

## Run

Use Node.js 24.22 or a newer Node.js 24 release.

```bash
npm ci
npm start
```

Open http://localhost:4200. Compile with `npm run build`.

## Components and data flow

- Header is the root component and displays Catalogue.
- Catalogue owns the product and category signals and injects CartService. CartService owns private cart state and exposes readonly items, computed count and total, plus add and clear methods.
- ProductCard receives a Product through input.required and emits it through output when its button is clicked.
- The parent binds [product] and listens for (added), then calls CartService.add to update the cart immutably.
- Repeated cart entries are allowed and tracked by position. Catalogue entries use unique product IDs.
- Category selection filters the catalogue. Clear cart calls CartService.clear, which uses set([]).

The category filter, sample product names and cart summary adapt the classroom catalogue example to this project.

## Class progress

- November 14 and 20 — templates, task lists, pipes and component composition.
- November 21 — signals, computed values and input for task creation.
- December 3 — product catalogue, categories, required inputs and output events.

## Tests

Run `npm test -- --watch=false` to check that clicking a product card updates the shared cart and its total, and that clearing it restores the empty state.

## Save a session

```bash
git status
git add .
git commit -m "Class YYYY-MM-DD - lesson topic"
git push
```
