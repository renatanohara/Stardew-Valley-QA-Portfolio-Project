# 🎯 Cenários de Teste - Stardew Valley Crops Manager

## Informações
- **Projeto**: Stardew Valley - Crops Manager
- **Testador**: [Seu Nome]
- **Data**: 18/10/2025

---

## Cenário 1: Fluxo Completo de Gerenciamento de Crop

**Objetivo**: Validar o ciclo completo de vida de um crop no sistema

**Contexto**:
- Usuário é um fazendeiro do Stardew Valley
- Deseja cadastrar, editar e gerenciar seus crops

**Fluxo**:

### Passo 1: Cadastrar Novo Crop
**DADO QUE** estou na página principal do sistema  
**QUANDO** preencho o formulário com:
- Nome: "Strawberry"
- Estação: "Spring"
- Crescimento: 8 dias
- Compra: 100g
- Venda: 120g
- Recrescimento: 4 dias

**E** clico em "Salvar"  
**ENTÃO** o crop é criado com sucesso  
**E** aparece na lista com ID único

### Passo 2: Visualizar Crop Criado
**DADO QUE** o crop foi criado  
**QUANDO** olho para a tabela de crops  
**ENTÃO** vejo "Strawberry" listado  
**E** todas as informações estão corretas  
**E** botões "Editar" e "Deletar" estão disponíveis

### Passo 3: Editar Crop
**DADO QUE** o crop "Strawberry" existe  
**QUANDO** clico no botão "Editar"  
**ENTÃO** o formulário é preenchido automaticamente  
**E** o título muda para "Editar Crop"

**QUANDO** altero o preço de venda para 150g  
**E** clico em "Salvar"  
**ENTÃO** o crop é atualizado  
**E** o novo preço aparece na tabela

### Passo 4: Deletar Crop
**DADO QUE** o crop editado existe  
**QUANDO** clico em "Deletar"  
**ENTÃO** um popup de confirmação aparece

**QUANDO** confirmo a exclusão  
**ENTÃO** o crop é removido da lista  
**E** não aparece mais no banco de dados

**Resultado Esperado Final**: Ciclo completo funciona sem erros

---

## Cenário 2: Validação de Dados Inválidos

**Objetivo**: Garantir que o sistema valida dados incorretos

**Contexto**:
- Usuário tenta cadastrar crop com dados inválidos

**Fluxo**:

### Tentativa 1: Campos Vazios
**DADO QUE** estou no formulário de cadastro  
**QUANDO** deixo todos os campos vazios  
**E** tento enviar  
**ENTÃO** o formulário não é enviado  
**E** campos obrigatórios são destacados

### Tentativa 2: Valores Negativos
**DADO QUE** preencho o formulário corretamente  
**QUANDO** insiro "-10" no campo de preço  
**ENTÃO** o sistema não permite ou exibe erro  
**E** não envia dados para a API

### Tentativa 3: Letras em Campos Numéricos
**DADO QUE** estou preenchendo o formulário  
**QUANDO** tento digitar letras no campo "Crescimento"  
**ENTÃO** o sistema bloqueia a entrada  
**OU** exibe mensagem de erro

**Resultado Esperado**: Sistema protege contra dados inválidos

---

## Cenário 3: Testes de API Diretamente

**Objetivo**: Validar endpoints da API sem usar interface

**Contexto**:
- Tester fazendo requisições diretas via curl/Postman

**Fluxo**:

### Teste 1: GET /crops
```bash
curl -X GET http://localhost:3000/crops
```
**Esperado**: 
- Status 200
- Array de crops no formato JSON

### Teste 2: POST /crops
```bash
curl -X POST http://localhost:3000/crops \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Corn",
    "season": "Summer",
    "growth_time": 14,
    "buy_price": 150,
    "sell_price": 50,
    "regrowth_time": 4
  }'
```
**Esperado**: 
- Status 201
- Crop criado retornado em JSON

### Teste 3: PUT /crops/:id
```bash
curl -X PUT http://localhost:3000/crops/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Corn Updated",
    "season": "Summer",
    "growth_time": 14,
    "buy_price": 150,
    "sell_price": 60,
    "regrowth_time": 4
  }'
```
**Esperado**: 
- Status 200
- Crop atualizado retornado

### Teste 4: DELETE /crops/:id
```bash
curl -X DELETE http://localhost:3000/crops/1
```
**Esperado**: 
- Status 200
- Mensagem de sucesso

### Teste 5: GET /crops/:id (não existe)
```bash
curl -X GET http://localhost:3000/crops/9999
```
**Esperado**: 
- Status 404
- Mensagem "Crop não encontrado"

---

## Cenário 4: Teste de Performance

**Objetivo**: Validar comportamento com muitos crops

**Contexto**:
- Sistema com 100+ crops cadastrados

**Fluxo**:

**DADO QUE** existem 100 crops no banco  
**QUANDO** acesso a página principal  
**ENTÃO** a lista carrega em menos de 3 segundos  
**E** todos os crops são exibidos  
**E** interface permanece responsiva

**Quando** faço scroll na tabela  
**ENTÃO** não há travamentos  
**E** navegação é fluida

---

## Cenário 5: Recuperação de Erros

**Objetivo**: Validar como sistema se comporta em situações de erro

**Contexto**:
- Problemas de conexão ou servidor

**Fluxo**:

### Situação 1: API Fora do Ar
**DADO QUE** a API não está rodando  
**QUANDO** tento carregar a lista  
**ENTÃO** mensagem amigável é exibida  
**E** sistema não quebra  
**E** posso tentar novamente

### Situação 2: Banco de Dados Inacessível
**DADO QUE** o PostgreSQL está fora  
**QUANDO** API tenta acessar dados  
**ENTÃO** erro 500 é retornado  
**E** mensagem de erro é logada no console

### Situação 3: Timeout de Requisição
**DADO QUE** requisição demora muito  
**QUANDO** aguardo mais de 30 segundos  
**ENTÃO** timeout ocorre  
**E** erro é tratado graciosamente

---

## Matriz de Cenários

| Cenário | Prioridade | Status | Complexidade |
|---------|-----------|--------|--------------|
| Fluxo Completo | Alta | ⏳ | Média |
| Validação de Dados | Alta | ⏳ | Baixa |
| Testes de API | Alta | ⏳ | Média |
| Performance | Média | ⏳ | Alta |
| Recuperação de Erros | Média | ⏳ | Média |

**Legenda**:
- ⏳ Pendente
- ✅ Passou
- ❌ Falhou
- 🔄 Em Progresso