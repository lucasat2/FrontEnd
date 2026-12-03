# Aula 16 — JSON: Conversões e Comunicação com APIs
Status: Não iniciada
## 🎯 Objetivos da aula
Compreender o que é JSON e sua relação com JavaScript.
Converter valores JavaScript em texto JSON e fazer a conversão inversa.
Enviar e receber JSON em APIs.
Identificar erros comuns de sintaxe e conversão.
Nas aulas 14 e 15, usamos resposta.json() e JSON.stringify(). Nesta aula, vamos entender o que acontece nessas conversões.
# 1. O que é JSON?
JSON (JavaScript Object Notation) é um formato de texto usado para representar e trocar dados. Apesar do nome, pode ser utilizado por diversas linguagens.
É comum uma API receber JSON do front-end e devolver uma resposta também nesse formato.
Exemplo de conteúdo de um arquivo pessoa.json:
```json
{
  "nome": "João",
  "idade": 25,
  "email": "joao@example.com",
  "ativo": true,
  "telefone": null,
  "enderecos": [
    {
      "tipo": "casa",
      "rua": "Rua das Flores, 123"
    },
    {
      "tipo": "trabalho",
      "rua": "Av. Paulista, 1000"
    }
  ]
}
1.1. Tipos de valores permitidos
```

String: "João".
Número: 25 ou 19.90.
Booleano: true ou false.
Null: null.
Objeto: pares de chave e valor entre chaves.
Array: lista entre colchetes.
Um documento JSON também pode representar apenas um array ou um valor simples, como true. Nesta aula, vamos trabalhar principalmente com objetos e arrays.
## 1.2. Regras de escrita
As chaves de objetos devem estar entre aspas duplas.
Strings também usam aspas duplas.
Não são permitidos comentários.
Não pode haver vírgula após o último item.
Funções, undefined, NaN e Infinity não são valores JSON.
Números decimais usam ponto.
# 2. JSON e objeto JavaScript são a mesma coisa?
Eles podem representar os mesmos dados, mas texto JSON e objeto JavaScript têm tipos e usos diferentes.
```javascript
const pessoa = {
  nome: "João",
  idade: 25
};

const textoJSON = '{"nome":"João","idade":25}';

console.log(typeof pessoa);    // "object"
console.log(typeof textoJSON); // "string"

console.log(pessoa.nome);      // "João"
console.log(textoJSON.nome);   // undefined
```

No objeto, conseguimos acessar propriedades diretamente. Para trabalhar com os dados representados pelo texto JSON, precisamos interpretá-lo.
[!tip] 💡
Colocar aspas duplas nas chaves de um objeto JavaScript não o transforma em uma string. O tipo depende de como o valor foi criado. JSON é um formato de texto; o objeto é um valor em memória.
# 3. Convertendo com JSON.stringify()
JSON.stringify() transforma um valor JavaScript compatível em uma string JSON. Essa conversão é chamada de serialização.
```javascript
const pessoa = {
  nome: "João",
  idade: 25,
  email: "joao@example.com"
};

const jsonPessoa = JSON.stringify(pessoa);

console.log(jsonPessoa);
console.log(typeof jsonPessoa); // "string"
```

Texto produzido:
```json
{"nome":"João","idade":25,"email":"joao@example.com"}
```

Para visualizar com indentação:
```javascript
console.log(JSON.stringify(pessoa, null, 2));
```

O terceiro argumento define a indentação. Aqui usamos dois espaços; null indica que não estamos usando uma transformação personalizada.
## 3.1. Arrays também podem ser convertidos
```javascript
const produtos = [
  { nome: "Caderno", preco: 20 },
  { nome: "Caneta", preco: 3.5 }
];

const textoProdutos = JSON.stringify(produtos);
console.log(textoProdutos);
3.2. Nem tudo é preservado
```

```javascript
const cadastro = {
  nome: "Ana",
  telefone: undefined,
  saudacao: function() {
    return "Olá!";
  }
};

console.log(JSON.stringify(cadastro));
// {"nome":"Ana"}
```

Propriedades de objetos com valor undefined ou função são omitidas. JSON representa dados e não preserva o comportamento das funções.
Datas geralmente são serializadas como strings; ao interpretar o JSON, elas não voltam automaticamente a ser objetos Date.
# 4. Convertendo com JSON.parse()
JSON.parse() interpreta uma string JSON e devolve o valor JavaScript representado. Essa conversão é chamada de desserialização.
```javascript
const texto = '{"nome":"João","idade":25,"email":"joao@example.com"}';

const pessoa = JSON.parse(texto);

console.log(pessoa.nome);       // "João"
console.log(pessoa.idade);      // 25
console.log(typeof pessoa);     // "object"

pessoa.idade = 26;
console.log(pessoa.idade);      // 26
4.1. Acessando dados aninhados
```

```javascript
const texto = `{
  "nome": "João",
  "enderecos": [
    { "tipo": "casa", "rua": "Rua das Flores, 123" },
    { "tipo": "trabalho", "rua": "Av. Paulista, 1000" }
  ]
}`;

const pessoa = JSON.parse(texto);

console.log(pessoa.enderecos[0].rua);
console.log(pessoa.enderecos[1].tipo);
```

Primeiro acessamos a propriedade enderecos, depois a posição do array e, por último, a propriedade do objeto nessa posição.
## 4.2. Tratando JSON inválido
```javascript
const textoInvalido = '{"nome":"João",}';

try {
  const pessoa = JSON.parse(textoInvalido);
  console.log(pessoa);
} catch (erro) {
  console.error("O texto não é um JSON válido:", erro.message);
}
```

A vírgula depois do último item torna o texto inválido. JSON.parse() lança um erro de sintaxe, que podemos tratar com try/catch.
[!note] 🔎
JSON.parse() interpreta texto JSON. Não use esse método em um objeto que já foi convertido. Sintaxe válida também não garante que os dados tenham os campos e tipos esperados: essa verificação exige validação.
^rev-validacao-dos-dados-recebidos
# 5. JSON na comunicação com APIs
## 5.1. Enviando dados
Na aula 15, capturamos o formulário e criamos um objeto. Antes de enviá-lo como JSON, usamos JSON.stringify():
```javascript
async function enviarUsuario() {
  const usuario = {
    nome: "Maria",
    idade: 30,
    email: "maria@example.com"
  };

  try {
    const resposta = await fetch(
      "https://jsonplaceholder.typicode.com/posts",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(usuario)
      }
    );

    if (!resposta.ok) {
      throw new Error("Erro HTTP: " + resposta.status);
    }

    const dados = await resposta.json();
    console.log("Resposta da API:", dados);
  } catch (erro) {
    console.error("Erro no envio:", erro.message);
  }
}

enviarUsuario();
```

usuario é um objeto JavaScript.
JSON.stringify(usuario) produz o texto enviado no corpo.
O cabeçalho Content-Type informa o formato ao servidor.
resposta.json() lê o corpo da resposta e devolve uma Promise com o valor interpretado.
Este endpoint do JSONPlaceholder simula a criação e não salva o usuário de forma persistente. Use dados fictícios e conexão com a internet.
## 5.2. Recebendo dados
```javascript
async function buscarUsuario() {
  try {
    const resposta = await fetch(
      "https://jsonplaceholder.typicode.com/users/1"
    );

    if (!resposta.ok) {
      throw new Error("Erro HTTP: " + resposta.status);
    }

    const usuario = await resposta.json();

    console.log("Nome:", usuario.name);
    console.log("E-mail:", usuario.email);
    console.log("Cidade:", usuario.address.city);
  } catch (erro) {
    console.error("Erro na consulta:", erro.message);
  }
}

buscarUsuario();
5.3. JSON.parse() ou resposta.json()?
```

Com fetch(), normalmente usamos await resposta.json(). Depois disso, os dados já foram interpretados: não é necessário chamar JSON.parse() novamente.
Alternativa para observar o texto bruto:
```javascript
async function observarResposta() {
  try {
    const resposta = await fetch(
      "https://jsonplaceholder.typicode.com/users/1"
    );

    if (!resposta.ok) {
      throw new Error("Erro HTTP: " + resposta.status);
    }

    const texto = await resposta.text();
    console.log(typeof texto); // "string"

    const usuario = JSON.parse(texto);
    console.log(usuario.name);
  } catch (erro) {
    console.error(erro.message);
  }
}

observarResposta();
```

Esse exemplo é uma alternativa ao anterior. O corpo normalmente só pode ser consumido uma vez: não chame text() e depois json() na mesma resposta sem cloná-la.
Se a API devolver conteúdo inválido ou vazio, resposta.json() também pode falhar. Nem toda resposta HTTP contém JSON.
# 6. 🧩 Prática — catálogo de produtos
Execute no console ou em um script.js:
```javascript
const catalogo = {
  loja: "Papelaria Codi",
  produtos: [
    { id: 1, nome: "Caderno", preco: 20, disponivel: true },
    { id: 2, nome: "Caneta", preco: 3.5, disponivel: false }
  ]
};

const texto = JSON.stringify(catalogo, null, 2);
console.log("Texto JSON:", texto);

const dados = JSON.parse(texto);
console.log("Loja:", dados.loja);

dados.produtos.forEach((produto) => {
  console.log(produto.nome, produto.preco);
});
Desafios
```

Adicione um terceiro produto e repita as conversões.
Mostre apenas os produtos disponíveis usando filter().
Altere o preço de um produto no objeto interpretado e gere um novo texto JSON.
Crie uma string JSON inválida e trate o erro com try/catch.
Consulte https://jsonplaceholder.typicode.com/users/1 e mostre nome, e-mail e cidade em elementos da página usando textContent.
# 7. Perguntas de revisão
Qual é a diferença entre uma string JSON e um objeto JavaScript?
Quais tipos de valores JSON aceita?
Por que comentários e vírgulas finais causam erro?
O que stringify e parse recebem e retornam?
Podemos acessar textoJSON.nome antes de interpretar o texto?
Por que resposta.json() precisa de await?
É necessário usar JSON.parse() depois de resposta.json()?
JSON válido garante que os campos estejam corretos?
# ✅ Resumo da aula 16
JSON é um formato de texto para representação e troca de dados.
JSON.stringify() serializa valores JavaScript compatíveis.
JSON.parse() interpreta texto JSON.
Objetos e arrays interpretados podem ser acessados e manipulados normalmente.
resposta.json() lê e interpreta o corpo de uma resposta de forma assíncrona.
APIs precisam tratar erros e validar os dados recebidos.
## 📚 Material de apoio
MDN — JSON
MDN — JSON.stringify()
MDN — JSON.parse()
MDN — Response.json()
