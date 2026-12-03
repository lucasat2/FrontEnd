# Aula 8: Manipulação de Números
Status: Não iniciada
# 🟨 Aula 8 — Números e Objeto Math em JavaScript
## 🎯 Objetivos da Aula
Entender como manipular números em JavaScript com métodos nativos.
Explorar o Math object e suas funcionalidades.
Aprender a lidar com precisão de números.
# 1. 🔢 Trabalhando com Números em JavaScript
Em JavaScript, existem números inteiros e números de ponto flutuante (decimais). Apesar dessa diferença, a linguagem não possui tipos separados para eles. Todos são armazenados utilizando o tipo primitivo Number.
# 1.1. 🧩 Tipos de Números
## 🔹 Inteiros
Números sem ponto decimal, por exemplo: 1, 42, 1000.
## 🔹 Ponto flutuante
Números com ponto decimal, por exemplo: 3.14, 2.5, 10.99.
# 2. 🛠️ Métodos de Números
# 2.1. 🎯 toFixed()
O método toFixed() é usado para formatar um número em uma string, limitando o número de casas decimais. ^rev-tofixed
```javascript
let numero = 3.14159;

console.log(numero.toFixed(2));  // Exibe "3.14"

console.log(numero.toFixed(4));  // Exibe "3.1416"
```

## 📝 Nota
O toFixed() retorna uma string. Se você precisar de um número, será necessário fazer a conversão.
```javascript
let num = parseFloat(numero.toFixed(2));

console.log(num);  // Exibe 3.14 como número
```

# 2.2. 🔢 parseInt()
O método parseInt() converte uma string para um número inteiro, descartando a parte decimal. ^rev-parseint
```javascript
let numeroDecimal = "10.56";

console.log(parseInt(numeroDecimal));  // Exibe 10
```

## 📝 Nota
Ele converte até o primeiro caractere não numérico encontrado na string.
```javascript
let valor = "100px";

console.log(parseInt(valor));  // Exibe 100
```

# 2.3. 🧮 parseFloat()
O método parseFloat() converte uma string para um número de ponto flutuante, decimal. ^rev-parsefloat
```javascript
     let numeroString = "15.67";

console.log(parseFloat(numeroString));  // Exibe 15.67
```

Assim como o parseInt(), o parseFloat() também vai até o primeiro caractere não numérico.
```javascript
let valor = "10.5rem";

console.log(parseFloat(valor));  // Exibe 10.5
```

# 3. 🧠 O Objeto Math
O Math é um objeto global que fornece funcionalidades matemáticas em JavaScript. Ele não é uma função construtora, mas possui diversos métodos e propriedades úteis para manipulação de números.
# 3.1. 🎲 Math.random()
O método Math.random() retorna um número aleatório entre 0 inclusivo, e 1 exclusivo. ^rev-math-random
```javascript
console.log(Math.random());  // Exibe um número entre 0 e 1 (exemplo: 0.52748)
```

Se você quiser gerar um número aleatório dentro de um intervalo específico, pode usar a seguinte fórmula:
```javascript
let min = 1;

let max = 10;

let numeroAleatorio = Math.floor(Math.random() * (max - min + 1)) + min;

console.log(numeroAleatorio);  // Exibe um número aleatório entre 1 e 10
```

# 3.2. 🔄 Math.round()
O método Math.round() arredonda um número para o inteiro mais próximo. ^rev-math-round
```javascript
let numero = 5.6;

console.log(Math.round(numero));  // Exibe 6
```

```javascript
let numero2 = 5.4;

console.log(Math.round(numero2));  // Exibe 5
```

# 3.3. ⬇️ Math.floor()
O método Math.floor() arredonda um número para baixo, ou seja, para o inteiro mais próximo que seja menor ou igual ao número original.
```javascript
let numero = 5.9;

console.log(Math.floor(numero));  // Exibe 5
```

# 3.4. ⬆️ Math.ceil()
O método Math.ceil() arredonda um número para cima, ou seja, para o inteiro mais próximo que seja maior ou igual ao número original.
```javascript
let numero = 5.1;

console.log(Math.ceil(numero));  // Exibe 6
```

# 4. 🧾 Manipulação de Números com Precisão
Em JavaScript, quando lidamos com números de ponto flutuante, pode ocorrer perda de precisão devido à maneira como os números são representados na memória, em ponto flutuante de precisão dupla. Esse comportamento pode ser observado em operações simples, como a soma de 0.1 e 0.2.
# 4.1. ⚠️ Exemplo de Problema de Precisão
```javascript
let resultado = 0.1 + 0.2;

console.log(resultado);  // Exibe 0.30000000000000004 (não exatamente 0.3)
```

Para contornar esses problemas de precisão, uma técnica comum é multiplicar o número para remover as casas decimais antes de realizar a operação e depois dividir o resultado novamente.
# 4.2. ✅ Solução para Precisão
```javascript
let resultadoCorreto = (0.1 + 0.2).toFixed(2);  // Arredonda para 2 casas decimais

console.log(parseFloat(resultadoCorreto));  // Exibe 0.3
```

Além disso, para garantir precisão em cálculos financeiros, você pode utilizar a biblioteca BigDecimal ou bibliotecas de precisão de ponto flutuante, mas o método acima é útil para casos simples.
# ✅ Resumo da Aula 8
Nesta aula, você aprendeu a:
Manipular números com os métodos toFixed(), parseInt(), e parseFloat().
Explorar o Math object, utilizando métodos como Math.random(), Math.round(), Math.floor(), e Math.ceil().
Lidar com problemas de precisão em números de ponto flutuante e como aplicar soluções simples.
