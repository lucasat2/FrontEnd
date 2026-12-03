# Aula 11 - Escopo Global, Local e Closures — Exercícios
## Exercícios
🔗 Rever · Escopo global · Escopo local
### Exercício 1 — Identificando os escopos
Observe o código:
```javascript
const produto = "Notebook";

function mostrarProduto() {
  const preco = 3500;

  console.log(produto);
  console.log(preco);
}

mostrarProduto();
```

Responda:
Qual variável possui escopo global?
Qual variável possui escopo local?
produto pode ser acessada dentro da função?
preco pode ser acessada fora da função?
🔗 Rever · Escopo local de função · Retornar um valor com return
### Exercício 2 — Corrigindo o erro
O código abaixo apresenta um erro:
```javascript
function calcularDobro() {
  const resultado = 10 * 2;
}

console.log(resultado);
```

Corrija o erro ao acessar o resultado fora da função.
🔗 Rever · Conceito de closure · Contador que mantém o estado
### Exercício 3 — Criando uma closure
Complete uma função criarPontuacao() que armazene uma pontuação iniciada em zero. Ela deve retornar uma função que acrescente 10 pontos e mostre o total no console a cada chamada. Guarde a função retornada em pontuar e execute-a três vezes.
Resultado esperado:
```javascript
10
20
30
```

🔗 Rever · Closure com contador
### Exercício 4 — Desafio do cofrinho
Crie uma função chamada criarCofrinho.
Dentro dela:
Crie uma variável saldo começando com zero.
Crie uma função interna chamada depositar.
A cada execução, adicione 10 ao saldo.
Mostre o saldo atualizado no console.
Retorne a função depositar.
Execute a função retornada três vezes.
Resultado esperado:
```javascript
Saldo: R$ 10
Saldo: R$ 20
Saldo: R$ 30
Perguntas de revisão
```

🔗 Rever · O que é escopo
### Questão 1 — Definição de escopo
O que o escopo determina?
🔗 Rever · Escopo global
### Questão 2 — Variável global
O que é uma variável global?
🔗 Rever · Escopo local
### Questão 3 — Variável local
O que é uma variável local?
🔗 Rever · Escopo local e acesso fora da função
### Questão 4 — Acesso fora da função
Uma variável criada dentro de uma função pode ser acessada fora dela?
🔗 Rever · Leitura de uma variável global
### Questão 5 — Acesso a uma global dentro da função
Uma função pode acessar uma variável global?
🔗 Rever · Escopo de bloco
### Questão 6 — Bloco de código
O que é um bloco de código?
🔗 Rever · Diferenças de escopo entre var, let e const
### Questão 7 — Escopo de let e const
let e const possuem qual tipo de escopo?
🔗 Rever · Diferenças de escopo entre var, let e const
### Questão 8 — Comportamento de var
Por que devemos evitar var em códigos novos?
🔗 Rever · Variável local com o mesmo nome da global
### Questão 9 — Duas variáveis com o mesmo nome
O que acontece quando existe uma variável local com o mesmo nome de uma variável global?
🔗 Rever · O que é uma closure
### Questão 10 — Definição de closure
O que é uma closure?
🔗 Rever · Contador que mantém o estado
### Questão 11 — Estado do contador
Por que o contador do exemplo não volta para zero?
🔗 Rever · Duas chamadas que criam contadores distintos
### Questão 12 — Contadores independentes
Dois contadores criados pela mesma função compartilham o mesmo valor?
