/**
 * @testcase TC-04: Cart page shows the empty state and order contents
 * @issue https://github.com/yprokhorenko/coffee-cart-cypress/issues/4
 */

import * as allure from "allure-js-commons";
import coffees from "../../data/coffees";
import { CartPage, Header } from "../../support";
import { cartLine } from "../../support/utils/cart";
import { openCartWith } from "../../support/flows";

const cartPage = new CartPage();
const header = new Header();

describe("[TC-04] Cart page shows the empty state and order contents", () => {
  it("shows the empty-cart message when opening /cart with no items", () => {
    allure.severity("critical");
    allure.tags("cart");

    cartPage.visit();

    cartPage.verifyEmptyState();
    header.verifyCartCounter(0);
  });

  it("shows each added coffee with its quantity, subtotal, and correct total", () => {
    allure.severity("critical");
    allure.tags("cart");

    const lines = [cartLine(coffees.espresso), cartLine(coffees.mocha)];

    // Preconditions (empty cart, counter) are covered by TC-01/TC-02

    openCartWith(lines);

    cartPage.verifyLines(lines);
    cartPage.verifyTotalFor(lines);
  });

  it("merges repeated additions into one row with the right quantity and subtotal", () => {
    allure.severity("critical");
    allure.tags("cart");

    // Two cups only; promotion behavior is covered by TC-07.
    const lines = [cartLine(coffees.espresso, 2)];

    openCartWith(lines);

    cartPage.verifyLines(lines);
    cartPage.verifyTotalFor(lines);
  });
});
