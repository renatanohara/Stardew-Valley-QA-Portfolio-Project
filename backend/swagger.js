// Configuração do Swagger para documentação da API
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: '🌾 Stardew Valley Crops API',
      version: '1.0.0',
      description: `
        API REST para gerenciar crops do Stardew Valley.
        
        **Portfolio de QA - Demonstração de:**
        - CRUD completo
        - Boas práticas de arquitetura (MVC)
        - Documentação com Swagger
        - Validações e tratamento de erros
        - Testes de API
      `,
      contact: {
        name: 'Nohara',
        email: 'seu-email@exemplo.com',
      },
      license: {
        name: 'MIT',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de Desenvolvimento',
      },
    ],
    tags: [
      {
        name: 'Crops',
        description: 'Operações CRUD relacionadas aos crops (cultivos)',
      },
    ],
  },
  // Caminho atualizado para buscar docs nas rotas
  apis: ['./routes/*.js'],
};

const specs = swaggerJsdoc(options);

module.exports = { swaggerUi, specs };