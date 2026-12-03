# Aula 1

Status: Não iniciada

# ⚛️ Aula 1 — Introdução ao React

> [!abstract]
> **Tema da aula:** entendendo o que é React, como uma aplicação funciona e como criar os primeiros componentes.

## 🎯 Objetivos da aula

Ao final desta aula, você deverá ser capaz de:

- entender o que é React;

- compreender por que React é utilizado;

- entender o conceito de componentes;

- conhecer a estrutura básica de um projeto React;

- executar uma aplicação React;

- criar seu primeiro componente;

- separar uma interface em pequenos componentes;

- importar e utilizar componentes dentro da aplicação.

# 1. O que é React?

React é uma biblioteca JavaScript utilizada para construir interfaces.

Em outras palavras, React ajuda a criar aquilo que o usuário vê e utiliza em aplicações web.

Por exemplo:

- menus;

- botões;

- formulários;

- cards;

- dashboards;

- páginas de produtos;

- sistemas administrativos;

- redes sociais;

- plataformas de cursos.

Uma aplicação React pode possuir centenas de elementos diferentes.

A grande ideia do React é:

> **Dividir uma interface grande em pequenas partes reutilizáveis.**

Essas pequenas partes são chamadas de:

# 🧩 Componentes

# 2. Antes do React

Imagine que precisamos criar uma página com:

```
Cabeçalho

Banner

Lista de produtos

Formulário

Rodapé
```

Podemos criar tudo dentro de uma única página.

Porém, conforme o sistema cresce, o código começa a ficar difícil de organizar.

Imagine agora:

```
Página inicial
Página de produtos
Página de contato
Página do usuário
Página administrativa
Página de pedidos
```

Cada página pode possuir dezenas de elementos.

Gerenciar tudo como um grande bloco de código rapidamente fica complicado.

React resolve boa parte desse problema através da:

## Componentização

# 3. O que é um componente?

Um componente é uma pequena parte da interface.

Podemos imaginar uma aplicação como peças de LEGO.

```
APP
│
├── Header
│
├── Banner
│
├── Produtos
│    ├── Produto
│    ├── Produto
│    └── Produto
│
└── Footer
```

Cada parte pode ser criada separadamente.

Por exemplo:

```jsx
function Header() {
  return <h1>Minha Loja</h1>;
}
```

Criamos um componente chamado:

```
Header
```

Agora podemos utilizá-lo assim:

```jsx
function App() {
  return (
    <div>
      <Header />
    </div>
  );
}
```

Perceba algo importante:

```jsx
<Header />
```

parece uma tag HTML.

Mas não é uma tag HTML.

É um componente criado por nós.

# 4. Componentes são como funções

Você já pode ter visto uma função JavaScript assim:

```javascript
function saudacao() {
  return "Olá!";
}
```

Um componente React é bastante parecido.

```jsx
function Saudacao() {
  return <h1>Olá!</h1>;
}
```

A principal diferença é que ele retorna uma interface.

Podemos utilizar:

```jsx
<Saudacao />
```

Sempre que quisermos mostrar essa interface.

# 5. Por que utilizar componentes?

Imagine que um site possui o mesmo botão em:

- página inicial;

- página de produtos;

- página de contato;

- página de checkout.

Sem componentes, poderíamos acabar escrevendo o mesmo botão várias vezes.

Com React podemos criar:

```jsx
function Botao() {
  return <button>Comprar</button>;
}
```

E utilizar:

```jsx
<Botao />
```

em diferentes lugares.

Isso traz algumas vantagens.

### ♻️ Reutilização

Podemos reutilizar o mesmo componente.

### 🧹 Organização

Cada parte da interface pode ficar em seu próprio arquivo.

### 🔧 Manutenção

Podemos alterar um componente sem precisar procurar o código em várias páginas.

### 📈 Escalabilidade

Aplicações grandes ficam muito mais fáceis de organizar.

# 6. React não substitui HTML, CSS e JavaScript

Essa é uma dúvida comum de quem está começando.

React não elimina a necessidade de aprender:

```
HTML
CSS
JavaScript
```

Na verdade, React utiliza principalmente conceitos dessas três tecnologias.

Uma forma simples de pensar:

```
HTML
↓
estrutura

CSS
↓
aparência

JavaScript
↓
comportamento

React
↓
organização + interface interativa
```

Por isso, conhecer JavaScript é muito importante para aprender React.

# 7. Como uma aplicação React funciona?

Uma aplicação React pode possuir vários componentes.

Por exemplo:

```
App
│
├── Navbar
│
├── Banner
│
├── Cursos
│    ├── Curso
│    ├── Curso
│    └── Curso
│
└── Footer
```

O componente principal normalmente é:

```
App
```

Ele funciona como uma espécie de componente central da aplicação.

# 8. Criando nosso projeto

Durante o curso vamos utilizar:

## Vite

Vite é uma ferramenta utilizada para criar e executar projetos front-end modernos.

Abra o terminal.

Execute:

```bash
npm create vite@latest
```

O terminal irá pedir algumas informações.

Exemplo:

```
Project name:
primeiro-react
```

Escolha:

```
React
```

Depois:

```
JavaScript
```

Entre na pasta:

```bash
cd primeiro-react
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

O terminal mostrará um endereço parecido com:

```
http://localhost:5173
```

Abra esse endereço no navegador.

🎉 Sua aplicação React está funcionando.

# 9. Entendendo a estrutura do projeto

Você encontrará uma estrutura semelhante a:

```
primeiro-react/
│
├── node_modules/
│
├── public/
│
├── src/
│
├── index.html
├── package.json
└── vite.config.js
```

Neste momento, nossa atenção ficará principalmente na pasta:

```
src
```

# 10. A pasta src

Dentro dela teremos arquivos como:

```
src/
│
├── App.jsx
├── main.jsx
└── assets/
```

Os dois arquivos mais importantes neste momento são:

```
main.jsx
```

e:

```
App.jsx
```

# 11. Entendendo o main.jsx

O main.jsx é responsável por iniciar nossa aplicação React.

Exemplo:

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

Não é necessário decorar esse código.

Neste momento, precisamos entender apenas:

```
main.jsx
↓
carrega
↓
App.jsx
```

E o App.jsx será responsável pela nossa interface principal.

# 12. Entendendo o App.jsx

Abra:

```
src/App.jsx
```

Podemos simplificá-lo para:

```jsx
function App() {
  return (
    <div>
      <h1>Meu primeiro React</h1>
    </div>
  );
}

export default App;
```

Salve o arquivo.

Observe o navegador.

A página será atualizada automaticamente.

# 13. Anatomia de um componente

Observe:

```jsx
function App() {
  return (
    <div>
      <h1>Meu primeiro React</h1>
    </div>
  );
}
```

Podemos dividir esse código em três partes.

### Nome do componente

```javascript
function App()
```

```javascript
return
```

```jsx
<div>
  <h1>Meu primeiro React</h1>
</div>
```

Portanto:

```
COMPONENTE
↓
FUNÇÃO
↓
RETORNA UMA INTERFACE
```

# 14. Regra importante: componentes começam com letra maiúscula

Correto:

```javascript
function Header() {

}
```

Correto:

```javascript
function Produto() {

}
```

Correto:

```javascript
function CardUsuario() {

}
```

Evite:

```javascript
function header() {

}
```

React utiliza letras maiúsculas para identificar componentes personalizados.

# 15. Criando nosso primeiro componente

Dentro de src, crie uma pasta:

```
components
```

Nossa estrutura ficará:

```
src/
│
├── components/
│
├── App.jsx
└── main.jsx
```

Dentro de components, crie:

```
Titulo.jsx
```

Digite:

```jsx
function Titulo() {
  return (
    <h1>Minha primeira aplicação React</h1>
  );
}

export default Titulo;
```

Agora temos nosso primeiro componente independente.

# 16. Exportando um componente

Observe esta linha:

```javascript
export default Titulo;
```

Ela permite que outro arquivo utilize o componente.

Podemos pensar assim:

```javascript
Titulo.jsx

"Estou permitindo que outros arquivos utilizem Titulo."
```

# 17. Importando nosso componente

Abra:

```
App.jsx
```

Digite:

```jsx
import Titulo from "./components/Titulo";

function App() {
  return (
    <div>
      <Titulo />
    </div>
  );
}

export default App;
```

Agora nosso fluxo é:

```
App.jsx
↓
importa
↓
Titulo.jsx
```

E:

```jsx
<Titulo />
```

mostra o conteúdo do componente.

# 18. Criando mais componentes

Vamos criar:

```
Perfil.jsx
```

Dentro de:

```
components/
```

Código:

```jsx
function Perfil() {
  return (
    <div>
      <h2>Yuri Medeiros</h2>
      <p>Desenvolvedor Full Stack</p>
      <p>Juiz de Fora - MG</p>
    </div>
  );
}

export default Perfil;
```

Agora crie:

```
BotaoContato.jsx
```

Código:

```jsx
function BotaoContato() {
  return (
    <button>
      Entrar em contato
    </button>
  );
}

export default BotaoContato;
```

# 19. Montando nossa aplicação

Abra novamente:

```
App.jsx
```

Importe os componentes:

```javascript
import Titulo from "./components/Titulo";
import Perfil from "./components/Perfil";
import BotaoContato from "./components/BotaoContato";
```

Agora utilize:

```jsx
function App() {
  return (
    <div>

      <Titulo />

      <Perfil />

      <BotaoContato />

    </div>
  );
}

export default App;
```

Nossa estrutura ficou:

```
App
│
├── Titulo
├── Perfil
└── BotaoContato
```

🎉 Criamos nossa primeira interface componentizada.

# 💻 Prática guiada

## Atividade — Cartão de apresentação

Agora você deverá criar um pequeno cartão pessoal utilizando React.

O resultado deverá possuir:

```javascript
================================

      DESENVOLVEDOR REACT

Nome: Ana Silva

Cidade: Juiz de Fora

"Transformando ideias em código."

[ Entrar em contato ]

================================
```

Você deverá utilizar componentes diferentes.

# Estrutura esperada

Crie:

```
src/
│
├── components/
│   ├── Titulo.jsx
│   ├── Perfil.jsx
│   └── BotaoContato.jsx
│
├── App.jsx
└── main.jsx
```

# Componente Titulo

```jsx
function Titulo() {
  return (
    <div>
      <h1>Desenvolvedor React</h1>
      <p>Meu primeiro projeto com componentes</p>
    </div>
  );
}

export default Titulo;
```

# Componente Perfil

```jsx
function Perfil() {
  return (
    <div>
      <h2>Ana Silva</h2>

      <p>
        Cidade: Juiz de Fora
      </p>

      <p>
        Transformando ideias em código.
      </p>
    </div>
  );
}

export default Perfil;
```

# Componente BotaoContato

```jsx
function BotaoContato() {
  return (
    <button>
      Entrar em contato
    </button>
  );
}

export default BotaoContato;
```

# App.jsx

```jsx
import Titulo from "./components/Titulo";
import Perfil from "./components/Perfil";
import BotaoContato from "./components/BotaoContato";

function App() {
  return (
    <div>

      <Titulo />

      <Perfil />

      <BotaoContato />

    </div>
  );
}

export default App;
```

# 🔎 Observe o que aconteceu

Não criamos toda a interface dentro do App.jsx.

Dividimos em:

```
Titulo
Perfil
BotaoContato
```

Essa é uma das principais ideias por trás do React.

# 🧠 Exercício

Agora crie uma página de perfil profissional.

Ela deverá possuir:

### Informações

```
Nome
Profissão
Cidade
Descrição profissional
```

Mostrar pelo menos:

```
HTML
CSS
JavaScript
React
```

```
LinkedIn
GitHub
Contato
```

# 📁 Estrutura obrigatória

Utilize pelo menos quatro componentes.

Exemplo:

```
App
│
├── Header
├── Perfil
├── Tecnologias
└── RedesSociais
```

# 🚫 Não faça tudo no App.jsx

Evite:

```jsx
function App() {
  return (
    <div>

      <h1>...</h1>

      <p>...</p>

      <h2>...</h2>

      <p>...</p>

      <button>...</button>

    </div>
  );
}
```

Nosso objetivo é praticar:

# Componentização

# 🚀 Desafio da aula

Crie o componente:

```
RedesSociais.jsx
```

Ele deverá mostrar:

```
GitHub
LinkedIn
Instagram
```

Depois importe no:

```
App.jsx
```

Resultado esperado:

```
App
│
├── Titulo
├── Perfil
├── Tecnologias
├── RedesSociais
└── BotaoContato
```

# 🔥 Desafio extra

Crie também:

```
Experiencia.jsx
```

Mostrando:

```
Cargo
Empresa
Período
Descrição
```

Depois adicione ao perfil.

# 🧩 Mini exercício de componentização

Observe a seguinte página:

```
---------------------------------

LOGO

Home | Cursos | Contato

APRENDA PROGRAMAÇÃO

Curso React
Curso Python
Curso JavaScript

Entre em contato

© 2026

---------------------------------
```

Como poderíamos dividir essa interface?

Uma possibilidade:

```
App
│
├── Header
│
├── Navbar
│
├── Banner
│
├── Cursos
│   ├── Curso
│   ├── Curso
│   └── Curso
│
├── Contato
│
└── Footer
```

Não é necessário programar.

O objetivo é apenas identificar possíveis componentes.

# ✅ Checklist da aula

Marque conforme avançar.

- Entendi o que é React.

  Entendi o conceito de componentes.

  Instalei e executei um projeto React.

  Conheci o main.jsx.

  Conheci o App.jsx.

  Criei meu primeiro componente.

  Exportei um componente.

  Importei um componente.

  Utilizei um componente no App.

  Separei uma interface em diferentes componentes.

  Completei a atividade principal.

  Completei o desafio.

# 🧠 Revisão rápida

## O que é React?

Uma biblioteca JavaScript utilizada para construir interfaces.

## O que é um componente?

Uma parte reutilizável da interface.

## Como utilizamos um componente?

```jsx
<MeuComponente />
```

```javascript
export default MeuComponente;
```

```javascript
import MeuComponente from "./components/MeuComponente";
```

```
App
```

# 🎯 O que você precisa dominar antes da próxima aula

Não tente decorar todo o código.

O mais importante é compreender este fluxo:

```
Criamos um componente
↓
exportamos
↓
importamos
↓
utilizamos
```

E principalmente:

```
UMA INTERFACE GRANDE

↓ DIVIDIMOS ↓

PEQUENOS COMPONENTES
```

# 📝 Atividade para entregar

Crie uma aplicação chamada:

```
meu-perfil-react
```

Ela deve possuir no mínimo:

```
4 componentes
```

e mostrar:

- nome;

- profissão;

- cidade;

- descrição;

- tecnologias;

- redes sociais;

- botão de contato.

### Regra

O App.jsx deve ser utilizado principalmente para organizar os componentes.

### Exemplo:

```jsx
function App() {
  return (
    <div>
      <Header />
      <Perfil />
      <Tecnologias />
      <RedesSociais />
    </div>
  );
}
```

# ⭐ Conclusão

Nesta aula você deu o primeiro passo no React.

Aprendemos que uma aplicação React não precisa ser construída como um grande bloco.

Podemos pensar em:

```
Aplicação
↓
Componentes
↓
Pequenas responsabilidades
```

Essa lógica será utilizada durante todo o restante do curso.

Na próxima aula entraremos em um dos conceitos mais importantes para escrever interfaces React:

# JSX 🚀
