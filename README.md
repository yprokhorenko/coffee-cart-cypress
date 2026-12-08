# ☕ Coffee Cart — Cypress E2E

[![E2E](https://github.com/yprokhorenko/coffee-cart-cypress/actions/workflows/e2e.yml/badge.svg)](https://github.com/yprokhorenko/coffee-cart-cypress/actions/workflows/e2e.yml)
[![Allure report](https://img.shields.io/badge/Allure-report-FF6F00)](https://yprokhorenko.github.io/coffee-cart-cypress/reports/main/)
[![Cypress](https://img.shields.io/badge/Cypress-16.2.1-17202C?logo=cypress)](https://www.cypress.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

End-to-end tests for [coffee-cart.app](https://coffee-cart.app), a small Vue demo shop (menu → cart → third-coffee promotion → checkout), built with **Cypress** and **TypeScript**.

## ✨ Highlights

- **No selectors in specs.** Tests use only actions and checks exposed by Page Objects.
- **Expected values come from data, not from the UI.** Prices live in a typed catalog, and totals are computed in integer cents.
- **Reliable assertions.** A whole cart is verified in one retried check, and items are matched by exact name (`Espresso` never matches `Espresso Macchiato`).
- **Traceable.** One GitHub Issue per test case (`TC-xx`), referenced in the spec header.

## 🧪 Test cases

Tracked as [GitHub Issues](https://github.com/yprokhorenko/coffee-cart-cypress/issues), one spec per case.

| ID    | Scenario                                                       | Spec                                                                              |
| ----- | -------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| TC-01 | Menu displays every catalog coffee with its price              | [menu-page.cy.ts](cypress/e2e/menu/menu-page.cy.ts)                               |
| TC-02 | Adding coffee updates the cart counter and total               | [add-to-cart.cy.ts](cypress/e2e/menu/add-to-cart.cy.ts)                           |
| TC-03 | Adding coffee by right-click requires confirmation             | [add-to-cart-confirmation.cy.ts](cypress/e2e/menu/add-to-cart-confirmation.cy.ts) |
| TC-04 | Cart page displays its empty state and order contents          | [cart-content.cy.ts](cypress/e2e/cart/cart-content.cy.ts)                         |
| TC-05 | Cart quantity controls update quantities and totals            | [cart-quantity.cy.ts](cypress/e2e/cart/cart-quantity.cy.ts)                       |
| TC-06 | Cart is cleared after a page reload                            | [cart-reset-after-reload.cy.ts](cypress/e2e/cart/cart-reset-after-reload.cy.ts)   |
| TC-07 | Third-coffee promotion is applied or declined correctly        | [promotion.cy.ts](cypress/e2e/menu/promotion.cy.ts)                               |
| TC-08 | Checkout submits the order with the correct contents and total | [checkout.cy.ts](cypress/e2e/checkout/checkout.cy.ts)                             |

## 👀 What a test looks like

```ts
it("increases the quantity and updates subtotal and total", () => {
  openCartWith([cartLine(coffees.espresso)]);

  cartPage.increase(coffees.espresso);

  const lines = [cartLine(coffees.espresso, 2)];
  cartPage.verifyLines(lines);
  cartPage.verifyTotalFor(lines);
  header.verifyCartCounter(countItems(lines));
});
```

## 💡 Good to know about the app

- **The cart lives only in memory,** so a reload empties it (TC-06). Tests navigate with header links and never use `cy.visit` in the middle of a flow.
- **The promotion appears when the item count reaches a multiple of 3** (left click only) and fades in and out over 3 seconds. Other tests stay at two cups or fewer.
- **After checkout** the app shows a message for about 3.6 seconds, clears the cart, and redirects to the menu. It shows no order summary, so the order is verified on the cart page right before submitting.

## 🚀 Quick start

Requires **Node.js 22+**.

```bash
npm ci
npm test                 # whole suite, headless
npm run cy:open          # interactive runner
npm run typecheck        # TypeScript check
npm run format:check     # Prettier check
```

One spec, or another environment:

```bash
npx cypress run --spec "cypress/e2e/checkout/checkout.cy.ts"
CYPRESS_BASE_URL=http://localhost:3000 npm test
```

## 📁 Project structure

```text
cypress/
├── e2e/                  # specs by domain: menu, cart, checkout
├── data/                 # catalog and customer details
└── support/
    ├── pages/            # Page Objects
    ├── components/       # reusable UI components
    ├── modals/           # confirmation, promotion, and payment dialogs
    ├── flows.ts          # shared setup, e.g. openCartWith(lines)
    └── utils/            # cart and money helpers
```

Specs call flows and Page Objects; data and utils feed both.

**Adding a test:** open an issue (`[TC-xx] …`), add `cypress/e2e/<domain>/<name>.cy.ts` using existing Page Objects (extend them if a step is missing), then commit as `test: add TC-xx …`.

## 📊 CI and Allure report

GitHub Actions runs the suite in Chrome (1920×1080) on pushes to `main` and on pull requests, then publishes an [Allure report](https://yprokhorenko.github.io/coffee-cart-cypress/reports/main/) to GitHub Pages. Same-repository PRs get `reports/pr-<PR-number>/`; failure screenshots and report artifacts are attached to each [workflow run](https://github.com/yprokhorenko/coffee-cart-cypress/actions/workflows/e2e.yml).

## 🔭 Not covered yet

Cart preview on hover, title translation on double click, payment form validation, and the `?ad=1` and `?breakable=1` modes. Planned work is tracked in [Issues](https://github.com/yprokhorenko/coffee-cart-cypress/issues).
 