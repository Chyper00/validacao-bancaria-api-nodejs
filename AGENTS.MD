Implementar um serviço simples de validação de transações bancária


- usando TDD, e solid
- jest para testes unitarios 
- faca a tipagem correta do obj 
- -mock de testes 
 
- Recebe transações com: data da transação, descrição, valor da transação no formato:
 
{

  "account": 9999,

  "transactions": [

    {

      "dtTransaction": "20260311",

      "description": "Payment",

      "value": 150.50

    },

    {

      "dtTransaction": "20260310",

      "description": "Transfer",

      "value": 200.00

    }

  ]

}
 
- Valida se: Valores são positivos

- Valida se: Datas não são futuras

- Valida se: Descrição tem no mínimo 3 caracteres

- Retorna lista de erros por transação

- Deve ter testes unitários
 
- Excluindo prompt e suas revisões, todo o código deve ser gerado por IA
 
Criar um seed para testar a aplicação

Exibir a aplicação funcionando na sua máquina local


preciso desses 3 ENUNS, e acrecentar na validacao 

Se description "Investiment" -> valor deve ser maior que 1000
Se description "Stock buy" -> valor deve ser divisivel por 3 e data deve ser um d+1.
Se description "ICPA" -> valor não pode ser numero primo
 
