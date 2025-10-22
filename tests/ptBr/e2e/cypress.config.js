const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    // URL base do frontend
    baseUrl: 'http://localhost:8080',
    
    // Configurações de viewport
    viewportWidth: 1280,
    viewportHeight: 720,
    
    // Timeouts
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    
    // Configurações de video e screenshots
    video: true,
    videoCompression: 32,
    screenshotOnRunFailure: true,
    
    // Retry em caso de falha
    retries: {
      runMode: 2, // CI/CD
      openMode: 0  // Desenvolvimento
    },
    
    // Configuração dos testes
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.js',
    fixturesFolder: 'cypress/fixtures',
    
    // Setup antes dos testes
    setupNodeEvents(on, config) {
      // Implementar event listeners aqui se necessário
      
      // Plugin de relatórios (opcional)
      // const cucumber = require('cypress-cucumber-preprocessor').default
      // on('file:preprocessor', cucumber())
      
      return config;
    },
    
    // Variáveis de ambiente
    env: {
      apiUrl: 'http://localhost:3000',
      dbHost: 'localhost',
      dbPort: 5432,
      dbName: 'stardew_qa'
    }
  },
  
  // Configurações do Component Testing (se usar)
  component: {
    devServer: {
      framework: 'vue',
      bundler: 'vite',
    },
  },
});