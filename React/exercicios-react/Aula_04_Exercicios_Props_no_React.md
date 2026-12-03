# Exercícios — Aula 04: Props no React

> Aula de referência: [[⚛️Aula_04_Props_no_React|abrir a aula completa]]

🔗 [[⚛️Aula_04_Props_no_React#🛠️ Mini tutorial 6 — Convertendo props para desestruturação|Rever desestruturação de Props]]

# 🧪 Exercício 1 — Card de funcionário

Crie um componente:

```javascript
Funcionario.jsx
```

Ele deverá receber através de Props:

```text
nome
cargo
empresa
cidade
salario
```

Utilize desestruturação.

Exemplo de uso:

```jsx
<Funcionario
  nome="Ana Souza"
  cargo="Desenvolvedora Front-end"
  empresa="Tech Solutions"
  cidade="Juiz de Fora"
  salario={4500}
/>
```

Crie pelo menos:

```text
3 funcionários diferentes
```

utilizando o mesmo componente.

🔗 [[⚛️Aula_04_Props_no_React#🛠️ Mini tutorial 3 — Criando um card reutilizável|Rever card reutilizável]]

# 🧪 Exercício 2 — Card de filme

Crie:

```javascript
Filme.jsx
```

Receba:

```text
titulo
genero
ano
nota
duracao
```

Exemplo:

```jsx
<Filme
  titulo="Interestelar"
  genero="Ficção Científica"
  ano={2014}
  nota={9}
  duracao={169}
/>
```

Crie pelo menos três filmes diferentes.

O componente deve mostrar:

```text
🎬 Título

🎭 Gênero

📅 Ano

⭐ Nota

⏱️ Duração
```

🔗 [[⚛️Aula_04_Props_no_React#🛠️ Mini tutorial 7 — Montando o catálogo|Rever catálogo com Props]]

# 🚀 Exercício 3 — Prática maior: Catálogo de cursos

Crie uma aplicação chamada:

```text
catalogo-cursos
```

O objetivo será criar uma página de cursos utilizando componentes reutilizáveis e Props.

## 📁 Estrutura esperada

```text
src/
│
├── components/
│   ├── Header.jsx
│   ├── Curso.jsx
│   └── Footer.jsx
│
├── App.jsx
└── main.jsx
```

## 🟣 Header

Crie:

```javascript
Header.jsx
```

Ele deverá mostrar:

```text
TECH ACADEMY

Aprenda tecnologia na prática
```

## 🎓 Curso

Crie:

```javascript
Curso.jsx
```

Ele deverá receber:

```text
nome
professor
categoria
duracao
nivel
preco
vagas
```

Utilize:

# 📦 Desestruturação

Exemplo:

```jsx
function Curso({
  nome,
  professor,
  categoria,
  duracao,
  nivel,
  preco,
  vagas
}) {
  return (
    <div>

      <h2>
        {nome}
      </h2>

      <p>
        Professor: {professor}
      </p>

      <p>
        Categoria: {categoria}
      </p>

      <p>
        Duração: {duracao}
      </p>

      <p>
        Nível: {nivel}
      </p>

      <p>
        R$ {preco}
      </p>

      <p>
        Vagas: {vagas}
      </p>

      <button>
        Ver curso
      </button>

    </div>
  );
}

export default Curso;
```

## 🏗️ App.jsx

Crie pelo menos quatro cursos.

Exemplo:

```jsx
<Curso
  nome="React para Iniciantes"
  professor="Mariana Silva"
  categoria="Front-end"
  duracao="40 horas"
  nivel="Iniciante"
  preco={297}
  vagas={20}
/>

<Curso
  nome="Python do Zero"
  professor="Carlos Souza"
  categoria="Back-end"
  duracao="50 horas"
  nivel="Iniciante"
  preco={347}
  vagas={15}
/>

<Curso
  nome="JavaScript Moderno"
  professor="Pedro Alves"
  categoria="Front-end"
  duracao="35 horas"
  nivel="Intermediário"
  preco={397}
  vagas={8}
/>

<Curso
  nome="Análise de Dados"
  professor="Ana Lima"
  categoria="Dados"
  duracao="60 horas"
  nivel="Iniciante"
  preco={497}
  vagas={12}
/>
```

## 🧾 Footer

Crie:

```javascript
Footer.jsx
```

Mostre:

```text
© 2026 Tech Academy

Todos os direitos reservados.
```

## ✅ Resultado esperado

Sua aplicação deverá possuir uma estrutura semelhante a:

```text
App
│
├── Header
│
├── Curso
├── Curso
├── Curso
├── Curso
│
└── Footer
```

Mas cada:

```text
Curso
```

deve possuir informações diferentes enviadas através de:

# 📦 Props
