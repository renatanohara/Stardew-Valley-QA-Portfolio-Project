
/**
 * Testes de Criação de Crops
 * Cada teste é INDEPENDENTE e cria seus próprios dados
 * 
 * @author Nohara
 * @description Testes E2E para funcionalidade de criar crops
 */

describe('CRUD de Crops', () => {
  beforeEach(() => {
    // Substitua pela URL real do seu servidor local
    cy.visit('http://localhost:8080/crops'); 
  });

  it('Deve criar um novo crop com sucesso', () => {
    // 1️⃣ Abrir o modal
    cy.contains('Add New Crop').click();

    // 2️⃣ Preencher o formulário
    cy.get('#name').type('Test Crop');
    cy.get('#season').select('Spring');
    cy.get('#growth_time').type('5');
    cy.get('#buy_price').type('50');
    cy.get('#sell_price').type('100');

    // (opcional) campo de recrescimento
    cy.get('#regrowth_time').type('2');

    // 3️⃣ Enviar o formulário
    cy.get('#crop-form').submit();

    // 4️⃣ Verificar se o novo crop aparece na lista
    cy.get('#crops-table').should('contain', 'Test Crop');
  });
});

describe('Criar Crops', () => {
  
  describe('Casos Positivos', () => {
    it('TC001 - Criar com dados válidos', () => {});
    it('TC002 - Criar com regrowth', () => {});
  });
  
  describe('Casos Negativos', () => {
    it('TC003 - Não criar: sem nome', () => {});
    it('TC004 - Não criar: sem estação', () => {});
  });
  
  describe('Validações de Interface', () => {
    it('TC005 - Campos obrigatórios', () => {});
    it('TC006 - Select de estações', () => {});
  });
});
