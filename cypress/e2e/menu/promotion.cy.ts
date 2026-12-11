/**
 * @testcase TC-07: Third-coffee promotion is applied or declined correctly
 * @issue https://github.com/yprokhorenko/coffee-cart-cypress/issues/7
 */

import * as allure from "allure-js-commons";
import coffees, { discountedMocha } from "../../data/coffees";
import { CartPage, Header, MenuPage, PromotionModal } from "../../support";
import { cartLine, countItems, type CartLine } from "../../support/utils/cart";

const menuPage = new MenuPage();
const cartPage = new CartPage();
const header = new Header();
const promotionModal = new PromotionModal();

const firstTwo = [cartLine(coffees.espresso), cartLine(coffees.cappuccino)];
const third = cartLine(coffees.americano);

function addThreeCoffeesAndVerifyPromotion(): void {
  menuPage.addCoffees(firstTwo);
  promotionModal.verifyNotOffered();

  menuPage.addCoffee(third.coffee);
  promotionModal.verifyOffered();
}

function verifyCart(lines: ReadonlyArray<CartLine>): void {
  header.openCart();

  header.verifyCartCounter(countItems(lines));
  cartPage.verifyLines(lines);
  cartPage.verifyTotalFor(lines);
}

describe("[TC-07] Third-coffee promotion is applied or declined correctly", () => {
  beforeEach(() => {
    menuPage.visit();
    header.verifyCartCounter(0);
    menuPage.verifyEmptyCartState();
  });

  it("adds discounted Mocha when the promotion is accepted", () => {
    allure.severity("critical");
    allure.tags("promotion", "cart");

    addThreeCoffeesAndVerifyPromotion();

    promotionModal.accept();

    verifyCart([...firstTwo, third, cartLine(discountedMocha)]);
  });

  it("leaves the cart unchanged when the promotion is declined", () => {
    allure.severity("critical");
    allure.tags("promotion", "cart");

    addThreeCoffeesAndVerifyPromotion();

    promotionModal.decline();

    verifyCart([...firstTwo, third]);
  });
});
