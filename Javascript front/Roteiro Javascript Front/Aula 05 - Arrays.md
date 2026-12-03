# Aula 5: Arrays
Status: Não iniciada
# 🟨 Aula 5 — Arrays em JavaScript
## 🎯 Objetivos da Aula
Entender o que são arrays e como utilizá-los em JavaScript.
Aprender a criar e acessar elementos dentro de um array.
Explorar métodos úteis de arrays: push(), pop(), shift(), unshift(), splice(), slice(), map(), filter(), reduce().
Entender como iterar sobre arrays usando diferentes métodos como forEach(), map(), e filter().
# 1. 📚 O que são Arrays?
Arrays em JavaScript são estruturas de dados que permitem armazenar múltiplos valores em uma única variável. Eles são usados para organizar dados, de modo que seja possível acessar e manipular esses dados facilmente.
Arrays podem armazenar diferentes tipos de dados, incluindo números, strings, objetos e até outros arrays.
```javascript
let frutas = ["Maçã", "Banana", "Laranja"];

let numeros = [1, 2, 3, 4, 5];

let misturado = [1, "Texto", true, null];
```

# 1.1. 🧩 Como Criar um Array?
Um array pode ser criado de várias maneiras, sendo as mais comuns:
## 🔹 Usando colchetes [] com valores separados por vírgulas
```javascript
let frutas = ["Maçã", "Banana", "Laranja"];
```

^rev-criar-um-array-com-colchetes
## 🔹 Usando o construtor Array()
```javascript
let numeros = new Array(10, 20, 30, 40);
```

# 2. 🔎 Acessando e Modificando Arrays
Cada elemento de um array tem um índice, que começa em 0. Para acessar ou modificar elementos, utilizamos esse índice.
```javascript
let frutas = ["Maçã" ,"Manga", "Laranja"];

// Acessando o primeiro elemento (índice 0)

console.log(frutas[0]);  // Exibe "Maçã"

// Modificando o segundo elemento (índice 1)

frutas[1] = "Manga";

console.log(frutas);  // Exibe ["Maçã", "Manga", "Laranja"]
```

# 3. 🛠️ Métodos Úteis para Manipular Arrays
Existem muitos métodos integrados em JavaScript que facilitam a manipulação de arrays. Vamos explorar alguns dos mais usados.
## 3.1. ➕ push() — Adiciona um ou mais elementos ao final do array
```javascript
let frutas = ["Maçã", "Banana"];

frutas.push("Laranja");  // Adiciona "Laranja" no final

console.log(frutas);     // Exibe ["Maçã", "Banana", "Laranja"]
```

^rev-push
## 3.2. ➖ pop() — Remove o último elemento do array
```javascript
let frutas = ["Maçã", "Banana", "Laranja"];

frutas.pop();  // Remove "Laranja"

console.log(frutas);  // Exibe ["Maçã", "Banana"]
```

## 3.3. ⬅️ shift() — Remove o primeiro elemento do array
```javascript
let frutas = ["Maçã", "Banana", "Laranja"];

frutas.shift();  // Remove "Maçã"

console.log(frutas);  // Exibe ["Banana", "Laranja"]
```

^rev-shift
## 3.4. ➡️ unshift() — Adiciona um ou mais elementos ao início do array
```javascript
let frutas = ["Banana", "Laranja"];

frutas.unshift("Maçã");  // Adiciona "Maçã" no início

console.log(frutas);      // Exibe ["Maçã", "Banana", "Laranja"]
```

## 3.5. ✂️ splice() — Remove ou substitui elementos no meio do array
```javascript
let frutas = ["Maçã", "Banana", "Laranja"];

frutas.splice(1, 2, "Manga");  // Remove "Banana" e adiciona "Manga"

console.log(frutas);  // Exibe ["Maçã", "Manga", "Laranja"]
```

^rev-splice
## 3.6. 📋 slice() — Cria uma cópia de parte do array
```javascript
let frutas = ["Maçã", "Banana", "Laranja", "Manga"];

let frutasSelecionadas = frutas.slice(1, 3);  // Pega elementos dos índices 1 até 2

console.log(frutasSelecionadas);  // Exibe ["Banana", "Laranja"]
```

# 4. 🔄 Métodos de Transformação de Arrays
## 4.1. 🧮 map() — Cria um novo array com os resultados da aplicação de uma função em cada elemento do array
```javascript
let numeros = [1, 2, 3, 4];

let quadrados = numeros.map(num => num * num);

console.log(quadrados);  // Exibe [1, 4, 9, 16]
```

^rev-transformar-com-map
## 4.2. 🔍 filter() — Cria um novo array com todos os elementos que passam no teste de uma função
```javascript
let numeros = [1, 2, 3, 4, 5, 6];

let pares = numeros.filter(num => num % 2 === 0);

console.log(pares);  // Exibe [2, 4, 6]
```

^rev-selecionar-com-filter
## 4.3. 🧾 reduce() — Aplica uma função acumuladora em cada item de um array, da esquerda para a direita, e retorna um único valor
```javascript
let numeros = [1, 2, 3, 4];

let soma = numeros.reduce((acumulador, num) => acumulador + num, 0);

console.log(soma);  // Exibe 10
```

^rev-acumular-com-reduce
# 5. 🔁 Iterando sobre Arrays
## 5.1. 🔄 forEach() — Executa uma função para cada item no array, sem retornar um novo array
```javascript
let frutas = ["Maçã", "Banana", "Laranja"];

frutas.forEach((fruta) => {
  console.log(fruta)
});

// Exibe:

// Maçã

// Banana

// Laranja
```

^rev-percorrer-com-foreach
## 5.2. 🧮 map(), Novamente
Diferente do forEach(), o map() retorna um novo array, enquanto o forEach() apenas executa uma ação sem retornar algo.
```javascript
let numeros = [1, 2, 3, 4];

let dobrados = numeros.map(num => num * 2);

console.log(dobrados);  // Exibe [2, 4, 6, 8]
```

## 5.3. 🔍 filter(), Novamente
Filtra os itens de um array de acordo com uma condição e retorna um novo array.
```javascript
let numeros = [1, 2, 3, 4, 5];

let impares = numeros.filter(num => num % 2 !== 0);

console.log(impares);  // Exibe [1, 3, 5]
```

# ✅ Resumo da Aula 5
Nesta aula, você aprendeu a:
Criar e acessar arrays.
Manipular arrays com métodos úteis como push(), pop(), shift(), unshift(), splice(), slice().
Transformar e processar arrays utilizando métodos como map(), filter(), e reduce().
Iterar sobre arrays com forEach(), map(), e filter().
