# Aula 10

Status: Não iniciada

# ⚛️ Aula 10 — Listas e map() no React

> [!abstract]
> 🎯 **Tema da aula:** aprendendo a transformar arrays em elementos da interface de forma automática.

## 🎯 Objetivos da aula

Ao final desta aula, você deverá ser capaz de:

- ✅ entender como React trabalha com listas;

- ✅ utilizar arrays no JSX;

- ✅ utilizar .map();

- ✅ transformar dados em componentes;

- ✅ trabalhar com arrays de objetos;

- ✅ utilizar key;

- ✅ combinar map() com Props;

- ✅ renderizar listas de forma organizada;

- ✅ criar interfaces a partir de dados.

# 🧠 1. Por que trabalhar com listas?

Imagine que temos três produtos:

```
Mouse
Teclado
Monitor
```

Poderíamos escrever:

```jsx
<Produto nome="Mouse" />

<Produto nome="Teclado" />

<Produto nome="Monitor" />
```

Isso funciona.

Mas imagine agora:

```
10 produtos
50 produtos
100 produtos
```

Não seria prático criar todos manualmente.

É aí que entram:

# 📚 Arrays + map()

# 📦 2. Criando um array

Em JavaScript podemos criar:

```javascript
const produtos = [
  "Mouse",
  "Teclado",
  "Monitor"
];
```

Temos:

```
índice 0 → Mouse
índice 1 → Teclado
índice 2 → Monitor
```

O objetivo será transformar cada item em um elemento da interface.

# 🔁 3. O que faz o map()?

O .map() percorre um array.

Para cada item, ele retorna alguma coisa.

Exemplo:

```javascript
produtos.map((produto) => {
  return produto;
});
```

Podemos pensar assim:

```
Mouse
↓
executa função

Teclado
↓
executa função

Monitor
↓
executa função
```

No React, podemos retornar JSX.

# 🛠️ Mini tutorial 1 — Sua primeira lista

## 1️⃣ Crie um array

Dentro do componente:

```javascript
const produtos = [
  "Mouse",
  "Teclado",
  "Monitor"
];
```

## 2️⃣ Use map()

Dentro do return:

```jsx
{produtos.map((produto) => (
  <p>
    {produto}
  </p>
))}
```

## 3️⃣ Código completo

```jsx
function App() {

  const produtos = [
    "Mouse",
    "Teclado",
    "Monitor"
  ];

  return (
    <div>

      {produtos.map((produto) => (
        <p>
          {produto}
        </p>
      ))}

    </div>
  );
}

export default App;
```

Resultado:

```
Mouse
Teclado
Monitor
```

🎉 O React criou os elementos automaticamente.

# 🧠 4. Entendendo o código

Observe:

```jsx
produtos.map((produto) => (
  <p>{produto}</p>
))
```

Podemos ler como:

```jsx
Para cada produto
↓
crie um <p>
↓
mostre o produto
```

É praticamente um:

```
"para cada item"
```

# 🧩 5. Criando componentes com map()

Em vez de criar:

```jsx
<p>{produto}</p>
```

podemos criar:

```jsx
<Produto />
```

Exemplo:

```jsx
{produtos.map((produto) => (
  <Produto nome={produto} />
))}
```

Agora:

```
array
↓
map()
↓
componentes
```

# 🛠️ Mini tutorial 2 — Lista usando componente

Crie:

```
Produto.jsx
```

Código:

```jsx
function Produto({ nome }) {
  return (
    <div>

      <h2>
        {nome}
      </h2>

    </div>
  );
}

export default Produto;
```

No App.jsx:

```jsx
import Produto from "./components/Produto";

function App() {

  const produtos = [
    "Mouse",
    "Teclado",
    "Monitor"
  ];

  return (
    <div>

      {produtos.map((produto) => (
        <Produto nome={produto} />
      ))}

    </div>
  );
}

export default App;
```

# 📦 6. Arrays de objetos

Na prática, nossos dados geralmente possuem mais de uma informação.

Em vez de:

```javascript
const produtos = [
  "Mouse",
  "Teclado"
];
```

podemos usar:

```javascript
const produtos = [
  {
    nome: "Mouse",
    preco: 150
  },
  {
    nome: "Teclado",
    preco: 300
  }
];
```

Cada item agora é um objeto.

# 🛠️ Mini tutorial 3 — map() com objetos

## 1️⃣ Crie os dados

```javascript
const produtos = [
  {
    nome: "Mouse Gamer",
    preco: 150
  },
  {
    nome: "Teclado Mecânico",
    preco: 300
  },
  {
    nome: "Monitor Ultrawide",
    preco: 1800
  }
];
```

## 2️⃣ Use map()

```jsx
{produtos.map((produto) => (
  <div>

    <h2>
      {produto.nome}
    </h2>

    <p>
      R$ {produto.preco}
    </p>

  </div>
))}
```

Resultado:

```
Mouse Gamer
R$ 150

Teclado Mecânico
R$ 300

Monitor Ultrawide
R$ 1800
```

# 🔑 7. O que é key?

Ao criar listas, React precisa identificar cada item.

Para isso utilizamos:

```
key
```

Exemplo:

```javascript
const produtos = [
  {
    id: 1,
    nome: "Mouse"
  },
  {
    id: 2,
    nome: "Teclado"
  }
];
```

Depois:

```jsx
{produtos.map((produto) => (
  <p key={produto.id}>
    {produto.nome}
  </p>
))}
```

# 🧠 8. Por que usar key?

Imagine uma lista:

```
1 → Mouse
2 → Teclado
3 → Monitor
```

O React precisa saber qual elemento é qual.

A key funciona como uma identificação.

```
key
↓
identificador único
```

Preferimos:

```javascript
key={produto.id}
```

em vez de valores que podem se repetir.

# 🛠️ Mini tutorial 4 — Adicionando key

Comece com:

```javascript
const cursos = [
  {
    id: 1,
    nome: "React"
  },
  {
    id: 2,
    nome: "Python"
  }
];
```

Use:

```jsx
{cursos.map((curso) => (
  <h2 key={curso.id}>
    {curso.nome}
  </h2>
))}
```

Agora cada item possui uma identificação própria.

# ⚠️ 9. Evite IDs repetidos

Evite:

```javascript
const produtos = [
  {
    id: 1,
    nome: "Mouse"
  },
  {
    id: 1,
    nome: "Teclado"
  }
];
```

As keys devem ser únicas dentro daquela lista.

Melhor:

```
id: 1
id: 2
id: 3
```

# 🧩 10. Combinando map() com Props

Esse é um dos usos mais importantes.

Crie:

```jsx
function Produto({
  nome,
  preco
}) {
  return (
    <div>

      <h2>
        {nome}
      </h2>

      <p>
        R$ {preco}
      </p>

    </div>
  );
}
```

Depois:

```jsx
{produtos.map((produto) => (
  <Produto
    key={produto.id}
    nome={produto.nome}
    preco={produto.preco}
  />
))}
```

Agora cada objeto cria um componente diferente.

# 🛠️ Mini tutorial 5 — Catálogo automático

## 1️⃣ Crie Produto.jsx

```jsx
function Produto({
  nome,
  categoria,
  preco
}) {
  return (
    <div>

      <h2>
        {nome}
      </h2>

      <p>
        {categoria}
      </p>

      <p>
        R$ {preco}
      </p>

    </div>
  );
}

export default Produto;
```

## 2️⃣ Crie o array

No App.jsx:

```javascript
const produtos = [
  {
    id: 1,
    nome: "Mouse Gamer",
    categoria: "Periféricos",
    preco: 150
  },
  {
    id: 2,
    nome: "Teclado Mecânico",
    categoria: "Periféricos",
    preco: 300
  },
  {
    id: 3,
    nome: "Monitor Ultrawide",
    categoria: "Monitores",
    preco: 1800
  }
];
```

## 3️⃣ Renderize com map()

```jsx
{produtos.map((produto) => (
  <Produto
    key={produto.id}
    nome={produto.nome}
    categoria={produto.categoria}
    preco={produto.preco}
  />
))}
```

Pronto.

Agora o catálogo é criado a partir dos dados.

# 🎯 11. Por que isso é importante?

Imagine que amanhã você adicione:

```javascript
{
  id: 4,
  nome: "Notebook",
  categoria: "Computadores",
  preco: 4500
}
```

Você não precisa criar:

```jsx
<Produto />
```

manualmente.

O map() já fará isso.

# 📚 12. Listas podem ter qualquer tipo de conteúdo

Podemos renderizar:

```
👤 usuários
🎬 filmes
🎓 cursos
🛍️ produtos
💼 vagas
📚 livros
🍔 pratos
```

A lógica será muito parecida:

```
dados
↓
map()
↓
componentes
```

# 🛠️ Mini tutorial 6 — Lista de cursos

```javascript
const cursos = [
  {
    id: 1,
    nome: "React",
    duracao: "40h"
  },
  {
    id: 2,
    nome: "JavaScript",
    duracao: "35h"
  },
  {
    id: 3,
    nome: "Python",
    duracao: "50h"
  }
];
```

Renderização:

```jsx
{cursos.map((curso) => (
  <div key={curso.id}>

    <h2>
      {curso.nome}
    </h2>

    <p>
      {curso.duracao}
    </p>

  </div>
))}
```

# 🔀 13. map() com condição

Podemos combinar:

```javascript
map()
+
condição
```

Exemplo:

```javascript
const filmes = [
  {
    id: 1,
    titulo: "Filme A",
    nota: 9
  },
  {
    id: 2,
    titulo: "Filme B",
    nota: 6
  }
];
```

Podemos mostrar:

```jsx
{filmes.map((filme) => (
  <div key={filme.id}>

    <h2>
      {filme.titulo}
    </h2>

    {filme.nota >= 8 && (
      <p>
        ⭐ Recomendado
      </p>
    )}

  </div>
))}
```

# 🛠️ Mini tutorial 7 — Destaque por nota

```jsx
function Filme({
  titulo,
  nota
}) {
  return (
    <div>

      <h2>
        {titulo}
      </h2>

      <p>
        Nota: {nota}
      </p>

      {nota >= 8 && (
        <p>
          ⭐ Recomendado
        </p>
      )}

    </div>
  );
}
```

Depois:

```jsx
{filmes.map((filme) => (
  <Filme
    key={filme.id}
    titulo={filme.titulo}
    nota={filme.nota}
  />
))}
```

# 🧠 14. map() não altera o array original

Imagine:

```javascript
const numeros = [
  1,
  2,
  3
];
```

Ao usar:

```javascript
numeros.map(...)
```

o array original continua existindo.

O map() cria um novo resultado baseado nos itens.

Essa ideia será útil quando começarmos a manipular listas com estado.

# 🚨 15. Erros comuns

## ❌ Esquecer o return com chaves

Se escrever:

```jsx
produtos.map((produto) => {
  <p>{produto.nome}</p>
})
```

nada será retornado.

Com {} precisamos usar:

```jsx
produtos.map((produto) => {
  return (
    <p>{produto.nome}</p>
  );
})
```

Ou usar a forma curta:

```jsx
produtos.map((produto) => (
  <p>{produto.nome}</p>
))
```

## ❌ Esquecer a key

Evite:

```jsx
{produtos.map((produto) => (
  <Produto
    nome={produto.nome}
  />
))}
```

Prefira:

```jsx
{produtos.map((produto) => (
  <Produto
    key={produto.id}
    nome={produto.nome}
  />
))}
```

## ❌ Colocar key dentro do componente

A key é usada pelo React para controlar a lista.

Ela deve ficar:

```jsx
<Produto key={produto.id} />
```

Não é necessário tentar exibi-la dentro do componente.

## ❌ Criar os cards manualmente

Se os dados já estão em um array, evite:

```jsx
<Produto ... />
<Produto ... />
<Produto ... />
```

O objetivo é gerar isso com:

```javascript
map()
```

# 🧠 Revisão rápida

## ❓ O que faz map()?

Percorre um array e cria um novo resultado para cada item.

## ❓ Como usar no JSX?

```jsx
{itens.map((item) => (
  <p key={item.id}>
    {item.nome}
  </p>
))}
```

## ❓ Para que serve key?

Para identificar cada elemento da lista.

## ❓ Podemos usar componentes dentro do map()?

Sim. ✅

```jsx
{produtos.map((produto) => (
  <Produto
    key={produto.id}
    nome={produto.nome}
  />
))}
```

## ❓ Podemos usar condições dentro do map()?

Sim. ✅

# 🧪 Exercício 1 — Lista de alunos

Crie um array:

```javascript
const alunos = [
  {
    id: 1,
    nome: "Ana",
    curso: "React"
  },
  {
    id: 2,
    nome: "Carlos",
    curso: "Python"
  },
  {
    id: 3,
    nome: "Mariana",
    curso: "JavaScript"
  }
];
```

Utilize map() para mostrar:

```
👤 Ana
Curso: React

👤 Carlos
Curso: Python

👤 Mariana
Curso: JavaScript
```

Cada item deve possuir uma key.

# 🧪 Exercício 2 — Lista de vagas

Crie um componente:

```
Vaga.jsx
```

Ele deve receber:

```
cargo
empresa
salario
remoto
```

Crie um array com pelo menos 4 vagas.

Exemplo:

```javascript
{
  id: 1,
  cargo: "Frontend Developer",
  empresa: "Tech Solutions",
  salario: 4500,
  remoto: true
}
```

Se:

```javascript
remoto = true
```

mostrar:

```
🏠 Trabalho remoto
```

Caso contrário:

```
🏢 Presencial
```

Renderize todas as vagas usando map().

# 🚀 Exercício 3 — Prática maior: Catálogo de filmes

Crie uma aplicação chamada:

```
catalogo-filmes
```

Ela deverá utilizar um array para gerar todos os filmes automaticamente.

## 📦 Dados

Crie:

```javascript
const filmes = [
  {
    id: 1,
    titulo: "Interestelar",
    genero: "Ficção Científica",
    ano: 2014,
    nota: 9
  },
  {
    id: 2,
    titulo: "O Jogo da Imitação",
    genero: "Drama",
    ano: 2014,
    nota: 8
  },
  {
    id: 3,
    titulo: "Filme Exemplo",
    genero: "Aventura",
    ano: 2022,
    nota: 6
  },
  {
    id: 4,
    titulo: "Outra História",
    genero: "Drama",
    ano: 2023,
    nota: 8.5
  }
];
```

## 🧩 Componente Filme

Crie:

```
Filme.jsx
```

Ele deverá receber:

```
titulo
genero
ano
nota
```

Mostrar:

```
🎬 Título

🎭 Gênero

📅 Ano

⭐ Nota
```

## 🌟 Recomendação

Se:

```
nota >= 8
```

mostrar:

```
⭐ Recomendado
```

Caso a nota seja menor, não mostre essa mensagem.

## 🔁 Renderização

No App.jsx, utilize:

```jsx
{filmes.map((filme) => (
  <Filme
    key={filme.id}
    titulo={filme.titulo}
    genero={filme.genero}
    ano={filme.ano}
    nota={filme.nota}
  />
))}
```

## ✅ Resultado esperado

```
Interestelar

Ficção Científica
2014
Nota: 9
⭐ Recomendado
```

```
O Jogo da Imitação

Drama
2014
Nota: 8
⭐ Recomendado
```

```
Filme Exemplo

Aventura
2022
Nota: 6
```

E assim por diante.

# ✅ Checklist da aula

- Entendi o que é um array.

  Entendi para que serve map().

  Sei renderizar uma lista.

  Sei trabalhar com arrays de objetos.

  Sei utilizar key.

  Sei combinar map() com componentes.

  Sei enviar Props dentro do map().

  Sei utilizar condições dentro de listas.

  Completei os três exercícios.

# 🎯 O que você precisa dominar antes da próxima aula

Você deve conseguir olhar para:

```jsx
{produtos.map((produto) => (
  <Produto
    key={produto.id}
    nome={produto.nome}
    preco={produto.preco}
  />
))}
```

e entender:

```
produtos
↓
map percorre
↓
pega cada produto
↓
cria um componente
↓
envia os dados por Props
```

A ideia principal é:

```
ARRAY
↓
map()
↓
COMPONENTES
↓
INTERFACE
```

# ⭐ Conclusão

Nesta aula aprendemos a transformar dados em interface automaticamente. 📚⚛️

Antes:

```
Produto
Produto
Produto
Produto
```

criados manualmente.

Agora:

```
Array de produtos
↓
map()
↓
vários componentes
```

Isso é essencial em aplicações reais, porque grande parte das interfaces é construída a partir de listas de dados.

Na próxima aula vamos avançar um passo:

# 🧺 Aula 11 — Manipulando Arrays no Estado

Vamos aprender a:

```
➕ adicionar itens
🗑️ remover itens
🔄 atualizar listas
```

utilizando useState, spread operator e .filter().

⚛️🚀
