import FormsPage from '../support/pageObjects/FormsPage'

describe('Forms - DemoQA', () => {
  const forms = new FormsPage()

  it('Preencher e submeter formulário', () => {
    cy.visit('https://demoqa.com/automation-practice-form')
    forms.fillForm({
      firstName: 'Ernani',
      lastName: 'Silva',
      email: 'teste@teste.com',
      gender: 'Male',
      mobile: '11999999999',
      filePath: 'arquivo-upload.txt'
    })
    forms.submitForm()
    forms.verifyPopupVisible()
    forms.closePopup()
  })
})