# 📝 Casos de Teste - Stardew Valley Crops Manager

## Informações do Projeto
- **Projeto**: Stardew Valley - Crops Manager
- **Módulo**: CRUD de Crops
- **Testador**: [Seu Nome]
- **Data**: 18/10/2025
- **Versão**: 1.0

---

## CT001 - Criar Crop com Sucesso

**Prioridade**: Alta  
**Tipo**: Funcional  
**Pré-condições**: 
- API está rodando
- Banco de dados está acessível
- Interface está carregada

**Passos**:
1. Acessar a página principal do sistema
2. Preencher o campo "Nome do Crop" com "Melancia"
3. Selecionar "Summer" no campo "Estação"
4. Preencher "Tempo de Crescimento" com "12"
5. Preencher "Preço de Compra" com "100"
6. Preencher "Preço de Venda" com "250"
7. Deixar "Tempo de Recrescimento" vazio
8. Clicar no botão "Salvar"

**Resultado Esperado**:
- Sistema exibe mensagem "Crop criado com sucesso!"
- Novo crop aparece na tabela abaixo
- Formulário é limpo automaticamente
- Status code 201 na resposta da API

**Status**: ⏳ Pendente

---

## CT002 - Validar Campos Obrigatórios

**Prioridade**: Alta  
**Tipo**: Validação  
**Pré-condições**: Interface está carregada

**Passos**:
1. Tentar enviar o formulário sem preencher nenhum campo
2. Observar comportamento do sistema

**Resultado Esperado**:
- Sistema impede o envio do formulário
- Campos obrigatórios são destacados
- Mensagem de validação é exibida
- Nenhuma requisição é enviada para API

**Status**: ⏳ Pendente

---

## CT003 - Editar Crop Existente

**Prioridade**: Alta  
**Tipo**: Funcional  
**Pré-condições**: 
- Pelo menos um crop cadastrado no sistema

**Passos**:
1. Na lista de crops, clicar no botão "Editar" de um crop
2. Verificar se o formulário é preenchido com os dados do crop
3. Alterar o campo "Preço de Venda" para um novo valor
4. Clicar em "Salvar"

**Resultado Esperado**:
- Formulário é preenchido corretamente
- Título muda para "Editar Crop"
- Após salvar, sistema exibe "Crop atualizado com sucesso!"
- Dados são atualizados na tabela
- Status code 200 na resposta da API

**Status**: ⏳ Pendente

---

## CT004 - Deletar Crop

**Prioridade**: Alta  
**Tipo**: Funcional  
**Pré-condições**: 
- Pelo menos um crop cadastrado

**Passos**:
1. Clicar no botão "Deletar" de um crop
2. Confirmar a exclusão no popup
3. Verificar se o crop foi removido da lista

**Resultado Esperado**:
- Popup de confirmação é exibido
- Após confirmar, mensagem "Crop deletado com sucesso!" aparece
- Crop desaparece da tabela
- Status code 200 na resposta da API

**Status**: ⏳ Pendente

---

## CT005 - Listar Todos os Crops

**Prioridade**: Alta  
**Tipo**: Funcional  
**Pré-condições**: 
- API rodando
- Crops cadastrados no banco

**Passos**:
1. Acessar a página principal
2. Aguardar carregamento da lista

**Resultado Esperado**:
- Todos os crops são exibidos na tabela
- Informações exibidas: ID, Nome, Estação, Crescimento, Preços, Recrescimento
- Botões de ação (Editar/Deletar) aparecem para cada crop
- Status code 200 na resposta da API

**Status**: ⏳ Pendente

---

## CT006 - Validar Números Negativos

**Prioridade**: Média  
**Tipo**: Validação  
**Pré-condições**: Interface carregada

**Passos**:
1. Preencher todos os campos obrigatórios
2. Inserir valor negativo no campo "Preço de Compra" (ex: -50)
3. Tentar enviar o formulário

**Resultado Esperado**:
- Sistema não permite inserir valores negativos
- OU sistema exibe mensagem de erro
- Formulário não é enviado

**Status**: ⏳ Pendente

---

## CT007 - Testar API Offline

**Prioridade**: Média  
**Tipo**: Negativo  
**Pré-condições**: 
- Interface carregada
- API foi parada/desligada

**Passos**:
1. Parar o servidor da API
2. Tentar carregar a lista de crops
3. Observar comportamento

**Resultado Esperado**:
- Mensagem de erro amigável é exibida
- Sistema informa que o servidor está fora do ar
- Não há crash da aplicação

**Status**: ⏳ Pendente

---

## CT008 - Cancelar Edição

**Prioridade**: Baixa  
**Tipo**: Funcional  
**Pré-condições**: 
- Crop em modo de edição

**Passos**:
1. Clicar em "Editar" em um crop
2. Modificar alguns campos
3. Clicar no botão "Cancelar"

**Resultado Esperado**:
- Formulário é limpo
- Título volta para "Adicionar Novo Crop"
- Alterações não são salvas
- Nenhuma requisição é enviada

**Status**: ⏳ Pendente

---

## CT009 - Criar Crop com Recrescimento

**Prioridade**: Média  
**Tipo**: Funcional  
**Pré-condições**: Interface carregada

**Passos**:
1. Preencher todos os campos obrigatórios
2. Preencher "Tempo de Recrescimento" com "4"
3. Clicar em "Salvar"

**Resultado Esperado**:
- Crop é criado com sucesso
- Campo de recrescimento é salvo no banco
- Valor aparece corretamente na tabela (ex: "4 dias")

**Status**: ⏳ Pendente

---

## CT010 - Buscar Crop por ID (API)

**Prioridade**: Média  
**Tipo**: API  
**Pré-condições**: 
- API rodando
- Pelo menos um crop cadastrado

**Passos**:
1. Obter o ID de um crop existente
2. Fazer requisição GET para `/crops/{id}`
3. Verificar resposta

**Resultado Esperado**:
- Status code 200
- JSON retornado contém dados corretos do crop
- Todos os campos estão presentes

**Comando de teste**:
```bash
curl -X GET http://localhost:3000/crops/1
```

**Status**: ⏳ Pendente

---

## Resumo dos Testes

| Status | Quantidade |
|--------|-----------|
| ⏳ Pendente | 10 |
| ✅ Passou | 0 |
| ❌ Falhou | 0 |
| 🔄 Bloqueado | 0 |

**Total**: 10 casos de teste