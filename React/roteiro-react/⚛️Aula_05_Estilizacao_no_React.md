# Aula 5

Status: Não iniciada

# ⚛️ Aula 5 — Estilização no React

> [!abstract]
> 🎯 **Tema da aula:** aprendendo a aplicar estilos em componentes React de forma organizada.

## 🎯 Objetivos da aula

Ao final desta aula, você deverá ser capaz de:

- ✅ importar arquivos CSS;

- ✅ utilizar className;

- ✅ criar estilos globais;

- ✅ criar estilos específicos para componentes;

- ✅ utilizar estilos inline;

- ✅ aplicar estilos usando variáveis;

- ✅ entender quando usar cada abordagem;

- ✅ organizar melhor o visual de uma aplicação React.

# 🎨 1. Como estilizamos uma aplicação React?

React continua utilizando CSS normalmente.

A principal diferença está na forma como organizamos os arquivos e aplicamos as classes.

Exemplo:

```jsx
function App() {
  return (
    <div className="pagina">
      <h1 className="titulo">
        Minha aplicação
      </h1>
    </div>
  );
}
```

No CSS:

```css
.pagina {
  padding: 40px;
}

.titulo {
  font-size: 32px;
}
```

A regra principal continua sendo:

```
JSX
↓
className
↓
CSS
```

# 🛠️ Mini tutorial 1 — Criando seu primeiro CSS

## 1️⃣ Crie o arquivo

Dentro de:

```
src/
```

crie:

```
App.css
```

## 2️⃣ Adicione um estilo

```css
.titulo {
  font-size: 36px;
  font-weight: bold;
}
```

## 3️⃣ Importe no App

No:

```
App.jsx
```

adicione:

```javascript
import "./App.css";
```

## 4️⃣ Utilize a classe

```jsx
function App() {
  return (
    <div>

      <h1 className="titulo">
        React com CSS
      </h1>

    </div>
  );
}
```

✅ Agora o estilo está aplicado.

# 🏷️ 2. className

Em JSX utilizamos:

```
className
```

e não:

```
class
```

Exemplo:

```jsx
<div className="card">
```

No CSS:

```css
.card {
  padding: 20px;
  border-radius: 10px;
}
```

# 🧱 3. Estilos por componente

Uma forma organizada é criar um arquivo CSS para cada componente.

Exemplo:

```
components/
│
├── Produto.jsx
└── Produto.css
```

No:

```
Produto.jsx
```

fazemos:

```javascript
import "./Produto.css";
```

Assim, o CSS daquele componente fica separado.

# 🛠️ Mini tutorial 2 — Estilizando um componente

Vamos estilizar um card de produto.

## 1️⃣ Crie Produto.jsx

```jsx
function Produto({
  nome,
  preco
}) {
  return (
    <div className="produto">

      <h2 className="produto-titulo">
        {nome}
      </h2>

      <p className="produto-preco">
        R$ {preco}
      </p>

      <button className="produto-botao">
        Comprar
      </button>

    </div>
  );
}

export default Produto;
```

## 2️⃣ Crie Produto.css

```css
.produto {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 12px;
}

.produto-titulo {
  font-size: 24px;
}

.produto-preco {
  font-size: 20px;
  font-weight: bold;
}

.produto-botao {
  padding: 10px 20px;
  border: none;
  cursor: pointer;
}
```

## 3️⃣ Importe o CSS

No topo de:

```
Produto.jsx
```

adicione:

```javascript
import "./Produto.css";
```

Agora o componente já possui sua própria estilização. ✅

# 🌍 4. CSS global

Alguns estilos fazem sentido para toda a aplicação.

Exemplo:

```css
body {
  margin: 0;
  font-family: Arial, sans-serif;
}

button {
  font-family: inherit;
}
```

Esse tipo de regra pode ficar em um arquivo como:

```
index.css
```

Normalmente ele é importado pelo:

```
main.jsx
```

Exemplo:

```javascript
import "./index.css";
```

# 📌 5. Quando usar CSS global?

Use estilos globais para coisas como:

```
body
fontes
margens gerais
cores de fundo da aplicação
configurações básicas
```

Evite usar CSS global para todos os detalhes de cada componente.

Por exemplo, ao invés de:

```
h2 {
  color: purple;
}
```

pode ser mais seguro utilizar:

```css
.produto-titulo {
  color: purple;
}
```

Assim você evita alterar todos os h2 da aplicação.

# 📐 6. Múltiplas classes

Podemos usar mais de uma classe.

Exemplo:

```jsx
<div className="card destaque">
```

CSS:

```css
.card {
  padding: 20px;
}

.destaque {
  border: 2px solid purple;
}
```

O elemento recebe os dois estilos.

# 🛠️ Mini tutorial 3 — Criando um card destacado

Crie:

```jsx
function Plano() {
  return (
    <div className="plano destaque">

      <h2>
        Plano Pro
      </h2>

      <p>
        R$ 99/mês
      </p>

    </div>
  );
}
```

CSS:

```css
.plano {
  padding: 24px;
  border-radius: 12px;
}

.destaque {
  border: 2px solid purple;
}
```

Assim podemos reutilizar estilos já existentes.

# ⚙️ 7. Estilos inline

Também é possível escrever estilos diretamente no JSX.

Exemplo:

```jsx
<h1
  style={{
    color: "purple",
    fontSize: "40px"
  }}
>
  Olá React
</h1>
```

Observe que utilizamos:

```javascript
style={{
}}
```

O primeiro par de chaves entra no JavaScript.

O segundo representa um objeto.

# 🧠 8. Diferença de nomes no inline style

No CSS tradicional:

```
font-size: 30px;
background-color: black;
```

No inline style do React:

```
fontSize: "30px",
backgroundColor: "black"
```

Utilizamos:

```
camelCase
```

Exemplos:

```
font-size
↓
fontSize

background-color
↓
backgroundColor

border-radius
↓
borderRadius
```

# 🛠️ Mini tutorial 4 — Criando um estilo inline

Crie:

```jsx
function Aviso() {
  return (
    <p
      style={{
        fontSize: "18px",
        fontWeight: "bold"
      }}
    >
      Últimas vagas disponíveis!
    </p>
  );
}
```

Nesse caso, o estilo pertence diretamente ao elemento.

# 🎯 9. Quando usar inline style?

Inline style pode ser útil quando:

- o estilo é muito simples;

- o valor vem de uma variável;

- o visual depende de algum dado;

- não vale a pena criar uma classe.

Para estilizações maiores, normalmente é mais organizado usar CSS separado.

# 🔄 10. Usando variáveis no estilo

Podemos criar:

```javascript
const corDestaque = "purple";
```

e usar:

```jsx
<h1
  style={{
    color: corDestaque
  }}
>
  Curso React
</h1>
```

Isso deixa o estilo dinâmico.

# 🛠️ Mini tutorial 5 — Cor por variável

## 1️⃣ Crie uma variável

```javascript
const cor = "green";
```

## 2️⃣ Use no style

```jsx
<p
  style={{
    color: cor
  }}
>
  Produto disponível
</p>
```

O React aplicará o valor da variável diretamente ao estilo.

# 🧩 11. Estilos com Props

Também podemos usar Props para definir estilos.

Exemplo:

```jsx
function Aviso({
  texto,
  cor
}) {
  return (
    <p
      style={{
        color: cor
      }}
    >
      {texto}
    </p>
  );
}
```

Uso:

```jsx
<Aviso
  texto="Produto disponível"
  cor="green"
/>

<Aviso
  texto="Produto indisponível"
  cor="red"
/>
```

Mesmo componente, estilos diferentes. 🎨

# 🛠️ Mini tutorial 6 — Botão com cor personalizada

Crie:

```jsx
function Botao({
  texto,
  cor
}) {
  return (
    <button
      style={{
        backgroundColor: cor,
        padding: "10px 20px"
      }}
    >
      {texto}
    </button>
  );
}

export default Botao;
```

Depois:

```jsx
<Botao
  texto="Comprar"
  cor="purple"
/>

<Botao
  texto="Cancelar"
  cor="gray"
/>
```

# 🧱 12. Organização recomendada

Uma estrutura simples pode ser:

```
src/
│
├── components/
│   ├── Produto.jsx
│   ├── Produto.css
│   ├── Header.jsx
│   └── Header.css
│
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

Isso ajuda a manter:

```
JSX
+
CSS
```

organizados por responsabilidade.

# 🛍️ 13. Exemplo maior — Card de curso

Vamos criar um componente visualmente mais completo.

```jsx
function Curso({
  nome,
  categoria,
  preco
}) {
  return (
    <div className="curso-card">

      <span className="curso-categoria">
        {categoria}
      </span>

      <h2 className="curso-titulo">
        {nome}
      </h2>

      <p className="curso-preco">
        R$ {preco}
      </p>

      <button className="curso-botao">
        Ver detalhes
      </button>

    </div>
  );
}

export default Curso;
```

CSS:

```css
.curso-card {
  width: 280px;
  padding: 24px;
  border-radius: 16px;
  border: 1px solid #ddd;
}

.curso-categoria {
  font-size: 14px;
}

.curso-titulo {
  font-size: 24px;
}

.curso-preco {
  font-size: 22px;
  font-weight: bold;
}

.curso-botao {
  width: 100%;
  padding: 12px;
  border: none;
  cursor: pointer;
}
```

# 🛠️ Mini tutorial 7 — Exibindo vários cards

No App.jsx:

```javascript
import Curso from "./components/Curso";
```

Depois:

```jsx
function App() {
  return (
    <div className="cursos">

      <Curso
        nome="React para Iniciantes"
        categoria="Front-end"
        preco={297}
      />

      <Curso
        nome="Python do Zero"
        categoria="Back-end"
        preco={347}
      />

      <Curso
        nome="Análise de Dados"
        categoria="Dados"
        preco={397}
      />

    </div>
  );
}
```

CSS do App.css:

```css
.cursos {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}
```

Agora os cards aparecem lado a lado.

# 🚨 14. Erros comuns

## ❌ Usar class

```jsx
<div class="card">
```

✅ Use:

```jsx
<div className="card">
```

## ❌ Criar CSS e esquecer de importar

Você pode criar:

```
Produto.css
```

mas precisa importar:

```javascript
import "./Produto.css";
```

## ❌ Escrever CSS tradicional dentro de style

Errado:

```javascript
style={{
  background-color: "black"
}}
```

Correto:

```javascript
style={{
  backgroundColor: "black"
}}
```

## ❌ Colocar todo o CSS inline

Evite transformar isso:

```jsx
<div
  style={{
    padding: "...",
    margin: "...",
    border: "...",
    fontSize: "...",
    width: "...",
    height: "..."
  }}
>
```

em padrão para todos os componentes.

Para estilos maiores, CSS separado costuma ficar mais organizado.

# 🧠 Revisão rápida

## ❓ Como aplicar uma classe?

```javascript
className="card"
```

## ❓ Como importar CSS?

```javascript
import "./Produto.css";
```

## ❓ Como usar style inline?

```javascript
style={{
  color: "purple"
}}
```

## ❓ Como escrever background-color no React?

```
backgroundColor
```

## ❓ Podemos usar variáveis no estilo?

Sim. ✅

```javascript
style={{
  color: cor
}}
```

# 🧪 Exercício 1 — Card de produto

Crie um componente:

```
Produto.jsx
```

Ele deve receber:

```
nome
categoria
preco
```

Aplique CSS para criar um card contendo:

- 🏷️ nome;

- 📂 categoria;

- 💰 preço;

- 🛒 botão de compra.

Requisitos:

- usar className;

- criar Produto.css;

- importar o CSS no componente;

- reutilizar o componente três vezes.

# 🧪 Exercício 2 — Perfil profissional

Crie:

```
Perfil.jsx
```

O componente deve receber:

```
nome
cargo
cidade
```

Visualmente, crie um card com:

- 👤 nome em destaque;

- 💼 cargo;

- 📍 cidade;

- 🔗 botão "Ver perfil".

Utilize:

```
Perfil.css
```

e aplique:

- espaçamento;

- borda;

- arredondamento;

- tamanhos de fonte diferentes.

# 🚀 Exercício 3 — Prática maior: Planos de assinatura

Crie uma aplicação chamada:

```
planos-react
```

A página deverá exibir três planos:

```
Básico
Pro
Premium
```

## 📁 Estrutura sugerida

```
src/
│
├── components/
│   ├── Header.jsx
│   ├── Plano.jsx
│   ├── Plano.css
│   └── Footer.jsx
│
├── App.jsx
├── App.css
└── index.css
```

## 📦 Componente Plano

Ele deve receber:

```
nome
preco
descricao
destaque
```

Exemplo:

```jsx
<Plano
  nome="Básico"
  preco={49}
  descricao="Para quem está começando"
  destaque={false}
/>

<Plano
  nome="Pro"
  preco={99}
  descricao="Para quem quer evoluir mais rápido"
  destaque={true}
/>

<Plano
  nome="Premium"
  preco={199}
  descricao="Para quem quer acesso completo"
  destaque={false}
/>
```

## 🎨 Visual esperado

Cada card deverá mostrar:

```
Nome do plano

Descrição

Preço

Botão assinar
```

O plano:

```
Pro
```

deve possuir um destaque visual diferente.

Por enquanto, você pode fazer isso manualmente com uma classe específica no JSX.

Exemplo:

```jsx
<div className="plano plano-destaque">
```

## 📐 Layout

Utilize:

```
display: flex;
gap: 20px;
```

para organizar os planos lado a lado.

## ✅ Resultado esperado

```javascript
[ Básico ]

R$ 49

[ Assinar ]

[ PRO ]
MAIS POPULAR

R$ 99

[ Assinar ]

[ Premium ]

R$ 199

[ Assinar ]
```

O foco da atividade é combinar:

```
Componentes
+
Props
+
CSS
```

# ✅ Checklist da aula

- Sei importar um arquivo CSS.

  Sei utilizar className.

  Sei criar CSS para um componente.

  Entendi a diferença entre CSS global e CSS específico.

  Sei utilizar mais de uma classe.

  Sei utilizar estilos inline.

  Entendi camelCase em estilos inline.

  Sei utilizar variáveis dentro de estilos.

  Consigo combinar Props com estilização.

  Completei os três exercícios.

# 🎯 O que você precisa dominar antes da próxima aula

Você deve conseguir criar:

```jsx
<div className="card">
```

e associar isso a:

```css
.card {
  padding: 20px;
}
```

Também deve entender quando utilizar:

```
CSS separado
```

e quando um estilo simples pode ser aplicado com:

```javascript
style={{}}
```

A lógica principal é:

```javascript
Componente
+
className
+
CSS
=
Interface estilizada
```

# ⭐ Conclusão

Até agora nossos componentes já conseguem:

```
🧩 ser separados
📦 receber dados
♻️ ser reutilizados
🎨 possuir estilos próprios
```

Isso já permite construir interfaces visualmente muito mais próximas de aplicações reais.

Na próxima aula vamos adicionar comportamento aos componentes com:

# 🖱️ Eventos no React

Vamos aprender a responder a ações como:

```
cliques
interações
ações do usuário
```

e começar a transformar nossas páginas em interfaces realmente interativas. ⚛️🚀
