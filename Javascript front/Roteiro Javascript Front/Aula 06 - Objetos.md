# Aula 6: Objetos
Status: Não iniciada
# 🟨 Aula 6 — Objetos em JavaScript
## 🎯 Objetivos da Aula
Entender o que são objetos em JavaScript e como utilizá-los.
Aprender a criar e acessar propriedades e métodos de objetos.
Compreender o uso de this e o contexto de execução.
Aprender a desestruturar objetos para facilitar o acesso às suas propriedades.
# 1. 🧱 O que são Objetos?
Em JavaScript, um objeto é uma coleção de propriedades e métodos. Cada propriedade é composta por um nome, chave, e um valor, onde o valor pode ser qualquer tipo de dado, número, string, array, outro objeto, etc.
Os objetos são usados para representar entidades do mundo real de maneira mais estruturada, como um usuário, um produto ou um livro.
# 1.1. 🧩 Criando um Objeto
Objetos podem ser criados de várias formas. A maneira mais comum é usando literais de objeto, que são representados por pares de chave-valor entre chaves {}. Veja o exemplo:
```javascript
let pessoa = {
  nome: "João",
  idade: 30,
  profissao: "Desenvolvedor"
};
```

Neste exemplo:
"nome", "idade" e "profissao" são propriedades do objeto pessoa.
"João", 30 e "Desenvolvedor" são os valores atribuídos a essas propriedades.
# 2. 🔎 Acessando Propriedades e Métodos de Objetos
Existem duas maneiras principais de acessar as propriedades de um objeto:
# 2.1. 📌 Acesso por Notação de Ponto
Você pode acessar uma propriedade de um objeto usando a notação de ponto .:
```javascript
let pessoa = {
  nome: "João",
  idade: 30
};

console.log(pessoa.nome);  // Exibe "João"

console.log(pessoa.idade); // Exibe 30
```

# 2.2. 🧷 Acesso por Notação de Colchetes
Você também pode acessar as propriedades usando a notação de colchetes [], o que é útil quando o nome da propriedade contém espaços ou caracteres especiais.
```javascript
let pessoa = {
  "nome completo": "João da Silva",
  idade: 30
};

console.log(pessoa["nome completo"]);  // Exibe "João da Silva"

console.log(pessoa["idade"]);         // Exibe 30
```

# 2.3. ⚙️ Métodos em Objetos
Além de propriedades, objetos também podem conter métodos, que são funções associadas a um objeto. Você pode definir um método da mesma forma que uma função, mas dentro do objeto.
```javascript
let pessoa = {
  nome: "João",
  idade: 30,
  saudacao: function() {
    return `Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`;
  }
};

console.log(pessoa.saudacao());  // Exibe "Olá, meu nome é João e tenho 30 anos."
```

# 3. 🧠 O que é o this e o Contexto de Execução?
O this é uma referência ao objeto atual no contexto de execução de uma função. Quando você chama um método dentro de um objeto, o this se refere ao próprio objeto.
# 3.1. 🔁 Como Funciona o this?
Em um método de objeto, o this faz referência ao próprio objeto em que o método foi chamado: ^rev-this-dentro-de-um-metodo
```javascript
let pessoa = {
  nome: "João",
  idade: 30,
  saudacao: function() {
    return `Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`;
  }
};

console.log(pessoa.saudacao());  // Exibe "Olá, meu nome é João e tenho 30 anos."
```

No exemplo acima, o this dentro do método saudacao refere-se ao objeto pessoa, então ele acessa as propriedades nome e idade do objeto.
# 3.2. 🌐 O Contexto de Execução
O contexto de execução é o ambiente no qual o código está sendo executado. No caso de funções, o valor de this pode variar dependendo de como a função é chamada. Se a função for chamada como um método de um objeto, this referirá ao objeto. Se for chamada de forma independente, this pode se referir ao objeto global, em navegadores, this é o objeto window.
# 4. 📦 Desestruturação de Objetos
A desestruturação é um recurso do JavaScript que permite extrair valores de objetos e arrays e atribuí-los a variáveis de forma mais concisa.
# 4.1. 🧩 Desestruturando um Objeto
Na desestruturação de objetos, você pode extrair as propriedades de um objeto diretamente para variáveis. O nome da variável deve ser o mesmo da propriedade do objeto.
```javascript
let pessoa = {
  nome: "João",
  idade: 30,
  profissao: "Desenvolvedor"
};

let { nome, idade, profissao } = pessoa;

console.log(nome);      // Exibe "João"

console.log(idade);     // Exibe 30

console.log(profissao); // Exibe "Desenvolvedor"
```

# 4.2. ✅ Atribuindo Valores Padrão
Você também pode atribuir valores padrão caso a propriedade não exista no objeto:
```javascript
let pessoa = {
  nome: "João",
  idade: 30
};

let { nome, idade, profissao = "Desconhecida" } = pessoa;

console.log(profissao);  // Exibe "Desconhecida" (valor padrão)
```

# 4.3. ✏️ Renomeando Variáveis ao Desestruturar
Você pode renomear as variáveis ao desestruturar, usando dois pontos ::
```javascript
let pessoa = {
  nome: "João",
  idade: 30
};

let { nome: nomePessoa, idade: idadePessoa } = pessoa;

console.log(nomePessoa);  // Exibe "João"

console.log(idadePessoa); // Exibe 30
```

# ✅ Resumo da Aula 6
Nesta aula, você aprendeu a:
Criar e acessar objetos em JavaScript.
Definir e chamar métodos dentro de objetos.
Compreender o uso de this e o contexto de execução.
Utilizar a desestruturação de objetos para extrair e manipular dados de maneira mais concisa.
