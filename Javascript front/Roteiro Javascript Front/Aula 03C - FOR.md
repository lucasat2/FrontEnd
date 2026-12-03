# Aula 3C: FOR
Status: Não iniciada
# 🟨 Aula 3.c — Laços de Repetição: for
## 🎯 Objetivos da Aula
Entender a utilidade dos laços de repetição para automação de tarefas no código.
Aprender como utilizar o laço for para executar blocos de código várias vezes.
Praticar com exemplos práticos e aplicáveis.
# 🔁 Laços de Repetição: for
Os laços de repetição são ferramentas essenciais em programação, permitindo que você execute um bloco de código múltiplas vezes com base em uma condição.
# 2.1. 🧩 Estrutura do for
O laço for é mais apropriado quando você sabe previamente o número de iterações que deseja executar.
## 📌 Sintaxe Geral
```javascript
for (inicialização; condição; incremento/decremento) {
  // Bloco de código a ser repetido
}
```

## 🔹 Inicialização
Define e inicializa a variável de controle, geralmente uma variável como i.
## 🔹 Condição
Verifica se a condição é verdadeira antes de cada iteração. Se for falsa, o laço é encerrado.
## 🔹 Incremento/Decremento
Atualiza a variável de controle ao final de cada iteração.
# 💻 Exemplo 1 — Contando de 0 a 4
```javascript
for (let i = 0; i < 5; i++) {
  console.log(i);
}
```

## 🧠 Explicação
A variável i é inicializada com o valor 0.
A condição i < 5 é verificada. Enquanto for verdadeira, o bloco dentro do for será executado.
Após cada execução, o valor de i é incrementado em 1, i++.
O console exibirá:
```javascript
0
1
2
3
4
```

# 🔄 Variações do Laço for
## 💻 Exemplo 2 — Contando de 10 a 1, Decremento
```javascript
for (let i = 10; i > 0; i--) {
  console.log(i);
}
```

## 🧠 Explicação
Inicializamos a variável i com o valor 10.
A condição i > 0 verifica se i ainda é maior que zero.
A cada iteração, i é decrementado em 1, i--.
O console exibirá:
```javascript
10
9
8
7
6
5
4
3
2
1
```

## 💻 Exemplo 3 — Iterando sobre um Array
```javascript
let frutas = ["Maçã", "Banana", "Laranja", "Manga"];

for (let i = 0; i < frutas.length; i++) {
  console.log(frutas[i]);
}
```

## 🧠 Explicação
O array frutas possui 4 elementos.
A variável i começa em 0 e vai até frutas.length - 1, neste caso, 3.
Em cada iteração, o elemento correspondente do array é exibido no console.
O console exibirá:
```javascript
Maçã
Banana
Laranja
Manga
```

# 🧮 Exemplo Prático — Somando Números de 1 a 10
```javascript
let soma = 0;

for (let i = 1; i <= 10; i++) {
  soma += i; // Adiciona o valor de i à variável soma
}

console.log("A soma de 1 a 10 é:", soma);
```

## 🧠 Explicação
Inicializamos a variável soma com 0.
Em cada iteração, somamos o valor de i à variável soma.
Após o laço, o console exibirá:
```javascript
A soma de 1 a 10 é: 55
```

# ✅ Boas Práticas com o Laço for
## 🔹 Escolha nomes descritivos para variáveis de controle
Em laços simples, nomes como i, j, ou k são comuns. Em laços mais complexos, use nomes que indiquem o propósito, como indice ou contador.
## 🔹 Cuidado com condições infinitas
Certifique-se de que a condição do laço eventualmente se torne falsa para evitar laços infinitos.
## 🔹 Evite cálculos desnecessários na condição
### ❌ Exemplo ruim
```javascript
for (let i = 0; i < array.length; i++) {
  // Código
}
✅ Exemplo bom
```

```javascript
let tamanho = array.length;

for (let i = 0; i < tamanho; i++) {
  // Código
}
```

Isso melhora o desempenho em arrays grandes.
## 🔹 Utilize o for com Arrays ou Objetos
Quando trabalhar com arrays, o for permite acessar elementos de forma direta.
# ✅ Resumo da Aula
O laço for é ideal quando o número de iterações é conhecido.
Componentes principais: inicialização, condição, e incremento/decremento.
Use variações criativas do for para iterar sobre arrays, calcular somas, ou contar de maneira personalizada.
## 🚀 Prática Recomendada
Pratique criando laços que resolvam problemas reais, como calcular médias, filtrar elementos de um array ou exibir tabelas de multiplicação.
