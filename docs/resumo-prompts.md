# Resumo e melhoria dos prompts

## Objetivo do projeto

Criar uma API em `Node.js + TypeScript + Express` para validacao de transacoes bancarias, com foco em:
- boas praticas (`SOLID`);
- desenvolvimento orientado a testes (`TDD`);
- testes unitarios com `Jest`;
- tipagem forte de entrada e saida;
- retorno de erros por transacao.

## Historico dos prompts solicitados

1. **Setup inicial**
   - "Cria um projeto em typescript, nodejs e express, uma rota basica de helth check"

2. **Funcionalidade principal**
   - "gerar uma rota de transacoes, contendo uma array de transacao no agends MD contem instrucoes"

3. **Apoio para testes manuais**
   - "manda o post body pra eu testar o post sem a seed"

4. **Resumo dos pedidos**
   - "gerarum resumo dos prompt que eu pedi"

5. **Ampliacao de regras**
   - "preciso desses 3 ENUNS, e acrecentar na validacao"

## Regras de validacao (base)

Para cada item de `transactions`:
- `value` deve ser maior que 0;
- `dtTransaction` nao pode ser uma data futura;
- `description` deve ter no minimo 3 caracteres.

## Novos enunciados (3 regras adicionais)

1. Se `description` for `Investiment`, entao `value` deve ser **maior que 1000**.
2. Se `description` for `Stock buy`, entao:
   - `value` deve ser **divisivel por 3**;
   - `dtTransaction` deve ser **D+1**.
3. Se `description` for `ICPA`, entao `value` **nao pode ser numero primo**.

## Prompt melhorado (versao recomendada)

> Implemente uma API de validacao de transacoes bancarias em `Node.js`, `TypeScript` e `Express`, aplicando `TDD` e principios `SOLID`.
>
> ### Requisitos tecnicos:
> - Criar rota `GET /health`.
> - Criar rota `POST /transactions` (ou alias `POST /transacoes`).
> - Usar `Jest` para testes unitarios.
> - Garantir tipagem forte para payload e resposta.
> - Criar seed para testes locais.
>
> ### Payload esperado:
> - `account: number`
> - `transactions: Array<{ dtTransaction: string; description: string; value: number }>`
>
> ### Regras de validacao por transacao:
> 1. `value > 0`
> 2. `dtTransaction` nao pode ser futura
> 3. `description` com minimo de 3 caracteres
> 4. Se `description === "Investiment"`, entao `value > 1000`
> 5. Se `description === "Stock buy"`, entao `value % 3 === 0` e data deve ser `D+1`
> 6. Se `description === "ICPA"`, `value` nao pode ser primo
>
> ### Saida:
> Retornar lista de erros por transacao, preservando os dados originais da transacao.
>
> ### Qualidade:
> - Cobrir regras com testes unitarios;
> - Incluir mocks quando necessario;
> - Exibir aplicacao rodando localmente com exemplo de request/response.

## Exemplo de body para teste manual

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

## Observacoes

- Definir explicitamente o que significa `D+1` (data de referencia de validacao).
- Padronizar o idioma dos valores de `description` para evitar ambiguidade.
