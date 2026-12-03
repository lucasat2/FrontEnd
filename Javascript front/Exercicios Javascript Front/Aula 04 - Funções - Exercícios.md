# Aula 04 - Funções — Exercícios
## Exercícios
🔗 Rever · Função declarativa · Parâmetros
### Exercício 1 — Função Declarativa
Objetivo: Criar uma função para exibir uma saudação personalizada.
Instruções:
Crie uma função chamada saudar que receba um nome como parâmetro e exiba "Olá, [nome]!" no console. Utilize a declaração de função tradicional (function declaration).
Exemplo de Chamada:
```javascript
saudar("Ana"); // Exibe "Olá, Ana!"
```

🔗 Rever · Parâmetros opcionais · Retorno de valores
### Exercício 2 — Parâmetros Opcionais
Objetivo: Usar parâmetros com valores padrão para tornar a função mais flexível.
Instruções:
Crie uma função chamada calcularDesconto que receba dois parâmetros: o valor total da compra e o percentual de desconto. Se o percentual de desconto não for fornecido, o valor padrão deve ser 10%. A função deve retornar o valor com o desconto aplicado.
Exemplo de Chamada:
```javascript
calcularDesconto(200); // Aplica 10% de desconto
calcularDesconto(200, 15); // Aplica 15% de desconto
```

🔗 Rever · Funções anônimas usadas como argumento · Retorno de valores
### Exercício 3 — Função Anônima com Callback
Objetivo: Usar funções anônimas e passá-las como argumento para outra função.
Instruções:
Crie uma função chamada executarOperacao que aceite dois números e uma função de operação. A função executarOperacao deve aplicar a operação fornecida aos dois números e retornar o resultado.
Exemplo de operação: uma função que soma os dois números, outra que subtrai.
```javascript
executarOperacao(5, 3, function(a, b) {
  return a + b; // Soma os números
}); // Exibe 8

executarOperacao(5, 3, function(a, b) {
  return a - b; // Subtrai os números
}); // Exibe 2
```
