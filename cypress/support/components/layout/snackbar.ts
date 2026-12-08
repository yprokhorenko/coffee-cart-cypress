export class Snackbar {
  private readonly root = ".snackbar";
  // The message appears only after the submit task has finished, so allow extra time.
  private readonly appearTimeout = 5000;

  // The snackbar hides itself after about 3s: assert it before anything else.
  verifySuccess(message: string): void {
    cy.get(this.root, { timeout: this.appearTimeout })
      .should("be.visible")
      .and("have.class", "success")
      .and("contain.text", message);
  }
}
