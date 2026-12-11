/**
 * @testcase TC-06: Cart is cleared after a page reload
 * @issue https://github.com/yprokhorenko/coffee-cart-cypress/issues/6
 */

import * as allure from "allure-js-commons";
import coffees from "../../data/coffees";
import { CartPage, Header } from "../../support";
import { openCartWith } from "../../support/flows";
import { cartLine, countItems } from "../../support/utils/cart";

const cartPage = new CartPage();
const header = new Header();

describe("[TC-06] Cart is cleared after a page reload", () => {
  it("shows an empty cart after page reload", () => {
    allure.severity("minor");
    allure.tags("cart", "reload");

    const lines = [cartLine(coffees.espresso), cartLine(coffees.mocha)];

    openCartWith(lines);

    // Confirm the cart contains the expected items before reloading.
    cartPage.verifyLines(lines);
    cartPage.verifyTotalFor(lines);
    header.verifyCartCounter(countItems(lines));

    cy.reload();
    cy.location("pathname").should("eq", "/cart");

    cartPage.verifyEmptyState();
    header.verifyCartCounter(0);
  });
});
