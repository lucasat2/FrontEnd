# Aula 10 - Arrays Multidimensionais e Métodos de Arrays e Objetos — Exercícios
## Exercícios
🔗 Rever · Acessar e modificar cadeiras por linha e coluna
### Exercício 1 — Organizar cadeiras em duas fileiras
Crie uma sala com duas fileiras e quatro cadeiras em cada uma.
Depois:
Mostre a primeira fileira.
Mostre a terceira cadeira da segunda fileira.
Altere uma cadeira livre para ocupada.
🔗 Rever · Acessar dados de um array bidimensional · Buscar um aluno com find() · Verificar se algum aluno atende à regra · Verificar se todos atendem à regra · Comparar Object.keys(), Object.values() e Object.entries()
### Exercício 2 — Consultar alunos em uma lista de turmas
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
Considere nota 6 como média para aprovação.
🔗 Rever · Acessar um item por linha e coluna · Buscar um objeto com find() · Buscar um índice com findIndex() · Verificar produtos com some() · Verificar todos com every() · Percorrer propriedades com Object.entries()
### Exercício 3 — Desafio dos produtos por setor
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
Perguntas de revisão
```

🔗 Rever · Definição de array multidimensional
### Questão 1 — Array multidimensional
O que é um array multidimensional?
🔗 Rever · Análise dos índices da matriz
### Questão 2 — Índices de um array bidimensional
Quantos índices são necessários para acessar um valor de um array bidimensional?
🔗 Rever · Comparação entre find() e findIndex()
### Questão 3 — find() e findIndex()
Qual é a diferença entre find() e findIndex()?
🔗 Rever · Exemplo de find() sem resultado
### Questão 4 — Busca sem resultado com find()
O que o find() retorna quando não encontra nenhum elemento?
🔗 Rever · Exemplo de findIndex() sem resultado
### Questão 5 — Busca sem resultado com findIndex()
O que o findIndex() retorna quando não encontra nenhum elemento?
🔗 Rever · Método some()
### Questão 6 — Pelo menos um elemento
Qual método verifica se pelo menos um elemento atende à condição?
🔗 Rever · Método every()
### Questão 7 — Todos os elementos
Qual método verifica se todos os elementos atendem à condição?
🔗 Rever · Object.keys() · Object.values()
### Questão 8 — Chaves e valores
Qual é a diferença entre Object.keys() e Object.values()?
🔗 Rever · Pares de Object.entries()
### Questão 9 — Entradas de um objeto
Por que o resultado de Object.entries() pode ser considerado um array multidimensional?
🔗 Rever · Verificar com some() · Buscar com find()
### Questão 10 — Verificar ou encontrar
Em qual situação você usaria some() em vez de find()?
