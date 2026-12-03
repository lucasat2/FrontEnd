# Aula 09 - Tipos de dados e conversão — Exercícios
## Exercícios
🔗 Rever · Coerção com o operador + · Booleanos em operações · Coerção com outros operadores · Conversão para number · Conversão para boolean · Igualdade com == e ===
### Exercício 1 — Prever o valor e o tipo das expressões
Antes de executar o código, tente descobrir o resultado e o tipo de cada expressão:
```javascript
console.log(10 + "5");
console.log("10" - 5);
console.log(true + 2);
console.log(false + 10);
console.log(Number("25"));
console.log(Number("Olá"));
console.log(Boolean(""));
console.log(Boolean("false"));
console.log(5 == "5");
console.log(5 === "5");
```

🔗 Rever · Converter idade para número · Conversão para boolean · Igualdade estrita · Valores recebidos de um formulário · Combinar condições com &&
### Exercício 2 — Desafio de conversão dos dados do formulário
Crie três variáveis simulando dados recebidos de um formulário:
```javascript
let nome = "Ana";
let idade = "20";
let possuiIngresso = "false";
```

Faça as conversões necessárias para que:
idade seja transformada em número.
possuiIngresso seja transformada em booleano corretamente.
O programa verifique se a pessoa possui pelo menos 18 anos e tem ingresso.
Resultado esperado:
```javascript
Entrada permitida.
```

Cuidado: Boolean("false") retorna true, porque "false" é uma string preenchida.
[!note] Observação sobre o enunciado A saída de exemplo diverge dos dados fornecidos e da condição de entrada. Siga a condição do enunciado ao testar o programa.
