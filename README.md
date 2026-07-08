# Vitrine de Produtos

API REST para gerenciamento de uma vitrine de produtos, construída com Node.js, Express e SQLite.

## Tecnologias

- **Runtime:** Node.js (ESModules)
- **Framework:** Express 5
- **Banco de dados:** SQLite (via `sqlite` + `sqlite3`)
- **Linguagem:** TypeScript
- **Configuração:** dotenv

## Estrutura do Projeto

```
Vitrine/
├── src/
│   └── index.ts              # Ponto de entrada — inicializa o Express
├── routes/
│   └── index.ts              # Definição das rotas HTTP
├── controller/
│   └── ControllerVitrine.ts  # Camada de controle (regras de negócio)
├── dao/
│   ├── Connection.ts         # Abstração da conexão com o SQLite
│   └── VitrineDAO.ts         # Acesso ao banco de dados (queries)
├── database.db               # Arquivo do banco SQLite
├── .env                      # Variáveis de ambiente (não versionado)
└── package.json
```

## Banco de Dados

### Diagrama de Entidades

```
┌─────────────────────────────┐      ┌──────────────────────┐
│          produtos           │      │       categorias     │
├─────────────────────────────┤      ├──────────────────────┤
│ id             INTEGER PK   │      │ id        INTEGER PK │
│ nome           TEXT         │      │ nome      TEXT       │
│ descricao      TEXT         │      └──────────────────────┘
│ quantidade     INTEGER      │               │
│ valor          REAL         │               │ 1:N
│ disponibilidade INTEGER     │               ▼
└─────────────────────────────┘      ┌────────────────────────┐
             │                       │    sub_categorias      │
             │ N:M                   ├────────────────────────┤
             ▼                       │ id          INTEGER PK │
┌─────────────────────────────┐      │ nome        TEXT       │
│     produtos_categorias     │      │ id_categoria INTEGER FK│
├─────────────────────────────┤      └────────────────────────┘
│ id             INTEGER PK   │
│ id_produto     INTEGER FK   │
│ id_categoria   INTEGER FK   │
└─────────────────────────────┘
```

### Tabelas

#### `produtos`
| Coluna          | Tipo    | Descrição                                       |
|-----------------|---------|-------------------------------------------------|
| id              | INTEGER | Chave primária                                  |
| nome            | TEXT    | Nome do produto                                 |
| descricao       | TEXT    | Descrição detalhada                             |
| quantidade      | INTEGER | Estoque disponível                              |
| valor           | REAL    | Preço do produto                                |
| disponibilidade | INTEGER | `0` = Sob Demanda · `1` = Pronta Entrega · extensível |

#### `categorias`
| Coluna | Tipo    | Descrição         |
|--------|---------|-------------------|
| id     | INTEGER | Chave primária    |
| nome   | TEXT    | Nome da categoria |

#### `sub_categorias`
| Coluna       | Tipo    | Descrição            |
|--------------|---------|----------------------|
| id           | INTEGER | Chave primária       |
| nome         | TEXT    | Nome da subcategoria |
| id_categoria | INTEGER | FK → `categorias.id` |

#### `produtos_categorias`
| Coluna       | Tipo    | Descrição            |
|--------------|---------|----------------------|
| id           | INTEGER | Chave primária       |
| id_produto   | INTEGER | FK → `produtos.id`   |
| id_categoria | INTEGER | FK → `categorias.id` |

## Configuração

1. Clone o repositório e instale as dependências:

```bash
npm install
```

2. Crie o arquivo `.env` na raiz do projeto:

```env
PORT=3333
DATABASE_PATH=./database.db
```

## Endpoints

| Método | Rota                    | Descrição                       |
|--------|-------------------------|---------------------------------|
| GET    | `/`                     | Health check                    |
| GET    | `/list/produtos`        | Lista todos os produtos         |
| GET    | `/list/categorias`      | Lista todas as categorias       |
| GET    | `/list/subcategorias`   | Lista todas as subcategorias    |
| POST   | `/create`               | Cadastra um novo produto        |

### POST `/create` — Payload

```json
{
  "nome": "Camiseta Polo",
  "descricao": "Camiseta polo masculina, algodão 100%",
  "valor": 89.90,
  "quantidade": 50,
  "disponibilidade": 1
}
```

## Arquitetura

O projeto segue o padrão em três camadas:

```
Route → Controller → DAO → SQLite
```

- **Route** — recebe a requisição HTTP e delega ao controller
- **Controller** — orquestra a lógica de negócio
- **DAO (Data Access Object)** — encapsula todas as queries SQL; herda de `Connection`, que gerencia a conexão com o banco via `DATABASE_PATH` definido no `.env`
