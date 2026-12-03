# Aula 3

Status: Não iniciada

# ⚛️ Aula 3 — Componentes e Componentização no React

> [!abstract]
> 🎯 **Tema da aula:** aprendendo a dividir uma interface em pequenas partes reutilizáveis e organizadas.

## 🎯 Objetivos da aula

Ao final desta aula, você deverá ser capaz de:

- ✅ entender o que é um componente;

- ✅ compreender o que significa componentização;

- ✅ identificar partes de uma interface que podem virar componentes;

- ✅ criar componentes funcionais;

- ✅ separar componentes em arquivos diferentes;

- ✅ importar e exportar componentes;

- ✅ reutilizar componentes;

- ✅ organizar melhor um projeto React;

- ✅ compreender a ideia de responsabilidade de cada componente;

- ✅ construir uma interface dividida em várias partes.

# 🔄 1. Relembrando as aulas anteriores

Na Aula 1 vimos que React trabalha com:

```
Aplicação
↓
Componentes
↓
Pequenas partes da interface
```

Na Aula 2 aprendemos JSX.

Com JSX podemos escrever:

```jsx
function App() {
  return (
    <h1>Olá, React!</h1>
  );
}
```

Agora vamos aprofundar uma das ideias mais importantes de todo o React:

# 🧩 Componentes

# 🧠 2. O que é um componente?

Um componente é uma pequena parte da interface.

Imagine um site completo.

Ele pode possuir:

```
Cabeçalho
Menu
Banner
Cards
Botões
Formulário
Rodapé
```

Em React, cada uma dessas partes pode ser criada separadamente.

Por exemplo:

```
Página
│
├── Header
├── Menu
├── Banner
├── Produtos
└── Footer
```

Cada bloco pode ser um componente.

# 🧱 3. Pense em componentes como peças de LEGO

Uma interface pode ser construída juntando pequenas peças.

Imagine:

```
🧱 Header

🧱 Banner

🧱 Card

🧱 Botão

🧱 Footer
```

Quando juntamos todas:

```javascript
Header
+
Banner
+
Cards
+
Footer
=
Página completa
```

Essa é uma forma simples de entender React.

# 💡 4. Por que dividir uma interface?

Imagine uma página escrita assim:

```jsx
function App() {
  return (
    <div>

      <header>
        <h1>Minha Loja</h1>
      </header>

      <section>
        <h2>Promoção</h2>
      </section>

      <main>
        <div>
          <h3>Produto 1</h3>
        </div>

        <div>
          <h3>Produto 2</h3>
        </div>
      </main>

      <footer>
        Todos os direitos reservados
      </footer>

    </div>
  );
}
```

Funciona.

Mas imagine uma aplicação com centenas de linhas. 😵

O código ficaria difícil de:

- entender;

- organizar;

- corrigir;

- reutilizar;

- manter.

# 🧩 5. Componentização

Componentização significa:

> dividir uma interface grande em pequenas partes.

Exemplo:

```
App
│
├── Header
├── Banner
├── Produtos
└── Footer
```

Ao invés de escrever tudo dentro de:

```
App.jsx
```

podemos criar:

```javascript
Header.jsx
Banner.jsx
Produtos.jsx
Footer.jsx
```

Muito mais organizado. ✅

# ⚙️ 6. Criando um componente

Um componente pode ser criado como uma função.

Exemplo:

```jsx
function Header() {
  return (
    <header>
      <h1>Minha Loja</h1>
    </header>
  );
}
```

Esse componente se chama:

```
Header
```

E retorna:

```
uma parte da interface
```

# 📌 7. Regra importante

Componentes React devem começar com letra maiúscula.

✅ Correto:

```javascript
function Header() {
}
```

✅ Correto:

```javascript
function CardProduto() {
}
```

✅ Correto:

```javascript
function MenuPrincipal() {
}
```

❌ Evite:

```javascript
function header() {
}
```

Porque React pode interpretar nomes minúsculos como elementos HTML.

# 📄 8. Criando componentes em arquivos separados

Dentro de:

```
src
```

podemos criar:

```
components
```

Estrutura:

```
src/
│
├── components/
│   ├── Header.jsx
│   ├── Banner.jsx
│   └── Footer.jsx
│
├── App.jsx
└── main.jsx
```

Essa organização será bastante utilizada.

# 🧩 9. Exemplo: Header.jsx

Crie:

```
src/components/Header.jsx
```

Código:

```jsx
function Header() {
  return (
    <header>
      <h1>Tech Store</h1>
      <p>Os melhores produtos de tecnologia</p>
    </header>
  );
}

export default Header;
```

# 📤 10. Exportando um componente

Observe:

```javascript
export default Header;
```

Isso significa:

> 📤 permitir que outro arquivo utilize o componente.

Sem o export, outro arquivo não conseguiria importar normalmente aquele componente.

# 📥 11. Importando um componente

No:

```
App.jsx
```

podemos fazer:

```javascript
import Header from "./components/Header";
```

Depois:

```jsx
function App() {
  return (
    <div>
      <Header />
    </div>
  );
}
```

Resultado:

```
App
↓
Header
```

# 🔄 12. Fluxo de um componente

Podemos pensar assim:

```
Criar
↓
Exportar
↓
Importar
↓
Utilizar
```

Exemplo:

```jsx
Header.jsx
↓
export
↓
App.jsx
↓
import
↓
<Header />
```

# 🧱 13. Criando vários componentes

Vamos criar:

```javascript
Header.jsx
Banner.jsx
Footer.jsx
```

# 🟣 Header.jsx

```jsx
function Header() {
  return (
    <header>
      <h1>Code Academy</h1>
      <p>Aprenda tecnologia na prática</p>
    </header>
  );
}

export default Header;
```

# 🖼️ Banner.jsx

```jsx
function Banner() {
  return (
    <section>
      <h2>Aprenda programação do zero</h2>
      <p>Comece sua jornada hoje.</p>
      <button>Ver cursos</button>
    </section>
  );
}

export default Banner;
```

# 🧾 Footer.jsx

```jsx
function Footer() {
  return (
    <footer>
      <p>© 2026 Code Academy</p>
    </footer>
  );
}

export default Footer;
```

# 🏗️ 14. Montando tudo no App

Agora podemos importar:

```javascript
import Header from "./components/Header";
import Banner from "./components/Banner";
import Footer from "./components/Footer";
```

E utilizar:

```jsx
function App() {
  return (
    <div>

      <Header />

      <Banner />

      <Footer />

    </div>
  );
}

export default App;
```

Nossa estrutura ficou:

```
App
│
├── Header
├── Banner
└── Footer
```

🎉 Nossa aplicação já está componentizada.

# ♻️ 15. Reutilizando componentes

Uma das maiores vantagens de um componente é poder reutilizá-lo.

Exemplo:

```jsx
function Botao() {
  return (
    <button>
      Comprar
    </button>
  );
}
```

Podemos usar várias vezes:

```jsx
function App() {
  return (
    <div>

      <Botao />

      <Botao />

      <Botao />

    </div>
  );
}
```

Resultado:

```
Comprar
Comprar
Comprar
```

O mesmo componente apareceu três vezes.

# 🛍️ 16. Exemplo com Card de Produto

Crie:

```
CardProduto.jsx
```

Código:

```jsx
function CardProduto() {
  return (
    <div>

      <h2>Notebook Gamer</h2>

      <p>
        R$ 4.500
      </p>

      <button>
        Comprar
      </button>

    </div>
  );
}

export default CardProduto;
```

Agora podemos usar:

```jsx
<CardProduto />
<CardProduto />
<CardProduto />
```

# ⚠️ 17. Limitação atual

Neste momento, se reutilizarmos:

```jsx
<CardProduto />
```

ele mostrará sempre:

```javascript
Notebook Gamer
R$ 4.500
```

Porque as informações estão escritas diretamente no componente.

Mais adiante aprenderemos a enviar informações diferentes para cada componente.

Isso será feito com:

# 📦 Props

Mas nesta aula nosso foco é:

```
criar
organizar
separar
reutilizar
```

# 🧠 18. Responsabilidade de um componente

Uma boa ideia é pensar:

> Qual é a responsabilidade desse componente?

Exemplo:

```
Header
```

Responsabilidade:

```
mostrar o topo da página
```

```
Footer
```

Responsabilidade:

```
mostrar o rodapé
```

```
CardProduto
```

Responsabilidade:

```
mostrar um produto
```

Isso deixa o projeto mais organizado.

# 🚨 19. Um componente não precisa fazer tudo

Evite criar um componente gigante:

```
PaginaCompleta
```

contendo:

```
menu
banner
produtos
formulário
contato
footer
```

Quando possível, divida.

Exemplo:

```
App
│
├── Header
├── Banner
├── Produtos
├── Contato
└── Footer
```

# 🔍 20. Como identificar um componente?

Observe uma interface e pergunte:

> Essa parte poderia existir sozinha?

Por exemplo:

```
Card de produto
```

Sim.

```
Menu
```

Sim.

```
Rodapé
```

Sim.

```
Botão
```

Sim.

Esses são bons candidatos a componentes.

# 🧩 21. Componentes dentro de componentes

Um componente também pode utilizar outro componente.

Exemplo:

```
Produtos
│
├── CardProduto
├── CardProduto
└── CardProduto
```

Podemos criar:

```jsx
function Produtos() {
  return (
    <section>

      <CardProduto />

      <CardProduto />

      <CardProduto />

    </section>
  );
}
```

# 🌳 22. Árvore de componentes

Aplicações React normalmente formam uma árvore.

Exemplo:

```
App
│
├── Header
│
├── Banner
│
├── Produtos
│   ├── CardProduto
│   ├── CardProduto
│   └── CardProduto
│
└── Footer
```

Chamamos isso informalmente de:

```
árvore de componentes
```

# 💻 Prática guiada

# 🍔 Atividade — Página de restaurante

Vamos criar uma página simples de restaurante.

A interface terá:

```
Header
Banner
Pratos
Footer
```

# 📁 Estrutura do projeto

Crie:

```
src/
│
├── components/
│   ├── Header.jsx
│   ├── Banner.jsx
│   ├── Prato.jsx
│   └── Footer.jsx
│
├── App.jsx
└── main.jsx
```

# 🟣 Passo 1 — Header

Crie:

```
Header.jsx
```

Código:

```jsx
function Header() {
  return (
    <header>

      <h1>
        Sabor da Casa
      </h1>

      <p>
        Comida feita com carinho
      </p>

    </header>
  );
}

export default Header;
```

# 🖼️ Passo 2 — Banner

Crie:

```
Banner.jsx
```

Código:

```jsx
function Banner() {
  return (
    <section>

      <h2>
        Seu almoço especial está aqui
      </h2>

      <p>
        Conheça nossos pratos.
      </p>

      <button>
        Ver cardápio
      </button>

    </section>
  );
}

export default Banner;
```

# 🍽️ Passo 3 — Prato

Crie:

```
Prato.jsx
```

Código:

```jsx
function Prato() {
  return (
    <div>

      <h3>
        Filé com fritas
      </h3>

      <p>
        Filé grelhado acompanhado de batatas fritas.
      </p>

      <p>
        R$ 39,90
      </p>

      <button>
        Pedir agora
      </button>

    </div>
  );
}

export default Prato;
```

# 🧾 Passo 4 — Footer

Crie:

```
Footer.jsx
```

Código:

```jsx
function Footer() {
  return (
    <footer>

      <p>
        Rua Central, 100
      </p>

      <p>
        Aberto todos os dias
      </p>

    </footer>
  );
}

export default Footer;
```

# 🏗️ Passo 5 — Montando o App

Agora importe tudo:

```javascript
import Header from "./components/Header";
import Banner from "./components/Banner";
import Prato from "./components/Prato";
import Footer from "./components/Footer";
```

Depois:

```jsx
function App() {
  return (
    <div>

      <Header />

      <Banner />

      <main>

        <Prato />

        <Prato />

        <Prato />

      </main>

      <Footer />

    </div>
  );
}

export default App;
```

# ✅ Resultado da estrutura

Nossa aplicação ficou:

```
App
│
├── Header
├── Banner
├── Prato
├── Prato
├── Prato
└── Footer
```

🎉 Criamos uma página utilizando vários componentes.

# 🧠 Observe

O componente:

```
Prato
```

foi reutilizado três vezes.

Mesmo com o conteúdo igual neste momento, já estamos praticando:

```
♻️ Reutilização
🧩 Componentização
📁 Organização
```

# 🧪 Exercício 1

## 🏋️ Página de academia

Crie uma página contendo:

```
Header
Banner
Plano
Footer
```

O componente:

```
Plano
```

deverá mostrar:

```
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

# 🧪 Exercício 2

## 🎮 Página de loja de games

Crie:

```
Header
Destaque
Jogo
Footer
```

O componente:

```
Jogo
```

deve possuir:

```
Nome do jogo
Gênero
Preço
Botão comprar
```

Utilize o componente pelo menos três vezes.

# 🧪 Exercício 3

## 🎬 Página de streaming

Crie componentes:

```
Header
Banner
Filme
Footer
```

O componente:

```
Filme
```

deve mostrar:

```
Título
Gênero
Nota
Botão assistir
```

# 🚀 Desafio principal

# ☕ Página de cafeteria

Crie uma aplicação para uma cafeteria.

A página deverá possuir:

```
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

```
Produto
```

deverá mostrar:

```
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

```
Menu
```

# 🧠 Regra do desafio

O:

```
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

```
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

```
Produto.jsx
```

Agora teremos:

```
Produto
↓
BotaoPedido
```

Isso mostra que:

```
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

```
Minha Loja
```

será exibido?

✅ Resposta:

```
2 vezes
```

Porque o componente foi utilizado duas vezes.

# 🔍 Exercício de identificação

Observe esta página:

```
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

```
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

```
Header
```

Mas foi utilizado como:

```jsx
<header />
```

Isso representa uma tag HTML.

✅ O correto seria:

```jsx
<Header />
```

# 🚨 Erros comuns de iniciantes

## ❌ Erro 1 — Nome com letra minúscula

```javascript
function produto() {
}
```

✅ Melhor:

```javascript
function Produto() {
}
```

## ❌ Erro 2 — Criar o componente e esquecer de exportar

```jsx
function Header() {
  return <h1>Loja</h1>;
}
```

Faltou:

```javascript
export default Header;
```

## ❌ Erro 3 — Importar caminho errado

```javascript
import Header from "./Header";
```

Quando o arquivo está em:

```
components/Header.jsx
```

✅ Correto:

```javascript
import Header from "./components/Header";
```

## ❌ Erro 4 — Não utilizar o componente

Você pode criar:

```jsx
function Footer() {
  return <p>Rodapé</p>;
}
```

Mas ele só aparecerá se for usado:

```jsx
<Footer />
```

## ❌ Erro 5 — Colocar tudo dentro do App

Evite transformar:

```
App.jsx
```

em um arquivo gigante.

Quando uma parte possuir uma responsabilidade clara, considere transformá-la em componente.

# ✅ Checklist da aula

Marque conforme avançar. 📋

- Entendi o que é um componente.

  Entendi o que significa componentização.

  Sei criar um componente funcional.

  Sei utilizar letra maiúscula no nome do componente.

  Sei exportar um componente.

  Sei importar um componente.

  Sei utilizar \<Componente /\>.

  Entendi que um componente pode ser reutilizado.

  Entendi que componentes podem utilizar outros componentes.

  Sei organizar componentes em uma pasta.

  Entendi a ideia de responsabilidade.

  Completei a prática guiada.

  Completei os exercícios.

  Completei o desafio.

# 🧠 Revisão rápida

## ❓ O que é um componente?

Uma pequena parte reutilizável da interface.

## ❓ Como criar um componente?

```jsx
function Header() {
  return (
    <h1>Minha página</h1>
  );
}
```

## ❓ Como exportar?

```javascript
export default Header;
```

## ❓ Como importar?

```javascript
import Header from "./components/Header";
```

## ❓ Como utilizar?

```jsx
<Header />
```

## ❓ Podemos utilizar um componente mais de uma vez?

Sim. ✅

```jsx
<Card />
<Card />
<Card />
```

## ❓ Um componente pode utilizar outro componente?

Sim. ✅

```
Menu
↓
Produto
↓
Botao
```

# 🎯 O que você precisa dominar antes da próxima aula

Você deve compreender este fluxo:

```
Interface grande
↓
identificar partes
↓
criar componentes
↓
exportar
↓
importar
↓
montar a interface
```

Também deve entender:

```
App
│
├── Componente
├── Componente
└── Componente
```

O App pode funcionar como o organizador principal da interface.

# 📝 Atividade para entregar

Crie uma aplicação chamada:

```
restaurante-react
```

A página deverá possuir:

```
Header
Banner
Menu
Prato
Contato
Footer
```

Utilize no mínimo:

```
5 componentes diferentes
```

O componente:

```
Prato
```

deve ser reutilizado pelo menos três vezes.

## 📌 Regras

- ✅ cada componente deve estar em um arquivo separado;

- ✅ os componentes devem começar com letra maiúscula;

- ✅ cada componente deve possuir uma responsabilidade clara;

- ✅ o App.jsx deve organizar a página;

- ✅ não coloque toda a interface dentro do App.jsx.

# ⭐ Conclusão

Nesta aula aprendemos uma das ideias mais importantes do React:

# 🧩 Componentização

Ao invés de construir:

```
UMA INTERFACE GIGANTE
```

podemos dividir em:

```
PEQUENOS COMPONENTES
```

Esses componentes podem ser:

```
✅ organizados
✅ reutilizados
✅ separados
✅ combinados
```

A lógica principal é:

```
Interface
↓
divisão
↓
componentes
↓
aplicação organizada
```

Na próxima aula vamos aprender como tornar esses componentes realmente reutilizáveis enviando informações diferentes para cada um.

# 📦 Próxima aula: Props

Com Props poderemos fazer algo como:

```jsx
<Produto nome="Mouse" preco={100} />

<Produto nome="Teclado" preco={200} />

<Produto nome="Monitor" preco={900} />
```

O mesmo componente, mas com informações diferentes. ⚛️🚀
