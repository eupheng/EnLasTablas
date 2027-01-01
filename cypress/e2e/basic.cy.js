describe("site navigation", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("opens the homepage with primary CTAs and nav", () => {
    cy.get("h1").should("exist");
    cy.get('a[href="/classes/"]').should("exist");
    cy.get('a[href="/schedule/"]').should("exist");
    cy.get('a[href="/donate/"]').should("exist");
    cy.contains("Donar / Donate").should("exist");
  });

  it("navigates to the classes page", () => {
    cy.get('a[href="/classes/"]').first().click();
    cy.url().should("include", "/classes");
    cy.get("h1").contains(/Classes/i);
  });

  it("navigates to the about page", () => {
    cy.get('a[href="/about/"]').first().click();
    cy.url().should("include", "/about");
    cy.get("h1").contains(/About/i);
    cy.get("ul.board-list").should("exist");
  });

  it("renders events, schedule, and donate pages", () => {
    cy.visit("/events/");
    cy.get("h1").contains(/Events/i);
    cy.contains("Por confirmar / TBC").should("exist");

    cy.visit("/schedule/");
    cy.get("table.schedule-table").should("exist");

    cy.visit("/donate/");
    cy.get("h1").contains(/Donate/i);
    cy.get("[data-donate-form]").should("exist");
  });
});
