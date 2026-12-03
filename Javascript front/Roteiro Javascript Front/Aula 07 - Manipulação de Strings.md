# Aula 7: Manipulação de Strings
Status: Não iniciada
# 🟨 Aula 7 — Manipulação de Strings em JavaScript
## 🎯 Objetivos da Aula
Compreender como manipular strings em JavaScript usando métodos nativos.
Aprender a utilizar a interpolação de variáveis com template literals.
Explorar métodos modernos de strings como includes(), startsWith(), e endsWith().
# 1. 🔤 O que são Strings?
Em JavaScript, strings são sequências de caracteres. Elas são utilizadas para representar textos e são um dos tipos primitivos mais comuns no JavaScript.
Strings podem ser delimitadas por aspas simples ', aspas duplas " ou crase ```, como veremos com os template literals.
# 2. 🛠️ Métodos de Strings
# 2.1. 🔎 charAt()
O método charAt() é usado para acessar um caractere específico dentro de uma string, dado um índice. ^rev-charat
```javascript
let mensagem = "Olá, Mundo!";

console.log(mensagem.charAt(0));  // Exibe "O"

console.log(mensagem.charAt(3));  // Exibe ","
```

Se o índice fornecido for fora do alcance da string, ele retorna uma string vazia "".
```javascript
console.log(mensagem.charAt(20)); // Exibe ""
```

# 2.2. ✂️ substring()
O método substring() extrai uma parte de uma string, com base em dois parâmetros: o índice inicial e o índice final, não inclusivo. ^rev-substring
```javascript
let frase = "Aprender JavaScript";

console.log(frase.substring(0, 8)); // Exibe "Aprender"
```

Se o índice inicial for maior que o índice final, os dois índices são trocados automaticamente.
# 2.3. 🔪 slice()
O método slice() funciona de maneira semelhante ao substring(), mas oferece um comportamento mais flexível, permitindo usar índices negativos para contar a partir do final da string. ^rev-slice
```javascript
let frase = "Aprender JavaScript";

console.log(frase.slice(0, 8));   // Exibe "Aprender"

console.log(frase.slice(-10));    // Exibe "JavaScript"
```

# 2.4. 📍 indexOf()
O método indexOf() retorna o índice da primeira ocorrência de um valor dentro da string. Se o valor não for encontrado, ele retorna -1. ^rev-indexof
```javascript
let texto = "Aprender JavaScript é divertido!";

console.log(texto.indexOf("JavaScript"));  // Exibe 9

console.log(texto.indexOf("Python"));      // Exibe -1
```

# 2.5. 🔁 replace()
O método replace() é utilizado para substituir uma parte da string por outra. Por padrão, ele substitui apenas a primeira ocorrência. ^rev-replace
```javascript
let frase = "Aprender JavaScript JavaScript";

let novaFrase = frase.replace("JavaScript", "SQL");

console.log(novaFrase);  // Exibe "Aprender SQL"
```

Se desejar substituir todas as ocorrências de um padrão, você pode usar uma expressão regular com a flag g.
```javascript
let texto = "Eu gosto de JavaScript. JavaScript é divertido!";

let novoTexto = texto.replace(/JavaScript/g, "Python");

console.log(novoTexto);  // Exibe "Eu gosto de Python. Python é divertido!"
```

# 2.6. 🧩 split()
O método split() divide uma string em um array de substrings com base em um separador. O separador pode ser um caractere, uma string ou uma expressão regular.
```javascript
let dados = "João, Maria, Pedro";

let nomes = dados.split(", ");

console.log(nomes);  // Exibe ["João", "Maria", "Pedro"]
```

Se o separador não for encontrado, o método retornará um array contendo a string original.
# 3. 🧵 Template Literals, Interpolação de Variáveis
Com os template literals, também conhecidos como template strings, você pode incorporar variáveis ou expressões dentro de strings, tornando a concatenação mais simples e legível.
Template literals são delimitados por crase ```.
# 3.1. 💬 Exemplo de Interpolação
```javascript
let nome = "João";

let idade = 30;

let mensagem = `Olá, meu nome é ${nome} e tenho ${idade} anos.`;

console.log(mensagem);  // Exibe "Olá, meu nome é João e tenho 30 anos."
```

# 3.2. 🧮 Expressões dentro de Template Literals
Você pode também usar expressões diretamente dentro da interpolação.
```javascript
let x = 5;

let y = 10;

let resultado = `A soma de ${x} e ${y} é ${x + y}.`;

console.log(resultado);  // Exibe "A soma de 5 e 10 é 15."
```

# 4. 🚀 Métodos Modernos de Strings
# 4.1. ✅ includes()
O método includes() verifica se uma string contém uma substring. Retorna true se a substring for encontrada e false caso contrário. ^rev-includes
```javascript
let frase = "Aprender JavaScript é divertido!";

console.log(frase.includes("JavaScript"));  // Exibe true

console.log(frase.includes("Python"));      // Exibe false
```

# 4.2. ▶️ startsWith()
O método startsWith() verifica se uma string começa com uma determinada substring. Retorna true ou false. ^rev-startswith
```javascript
let frase = "Aprender JavaScript é divertido!";

console.log(frase.startsWith("Aprender"));  // Exibe true

console.log(frase.startsWith("JavaScript")); // Exibe false
```

# 4.3. 🏁 endsWith()
O método endsWith() verifica se uma string termina com uma determinada substring. ^rev-endswith
```javascript
let frase = "Aprender JavaScript é divertido!";

console.log(frase.endsWith("divertido!"));  // Exibe true

console.log(frase.endsWith("JavaScript"));  // Exibe false
```

# ✅ Resumo da Aula 7
Nesta aula, você aprendeu:
Como manipular strings usando métodos como charAt(), substring(), slice(), indexOf(), replace(), e split().
Como realizar interpolação de variáveis em strings utilizando template literals.
Como usar os métodos modernos includes(), startsWith() e endsWith() para verificar substrings em strings.
