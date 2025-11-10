const apiUrl = Cypress.env("apiUrl") as string;

describe("Catalogo de libros", () => {
  beforeEach(() => {
    cy.setCookie("token", "fake-token");
  });

  it("muestra estadisticas, permite buscar y filtrar por disponibilidad", () => {
    cy.intercept("GET", `${apiUrl}/book`, {
      fixture: "books/all.json",
    }).as("listBooks");

    cy.visit("/books");
    cy.wait("@listBooks");

    cy.get("[data-cy=stat-total] [data-cy=stat-total-value]").should(
      "contain",
      "4"
    );
    cy.get("[data-cy=stat-available] [data-cy=stat-available-value]").should(
      "contain",
      "3"
    );

    cy.get("[data-cy=searchbar] input").type("Habits");
    cy.wait(500);
    cy.contains("Atomic Habits").should("be.visible");
    cy.contains("Clean Code").should("not.exist");

    cy.intercept("GET", `${apiUrl}/book/status/available`, {
      fixture: "books/available.json",
    }).as("listAvailable");
    cy.get("[data-cy=status-filter-available]").click();
    cy.wait("@listAvailable");
    cy.contains("Domain-Driven Design").should("not.exist");
  });

  it("filtra por vendidos, autor exacto y permite limpiar filtros", () => {
    cy.intercept("GET", `${apiUrl}/book`, {
      fixture: "books/all.json",
    }).as("listBooks");
    cy.intercept("GET", `${apiUrl}/book/status/sold`, {
      fixture: "books/sold.json",
    }).as("listSold");
    cy.intercept(
      "GET",
      `${apiUrl}/book/author/${encodeURIComponent("Martin Fowler")}`,
      {
        fixture: "books/author-martin.json",
      }
    ).as("listByAuthor");

    cy.visit("/books");
    cy.wait("@listBooks");

    cy.get("[data-cy=status-filter-sold]").click();
    cy.wait("@listSold");
    cy.contains("Domain-Driven Design").should("be.visible");

    cy.get("[data-cy=author-filter-input]").type("Martin Fowler");
    cy.get("[data-cy=author-filter-apply]").click();
    cy.wait("@listByAuthor");
    cy.get("[data-cy=author-filter-chip]").should("contain", "Autor exacto");
    cy.contains("Refactoring").should("be.visible");

    cy.get("[data-cy=clear-filters]").click();
    cy.wait("@listBooks");
    cy.contains("Autor filtrado").should("not.exist");
  });

  it("muestra estado de error y permite reintentar", () => {
    cy.intercept(
      {
        method: "GET",
        url: `${apiUrl}/book`,
        times: 1,
      },
      {
        statusCode: 500,
        body: "Server down",
      }
    ).as("listBooksError");

    cy.visit("/books");
    cy.wait("@listBooksError");
    cy.contains("No pudimos cargar los libros").should("be.visible");

    cy.intercept("GET", `${apiUrl}/book`, {
      fixture: "books/all.json",
    }).as("listBooksSuccess");
    cy.contains("button", "Reintentar").click();
    cy.wait("@listBooksSuccess");
    cy.contains("No pudimos cargar los libros").should("not.exist");
  });
});
