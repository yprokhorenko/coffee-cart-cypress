import { discountedMocha } from "../../data/coffees";

export class PromotionModal {
  private readonly root = ".promo";
  private readonly fadeTimeout = 6000;

  private readonly offerText =
    "It's your lucky day! Get an extra cup of Mocha for $4.";
  private readonly acceptButton = "Yes, of course!";
  private readonly declineButton = "Nah, I'll skip.";

  verifyOffered(): void {
    cy.get(this.root).should("be.visible").and("contain.text", this.offerText);

    cy.get(this.root)
      .find(`[aria-label="${discountedMocha.name}"]`)
      .should("be.visible");
  }

  verifyNotOffered(): void {
    cy.get(this.root).should("not.exist");
  }

  accept(): void {
    this.answer(this.acceptButton);
  }

  decline(): void {
    this.answer(this.declineButton);
  }

  private answer(buttonText: string): void {
    cy.get(this.root)
      .contains("button", buttonText)
      .should("be.visible")
      .click();

    cy.get(this.root, { timeout: this.fadeTimeout }).should("not.exist");
  }
}
