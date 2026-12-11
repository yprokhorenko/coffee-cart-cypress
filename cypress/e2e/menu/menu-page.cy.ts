/**
 * @testcase TC-01: Menu shows every catalog coffee with its price
 * @issue https://github.com/yprokhorenko/coffee-cart-cypress/issues/1
 */

import * as allure from "allure-js-commons";
import { Header, MenuPage } from "../../support";
import coffees from "../../data/coffees";

const menuPage = new MenuPage();
const header = new Header();

describe("[TC-01] Menu shows every catalog coffee with its price", () => {
  beforeEach(() => {
    menuPage.visit();
  });

  it("GH-1: should show empty cart state ($0.00 and cart counter 0)", () => {
    allure.severity("normal");
    allure.tags("menu", "cart");

    menuPage.verifyEmptyCartState();
    header.verifyCartCounter(0);
  });

  Object.values(coffees).forEach((coffee) => {
    it(`GH-1: should display "${coffee.name}" with price ${coffee.price}`, () => {
      allure.severity("normal");
      allure.tags("menu");

      menuPage.verifyCoffeeVisibleWithPrice(coffee);
    });
  });
});
