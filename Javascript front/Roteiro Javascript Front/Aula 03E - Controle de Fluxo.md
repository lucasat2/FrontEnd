# Aula 3E: Controle de Fluxo
Status: Não iniciada
# 🟨 Aula 3.e — Controle de Fluxo com break e continue
## 🎯 Objetivos da Aula
Compreender como as palavras-chave break e continue influenciam a execução de laços e estruturas condicionais.
Praticar exemplos para entender os efeitos de interromper ou pular iterações em laços.
# 3.1. 🛑 break: Interrompendo a Execução de um Laço
A palavra-chave break é utilizada para encerrar imediatamente um laço ou uma estrutura switch. Após a interrupção, o controle do programa continua a partir do código que segue o laço. ^rev-interromper-o-laco-com-break
## 💻 Exemplo 1 — Interrompendo um for ao atingir um valor específico
```javascript
for (let i = 0; i < 10; i++) {
  if (i === 5) {
    break; // Sai do laço quando i for igual a 5
  }
  console.log(i);
}
```

## 🧠 Explicação
O laço começa em i = 0 e incrementa até i = 9.
Quando i === 5, o break é acionado, interrompendo o laço.
O console exibirá:
```javascript
0
1
2
3
4
```

## 💻 Exemplo 2 — Procurando um número específico em um array
```javascript
const numeros = [1, 3, 7, 10, 5];

for (let num of numeros) {
  if (num === 3) {
    console.log("Número encontrado!");
    break;
  }
}
```

## 🧠 Explicação
O laço percorre o array numeros.
Quando o número 10 é encontrado, a mensagem é exibida, e o laço é encerrado.
# 3.2. ⏭️ continue: Pulando Iterações
A palavra-chave continue é usada para pular a iteração atual e avançar para a próxima, sem executar o restante do bloco de código dentro do laço. ^rev-pular-uma-iteracao-com-continue
## 💻 Exemplo 1 — Pulando um valor específico
```javascript
for (let i = 0; i < 10; i++) {
  if (i === 5) {
    continue; // Pula a iteração quando i for igual a 5
  }
  console.log(i);
}
```

## 🧠 Explicação
Quando i === 5, o continue é acionado.
O restante do código, como console.log(i), é ignorado.
A execução continua com a próxima iteração.
O console exibirá:
```javascript
0
1
2
3
4
6
7
8
9
```

## 💻 Exemplo 2 — Pulando números pares
```javascript
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue; // Pula os números pares
  }
  console.log(i);
}
```

## 🧠 Explicação
O laço verifica se i é par, i % 2 === 0.
Se for, a iteração é ignorada.
O console exibirá:
```javascript
1
3
5
7
9
```

# ✅ Resumo da Aula 3
Você aprendeu como controlar o fluxo dentro de laços e estruturas condicionais:
## 📌 break
Interrompe imediatamente a execução de um laço ou de uma estrutura switch.
Útil para sair de loops quando uma condição específica é atendida.
## 📌 continue
Pula a execução do restante do código na iteração atual e avança para a próxima.
Ideal para ignorar valores específicos ou evitar operações desnecessárias.
# 🚀 Conclusão
Com os comandos break e continue, você pode criar laços mais eficientes e direcionados, ajustando a execução do código às necessidades específicas do seu programa.
