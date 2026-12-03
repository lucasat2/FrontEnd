# Aula 10 — Arrays Multidimensionais e Métodos de Arrays e Objetos
Status: Não iniciada
## Objetivos da aula
Ao final desta aula, você deverá ser capaz de:
Entender o que são arrays multidimensionais.
Acessar informações armazenadas em linhas e colunas.
Utilizar os métodos find(), findIndex(), some() e every().
Compreender a diferença entre esses métodos.
Utilizar Object.keys(), Object.values() e Object.entries().
Combinar arrays e objetos para trabalhar com dados mais próximos de uma aplicação real.
## 1. Revisão rápida
Um array permite armazenar vários valores dentro de uma única variável:
```javascript
const alunos = ["Ana", "Bruno", "Carlos"];

console.log(alunos[0]); // Ana
console.log(alunos[1]); // Bruno
```

Cada elemento possui um índice, e a contagem começa em 0.
Como acessar o nome "Carlos"?
```javascript
console.log(alunos[2]);
```

# 2. Arrays multidimensionais
Um array multidimensional é um array que possui outros arrays dentro dele.
Esse tipo de estrutura pode representar:
Linhas e colunas de uma tabela.
Fileiras de cadeiras.
Notas de diferentes alunos.
Produtos separados por categorias.
Um tabuleiro de jogo.
Dados organizados por grupos.
## 2.1. Criando um array bidimensional
Observe o exemplo:
```javascript
const matriz = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
```

Temos um array principal contendo três arrays menores:
Para acessar uma linha inteira:
```javascript
console.log(matriz[0]); // [1, 2, 3]
console.log(matriz[1]); // [4, 5, 6]
```

Para acessar um valor específico, utilizamos dois índices:
```javascript
console.log(matriz[1][1]); // 5
```

No exemplo:
matriz[1] acessa o segundo array: [4, 5, 6].
[1] acessa o segundo elemento desse array: 5.
Em um array bidimensional, o primeiro índice representa a linha e o segundo representa a coluna.
```javascript
matriz[linha][coluna]
Analisando a matriz
```

```javascript
const matriz = [
  [1, 2, 3], // Linha 0
  [4, 5, 6], // Linha 1
  [7, 8, 9]  // Linha 2
];
```

Qual será o resultado?
```javascript
console.log(matriz[2][0]);
```

Resposta:
```javascript
7
```

Isso acontece porque:
[2] acessa a terceira linha.
[0] acessa o primeiro elemento dessa linha.
## 2.2. Exemplo prático: cadeiras de uma sala
Podemos representar as cadeiras de uma sala utilizando linhas e colunas: ^rev-acessar-e-modificar-cadeiras-por-linha-e-coluna
```javascript
const cadeiras = [
  ["ocupada", "livre", "livre"],
  ["livre", "ocupada", "livre"],
  ["livre", "livre", "ocupada"]
];

console.log(cadeiras[0][0]); // ocupada
console.log(cadeiras[1][2]); // livre
```

Para alterar o estado de uma cadeira:
```javascript
cadeiras[1][2] = "ocupada";

console.log(cadeiras[1][2]); // ocupada
Prática
```

Crie uma sala com duas fileiras e quatro cadeiras em cada uma.
Depois:
Mostre a primeira fileira.
Mostre a terceira cadeira da segunda fileira.
Altere uma cadeira livre para ocupada.
```javascript
const sala = [
  ["livre", "ocupada", "livre", "livre"],
  ["ocupada", "livre", "livre", "ocupada"]
];

console.log(sala[0]);
console.log(sala[1][2]);

sala[1][2] = "ocupada";

console.log(sala);
```

## 2.3. Percorrendo um array multidimensional
Podemos usar dois laços de repetição para percorrer uma matriz.
```javascript
const matriz = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

for (const linha of matriz) {
  for (const numero of linha) {
    console.log(numero);
  }
}
```

O primeiro for percorre as linhas.
O segundo for percorre os elementos existentes em cada linha.
Resultado:
```javascript
1
2
3
4
5
6
7
8
9
```

Também podemos visualizar cada linha separadamente:
```javascript
for (const linha of matriz) {
  console.log(linha);
	}
```

## 2.4. Arrays com três dimensões
Um array pode possuir mais de dois níveis:
```javascript
const cubo = [
  [
    [1, 2],
    [3, 4]
  ],
  [
    [5, 6],
    [7, 8]
  ]
];
```

Agora precisamos de três índices:
```javascript
console.log(cubo[0][1][1]); // 4
```

Podemos interpretar assim:
[0]: primeira camada.
[1]: segunda linha.
[1]: segunda coluna.
Arrays com muitas dimensões existem, mas podem tornar o código difícil de entender. Em aplicações reais, é comum utilizar arrays de objetos para organizar dados complexos de maneira mais clara.
# 3. Métodos avançados de arrays
Os métodos de arrays ajudam a buscar informações e verificar condições sem precisar criar manualmente um for.
Nesta aula, vamos estudar:
## 3.1. Método find()
O método find() retorna o primeiro elemento que atende à condição informada. ^rev-buscar-um-aluno-com-find
```javascript
const numeros = [10, 20, 30, 40, 50];

const resultado = numeros.find((numero) => numero > 25);

console.log(resultado); // 30
```

O JavaScript verifica:
10 > 25 → false
20 > 25 → false
30 > 25 → true
Quando encontra o primeiro resultado verdadeiro, o método encerra a busca e retorna o elemento.
### Quando nenhum elemento é encontrado
```javascript
const numeros = [10, 20, 30];

const resultado = numeros.find((numero) => numero > 100);

console.log(resultado); // undefined
```

^rev-exemplo-de-find-sem-resultado
### Exemplo com objetos
```javascript
const produtos = [
  { id: 1, nome: "Teclado", preco: 120 },
  { id: 2, nome: "Mouse", preco: 80 },
  { id: 3, nome: "Monitor", preco: 900 }
];

const produtoEncontrado = produtos.find(
  (produto) => produto.id === 2
);

console.log(produtoEncontrado);
```

Resultado:
```json
{ id: 2, nome: "Mouse", preco: 80 }
```

O find() é muito utilizado para buscar um usuário, produto ou pedido pelo seu identificador.
## 3.2. Método findIndex()
O método findIndex() também realiza uma busca, mas retorna o índice do elemento encontrado. ^rev-buscar-um-indice-com-findindex
```javascript
const numeros = [10, 20, 30, 40, 50];

const indice = numeros.findIndex(
  (numero) => numero > 25
);

console.log(indice); // 2
```

O número encontrado foi 30, que está no índice 2.
### Quando nenhum elemento é encontrado
```javascript
const numeros = [10, 20, 30];

const indice = numeros.findIndex(
  (numero) => numero > 100
);

console.log(indice); // -1
```

^rev-exemplo-de-findindex-sem-resultado
O retorno -1 significa que nenhum elemento atendeu à condição.
### Exemplo prático
```javascript
const produtos = [
  { id: 1, nome: "Teclado" },
  { id: 2, nome: "Mouse" },
  { id: 3, nome: "Monitor" }
];

const indiceProduto = produtos.findIndex(
  (produto) => produto.id === 2
);

console.log(indiceProduto); // 1
```

Como temos o índice, podemos alterar o produto:
```javascript
if (indiceProduto !== -1) {
  produtos[indiceProduto].nome = "Mouse sem fio";
}

console.log(produtos);
```

## 3.3. Diferença entre find() e findIndex()
```javascript
const nomes = ["Ana", "Bruno", "Carlos"];

const nomeEncontrado = nomes.find(
  (nome) => nome === "Bruno"
);

const indiceEncontrado = nomes.findIndex(
  (nome) => nome === "Bruno"
);

console.log(nomeEncontrado);   // Bruno
console.log(indiceEncontrado); // 1
```

^rev-comparacao-entre-find-e-findindex
find() retorna o elemento.
findIndex() retorna a posição do elemento.
## 3.4. Método some()
O método some() verifica se pelo menos um elemento atende à condição. ^rev-verificar-se-algum-aluno-atende-a-regra
Seu resultado sempre será true ou false.
```javascript
const numeros = [10, 20, 30, 40, 50];

const temMaiorQue30 = numeros.some(
  (numero) => numero > 30
);

console.log(temMaiorQue30); // true
```

O resultado é true porque os números 40 e 50 são maiores que 30.
### Exemplo com produtos
```javascript
const produtos = [
  { nome: "Teclado", estoque: 5 },
  { nome: "Mouse", estoque: 0 },
  { nome: "Monitor", estoque: 3 }
];

const temProdutoSemEstoque = produtos.some(
  (produto) => produto.estoque === 0
);

console.log(temProdutoSemEstoque); // true
```

Nesse caso, não queremos descobrir qual é o produto. Queremos apenas saber se existe pelo menos um produto sem estoque.
## 3.5. Método every()
O método every() verifica se todos os elementos atendem à condição. ^rev-verificar-se-todos-atendem-a-regra
```javascript
const numeros = [10, 20, 30, 40, 50];

const todosMaioresQue5 = numeros.every(
  (numero) => numero > 5
);

console.log(todosMaioresQue5); // true
```

Todos os números são maiores que 5, portanto o resultado é true.
Agora observe:
```javascript
const todosMaioresQue20 = numeros.every(
  (numero) => numero > 20
);

console.log(todosMaioresQue20); // false
```

O resultado é false porque nem todos os números são maiores que 20.
### Exemplo com alunos
```javascript
const alunos = [
  { nome: "Ana", nota: 8 },
  { nome: "Bruno", nota: 7 },
  { nome: "Carlos", nota: 9 }
];

const todosAprovados = alunos.every(
  (aluno) => aluno.nota >= 7
);

console.log(todosAprovados); // true
```

## 3.6. Diferença entre some() e every()
Considere as notas:
```javascript
const notas = [8, 5, 7, 9];
```

Para verificar se existe pelo menos uma nota abaixo de 6:
```javascript
const existeReprovacao = notas.some(
  (nota) => nota < 6
);

console.log(existeReprovacao); // true
```

Para verificar se todas as notas são maiores ou iguais a 6:
```javascript
const todosAprovados = notas.every(
  (nota) => nota >= 6
);

console.log(todosAprovados); // false
```

some() pergunta: existe pelo menos um?
every() pergunta: todos atendem à condição?
# 4. Métodos de objetos
Considere o seguinte objeto:
```javascript
const pessoa = {
  nome: "João",
  idade: 30,
  cidade: "São Paulo"
};
```

Esse objeto possui propriedades formadas por chaves e valores:
JavaScript possui métodos que permitem transformar essas informações em arrays.
## 4.1. Método Object.keys()
O Object.keys() retorna um array contendo as chaves do objeto. ^rev-object-keys
```javascript
const pessoa = {
  nome: "João",
  idade: 30,
  cidade: "São Paulo"
};

const chaves = Object.keys(pessoa);

console.log(chaves);
```

Resultado:
```javascript
["nome", "idade", "cidade"]
```

Como o resultado é um array, podemos percorrê-lo:
```javascript
for (const chave of Object.keys(pessoa)) {
  console.log(chave);
}
```

## 4.2. Método Object.values()
O Object.values() retorna um array contendo os valores do objeto. ^rev-object-values
```javascript
const pessoa = {
  nome: "João",
  idade: 30,
  cidade: "São Paulo"
};

const valores = Object.values(pessoa);

console.log(valores);
```

Resultado:
```javascript
["João", 30, "São Paulo"]
```

Também podemos percorrer os valores:
```javascript
for (const valor of Object.values(pessoa)) {
  console.log(valor);
}
```

## 4.3. Método Object.entries()
O Object.entries() retorna um array de arrays. ^rev-percorrer-propriedades-com-object-entries
Cada array interno contém uma chave e seu respectivo valor:
```javascript
const pessoa = {
  nome: "João",
  idade: 30,
  cidade: "São Paulo"
};

const entradas = Object.entries(pessoa);

console.log(entradas);
```

Resultado:
```javascript
[
  ["nome", "João"],
  ["idade", 30],
  ["cidade", "São Paulo"]
]
```

Observe que o resultado é um array multidimensional.
Podemos percorrer as entradas utilizando desestruturação:
```javascript
for (const [chave, valor] of Object.entries(pessoa)) {
  console.log(`${chave}: ${valor}`);
}
```

Resultado:
```javascript
nome: João
idade: 30
cidade: São Paulo
```

## 4.4. Comparando os três métodos
```javascript
const produto = {
  nome: "Notebook",
  preco: 3500,
  estoque: 4
};

console.log(Object.keys(produto));
console.log(Object.values(produto));
console.log(Object.entries(produto));
```

Resultados:
```javascript
["nome", "preco", "estoque"]
```

```javascript
["Notebook", 3500, 4]
```

```javascript
[
  ["nome", "Notebook"],
  ["preco", 3500],
  ["estoque", 4]
]
```

# 5. Exemplo integrado: produtos de uma loja
Vamos juntar os conceitos estudados.
```javascript
const categorias = [
  [
    { id: 1, nome: "Teclado", preco: 120, estoque: 5 },
    { id: 2, nome: "Mouse", preco: 80, estoque: 0 }
  ],
  [
    { id: 3, nome: "Monitor", preco: 900, estoque: 2 },
    { id: 4, nome: "Notebook", preco: 3500, estoque: 1 }
  ]
];
```

Temos um array principal com duas categorias. Dentro de cada categoria, temos um array de produtos.
## Acessando um produto
```javascript
console.log(categorias[0][1]);
```

Resultado:
```json
{ id: 2, nome: "Mouse", preco: 80, estoque: 0 }
Verificando uma categoria
```

```javascript
const primeiraCategoria = categorias[0];

const temProdutoSemEstoque = primeiraCategoria.some(
  (produto) => produto.estoque === 0
);

console.log(temProdutoSemEstoque); // true
Buscando um produto
```

```javascript
const segundaCategoria = categorias[1];

const produtoEncontrado = segundaCategoria.find(
  (produto) => produto.id === 4
);

console.log(produtoEncontrado);
Exibindo as informações do produto
```

```javascript
for (const [chave, valor] of Object.entries(produtoEncontrado)) {
  console.log(`${chave}: ${valor}`);
}
```

# 6. Prática guiada
Crie uma lista de turmas. Cada turma deve possuir um array de alunos:
```javascript
const turmas = [
  [
    { nome: "Ana", nota: 8 },
    { nome: "Bruno", nota: 5 }
  ],
  [
    { nome: "Carlos", nota: 7 },
    { nome: "Daniela", nota: 9 }
  ]
];
```

Realize as seguintes tarefas:
Mostre o nome do primeiro aluno da primeira turma.
Mostre a nota do segundo aluno da segunda turma.
Verifique se existe algum aluno reprovado na primeira turma.
Verifique se todos os alunos da segunda turma estão aprovados.
Encontre o aluno chamado "Daniela".
Mostre as chaves, os valores e as entradas do objeto desse aluno.
## Resolução
```javascript
console.log(turmas[0][0].nome);
console.log(turmas[1][1].nota);

const temReprovado = turmas[0].some(
  (aluno) => aluno.nota < 6
);

console.log(temReprovado);

const todosAprovados = turmas[1].every(
  (aluno) => aluno.nota >= 6
);

console.log(todosAprovados);

const alunaEncontrada = turmas[1].find(
  (aluno) => aluno.nome === "Daniela"
);

console.log(alunaEncontrada);
console.log(Object.keys(alunaEncontrada));
console.log(Object.values(alunaEncontrada));
console.log(Object.entries(alunaEncontrada));
```

# 7. Desafio da aula
Uma loja possui seus produtos separados por setores:
```javascript
const setores = [
  [
    { id: 1, nome: "Arroz", preco: 25, estoque: 10 },
    { id: 2, nome: "Feijão", preco: 9, estoque: 0 }
  ],
  [
    { id: 3, nome: "Sabonete", preco: 4, estoque: 15 },
    { id: 4, nome: "Shampoo", preco: 18, estoque: 6 }
  ]
];
```

Faça um programa que:
Mostre o nome do segundo produto do primeiro setor.
Encontre o produto com id igual a 3.
Encontre o índice do produto chamado "Shampoo" no segundo setor.
Verifique se existe algum produto sem estoque no primeiro setor.
Verifique se todos os produtos do segundo setor possuem estoque.
Mostre todas as informações do produto com id igual a 3 no formato:
```javascript
id: 3
nome: Sabonete
preco: 4
estoque: 15
```

# 8. Perguntas de revisão
O que é um array multidimensional?
Quantos índices são necessários para acessar um valor de um array bidimensional?
Qual é a diferença entre find() e findIndex()?
O que o find() retorna quando não encontra nenhum elemento?
O que o findIndex() retorna quando não encontra nenhum elemento?
Qual método verifica se pelo menos um elemento atende à condição?
Qual método verifica se todos os elementos atendem à condição?
Qual é a diferença entre Object.keys() e Object.values()?
Por que o resultado de Object.entries() pode ser considerado um array multidimensional?
Em qual situação você usaria some() em vez de find()?
# Resumo da aula
Nesta aula, aprendemos que:
Um array multidimensional possui outros arrays dentro dele.
Em um array bidimensional, usamos dois índices para acessar um valor:
```javascript
array[linha][coluna]
```

O find() retorna o primeiro elemento que atende à condição.
O findIndex() retorna o índice do primeiro elemento que atende à condição.
O some() verifica se pelo menos um elemento atende à condição.
O every() verifica se todos os elementos atendem à condição.
O Object.keys() retorna as chaves de um objeto.
O Object.values() retorna os valores de um objeto.
O Object.entries() retorna pares de chave e valor.
Arrays e objetos podem ser combinados para representar dados mais próximos dos utilizados em aplicações reais.
