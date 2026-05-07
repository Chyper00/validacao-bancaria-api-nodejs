# Validacao Bancaria API

API para validacao de transacoes bancarias com `Node.js`, `TypeScript` e `Express`.

## Objetivo

Receber um payload com conta e lista de transacoes, validar as regras de negocio e retornar os erros por transacao.

## Stack

- Node.js
- TypeScript
- Express
- Jest + Supertest

## Como executar

### 1) Instalar dependencias

```bash
npm install
```

### 2) Rodar em desenvolvimento

```bash
npm run dev
```

Servidor padrao: `http://localhost:3000`

### 3) Build de producao

```bash
npm run build
npm start
```

### 4) Rodar testes

```bash
npm test
```

## Rotas

### `GET /health`

Health check da aplicacao.

Exemplo de resposta:

```json
{
  "status": "ok"
}
```

### `POST /transactions` e `POST /transacoes`

Recebe as transacoes para validacao.

Body esperado:

```json
{
  "account": 9999,
  "transactions": [
    {
      "dtTransaction": "20260508",
      "description": "Investiment",
      "value": 1500
    },
    {
      "dtTransaction": "20260508",
      "description": "Stock buy",
      "value": 12
    },
    {
      "dtTransaction": "20260507",
      "description": "ICPA",
      "value": 10
    }
  ]
}
```

Resposta:

```json
{
  "account": 9999,
  "results": [
    {
      "transaction": {
        "dtTransaction": "20260508",
        "description": "Investiment",
        "value": 1500
      },
      "errors": []
    }
  ]
}
```

## Regras de validacao implementadas

### Regras base

- `value` deve ser maior que `0`.
- `dtTransaction` deve estar no formato valido `YYYYMMDD`.
- `dtTransaction` nao pode ser futura (exceto regra especifica de `Stock buy`).
- `description` deve ter no minimo `3` caracteres.

### Regras especificas por descricao

- Se `description` for `Investiment`: `value` deve ser maior que `1000`.
- Se `description` for `Stock buy`:
  - `value` deve ser divisivel por `3`;
  - `dtTransaction` deve ser `D+1` (amanha em UTC).
- Se `description` for `ICPA`: `value` nao pode ser numero primo.

## Seed para testes manuais

Arquivo: `seed/transactions.seed.json`

Exemplo de chamada com `curl`:

```bash
curl -X POST http://localhost:3000/transacoes \
  -H "Content-Type: application/json" \
  --data @seed/transactions.seed.json
```

## Estrutura principal

- `src/app.ts`: configuracao do Express e rotas.
- `src/server.ts`: bootstrap do servidor HTTP.
- `src/services/transactionValidationService.ts`: regras de validacao.
- `src/types/transaction.ts`: contratos de tipos.
- `src/routes/transactions.test.ts`: teste de integracao da rota.
- `src/services/transactionValidationService.test.ts`: testes unitarios de validacao.
