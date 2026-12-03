# Aula 2: Variáveis e Operadores
Status: Não iniciada
# 🟨 Aula 2 — Variáveis, Tipos de Dados, Operadores e Comentários
## 🎯 Objetivos da Aula
Compreender como declarar e utilizar variáveis em JavaScript.
Conhecer os diferentes tipos de dados e suas diferenças.
Aprender sobre operadores aritméticos, lógicos e de comparação.
Utilizar comentários para tornar o código mais legível e manter boas práticas de programação.
# 📦 Variáveis: var, let, const
Em JavaScript, as variáveis são usadas para armazenar dados. Existem três formas principais de declarar variáveis: var, let e const. Cada uma tem características específicas sobre seu escopo e se pode ser reatribuída.
## 🔹 var
Era a forma tradicional de declarar variáveis em JavaScript.
Possui escopo de função, o que pode gerar alguns comportamentos inesperados em código complexo.
Pode ser reatribuída e declarada novamente dentro de um mesmo escopo.
```javascript
var idade = 25;

idade = 30; // Reatribuindo a variável
```

## 🔹 let
Introduzido no ES6, ECMAScript 2015, o let possui escopo de bloco, o que significa que ele é restrito ao bloco de código onde foi definido, como dentro de funções, loops ou condicionais.
Pode ser reatribuído, mas não pode ser redeclarado dentro do mesmo bloco.
```javascript
let nome = "João"
nome = "Maria"; // Reatribuindo a variável
```

## 🔹 const
Também introduzido no ES6, o const é usado para declarar constantes, ou seja, variáveis cujo valor não pode ser alterado após a atribuição inicial.
Possui escopo de bloco, assim como o let.
```javascript
const pi = 3.14159;

pi = 3

// pi = 3.14; // Isto causaria um erro, pois não podemos alterar o valor de uma constante
```

## ✅ Resumo — Variáveis
Use var para compatibilidade com versões mais antigas de JavaScript, mas prefira let e const nos novos projetos.
Utilize let quando a variável precisar ser reatribuída e const para valores constantes que não devem ser alterados.
# 🧩 Tipos de Dados
Em JavaScript, existem diferentes tipos de dados que podem ser armazenados em variáveis. Vamos ver os principais:
## 🔤 String
Representa uma sequência de caracteres, usada para armazenar textos.
Pode ser definida com aspas simples 'xx' ou duplas "xxx".
```javascript
let nome = "João";

let saudacao = 'Olá, ' + nome;
```

## 🔢 Número
Representa valores numéricos, tanto inteiros quanto decimais, ponto flutuante.
```javascript
let idade = 25; // Número inteiro

let altura = 1.75; // Número decimal
```

## ✅ Booleano
Representa valores de verdadeiro ou falso. Usado principalmente em condições, como if e while.
```javascript
let isAdulto = true;

let isEstudante = false;
```

## ❔ Undefined
Tipo atribuído automaticamente a uma variável declarada, mas sem valor atribuído.
```javascript
let carro;

console.log(carro); // undefined
```

## 🚫 Null
Representa a ausência intencional de valor. É utilizado quando você quer indicar que uma variável tem um valor "vazio" ou "nulo".
```javascript
let endereco = null;
```

## ✅ Resumo — Tipos de Dados
String: Texto, exemplo: "João"
Número: Valores numéricos, exemplo: 25, 3.14
Booleano: Verdadeiro ou falso, exemplo: true, false
Undefined: Quando a variável não tem valor atribuído, exemplo: let a;
Null: Valor nulo, ausência intencional de valor, exemplo: let b = null;
# 🧮 Operadores
Os operadores em JavaScript são usados para realizar operações com variáveis e valores. Vamos ver os principais:
# ➕ Operadores Aritméticos
São utilizados para realizar operações matemáticas básicas:
+: Adição
- : Subtração
* : Multiplicação
** : Potência
/: Divisão
%: Resto da divisão, módulo
++: Incremento, aumenta o valor da variável em 1
--: Decremento, diminui o valor da variável em 1
```javascript
let a = 10;

let b = 5;

console.log(a + b); // 15

console.log(a - b); // 5

console.log(a * b); // 50

console.log(a / b); // 2

console.log(a % b); // 0

a++; // a = 11

b--; // b = 4
```

# 🔀 Operadores Lógicos
São usados para combinar expressões booleanas. Eles retornam true ou false:
&&: E, AND — Retorna true se ambas as expressões forem verdadeiras.
||: Ou, OR — Retorna true se pelo menos uma das expressões for verdadeira.
!: Não, NOT — Retorna o oposto do valor booleano.
```javascript
let a = true;

let b = false;

console.log(a && b); // false (ambas precisam ser verdadeiras)

console.log(a || b); // true (apenas uma precisa ser verdadeira)

console.log(!a); // false (nega o valor de a)
```

# ⚖️ Operadores de Comparação
São usados para comparar valores. Eles retornam true ou false dependendo da comparação:
==: Igual a, sem considerar o tipo
===: Estritamente igual a, considerando o tipo
!=: Diferente de
>: Maior que
<: Menor que
>=: Maior ou igual a
<=: Menor ou igual a
```javascript
let a = 10;

let b = 20;

console.log(a == b); // false

console.log(a != b); // true

console.log(a < b);  // true

console.log(a === 10); // true
```

# 💬 Comentários e Boas Práticas de Código
Comentários são usados para explicar o código, tornando-o mais fácil de entender e manter. Em JavaScript, existem dois tipos de comentários:
## 📝 Comentário de uma linha
Usado para comentários curtos ou explicações rápidas.
```javascript
// Isso é um comentário de uma linha

let idade = 25; // Variável que armazena a idade
```

## 📄 Comentário de múltiplas linhas
Usado para comentários mais longos ou para comentar blocos inteiros de código.
```javascript
/*
  Este é um comentário de múltiplas linhas.

  Ele pode ser usado para explicar blocos de código maiores ou desativar partes do código temporariamente.
*/

let altura = 1.75;
```

# 🧼 Boas Práticas de Código
## 🔹 Nomes de variáveis
Use nomes significativos e legíveis, como nome, idade, altura, em vez de nomes como x, y, etc.
## 🔹 Consistência
Seja consistente na escolha entre let, var, e const. Prefira let ou const para melhor legibilidade.
## 🔹 Indentação
Use espaços ou tabulação, geralmente 2 ou 4 espaços, para manter o código bem estruturado e fácil de ler.
## 🔹 Comentários
Sempre que achar necessário, escreva um comentário explicando o que o código faz, principalmente em partes mais complexas.
# ✅ Resumo da Aula 2
## 📌 Variáveis
Aprendemos a usar var, let, e const para armazenar dados.
## 📌 Tipos de Dados
Trabalhamos com strings, números, booleanos, undefined e null.
## 📌 Operadores
Conhecemos operadores aritméticos, lógicos e de comparação.
## 📌 Comentários e Boas Práticas
A importância de comentar o código e seguir boas práticas para manter o código legível e organizado.
