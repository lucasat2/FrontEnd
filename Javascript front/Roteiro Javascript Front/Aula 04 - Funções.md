# Aula 4: Funções
Status: Não iniciada
# 🟨 Aula 4 — Funções em JavaScript
## 🎯 Objetivos da Aula
Entender como definir funções em JavaScript e as diferentes formas de declaração.
Compreender os parâmetros e argumentos de uma função.
Explorar as funções anônimas e a palavra-chave return.
Discutir o escopo de funções e seu impacto na visibilidade das variáveis.
# 1. 🧩 Definindo Funções em JavaScript
Em JavaScript, funções são blocos de código que podem ser reutilizados em várias partes do programa. Elas são usadas para organizar o código e realizar tarefas específicas.
# 1.1. 📌 Função Declarativa, Function Declaration
A maneira mais tradicional de declarar uma função é usando a declaração de função. A função é declarada com a palavra-chave function, seguida de um nome, parâmetros e um bloco de código a ser executado.
```javascript
function saudacao() {
  console.log("Olá, bem-vindo ao curo de JavaScript!");
}
```

Nesse exemplo, a função saudacao não recebe nenhum parâmetro e simplesmente exibe uma mensagem no console.
Para chamar a função, basta usar o nome dela seguido de parênteses:
```javascript
saudacao(); // Chama a função e exibe a mensagem
```

# 1.2. 📦 Expressão de Função, Function Expression
Uma expressão de função é quando você define uma função e a atribui a uma variável. As funções declaradas dessa forma não podem ser chamadas antes da definição, porque a definição ocorre em tempo de execução.
```javascript
const saudacao = function() {
  console.log("Olá, essa é uma função expressa.");
};
```

Aqui, a função é armazenada na variável saudacao, e sua execução é feita através dessa variável.
## ▶️ Chamada
```javascript
saudacao(); // Exibe a mensagem no console
```

# 1.3. ⚡ Funções Arrow, Arrow Functions
As Arrow functions são uma forma mais concisa de escrever funções. Elas mantêm o mesmo comportamento das funções anônimas, mas com uma sintaxe mais curta e mais simples.
```javascript
const saudacao = () => {
  console.log("Olá, essa é uma arrow function!");
};
```

As Arrow functions são ideais quando você precisa de funções simples, especialmente para funções de callback ou operações curtas.
## ▶️ Chamada
```javascript
saudacao(); // Exibe a mensagem no console
```

As Arrow functions também permitem uma versão ainda mais compacta, quando não há parâmetros e o corpo da função é uma única expressão:
```javascript
const saudacao = () => console.log("Olá, função compacta!");
```

# 2. 🔁 Parâmetros e Argumentos
Funções podem aceitar parâmetros para tornar-se mais dinâmicas, ou seja, elas podem processar dados passados para elas.
# 2.1. 🧷 Parâmetros
São as variáveis listadas entre os parênteses na definição da função. Eles atuam como "espaços reservados" para os valores que serão passados na chamada da função.
```javascript
function saudacao(nome) {
  console.log("Olá, " + nome + "!");
}
```

# 2.2. 🎯 Argumentos
São os valores reais passados para a função quando ela é chamada.
```javascript
saudacao("João");  // Exibe "Olá, João!"

saudacao("Maria"); // Exibe "Olá, Maria!"
```

No exemplo, a função saudacao recebe um parâmetro chamado nome, e esse valor é utilizado dentro da função para exibir uma mensagem personalizada.
# 2.3. ✅ Parâmetros Opcionais
Você também pode definir parâmetros com valores padrão. Caso nenhum argumento seja passado, o parâmetro assume o valor definido.
```javascript
function saudacao(nome = "Visitante") {
  console.log("Olá, " + nome + "!");
}
```

```javascript
saudacao();         // Exibe "Olá, Visitante!"

saudacao("Lucas");  // Exibe "Olá, Lucas!"
```

# 3. 👤 Funções Anônimas
Funções anônimas são funções sem nome, muitas vezes usadas para passar como argumentos para outras funções, ou quando você não precisa reutilizá-las.
```javascript
const saudacao = function(nome) {
  console.log("Olá, " + nome + "!");
};
```

```javascript
saudacao("Carla"); // Exibe "Olá, Carla!"
```

As funções anônimas são frequentemente usadas em callbacks, onde você passa uma função diretamente como argumento para outra função.
# 4. 🔙 Retorno e Escopo de Funções
# 4.1. 📤 Retornando Valores com return
O return é utilizado para retornar um valor da função para o local onde ela foi chamada. Depois de um return, a execução da função é interrompida. ^rev-retorno-de-valores
```javascript
function somar(a, b) {
  return a + b;
}
```

```javascript
let resultado = somar(5, 3);

console.log(resultado);  // Exibe 8
```

Nesse exemplo, a função somar recebe dois parâmetros, a e b, soma-os e retorna o resultado, que é armazenado na variável resultado.
# 4.2. 🔒 Escopo de Funções
O escopo de uma variável define onde ela pode ser acessada no código. As variáveis dentro de uma função são locais, ou seja, só podem ser acessadas dentro dessa função.
```javascript
function exemploEscopo(nome) {
  let usuario = nome;  // Variável local

  console.log(usuario);   // Funciona, pois está dentro da função
}

exemploEscopo("Leonel");

console.log(usuario);     // Erro: nome is not defined, pois 'nome' é local à função
```

No exemplo acima, a variável nome é definida dentro da função e só pode ser acessada dentro dela.
# ✅ Resumo da Aula 4
Nesta aula, você aprendeu a:
Definir funções de diferentes formas, declaração de função, expressão de função e arrow functions.
Compreender a diferença entre parâmetros e argumentos.
Trabalhar com funções anônimas.
Usar a palavra-chave return para retornar valores das funções.
Entender o escopo de funções e como as variáveis locais funcionam dentro delas.
