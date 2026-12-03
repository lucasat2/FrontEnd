# Aula 3D: While
Status: Não iniciada
# 🟨 Aula 3.d — Laços de Repetição: while e do...while
## 🎯 Objetivos da Aula
Entender como utilizar os laços de repetição while e do...while para executar blocos de código de forma dinâmica.
Diferenciar os usos e casos específicos para cada tipo de laço.
Praticar exemplos que demonstram a utilidade de ambos os laços.
# 2.2. 🔁 Laço while
O laço while executa um bloco de código enquanto a condição for verdadeira. Ele é útil quando não sabemos de antemão o número de iterações. ^rev-funcionamento-de-while
## 🧩 Sintaxe Geral
```javascript
while (condição) {
  // Bloco de código
}
```

## 📌 Condição
Avaliada antes de cada iteração. Se for falsa, o laço termina.
# 💻 Exemplo 1 — Contando de 0 a 4
```javascript
let i = 0;

while (i < 5) {
  console.log(i);
  i++;
}
```

^rev-exemplo-de-contagem-com-while
## 🧠 Explicação
Inicializamos i com 0.
Enquanto i < 5 for verdadeiro, o bloco será executado.
A cada iteração, i é incrementado em 1.
O console exibirá:
```javascript
0
1
2
3
4
```

# 🔐 Exemplo 2 — Recebendo Entrada do Usuário
```javascript
let senha;

while (senha !== "1234") {
  senha = prompt("Digite a senha correta:");
}

console.log("Acesso concedido!");
```

## 🧠 Explicação
O laço continuará pedindo a senha enquanto o usuário não digitar "1234".
Assim que a condição senha !== "1234" for falsa, o laço será encerrado, e a mensagem "Acesso concedido!" será exibida.
# 2.3. 🔂 Laço do...while
O laço do...while executa o bloco de código pelo menos uma vez, mesmo que a condição seja falsa na primeira verificação. ^rev-funcionamento-de-do-while
## 🧩 Sintaxe Geral
```javascript
do {
  // Bloco de código
} while (condição);
```

# 💻 Exemplo 1 — Contando de 0 a 4
```javascript
let i = 0;

do {
  console.log(i);
  i++;
} while (i < 5);
```

## 🧠 Explicação
O bloco dentro de do é executado antes da condição ser avaliada.
Após cada iteração, a condição i < 5 é verificada.
O console exibirá:
```javascript
0
1
2
3
4
```

# ✅ Exemplo 2 — Garantindo Execução Inicial
```javascript
let idade;

do {
  idade = parseInt(prompt("Digite sua idade:"));
} while (isNaN(idade) || idade <= 0);

console.log(`Sua idade é ${idade} anos.`);
```

## 🧠 Explicação
O prompt para a idade será exibido pelo menos uma vez, independentemente da entrada inicial.
Se a entrada não for um número válido, isNaN(idade), ou for menor ou igual a 0, o laço continuará pedindo uma nova entrada.
# ⚖️ Comparação entre while e do...while
# 🎮 Exemplo Prático — Jogo de Adivinhação
```javascript
let numeroSecreto = Math.floor(Math.random() * 10) + 1; // Gera um número aleatório entre 1 e 10
let palpite;

do {
  palpite = parseInt(prompt("Adivinhe o número (entre 1 e 10):"));
  if (palpite < numeroSecreto) {
    console.log("Tente um número maior!");
  } else if (palpite > numeroSecreto) {
    console.log("Tente um número menor!");
  }
} while (palpite !== numeroSecreto);

console.log("Parabéns! Você acertou o número!");
```

## 🧠 Explicação
O jogo gera um número aleatório entre 1 e 10.
O jogador deve adivinhar o número, e o laço continuará enquanto ele não acertar.
O console fornecerá dicas, "maior" ou "menor", a cada tentativa.
# ✅ Resumo da Aula
O while é útil quando o número de iterações não é conhecido, mas é necessário verificar a condição antes de cada execução.
O do...while garante que o bloco seja executado pelo menos uma vez, mesmo que a condição seja inicialmente falsa.
Use while para loops baseados em condições dinâmicas e do...while para cenários em que a execução inicial do bloco é obrigatória.
## 🚀 Prática Recomendada
Pratique utilizando esses laços em situações práticas, como validação de entradas ou execução de jogos simples.
