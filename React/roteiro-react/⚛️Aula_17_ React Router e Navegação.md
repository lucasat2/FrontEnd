> [!info]
> 🧭 Tema da aula Aprendendo a criar aplicações React com várias páginas e navegação sem recarregar o navegador.
>
> [!check]
> 🎯 Objetivos da aula Ao final desta aula, você deverá ser capaz de:

- entender o conceito de roteamento;

  entender o funcionamento de uma SPA;

  instalar React Router;

  utilizar BrowserRouter;

  criar rotas com Routes e Route;

  navegar utilizando Link;

  organizar páginas em arquivos diferentes;

  criar rotas dinâmicas;

  utilizar useParams;

  criar uma página de erro 404.

## 🧠 1. O problema: nossa aplicação possui apenas uma tela?

Até agora nosso App.jsx normalmente mostra todos os componentes em uma única interface.

**Exemplo:**

```
App
│
├── Header
├── Produtos
└── Footer
```

Mas aplicações reais podem possuir várias páginas. Por exemplo:

- Home

- Cursos

- Professores

- Contato

- Perfil

E cada página pode ter um endereço diferente: /, /cursos, /professores, /contato, /perfil.

> [!tip]
> A Solução Para controlar essas páginas utilizaremos o **🧭 React Router**.

## 🌐 2. O que é roteamento?

> [!faq]
> Definição Roteamento significa decidir: **Qual página deve aparecer para determinado endereço?**

**Exemplo:**

- / ➡️ Home

- /cursos ➡️ Cursos

- /contato ➡️ Contato

O endereço utilizado pelo navegador é chamado de **🔗 URL**.

## ⚛️ 3. O que é uma SPA?

> [!abstract]
> Single Page Application SPA significa **Single Page Application** (Aplicação de Página Única).
>
> Isso não significa que a aplicação tenha apenas uma tela. Significa que a navegação pode acontecer no navegador **sem baixar um novo documento HTML completo a cada troca de rota**.

O React Router utiliza a *History API* do navegador para fornecer esse roteamento no cliente.

**Como funciona:** Usuário clica em Cursos ➡️ URL muda ➡️ React Router identifica a rota ➡️ React troca o componente exibido.

## 📦 4. Instalando React Router

O React Router não vem instalado automaticamente em um projeto React criado com Vite. Abra o terminal dentro do projeto e execute:

```bash
npm i react-router
```

> [!note]
> Importando A instalação atual do modo declarativo da documentação oficial utiliza o pacote react-router. Depois, podemos importar ferramentas como:

```javascript
import { BrowserRouter, Routes, Route, Link } from "react-router";
```

### 🛠️ Mini tutorial 1 — Preparando o projeto

**1️⃣ Abra o terminal** Dentro da pasta do projeto meu-projeto/, execute:

```bash
npm i react-router
```

**2️⃣ Abra main.jsx** Teremos algo parecido com:

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(
  document.getElementById("root")
).render(
  <StrictMode>
    <App/>
  </StrictMode>
);
```

**3️⃣ Importe BrowserRouter** Adicione no topo do arquivo:

```javascript
import { BrowserRouter } from "react-router";
```

**4️⃣ Envolva o App**

```jsx
createRoot(
  document.getElementById("root")
).render(
  <StrictMode>
    <BrowserRouter>
      <App/>
    </BrowserRouter>
  </StrictMode>
);
```

> [!info]
> Contexto O BrowserRouter cria o contexto de roteamento utilizado pela aplicação.

## 📁 5. Criando uma pasta para páginas

Além de components/, vamos criar uma pasta pages/.

**Estrutura:**

```
src/
│
├── components/
│   └── Header.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Cursos.jsx
│   └── Contato.jsx
│
├── App.jsx
└── main.jsx
```

A ideia é simples:

- components ➡️ partes reutilizáveis

- pages ➡️ telas da aplicação

## 🏠 6. Criando nossa primeira página

Crie: pages/Home.jsx

```jsx
function Home() {
  return (
    <div>
      <h1>🏠 Página Inicial</h1>
      <p>Bem-vindo à nossa aplicação.</p>
    </div>
  );
}

export default Home;
```

## 🎓 7. Criando outra página

Crie: pages/Cursos.jsx

```jsx
function Cursos() {
  return (
    <div>
      <h1>🎓 Cursos</h1>
      <p>Conheça nossos cursos.</p>
    </div>
  );
}

export default Cursos;
```

### 🛠️ Mini tutorial 2 — Criando suas primeiras rotas

**1️⃣ Importe Routes e Route** No App.jsx, adicione:

```javascript
import { Routes, Route } from "react-router";
```

**2️⃣ Importe as páginas**

```javascript
import Home from "./pages/Home";
import Cursos from "./pages/Cursos";
```

**3️⃣ Crie Routes**

```jsx
function App() {
  return (
    <Routes>
      <Route element={<Home />} path="/" />
      <Route element={<Cursos />} path="/cursos" />
    </Routes>
  );
}
```

> [!note]
> Modo Declarativo No modo declarativo, cada Route deve ficar dentro de Routes; o path determina o padrão da URL e o element determina o que será renderizado.

## 🧠 8. Entendendo Route

Observe o código:

```jsx
<Route element={<Cursos />} path="/cursos" />
```

Temos:

- path ➡️ qual endereço

- element ➡️ qual componente mostrar

Portanto: /cursos renderiza \<Cursos /\>.

## 🌐 9. Testando pelo navegador

Se sua aplicação está rodando em http://localhost:5173, podemos acessar:

- http://localhost:5173/ ➡️ Resultado: Home

- http://localhost:5173/cursos ➡️ Resultado: Cursos

Nossa aplicação já possui mais de uma rota! 🎉

## 🔗 10. Navegação com Link

Não queremos que o usuário precise digitar /cursos manualmente. Precisamos criar links. Para isso utilizamos o componente \<Link\>.

**Exemplo:**

```jsx
<Link to="/cursos">Cursos</Link>
```

> [!info]
> Navegação no cliente Link é o componente usado para navegação pelo roteador no cliente, sem recarregar a página toda.

### 🛠️ Mini tutorial 3 — Criando um menu

**1️⃣ Crie Menu.jsx**

```jsx
import { Link } from "react-router";

function Menu() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/cursos">Cursos</Link>
      <Link to="/contato">Contato</Link>
    </nav>
  );
}

export default Menu;
```

**2️⃣ Crie Contato.jsx**

```jsx
function Contato() {
  return (
    <div>
      <h1>📞 Contato</h1>
      <p>Entre em contato conosco.</p>
    </div>
  );
}

export default Contato;
```

**3️⃣ Adicione a rota e o menu no App.jsx**

```jsx
import { Routes, Route } from "react-router";
import Menu from "./components/Menu";
import Home from "./pages/Home";
import Cursos from "./pages/Cursos";
import Contato from "./pages/Contato";

function App() {
  return (
    <>
      <Menu/>
      <Routes>
        <Route element={<Home />} path="/" />
        <Route element={<Cursos />} path="/cursos" />
        <Route element={<Contato />} path="/contato" />
      </Routes>
    </>
  );
}
```

Agora podemos navegar usando o menu! 🧭

## 🔗 11. Por que usar Link em vez de \<a\>?

> [!warning]
> Diferença Crucial No HTML tradicional: \<a href="/cursos"\>Cursos\</a\> recarrega a página inteira. No React Router usamos: \<Link to="/cursos"\>Cursos\</Link\> para navegação interna, o que faz a troca acontecer apenas no cliente.

**Regra simples:**

- Navegação interna ➡️ \<Link\>

- Link para outro site ➡️ \<a\>

## 🧱 12. Componentes continuam sendo reutilizados

Ter várias páginas não significa repetir tudo. Por exemplo, o Header e o Footer podem aparecer em todas.

**Estrutura visual:**

```
App
│
├── Header
├── Menu
│
└── Routes
    ├── Home
    ├── Cursos
    └── Contato
```

O que muda é apenas o conteúdo da rota!

### 🛠️ Mini tutorial 4 — Layout compartilhado

```jsx
function App() {
  return (
    <>
      <Header/>
      <Menu/>
      
      <Routes>
        <Route element={<Home />} path="/" />
        <Route element={<Cursos />} path="/cursos" />
        <Route element={<Contato />} path="/contato" />
      </Routes>
      
      <Footer/>
    </>
  );
}
```

Agora Header, Menu e Footer permanecem fixos. A parte central muda conforme a URL.

## 🎯 13. Rotas dinâmicas

Imagine uma página com cursos: React, Python, JavaScript. Podemos ter:

- /curso/1 (ou /curso/react)

- /curso/2 (ou /curso/python)

- /curso/3 (ou /curso/javascript)

Não queremos criar uma página diferente manualmente para cada curso. Podemos criar uma **🔀 Rota dinâmica**.

## 📌 14. Parâmetros na URL

No App.jsx, podemos criar:

```jsx
<Route element={<DetalhesCurso />} path="/curso/:id" />
```

> [!info]
> O que é :id? O :id é um segmento dinâmico. A documentação atual define segmentos iniciados com : como parâmetros dinâmicos da rota.

Assim:

- /curso/1 produz id = "1"

- /curso/react produz id = "react"

## 🧩 15. useParams()

Para descobrir o valor da URL dentro do componente da rota dinâmica, utilizamos o hook useParams().

**Exemplo:**

```javascript
const { id } = useParams();
```

O hook retorna os parâmetros dinâmicos correspondentes à rota atual.

### 🛠️ Mini tutorial 5 — Sua primeira rota dinâmica

**1️⃣ Crie pages/DetalhesCurso.jsx**

```jsx
import { useParams } from "react-router";

function DetalhesCurso() {
  const { id } = useParams();

  return (
    <div>
      <h1>🎓 Curso</h1>
      <p>Curso selecionado: {id}</p>
    </div>
  );
}

export default DetalhesCurso;
```

**2️⃣ Crie a rota no App.jsx**

```jsx
<Route element={<DetalhesCurso />} path="/curso/:id" />
```

**3️⃣ Teste:**

- Acesse /curso/react ➡️ Curso selecionado: react

- Acesse /curso/python ➡️ Curso selecionado: python

## 🔗 16. Criando links dinâmicos (na página pages/Cursos.jsx)

Agora vamos juntar tudo em um fluxo real entre duas páginas:

1.  **pages/Cursos.jsx**: lista todos os cursos usando .map() e cria um \<Link\> dinâmico para cada um.

2.  **pages/DetalhesCurso.jsx**: recebe o id da URL e busca os detalhes apenas daquele curso usando .find().

Com dados vindo de uma variável ou API dentro de Cursos.jsx:

```javascript
const curso = { id: 1, nome: "React" };
```

Podemos montar o endereço do link usando template string:

```jsx
<Link to={`/curso/${curso.id}`}>Ver detalhes</Link>
```

### 🛠️ Mini tutorial 6 — Lista com rotas dinâmicas (pages/Cursos.jsx)

Abra o arquivo **pages/Cursos.jsx**, importe o Link, coloque a lista de cursos dentro do componente e use .map() para exibir cada curso com seu respectivo link:

```jsx
import { Link } from "react-router";

function Cursos() {
  const cursos = [
    { id: 1, nome: "React" },
    { id: 2, nome: "Python" },
    { id: 3, nome: "JavaScript" }
  ];

  return (
    <div>
      <h1>🎓 Cursos</h1>
      <p>Conheça nossos cursos:</p>

      {cursos.map((curso) => (
        <div key={curso.id}>
          <h2>{curso.nome}</h2>
          <Link to={`/curso/${curso.id}`}>Ver detalhes</Link>
        </div>
      ))}
    </div>
  );
}

export default Cursos;
```

> [!tip]
> 💡 Como o React sabe qual página abrir ao clicar no Link? O que conecta o clique em Cursos.jsx com a abertura de DetalhesCurso.jsx é o **endereço (URL)** configurado de forma igual nos dois arquivos:

1.  **Em Cursos.jsx:** ao clicar em \<Link to={/curso/\${curso.id}}\>, o navegador muda a URL para /curso/1 (por exemplo), sem recarregar a página.

2.  **Em App.jsx:** o React Router vigia a URL e compara com as rotas cadastradas. Ao ver que /curso/1 encaixa no padrão path="/curso/:id", ele renderiza o element={\<DetalhesCurso /\>}.

3.  **Em DetalhesCurso.jsx:** o componente abre na tela e usa useParams() para ler o "1" que está na URL.

## 🔎 17. Encontrando dados pelo parâmetro (na página pages/DetalhesCurso.jsx)

Agora vamos atualizar o arquivo **pages/DetalhesCurso.jsx**. Nele teremos os dados completos dos cursos (incluindo duracao) e usaremos o id vindo da URL para encontrar o curso clicado.

```javascript
const cursos = [
  { id: 1, nome: "React", duracao: "40h" },
  { id: 2, nome: "Python", duracao: "50h" },
  { id: 3, nome: "JavaScript", duracao: "35h" }
];
```

Como o parâmetro da URL chega sempre como texto ("1"), precisamos convertê-lo para número com Number(id) antes de comparar com curso.id no .find():

```jsx
import { useParams } from "react-router";

function DetalhesCurso() {
  const cursos = [
    { id: 1, nome: "React", duracao: "40h" },
    { id: 2, nome: "Python", duracao: "50h" },
    { id: 3, nome: "JavaScript", duracao: "35h" }
  ];

  const { id } = useParams();
  const idNumero = Number(id);

  const curso = cursos.find(
    (curso) => curso.id === idNumero
  );

  return (
    <div>
      <h1>{curso.nome}</h1>
      <p>Duração: {curso.duracao}</p>
    </div>
  );
}

export default DetalhesCurso;
```

## ⚠️ 18. E se o item não existir?

> [!warning]
> Rota inválida / Item não encontrado Imagine acessar manualmente na barra do navegador: /curso/999. Não existe curso com esse ID na lista, então .find() retornará undefined.

Podemos e devemos testar se curso existe antes de tentar mostrar curso.nome na tela. Veja como fica o arquivo **pages/DetalhesCurso.jsx** completo e seguro:

```jsx
import { useParams, Link } from "react-router";

function DetalhesCurso() {
  const cursos = [
    { id: 1, nome: "React", duracao: "40h" },
    { id: 2, nome: "Python", duracao: "50h" },
    { id: 3, nome: "JavaScript", duracao: "35h" }
  ];

  const { id } = useParams();
  const idNumero = Number(id);

  const curso = cursos.find(
    (curso) => curso.id === idNumero
  );

  if (!curso) {
    return (
      <div>
        <h1>Curso não encontrado</h1>
        <Link to="/cursos">Voltar para cursos</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{curso.nome}</h1>
      <p>Duração: {curso.duracao}</p>
      <Link to="/cursos">Voltar para cursos</Link>
    </div>
  );
}

export default DetalhesCurso;
```

Isso evita o erro de tela branca ao tentar acessar curso.nome quando curso é undefined.

## 🚫 19. Página 404

Também precisamos pensar em URLs que não existem na nossa aplicação (ex: /qualquer-coisa). Para isso, criamos uma página **404**.

### 🛠️ Mini tutorial 8 — Criando uma página 404

**1️⃣ Crie pages/NotFound.jsx**

```jsx
import { Link } from "react-router";

function NotFound() {
  return (
    <div>
      <h1>😕 404</h1>
      <p>Página não encontrada.</p>
      <Link to="/">Voltar para Home</Link>
    </div>
  );
}

export default NotFound;
```

**2️⃣ Crie a rota curinga no App.jsx**

```jsx
<Route element={<NotFound />} path="*" />
```

O padrão \* funciona como rota curinga para caminhos não correspondidos. Coloque essa rota junto/no final das demais.

## 🗺️ 20. Estrutura completa final

```
src/
│
├── components/
│   ├── Header.jsx
│   ├── Menu.jsx
│   └── Footer.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Cursos.jsx
│   ├── DetalhesCurso.jsx
│   ├── Contato.jsx
│   └── NotFound.jsx
│
├── App.jsx
└── main.jsx
```

```jsx
import { Routes, Route } from "react-router";

import Header from "./components/Header";
import Menu from "./components/Menu";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Cursos from "./pages/Cursos";
import Contato from "./pages/Contato";
import DetalhesCurso from "./pages/DetalhesCurso";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <Header/>
      <Menu/>

      <Routes>
        <Route element={<Home />} path="/" />
        <Route element={<Cursos />} path="/cursos" />
        <Route element={<DetalhesCurso />} path="/curso/:id" />
        <Route element={<Contato />} path="/contato" />
        <Route element={<NotFound />} path="*" />
      </Routes>

      <Footer/>
    </>
  );
}

export default App;
```

## 🚨 22. Erros comuns

> [!danger]
> Cuidado com esses deslizes!

- ❌ **Esquecer BrowserRouter:** Se utilizar \<Routes\> sem configurar o roteador no main.jsx, a navegação não funcionará corretamente.

- ❌ **Utilizar href para navegação interna:** Evite \<a href="/cursos"\>. Prefira sempre \<Link to="/cursos"\>.

- ❌ **Esquecer o / no path:** Evite path="contato" quando a intenção é criar uma rota raiz absoluta. Use path="/contato".

- ❌ **Esquecer de envolver em \<Routes\>:** Não coloque um \<Route\> isolado.

- ❌ **Confundir parâmetro com valor fixo:** path="/curso/react" é uma rota específica. path="/curso/:id" é uma rota dinâmica.

- ❌ **Diferença entre o to do \<Link\> e o path do \<Route\>:** Se o link aponta para /curso/1, a rota no App.jsx precisa ser /curso/:id (no singular, igual ao link).

- ❌ **Esquecer que useParams retorna texto:** Se a URL é /curso/1, o parâmetro retornado é "1". Converta para número (Number(id)) se necessário.

## 🧠 Revisão rápida

> [!faq]
> - Como instalar?

```bash
npm i react-router
```

> [!faq]
> - Como habilitar o roteamento? No arquivo principal da aplicação:

```jsx
<BrowserRouter>
  <App/>
</BrowserRouter>
```

> [!faq]
> - Como criar uma rota?

```jsx
<Route element={<Cursos />} path="/cursos" />
```

> [!faq]
> - Como navegar?

```jsx
<Link to="/cursos">Cursos</Link>
```

> [!faq]
> - Como criar rota dinâmica e pegar o parâmetro? Rota:

```jsx
<Route element={<DetalhesCurso />} path="/curso/:id" />
```

> Componente (Hook):

```javascript
const { id } = useParams();
```

> [!faq]
> - Como criar uma página 404?

```jsx
<Route element={<NotFound />} path="*" />
```

## 🧪 Exercícios Práticos

> [!todo]
> Exercício 1 — Site institucional Crie uma aplicação com quatro páginas: 🏠 Home, 🏢 Empresa, 🛠️ Serviços, 📞 Contato.

- **Rotas:** /, /empresa, /servicos, /contato.

- Crie um componente Menu.jsx com \<Link\> para todas as páginas.

- O Header e o Footer devem permanecer visíveis durante a navegação.

> [!todo]
> Exercício 2 — Catálogo de produtos Crie um array com id, nome, preco, e descricao.

- Na rota /produtos (pages/Produtos.jsx), renderize a lista com .map().

- Cada card deve ter um \<Link\> para ver detalhes. O endereço deve ser /produto/:id.

- Crie o componente \<DetalhesProduto /\> (pages/DetalhesProduto.jsx) e utilize useParams() para encontrar e exibir o produto correto.

> [!todo]
> Exercício 3 — Prática maior: Site de academia (academia-router) Crie as páginas: 🏠 Home, 🏋️ Modalidades, 💳 Planos, 📞 Contato, 😕 NotFound.

- Crie uma rota dinâmica /modalidade/:id onde o usuário possa ler os detalhes de modalidades (Musculação, Funcional, Spinning).

- Na página de detalhes adicione um link de voltar: \[ Voltar para modalidades \].

- Preencha as outras páginas com dados fictícios para praticar o roteamento completo.

## 🎯 O que você precisa dominar antes da próxima aula

> [!important]
> Resumo do aprendizado Você deve entender que:

1.  O usuário clica num \<Link to="/curso/1"\> ➡️ o React Router atualiza a URL em background sem recarregar o site.

2.  URL muda ➡️ \<Route path="/curso/:id"\> avalia ➡️ exibe o componente \<DetalhesCurso /\> correspondente.

3.  Dentro de \<DetalhesCurso /\>, o hook useParams() extrai o 1 da URL para você localizar o item certo com .find().

## ⭐ Conclusão

Nesta aula nossa aplicação deixou de ser apenas uma tela e passou a possuir uma estrutura de navegação robusta. 🧭⚛️

**Agora conseguimos criar:**

- 🏠 páginas

- 🔗 links internos

- 🧭 navegação no cliente

- 🔀 rotas dinâmicas

- 🔎 páginas de detalhes

- 😕 páginas 404

**A trindade de componentes principal foi:** BrowserRouter + Routes + Route + Link + useParams

Na próxima e última aula do curso vamos aprender a organizar e reutilizar não apenas componentes, mas também lógica.

**🪝 Aula 18 — Custom Hooks e Organização de Aplicações** Vamos transformar lógicas como *estado* + *funções* + *regras* em Hooks reutilizáveis e organizar melhor a estrutura de um projeto React. ⚛️🚀
