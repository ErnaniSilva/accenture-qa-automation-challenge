describe('Desafio Progress Bar - DemoQA', () => {

  beforeEach(() => {
    cy.visit('https://demoqa.com/progress-bar');
  });

  it('Deve iniciar, parar antes dos 25% e validar', () => {
    // Clica em Start
    cy.get('#startStopButton').click();

    cy.wait(2000);

    cy.get('#startStopButton').click();

    // Captura o valor atual da barra
    cy.get('#progressBar')
      .invoke('attr', 'aria-valuenow')
      .then(value => {
        const progress = parseInt(value);
        expect(progress).to.be.lte(25); // menor ou igual a 25%
      });
  });

  it('Deve rodar até 100% e resetar a barra', () => {
    // Clica em Start
    cy.get('#startStopButton').click();

    cy.get('#progressBar', { timeout: 15000 }) // timeout maior pq leva tempo
      .should('have.attr', 'aria-valuenow', '100');

    // Clica em Reset
    cy.get('#resetButton').click();

    cy.get('#progressBar')
      .invoke('attr', 'aria-valuenow')
      .should('eq', '0');
  });

});