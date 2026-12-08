import type { Customer } from "../../data/customers";

export class PaymentModal {
  private readonly form = 'form[aria-label="Payment form"]';
  private readonly nameInput = "#name";
  private readonly emailInput = "#email";
  private readonly submitButton = "#submit-payment";

  verifyOpened(): void {
    cy.get(this.form).should("be.visible");
  }

  /** Fills the required fields only; the promotional-emails checkbox stays untouched. */
  fill({ name, email }: Customer): void {
    cy.get(this.form).find(this.nameInput).type(name);
    cy.get(this.form).find(this.emailInput).type(email);
  }

  submit(): void {
    cy.get(this.form).find(this.submitButton).click();
  }
}
