# language: pt
Funcionalidade: API de Gerenciamento de Crops - Stardew Valley
  Como um usuário da API
  Eu quero gerenciar crops do Stardew Valley
  Para que eu possa criar, visualizar, atualizar e deletar cultivos

  Contexto:
    Dado que a API está rodando em "http://localhost:3000"
    E o banco de dados está populado com dados iniciais

  @smoke @get
  Cenário: Listar todos os crops com sucesso
    Quando eu faço uma requisição GET para "/crops"
    Então o status code deve ser 200
    E o response deve conter uma lista de crops
    E cada crop deve ter os campos obrigatórios:
      | id            |
      | name          |
      | season        |
      | growth_time   |
      | buy_price     |
      | sell_price    |

  @get @busca
  Cenário: Buscar crop específico por ID
    Dado que existe um crop com ID 1
    Quando eu faço uma requisição GET para "/crops/1"
    Então o status code deve ser 200
    E o response deve conter o crop com ID 1
    E o campo "name" não deve estar vazio

  @get @negativo
  Cenário: Buscar crop inexistente
    Quando eu faço uma requisição GET para "/crops/9999"
    Então o status code deve ser 404
    E o response deve conter a mensagem "Crop não encontrado"

  @post @criacao
  Cenário: Criar novo crop com sucesso
    Dado que eu tenho os seguintes dados de crop:
      | name       | Watermelon |
      | season     | Summer     |
      | growth_time| 12         |
      | buy_price  | 100        |
      | sell_price | 250        |
    Quando eu faço uma requisição POST para "/crops"
    Então o status code deve ser 201
    E o response deve conter o crop criado
    E o crop deve ter um ID gerado automaticamente
    E o campo "name" deve ser "Watermelon"

  @post @validacao
  Esquema do Cenário: Validar campos obrigatórios na criação
    Dado que eu tenho os seguintes dados de crop:
      | name          | <name>          |
      | season        | <season>        |
      | growth_time   | <growth_time>   |
      | buy_price     | <buy_price>     |
      | sell_price    | <sell_price>    |
    Quando eu faço uma requisição POST para "/crops"
    Então o status code deve ser <status_code>
    E o response deve conter "<mensagem>"

    Exemplos:
      | name       | season  | growth_time | buy_price | sell_price | status_code | mensagem                       |
      |            | Spring  | 5           | 10        | 20         | 400         | Campos obrigatórios faltando   |
      | Tomato     |         | 5           | 10        | 20         | 400         | Campos obrigatórios faltando   |
      | Tomato     | Spring  |             | 10        | 20         | 400         | Campos obrigatórios faltando   |
      | Tomato     | Invalid | 5           | 10        | 20         | 400         | Estação inválida               |
      | Tomato     | Spring  | -5          | 10        | 20         | 400         | deve ser um número positivo    |

  @post @estacoes
  Cenário: Criar crops em diferentes estações
    Dado que eu tenho crops para diferentes estações:
      | name        | season  |
      | Parsnip     | Spring  |
      | Corn        | Summer  |
      | Pumpkin     | Fall    |
      | Winter Seed | Winter  |
    Quando eu crio cada crop via POST "/crops"
    Então todos devem ser criados com status 201
    E devem estar disponíveis via GET "/crops"

  @put @atualizacao
  Cenário: Atualizar crop existente
    Dado que existe um crop com ID 1
    E eu tenho os seguintes dados atualizados:
      | sell_price | 500 |
    Quando eu faço uma requisição PUT para "/crops/1"
    Então o status code deve ser 200
    E o campo "sell_price" deve ser 500
    E o campo "updated_at" deve ter sido atualizado

  @put @negativo
  Cenário: Tentar atualizar crop inexistente
    Dado que eu tenho dados válidos de crop
    Quando eu faço uma requisição PUT para "/crops/9999"
    Então o status code deve ser 404
    E o response deve conter "Crop não encontrado"

  @delete @remocao
  Cenário: Deletar crop com sucesso
    Dado que existe um crop com ID 1
    Quando eu faço uma requisição DELETE para "/crops/1"
    Então o status code deve ser 200
    E o response deve conter "Crop deletado com sucesso"
    E ao buscar o crop deletado via GET "/crops/1"
    Então o status code deve ser 404

  @delete @negativo
  Cenário: Tentar deletar crop inexistente
    Quando eu faço uma requisição DELETE para "/crops/9999"
    Então o status code deve ser 404

  @filtro
  Cenário: Buscar crops por estação
    Quando eu faço uma requisição GET para "/crops/season/Spring"
    Então o status code deve ser 200
    E todos os crops retornados devem ter season "Spring"

  @stats
  Cenário: Obter estatísticas dos crops
    Quando eu faço uma requisição GET para "/crops/stats"
    Então o status code deve ser 200
    E o response deve conter o campo "total_crops"
    E o campo "total_crops" deve ser um número maior que 0

  @performance
  Cenário: Validar tempo de resposta da API
    Quando eu faço uma requisição GET para "/crops"
    Então o status code deve ser 200
    E o tempo de resposta deve ser menor que 500ms

  @contrato
  Cenário: Validar schema do crop
    Quando eu faço uma requisição GET para "/crops/1"
    Então o status code deve ser 200
    E o response deve estar de acordo com o schema:
      """
      {
        "type": "object",
        "required": ["id", "name", "season", "growth_time", "buy_price", "sell_price"],
        "properties": {
          "id": {"type": "integer"},
          "name": {"type": "string"},
          "season": {"type": "string"},
          "growth_time": {"type": "integer"},
          "buy_price": {"type": "integer"},
          "sell_price": {"type": "integer"},
          "regrowth_time": {"type": ["integer", "null"]},
          "created_at": {"type": "string"},
          "updated_at": {"type": "string"}
        }
      }
      """