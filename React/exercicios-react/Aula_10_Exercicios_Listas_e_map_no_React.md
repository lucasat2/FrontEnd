# Exercícios — Aula 10: Listas e map() no React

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

```text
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

```javascript
Vaga.jsx
```

Ele deve receber:

```text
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

```text
🏠 Trabalho remoto
```

Caso contrário:

```text
🏢 Presencial
```

Renderize todas as vagas usando map().

# 🚀 Exercício 3 — Prática maior: Catálogo de filmes

Crie uma aplicação chamada:

```text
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

```javascript
Filme.jsx
```

Ele deverá receber:

```text
titulo
genero
ano
nota
```

Mostrar:

```text
🎬 Título

🎭 Gênero

📅 Ano

⭐ Nota
```

## 🌟 Recomendação

Se:

```text
nota >= 8
```

mostrar:

```text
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

```text
Interestelar

Ficção Científica
2014
Nota: 9
⭐ Recomendado
```

```text
O Jogo da Imitação

Drama
2014
Nota: 8
⭐ Recomendado
```

```text
Filme Exemplo

Aventura
2022
Nota: 6
```

E assim por diante.
