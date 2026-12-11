/**
 * @testcase TC-08: Checkout submits the order with the correct contents and total
 * @issue https://github.com/yprokhorenko/coffee-cart-cypress/issues/8
 */

import * as allure from "allure-js-commons";
import coffees from "../../data/coffees";
import customers from "../../data/customers";
import {
  CartPage,
  Header,
  MenuPage,
  PaymentModal,
  Snackbar,
} from "../../support";
import { openCartWith } from "../../support/flows";
import { cartLine } from "../../support/utils/cart";

const menuPage = new MenuPage();
const cartPage = new CartPage();
const header = new Header();
const paymentModal = new PaymentModal();
const snackbar = new Snackbar();

const CONFIRMATION =
  "Thanks for your purchase. Please check your email for payment.";

describe("[TC-08] Checkout submits the order with the correct contents and total", () => {
  it("submits the order, confirms it, and empties the cart", () => {
    allure.severity("critical");
    allure.tags("checkout", "cart");

    const lines = [cartLine(coffees.espresso), cartLine(coffees.mocha)];

    // Steps 1-3: the cart holds exactly what is about to be ordered ($18.00).
    openCartWith(lines);
    cartPage.verifyLines(lines);
    cartPage.verifyTotalFor(lines);

    // Steps 4-5: checkout with the required customer details.
    cartPage.checkout();
    paymentModal.verifyOpened();
    paymentModal.fill(customers.valid);
    paymentModal.submit();

    // The confirmation disappears quickly, so it is checked before the other results.
    snackbar.verifySuccess(CONFIRMATION);

    // Post-checkout state: back on the menu page with an empty cart.
    menuPage.verifyOpened();
    header.verifyCartCounter(0);
    menuPage.verifyEmptyCartState();
    header.openCart();
    cartPage.verifyEmptyState();
  });
});
