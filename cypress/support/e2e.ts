import "@cypress/code-coverage/support";

Cypress.on("uncaught:exception", () => {
  // Avoid failing tests due to React hydration warnings triggered by Next dev server.
  return false;
});
