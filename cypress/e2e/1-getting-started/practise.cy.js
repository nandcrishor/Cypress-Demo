describe("Practise on Tests", () => {
  beforeEach("open URL", () => {
    cy.visit("https://automationbookstore.dev/");
    // cy.visit('https://demo.automationtesting.in/Register.html')
  });

  it("Get all books and its Price", () => {
    cy.intercept("GET", "/api/users", { fixture: fixture.data }).as("users");
    //Get all text and print price and Name
    cy.get('[id$="_title"]').each(($title) => {
      cy.wrap($title)
        .siblings('[id$="_price"]')
        .then(($price) => {
          cy.log(`price of the book ${$title.text()} = ${$price.text()}`);
        });
    });
    cy.get("elemtCss").click();

    //API validations.
    cy.wait("@users").then((intercept) => {
      const end = Date.now();
      expect(intercept.response.statusCode).to.eq(200);
      expect(intercept.response.body).to.have.length(5);
      expect(intercept.response.headers["name"]).to.include("nandakishor");
      expect(intercept.response.delay).to.have.length(5);
      expect(start - end).to.be.lessThan(500);
    });

    //find duplicates in dropdown

    cy.get("elect#dropdown-id > option").then(($el) => {
      const texts = [...$el].map((el) => el.innerText.trim());
      const uniqe = new Set(texts);
      expect(texts.length).to.equal(uniqe.size);

      const duplicates = texts.filter((text, index) => {
        return texts.index(text) !== index;
      });
    });
  });
  it.only("upload files", () => {
    const filepath = "Nandakishor.pdf";
    cy.get("#imagesrc").selectFile("Nandakishor.pdf");
  });

  let retryCount = 0;

  it("flaky test with logs", () => {
    retryCount++;
    cy.log("Retry count: " + retryCount);
    expect(retryCount).to.be.greaterThan(2); // Fails 2 times, passes 3rd
  });

  it("practiseDateAnPrice", () => {
    const dateWithPrice = [];
    cy.get(".calender").each(($el) => {
      const date = cy.wrap($el).find(".date").text().trim();
      const price = $el.find(".price").text().trim();

      dateWithPrice.push({
        date: date,
        price: parseInt(price),
      });
    });

    const minObj = dateWithPrice.reduce((min, curr) => {
      return curr.price < min.price ? curr : min
    });

    cy.get('calender').contains(minObj.price.toLocaleString()) 
  });
});
