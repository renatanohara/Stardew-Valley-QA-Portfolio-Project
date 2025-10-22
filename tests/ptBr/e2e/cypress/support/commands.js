// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// ***********************************************
// Custom Commands - Stardew Valley Crops
// ***********************************************

// ============================================
// COMMANDS PARA CRIAR CROPS
// ============================================

/**
 * Cria crop via API (RECOMENDADO para setup)
 * Uso: cy.createCropAPI({ name: 'Test Crop' })
 */
Cypress.Commands.add('createCropAPI', (cropData = {}) => {
  const defaultData = {
    name: `Test Crop ${Date.now()}`,
    season: 'Spring',
    growth_time: 5,
    buy_price: 50,
    sell_price: 100,
    regrowth_time: null
  };

  return cy.request({
    method: 'POST',
    url: `${Cypress.env('apiUrl')}/crops`,
    body: { ...defaultData, ...cropData },
    failOnStatusCode: false
  }).then((response) => {
    expect(response.status).to.eq(201);
    return response.body; // Retorna crop criado com ID
  });
});

/**
 * Cria crop via UI (para testar formulário)
 * Uso: cy.createCropUI({ name: 'My Crop', season: 'Summer' })
 */
Cypress.Commands.add('createCropUI', (cropData = {}) => {
  cy.visit('/');
  
  if (cropData.name) {
    cy.get('#name').clear().type(cropData.name);
  }
  if (cropData.season) {
    cy.get('#season').select(cropData.season);
  }
  if (cropData.growth_time) {
    cy.get('#growth_time').clear().type(cropData.growth_time);
  }
  if (cropData.buy_price) {
    cy.get('#buy_price').clear().type(cropData.buy_price);
  }
  if (cropData.sell_price) {
    cy.get('#sell_price').clear().type(cropData.sell_price);
  }
  if (cropData.regrowth_time) {
    cy.get('#regrowth_time').clear().type(cropData.regrowth_time);
  }
  
  cy.get('button[type="submit"]').click();
});

// ============================================
// COMMANDS PARA EDITAR CROPS
// ============================================

/**
 * Edita crop via API
 */
Cypress.Commands.add('updateCropAPI', (id, cropData) => {
  return cy.request({
    method: 'PUT',
    url: `${Cypress.env('apiUrl')}/crops/${id}`,
    body: cropData,
    failOnStatusCode: false
  });
});

/**
 * Clica no botão editar de um crop específico
 */
Cypress.Commands.add('editCropByName', (cropName) => {
  cy.contains('tr', cropName)
    .find('button:contains("Editar")')
    .click();
});

// ============================================
// COMMANDS PARA DELETAR CROPS
// ============================================

/**
 * Deleta crop via API
 */
Cypress.Commands.add('deleteCropAPI', (id) => {
  return cy.request({
    method: 'DELETE',
    url: `${Cypress.env('apiUrl')}/crops/${id}`,
    failOnStatusCode: false
  });
});

/**
 * Deleta crop pela UI
 */
Cypress.Commands.add('deleteCropByName', (cropName) => {
  cy.contains('tr', cropName)
    .find('button:contains("Deletar")')
    .click();
  
  // Confirmar modal (se existir)
  cy.on('window:confirm', () => true);
});

// ============================================
// COMMANDS PARA BUSCAR/VERIFICAR
// ============================================

/**
 * Busca crop por ID via API
 */
Cypress.Commands.add('getCropAPI', (id) => {
  return cy.request({
    method: 'GET',
    url: `${Cypress.env('apiUrl')}/crops/${id}`,
    failOnStatusCode: false
  });
});

/**
 * Verifica se crop existe na tabela
 */
Cypress.Commands.add('cropShouldExist', (cropName) => {
  cy.get('table').should('contain', cropName);
});

/**
 * Verifica se crop NÃO existe na tabela
 */
Cypress.Commands.add('cropShouldNotExist', (cropName) => {
  cy.get('table').should('not.contain', cropName);
});

// ============================================
// COMMANDS DE LIMPEZA
// ============================================

/**
 * Limpa crops criados durante testes (IDs > 18)
 * Use com cuidado! Preferencialmente em beforeEach
 */
Cypress.Commands.add('cleanupTestCrops', () => {
  cy.request('GET', `${Cypress.env('apiUrl')}/crops`).then((response) => {
    response.body.forEach((crop) => {
      // Apenas deletar crops de teste (assumindo IDs iniciais são <= 18)
      if (crop.id > 18 || crop.name.includes('Test')) {
        cy.request('DELETE', `${Cypress.env('apiUrl')}/crops/${crop.id}`);
      }
    });
  });
});

/**
 * Reseta formulário para estado inicial
 */
Cypress.Commands.add('resetForm', () => {
  cy.get('button:contains("Cancelar")').click();
});

// ============================================
// COMMANDS DE VALIDAÇÃO
// ============================================

/**
 * Valida campos obrigatórios do formulário
 */
Cypress.Commands.add('validateRequiredFields', () => {
  cy.get('#name').should('have.attr', 'required');
  cy.get('#season').should('have.attr', 'required');
  cy.get('#growth_time').should('have.attr', 'required');
  cy.get('#buy_price').should('have.attr', 'required');
  cy.get('#sell_price').should('have.attr', 'required');
});

/**
 * Valida mensagem de erro
 */
Cypress.Commands.add('shouldShowError', (message) => {
  cy.get('.error-message, [role="alert"]')
    .should('be.visible')
    .and('contain', message);
});

// ============================================
// COMMANDS DE NAVEGAÇÃO
// ============================================

/**
 * Visita a página principal
 */
Cypress.Commands.add('visitHome', () => {
  cy.visit('/');
  cy.get('h1').should('contain', 'Stardew Valley');
});

/**
 * Aguarda API estar pronta
 */
Cypress.Commands.add('waitForAPI', () => {
  cy.request(`${Cypress.env('apiUrl')}/health`).then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body.status).to.eq('OK');
  });
});

// ============================================
// COMMANDS DE HELPERS
// ============================================

/**
 * Gera dados aleatórios para crop
 */
Cypress.Commands.add('generateCropData', () => {
  const seasons = ['Spring', 'Summer', 'Fall', 'Winter'];
  const randomSeason = seasons[Math.floor(Math.random() * seasons.length)];
  
  return {
    name: `Cypress Crop ${Date.now()}`,
    season: randomSeason,
    growth_time: Math.floor(Math.random() * 15) + 1,
    buy_price: Math.floor(Math.random() * 100) + 10,
    sell_price: Math.floor(Math.random() * 200) + 50,
    regrowth_time: Math.random() > 0.5 ? Math.floor(Math.random() * 10) + 1 : null
  };
});

/**
 * Aguarda loading sumir
 */
Cypress.Commands.add('waitForLoading', () => {
  cy.get('#loading', { timeout: 10000 }).should('not.be.visible');
});

// ============================================
// COMMANDS PARA TESTES DE API
// ============================================

/**
 * Testa todos endpoints CRUD
 */
Cypress.Commands.add('testCRUDEndpoints', () => {
  let createdId;
  
  // Create
  cy.createCropAPI().then((crop) => {
    createdId = crop.id;
    expect(crop).to.have.property('id');
  });
  
  // Read
  cy.getCropAPI(createdId).then((response) => {
    expect(response.status).to.eq(200);
  });
  
  // Update
  cy.updateCropAPI(createdId, { sell_price: 999 }).then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body.sell_price).to.eq(999);
  });
  
  // Delete
  cy.deleteCropAPI(createdId).then((response) => {
    expect(response.status).to.eq(200);
  });
});

// ============================================
// SOBRESCREVER COMANDOS PADRÃO (OPCIONAL)
// ============================================

// Adicionar log em todos os requests
Cypress.Commands.overwrite('request', (originalFn, ...args) => {
  const options = args[0];
  cy.log(`🌐 ${options.method || 'GET'} ${options.url || args[0]}`);
  return originalFn(...args);
});