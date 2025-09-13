describe('Web Tables', () => {
  beforeEach(() => {
    cy.visit('/webtables')
  })

  it('Deve criar um novo registro', () => {
    cy.get('#addNewRecordButton').click()

    cy.get('#firstName').type('Ernani')
    cy.get('#lastName').type('Silva')
    cy.get('#userEmail').type('ernani.silva@test.com')
    cy.get('#age').type('24')
    cy.get('#salary').type('5000')
    cy.get('#department').type('QA')

    cy.get('#submit').click()

    // Valida que foi criado
    cy.contains('div.rt-td', 'Ernani').should('be.visible')
  })

  it('Deve editar o registro criado', () => {
    cy.contains('div.rt-td', 'Ernani')
      .parent()
      .within(() => {
        cy.get('[title="Edit"]').click()
      })

    cy.get('#department').clear().type('Quality Assurance')
    cy.get('#submit').click()

    cy.contains('div.rt-td', 'Quality Assurance').should('be.visible')
  })

  it('Deve deletar o registro criado', () => {
    cy.contains('div.rt-td', 'Ernani')
      .parent()
      .within(() => {
        cy.get('[title="Delete"]').click()
      })

    cy.contains('div.rt-td', 'Ernani').should('not.exist')
  })

  it('Deve criar 12 registros dinâmicos', () => {
  for (let i = 1; i <= 12; i++) {
    cy.get('#addNewRecordButton').click()

    cy.get('#firstName').type(`User${i}`)
    cy.get('#lastName').type(`Test${i}`)
    cy.get('#userEmail').type(`user${i}@test.com`)
    cy.get('#age').type(`${20 + i}`)
    cy.get('#salary').type(`${3000 + i * 100}`)
    cy.get('#department').type(`Dept${i}`)

    cy.get('#submit').click()
  }

  // Valida que pelo menos os 12 aparecem
  cy.contains('div.rt-td', 'User12').should('be.visible')
})

it('Deve deletar todos os registros criados', () => {
  cy.get('div[role="rowgroup"]').each(($row) => {
    if ($row.text().includes('User')) {
      cy.wrap($row).within(() => {
        cy.get('[title="Delete"]').click()
      })
    }
  })

  // Valida que nenhum "User" ficou
  cy.contains('div.rt-td', 'User').should('not.exist')
})
})