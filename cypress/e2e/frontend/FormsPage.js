class FormsPage {
  fillForm({ firstName, lastName, email, gender, mobile, filePath }) {
    cy.get('#firstName').type(firstName)
    cy.get('#lastName').type(lastName)
    cy.get('#userEmail').type(email)
    cy.get(`input[name="gender"][value="${gender}"]`).check({ force: true })
    cy.get('#userNumber').type(mobile)
    cy.get('#uploadPicture').attachFile(filePath)
  }

  submitForm() { cy.get('#submit').click({ force: true }) }
  verifyPopupVisible() { cy.get('.modal-content').should('be.visible') }
  closePopup() { cy.get('#closeLargeModal').click() }
}

export default FormsPage