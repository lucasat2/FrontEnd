# Aula 3A: IF e ELSE
Status: Não iniciada
# 🟨 Aula 3 — Condicionais em JavaScript
## 🎯 Objetivos da Aula
Aprender a utilizar estruturas condicionais if, else, else if para tomar decisões no código.
Compreender a importância de condições e lógica para controle de fluxo.
Praticar com exemplos claros e aplicáveis.
# 1. 🔀 Condicionais em JavaScript
As estruturas condicionais permitem executar diferentes blocos de código dependendo do resultado de uma condição lógica, verdadeiro ou falso. Essas condições ajudam a determinar qual caminho o código deve seguir.
# 1.1. ✅ if — Condição Simples
A estrutura if é usada para verificar se uma condição é verdadeira. Caso seja, o bloco de código dentro das chaves {} será executado.
## 🧩 Sintaxe
```javascript
if (condição) {
  // Código a ser executado se a condição for verdadeira
}
```

## 💻 Exemplo 1 — Verificar se uma pessoa é maior de idade
```javascript
let idade = 20;

if (idade >= 18) {
  console.log("Você é maior de idade.");
}
```

Nesse exemplo, o código dentro do bloco if será executado somente se a variável idade for maior ou igual a 18.
# 1.2. 🔁 else — Condição Alternativa
O else é usado para definir um bloco de código que será executado caso a condição do if seja falsa.
## 🧩 Sintaxe
```javascript
if (condição) {
  // Código a ser executado se a condição for verdadeira
} else {
  // Código a ser executado se a condição for falsa
}
```

## 💻 Exemplo 2 — Verificar se a pessoa é maior ou menor de idade
```javascript
let idade = 16;

if (idade >= 18) {
  console.log("Você é maior de idade.");
} else {
  console.log("Você é menor de idade.");
}
```

Nesse caso, o bloco dentro de else será executado porque a condição idade >= 18 é falsa.
# 1.3. 🧭 else if — Verificando Múltiplas Condições
Quando precisamos verificar várias condições, usamos o else if. Ele permite adicionar condições intermediárias entre o if e o else. ^rev-multiplas-condicoes-com-else-if
## 🧩 Sintaxe
```javascript
if (condição1) {
  // Código a ser executado se a condição1 for verdadeira
} else if (condição2) {
  // Código a ser executado se a condição1 for falsa e condição2 for verdadeira
} else {
  // Código a ser executado se nenhuma das condições anteriores for verdadeira
}
```

## 💻 Exemplo 3 — Avaliar a nota de um aluno
```javascript
let nota = 7;

if (nota >= 9) {
  console.log("Aprovado com Distinção.");
} else if (nota >= 6) {
  console.log("Aprovado.");
} else {
  console.log("Reprovado.");
}
```

Neste exemplo:
Se nota for maior ou igual a 9, o aluno é aprovado com distinção.
Se a nota for entre 6 e 8.9, o aluno é apenas aprovado.
Para notas menores que 6, o aluno é reprovado.
# 💡 Dicas e Boas Práticas
## 🔹 Clareza no Código
Sempre use nomes de variáveis claros que representem o dado que estão armazenando. Exemplo: idade, nota, salario.
## 🔹 Indentação
Organize o código com indentação para facilitar a leitura e manutenção.
## 🔹 Evite Condições Complexas
Quando houver muitas condições, considere simplificar usando funções auxiliares ou a estrutura switch, que será abordada em outra aula.
## 🔹 Use Comentários
Adicione comentários para explicar o propósito das condições em cenários mais complexos.
# 🛒 Exemplo Adicional 4 — Verificar Categoria de Um Produto
```javascript
let preco = 150;

if (preco > 200) {
  console.log("Produto Premium.");
} else if (preco >= 100) {
  console.log("Produto de Categoria Intermediária.");
} else {
  console.log("Produto Básico.");
}
```

Neste exemplo:
Produtos com preço acima de 200 são considerados premium.
Produtos entre 100 e 199.99 são intermediários.
Produtos abaixo de 100 são básicos.
# 🌡️ Exemplo Adicional 5 — Avaliação de Temperatura
```javascript
let temperatura = 35;

if (temperatura > 40) {
  console.log("Cuidado: Temperatura muito alta!");
} else if (temperatura >= 30) {
  console.log("Está calor.");
} else if (temperatura >= 20) {
  console.log("Clima agradável.");
} else {
  console.log("Está frio.");
}
```

Aqui, o código avalia diferentes faixas de temperatura e exibe uma mensagem apropriada para cada caso.
# ✅ Resumo da Aula
## 📌 if
Executa o código se a condição for verdadeira.
## 📌 else
Define um bloco de código alternativo para condições falsas.
## 📌 else if
Permite verificar múltiplas condições.
## 📌 Estruturas condicionais
Tornam o código mais dinâmico e flexível, permitindo decisões baseadas em dados.
## 🚀 Prática Recomendada
Pratique criando suas próprias condições e aplicando lógica em diferentes cenários!
