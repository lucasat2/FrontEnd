# Exercícios — Aula 03: Componentes e Componentização no React

> Aula de referência: [[⚛️Aula_03_Componentes_e_Componentizacao_no_React|abrir a aula completa]]

🔗 [[⚛️Aula_03_Componentes_e_Componentizacao_no_React#🧱 13. Criando vários componentes|Rever vários componentes]]

# 🧪 Exercício 1

## 🏋️ Página de academia

Crie uma página contendo:

```text
Header
Banner
Plano
Footer
```

O componente:

```text
Plano
```

deverá mostrar:

```text
Plano Mensal

Academia completa
Musculação
Aulas coletivas

R$ 99/mês
```

Utilize:

```jsx
<Plano />
<Plano />
<Plano />
```

🔗 [[⚛️Aula_03_Componentes_e_Componentizacao_no_React#🧱 13. Criando vários componentes|Rever vários componentes]]

# 🧪 Exercício 2

## 🎮 Página de loja de games

Crie:

```text
Header
Destaque
Jogo
Footer
```

O componente:

```text
Jogo
```

deve possuir:

```text
Nome do jogo
Gênero
Preço
Botão comprar
```

Utilize o componente pelo menos três vezes.

🔗 [[⚛️Aula_03_Componentes_e_Componentizacao_no_React#📄 8. Criando componentes em arquivos separados|Rever componentes em arquivos separados]]

# 🧪 Exercício 3

## 🎬 Página de streaming

Crie componentes:

```text
Header
Banner
Filme
Footer
```

O componente:

```text
Filme
```

deve mostrar:

```text
Título
Gênero
Nota
Botão assistir
```

# 🚀 Desafio principal

# ☕ Página de cafeteria

Crie uma aplicação para uma cafeteria.

A página deverá possuir:

```text
App
│
├── Header
├── Banner
├── Menu
│   ├── Produto
│   ├── Produto
│   └── Produto
├── Contato
└── Footer
```

# 📁 Componentes obrigatórios

Crie:

```javascript
Header.jsx
Banner.jsx
Produto.jsx
Menu.jsx
Contato.jsx
Footer.jsx
```

# ☕ Produto

O componente:

```text
Produto
```

deverá mostrar:

```text
Cappuccino

Café, leite e espuma cremosa

R$ 12,00

[ Pedir ]
```

Utilize:

```jsx
<Produto />
```

pelo menos três vezes dentro do componente:

```text
Menu
```

# 🧠 Regra do desafio

O:

```javascript
App.jsx
```

não deve conter toda a interface.

Ele deve funcionar principalmente como organizador.

Exemplo:

```jsx
function App() {
  return (
    <div>

      <Header />

      <Banner />

      <Menu />

      <Contato />

      <Footer />

    </div>
  );
}
```

# 🔥 Desafio extra

Crie:

```javascript
BotaoPedido.jsx
```

Código:

```jsx
function BotaoPedido() {
  return (
    <button>
      Pedir agora
    </button>
  );
}

export default BotaoPedido;
```

Depois utilize esse componente dentro de:

```javascript
Produto.jsx
```

Agora teremos:

```text
Produto
↓
BotaoPedido
```

Isso mostra que:

```text
um componente pode utilizar outro componente
```

# 🧩 Exercício de interpretação

Observe:

```jsx
function Titulo() {
  return (
    <h1>
      Minha Loja
    </h1>
  );
}
```

E:

```jsx
function App() {
  return (
    <div>
      <Titulo />
      <Titulo />
    </div>
  );
}
```

Quantas vezes o texto:

```text
Minha Loja
```

será exibido?

# 🔍 Exercício de identificação

Observe esta página:

```text
--------------------------------

LOGO

HOME | CURSOS | CONTATO

APRENDA PROGRAMAÇÃO

Curso Front-end

Curso Back-end

Curso Dados

Formulário de contato

Rodapé

--------------------------------
```

Como poderíamos dividir?

Uma possibilidade:

```text
App
│
├── Header
├── Navbar
├── Banner
├── Cursos
│   ├── Curso
│   ├── Curso
│   └── Curso
├── Contato
└── Footer
```

# 🛠️ Exercício de correção

Observe:

```jsx
function Header() {
  return (
    <h1>Minha Loja</h1>
  );
}

function App() {
  return (
    <div>
      <header />
    </div>
  );
}
```

Qual é o problema? 🤔

O componente foi criado como:

```text
Header
```

Mas foi utilizado como:

```jsx
<header />
```

Isso representa uma tag HTML.
