# Aula 4

Status: Não iniciada

# ⚛️ Aula 4 — Props no React

> [!abstract]
> 🎯 **Tema da aula:** aprendendo a enviar informações diferentes para componentes reutilizáveis.

## 🎯 Objetivos da aula

Ao final desta aula, você deverá ser capaz de:

- ✅ entender o que são Props;

- ✅ enviar informações para componentes;

- ✅ receber informações dentro de componentes;

- ✅ utilizar diferentes tipos de dados como Props;

- ✅ acessar Props utilizando props;

- ✅ utilizar desestruturação;

- ✅ reutilizar o mesmo componente com conteúdos diferentes;

- ✅ compreender o fluxo de dados entre componentes;

- ✅ organizar interfaces utilizando componentes configuráveis.

# 🔄 1. Relembrando a aula anterior

Na aula anterior aprendemos a criar componentes.

Por exemplo:

```jsx
function Produto() {
  return (
    <div>
      <h2>Mouse Gamer</h2>
      <p>R$ 150</p>
    </div>
  );
}
```

Depois podemos utilizar:

```jsx
<Produto />
```

Mais de uma vez:

```jsx
<Produto />
<Produto />
<Produto />
```

Porém existe um problema. 🤔

Todos mostram exatamente:

```
Mouse Gamer
R$ 150
```

E se quisermos mostrar:

```
Mouse Gamer
R$ 150

Teclado Mecânico
R$ 300

Monitor
R$ 900
```

Não queremos criar:

```
ProdutoMouse
ProdutoTeclado
ProdutoMonitor
```

Queremos utilizar apenas:

# 🧩 Produto

Mas enviar informações diferentes para ele.

Para isso utilizamos:

# 📦 Props

# 🧠 2. O que são Props?

Props são informações enviadas de um componente para outro.

Podemos pensar nas Props como:

```
dados enviados para um componente
```

Imagine uma função JavaScript:

```javascript
function saudacao(nome) {
  console.log("Olá " + nome);
}
```

Podemos utilizar:

```javascript
saudacao("Ana");
saudacao("Pedro");
saudacao("Mariana");
```

A função é a mesma.

O valor recebido muda.

Em React funciona de forma semelhante.

Podemos criar:

```jsx
function Usuario(props) {
  return (
    <h2>
      Olá, {props.nome}
    </h2>
  );
}
```

Depois:

```jsx
<Usuario nome="Ana" />

<Usuario nome="Pedro" />

<Usuario nome="Mariana" />
```

Resultado:

```
Olá, Ana
Olá, Pedro
Olá, Mariana
```

O componente é o mesmo.

📦 As Props mudam os dados.

# 🛠️ Mini tutorial 1 — Criando sua primeira Prop

Vamos fazer isso passo a passo.

## 1️⃣ Passo 1 — Crie o componente

Dentro de:

```
src/components/
```

crie:

```
Usuario.jsx
```

Digite:

```jsx
function Usuario(props) {
  return (
    <div>
      <h2>
        Usuário
      </h2>
    </div>
  );
}

export default Usuario;
```

## 2️⃣ Passo 2 — Faça o componente receber um nome

Altere:

```jsx
<h2>
  Usuário
</h2>
```

para:

```jsx
<h2>
  {props.nome}
</h2>
```

Agora temos:

```jsx
function Usuario(props) {
  return (
    <div>
      <h2>
        {props.nome}
      </h2>
    </div>
  );
}

export default Usuario;
```

## 3️⃣ Passo 3 — Importe no App

Abra:

```
App.jsx
```

Adicione:

```javascript
import Usuario from "./components/Usuario";
```

## 4️⃣ Passo 4 — Envie uma Prop

Utilize:

```jsx
<Usuario nome="Ana" />
```

Código completo:

```jsx
import Usuario from "./components/Usuario";

function App() {
  return (
    <div>

      <Usuario nome="Ana" />

    </div>
  );
}

export default App;
```

Resultado:

```
Ana
```

🎉 Você acabou de enviar sua primeira Prop.

# 📤 3. Quem envia e quem recebe?

Quando fazemos:

```jsx
<Usuario nome="Ana" />
```

O:

```
App
```

está enviando:

```javascript
nome = "Ana"
```

E o:

```
Usuario
```

recebe essa informação.

Fluxo:

```
App
↓
nome="Ana"
↓
Usuario
```

Podemos pensar assim:

```
COMPONENTE PAI
↓
Props
↓
COMPONENTE FILHO
```

# 📦 4. Podemos enviar várias Props

Não precisamos enviar apenas uma.

Podemos fazer:

```jsx
<Usuario
  nome="Ana"
  idade={25}
  cidade="Juiz de Fora"
/>
```

Depois:

```jsx
function Usuario(props) {
  return (
    <div>

      <h2>
        {props.nome}
      </h2>

      <p>
        Idade: {props.idade}
      </p>

      <p>
        Cidade: {props.cidade}
      </p>

    </div>
  );
}
```

Resultado:

```
Ana

Idade: 25

Cidade: Juiz de Fora
```

# 🛠️ Mini tutorial 2 — Enviando várias Props

## 1️⃣ Passo 1 — Abra Usuario.jsx

Vamos receber:

```
nome
profissao
cidade
```

Código:

```jsx
function Usuario(props) {
  return (
    <div>

      <h2>
        {props.nome}
      </h2>

      <p>
        {props.profissao}
      </p>

      <p>
        {props.cidade}
      </p>

    </div>
  );
}

export default Usuario;
```

## 2️⃣ Passo 2 — Abra App.jsx

Envie os valores:

```jsx
<Usuario
  nome="Mariana"
  profissao="Desenvolvedora Front-end"
  cidade="Juiz de Fora"
/>
```

## 3️⃣ Passo 3 — Teste outro usuário

Adicione:

```jsx
<Usuario
  nome="Pedro"
  profissao="Desenvolvedor Back-end"
  cidade="Belo Horizonte"
/>
```

Agora temos:

```jsx
function App() {
  return (
    <div>

      <Usuario
        nome="Mariana"
        profissao="Desenvolvedora Front-end"
        cidade="Juiz de Fora"
      />

      <Usuario
        nome="Pedro"
        profissao="Desenvolvedor Back-end"
        cidade="Belo Horizonte"
      />

    </div>
  );
}
```

🎯 O mesmo componente está mostrando duas pessoas diferentes.

# ♻️ 5. É aqui que começa a reutilização de verdade

Antes tínhamos:

```jsx
<Produto />
<Produto />
<Produto />
```

Mas todos iguais.

Agora podemos fazer:

```jsx
<Produto
  nome="Mouse Gamer"
  preco={150}
/>

<Produto
  nome="Teclado Mecânico"
  preco={300}
/>

<Produto
  nome="Monitor"
  preco={900}
/>
```

Temos:

```javascript
1 componente
+
3 conjuntos de dados
=
3 produtos diferentes
```

# 🛍️ 6. Criando um componente Produto com Props

Podemos criar:

```jsx
function Produto(props) {
  return (
    <div>

      <h2>
        {props.nome}
      </h2>

      <p>
        R$ {props.preco}
      </p>

    </div>
  );
}

export default Produto;
```

No App:

```jsx
<Produto
  nome="Mouse Gamer"
  preco={150}
/>

<Produto
  nome="Teclado Mecânico"
  preco={300}
/>
```

# 🛠️ Mini tutorial 3 — Criando um card reutilizável

## 1️⃣ Passo 1 — Crie o arquivo

Dentro de:

```
src/components/
```

crie:

```
Produto.jsx
```

## 2️⃣ Passo 2 — Crie o componente

```jsx
function Produto(props) {
  return (
    <div>

      <h2>
        {props.nome}
      </h2>

      <p>
        Categoria: {props.categoria}
      </p>

      <p>
        R$ {props.preco}
      </p>

      <button>
        Comprar
      </button>

    </div>
  );
}

export default Produto;
```

## 3️⃣ Passo 3 — Importe no App

```javascript
import Produto from "./components/Produto";
```

## 4️⃣ Passo 4 — Crie o primeiro produto

```jsx
<Produto
  nome="Mouse Gamer"
  categoria="Periféricos"
  preco={150}
/>
```

## 5️⃣ Passo 5 — Crie outros produtos

```jsx
<Produto
  nome="Teclado Mecânico"
  categoria="Periféricos"
  preco={300}
/>

<Produto
  nome="Monitor Ultrawide"
  categoria="Monitores"
  preco={1800}
/>
```

## ✅ Resultado

```
Mouse Gamer
Periféricos
R$ 150

Teclado Mecânico
Periféricos
R$ 300

Monitor Ultrawide
Monitores
R$ 1800
```

Todos foram criados com:

```
Produto.jsx
```

# 🔢 7. Strings e números nas Props

Observe:

```jsx
<Produto nome="Mouse" />
```

O valor:

```
Mouse
```

é texto.

Por isso utilizamos:

```javascript
nome="Mouse"
```

Para números utilizamos normalmente:

```javascript
preco={150}
```

Observe as chaves:

```javascript
{150}
```

Isso significa que estamos enviando um valor JavaScript.

# 🧠 8. Podemos enviar expressões JavaScript

Podemos fazer:

```jsx
<Produto
  nome="Monitor"
  preco={1000 + 200}
/>
```

O componente receberá:

```
1200
```

Também podemos utilizar uma variável:

```javascript
const precoMouse = 150;
```

Depois:

```jsx
<Produto
  nome="Mouse"
  preco={precoMouse}
/>
```

# 🛠️ Mini tutorial 4 — Props utilizando variáveis

## 1️⃣ Crie os dados no App

```javascript
const nomeProduto = "Notebook Gamer";
const precoProduto = 4500;
```

## 2️⃣ Envie os valores

```jsx
<Produto
  nome={nomeProduto}
  preco={precoProduto}
/>
```

## 3️⃣ Código completo

```jsx
function App() {

  const nomeProduto = "Notebook Gamer";
  const precoProduto = 4500;

  return (
    <div>

      <Produto
        nome={nomeProduto}
        preco={precoProduto}
      />

    </div>
  );
}
```

Resultado:

```
Notebook Gamer
R$ 4500
```

# ✅ 9. Props Booleanas

Também podemos enviar:

```javascript
true
false
```

Exemplo:

```jsx
<Produto
  nome="Notebook"
  disponivel={true}
/>
```

Dentro:

```jsx
function Produto(props) {
  return (
    <div>

      <h2>
        {props.nome}
      </h2>

      <p>
        Disponível: {String(props.disponivel)}
      </p>

    </div>
  );
}
```

Resultado:

```javascript
Disponível: true
```

Mais adiante aprenderemos a transformar isso em algo como:

```
✅ Disponível
```

ou:

```
❌ Indisponível
```

utilizando renderização condicional.

# 🎨 10. Props podem definir características da interface

Imagine um botão.

Podemos criar:

```jsx
function Botao(props) {
  return (
    <button>
      {props.texto}
    </button>
  );
}
```

Depois:

```jsx
<Botao texto="Comprar" />

<Botao texto="Saiba mais" />

<Botao texto="Entrar em contato" />
```

O componente:

```
Botao
```

é o mesmo.

O conteúdo muda.

# 🛠️ Mini tutorial 5 — Botões reutilizáveis

## 1️⃣ Crie Botao.jsx

```jsx
function Botao(props) {
  return (
    <button>
      {props.texto}
    </button>
  );
}

export default Botao;
```

## 2️⃣ Importe no App

```javascript
import Botao from "./components/Botao";
```

## 3️⃣ Utilize várias vezes

```jsx
<Botao texto="Comprar" />

<Botao texto="Adicionar ao carrinho" />

<Botao texto="Ver detalhes" />
```

Resultado:

```javascript
[ Comprar ]

[ Adicionar ao carrinho ]

[ Ver detalhes ]
```

# 🧹 11. Desestruturação de Props

Existe uma forma mais limpa de escrever Props.

Em vez de:

```jsx
function Produto(props) {
  return (
    <div>

      <h2>
        {props.nome}
      </h2>

      <p>
        {props.preco}
      </p>

    </div>
  );
}
```

Podemos fazer:

```jsx
function Produto({ nome, preco }) {
  return (
    <div>

      <h2>
        {nome}
      </h2>

      <p>
        {preco}
      </p>

    </div>
  );
}
```

Chamamos isso de:

# 📦 Desestruturação

# 🧠 12. Entendendo a desestruturação

Quando temos:

```javascript
function Produto(props)
```

o objeto props poderia ser parecido com:

```javascript
{
  nome: "Mouse",
  preco: 150
}
```

Então:

```javascript
props.nome
```

é:

```
Mouse
```

E:

```javascript
props.preco
```

é:

```
150
```

Com desestruturação:

```javascript
function Produto({ nome, preco })
```

estamos dizendo:

> Pegue nome e preco diretamente das Props.

Agora podemos utilizar:

```javascript
{nome}
```

e:

```javascript
{preco}
```

# 🛠️ Mini tutorial 6 — Convertendo props para desestruturação

Imagine este componente:

```jsx
function Curso(props) {
  return (
    <div>

      <h2>
        {props.nome}
      </h2>

      <p>
        {props.professor}
      </p>

      <p>
        {props.duracao}
      </p>

    </div>
  );
}
```

De:

```javascript
function Curso(props)
```

Para:

```javascript
function Curso({ nome, professor, duracao })
```

## 2️⃣ Remova props.

Antes:

```javascript
{props.nome}
```

Depois:

```javascript
{nome}
```

Antes:

```javascript
{props.professor}
```

Depois:

```javascript
{professor}
```

## 3️⃣ Resultado

```jsx
function Curso({
  nome,
  professor,
  duracao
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
        Duração: {duracao}
      </p>

    </div>
  );
}

export default Curso;
```

Muito mais limpo. ✨

# 🎓 13. Exemplo completo — Catálogo de cursos

Vamos criar:

```
Curso.jsx
```

Código:

```jsx
function Curso({
  nome,
  professor,
  duracao,
  nivel,
  preco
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
        Duração: {duracao}
      </p>

      <p>
        Nível: {nivel}
      </p>

      <p>
        R$ {preco}
      </p>

      <button>
        Ver curso
      </button>

    </div>
  );
}

export default Curso;
```

# 🛠️ Mini tutorial 7 — Montando o catálogo

## 1️⃣ Importe Curso

No:

```
App.jsx
```

adicione:

```javascript
import Curso from "./components/Curso";
```

## 2️⃣ Adicione o primeiro curso

```jsx
<Curso
  nome="React para Iniciantes"
  professor="Mariana Silva"
  duracao="40 horas"
  nivel="Iniciante"
  preco={297}
/>
```

## 3️⃣ Adicione um segundo

```jsx
<Curso
  nome="Python do Zero"
  professor="Carlos Souza"
  duracao="50 horas"
  nivel="Iniciante"
  preco={347}
/>
```

## 4️⃣ Adicione um terceiro

```jsx
<Curso
  nome="JavaScript Moderno"
  professor="Pedro Alves"
  duracao="35 horas"
  nivel="Intermediário"
  preco={397}
/>
```

## ✅ Estrutura final

```
App
│
├── Curso
├── Curso
└── Curso
```

Mas cada curso recebe informações diferentes.

# 🔄 14. Fluxo de dados no React

É importante entender que neste exemplo:

```
App
↓
Props
↓
Curso
```

O App possui as informações.

O componente Curso recebe e mostra essas informações.

Podemos representar assim:

```
App
│
├── nome
├── professor
├── duracao
└── preco
        ↓
      Curso
```

# 📌 15. Props são somente leitura

Uma ideia importante:

> Um componente não deve alterar diretamente suas Props.

Se recebemos:

```javascript
function Produto({ nome }) {
```

não devemos tentar fazer:

```javascript
nome = "Outro produto";
```

A Prop foi recebida do componente pai.

Podemos pensar:

```
Pai
↓
envia dados
↓
Filho
↓
utiliza dados
```

Mais adiante aprenderemos a alterar informações usando:

# ⚡ Estado

# 🧱 16. Props ajudam a evitar repetição

Sem Props, poderíamos ter:

```javascript
CardMouse.jsx
CardTeclado.jsx
CardMonitor.jsx
CardNotebook.jsx
```

Com Props:

```
Produto.jsx
```

E:

```jsx
<Produto nome="Mouse" preco={100} />

<Produto nome="Teclado" preco={200} />

<Produto nome="Monitor" preco={800} />

<Produto nome="Notebook" preco={4000} />
```

Muito melhor. ✅

# 🚨 17. Erros comuns

## ❌ Erro 1 — Não receber Props

Você envia:

```jsx
<Produto nome="Mouse" />
```

Mas cria:

```jsx
function Produto() {
  return (
    <h2>
      {nome}
    </h2>
  );
}
```

O componente não sabe de onde nome veio.

✅ Utilize:

```javascript
function Produto({ nome }) {
```

## ❌ Erro 2 — Nome diferente

Você envia:

```jsx
<Produto nome="Mouse" />
```

Mas recebe:

```javascript
function Produto({ titulo }) {
```

titulo não existe.

O nome precisa corresponder à Prop enviada.

## ❌ Erro 3 — Esquecer chaves em números

Evite:

```jsx
<Produto preco="150" />
```

quando deseja trabalhar com o valor como número.

Prefira:

```jsx
<Produto preco={150} />
```

## ❌ Erro 4 — Escrever os dados diretamente no componente

Evite:

```jsx
function Produto() {
  return (
    <div>
      <h2>Mouse</h2>
      <p>R$ 150</p>
    </div>
  );
}
```

Se o objetivo é reutilizar, prefira:

```jsx
function Produto({ nome, preco }) {
  return (
    <div>
      <h2>{nome}</h2>
      <p>R$ {preco}</p>
    </div>
  );
}
```

# 🧠 Revisão rápida

## ❓ O que são Props?

Informações enviadas para um componente.

## ❓ Como enviar uma Prop?

```jsx
<Usuario nome="Ana" />
```

## ❓ Como receber utilizando props?

```jsx
function Usuario(props) {
  return (
    <h1>
      {props.nome}
    </h1>
  );
}
```

## ❓ Como receber utilizando desestruturação?

```jsx
function Usuario({ nome }) {
  return (
    <h1>
      {nome}
    </h1>
  );
}
```

## ❓ Podemos enviar números?

Sim. ✅

```jsx
<Produto preco={150} />
```

## ❓ Podemos enviar várias Props?

Sim. ✅

```jsx
<Produto
  nome="Mouse"
  preco={150}
  estoque={10}
/>
```

## ❓ Qual é o principal benefício?

Criar componentes:

```
♻️ reutilizáveis
📦 configuráveis
🧹 organizados
```

# 🧪 Exercício 1 — Card de funcionário

Crie um componente:

```
Funcionario.jsx
```

Ele deverá receber através de Props:

```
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

```
3 funcionários diferentes
```

utilizando o mesmo componente.

# 🧪 Exercício 2 — Card de filme

Crie:

```
Filme.jsx
```

Receba:

```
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

```
🎬 Título

🎭 Gênero

📅 Ano

⭐ Nota

⏱️ Duração
```

# 🚀 Exercício 3 — Prática maior: Catálogo de cursos

Crie uma aplicação chamada:

```
catalogo-cursos
```

O objetivo será criar uma página de cursos utilizando componentes reutilizáveis e Props.

## 📁 Estrutura esperada

```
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

```
Header.jsx
```

Ele deverá mostrar:

```
TECH ACADEMY

Aprenda tecnologia na prática
```

## 🎓 Curso

Crie:

```
Curso.jsx
```

Ele deverá receber:

```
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

```
Footer.jsx
```

Mostre:

```
© 2026 Tech Academy

Todos os direitos reservados.
```

## ✅ Resultado esperado

Sua aplicação deverá possuir uma estrutura semelhante a:

```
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

```
Curso
```

deve possuir informações diferentes enviadas através de:

# 📦 Props

# ✅ Checklist da aula

- Entendi o que são Props.

  Sei enviar informações para componentes.

  Sei receber Props utilizando props.

  Sei utilizar desestruturação.

  Sei enviar strings.

  Sei enviar números.

  Sei enviar variáveis.

  Entendi o fluxo Pai → Filho.

  Entendi que Props são somente leitura.

  Consigo reutilizar o mesmo componente com dados diferentes.

  Completei os três exercícios.

# 🎯 O que você precisa dominar antes da próxima aula

Você deve olhar para:

```jsx
<Produto
  nome="Mouse"
  preco={150}
/>
```

e entender que estamos enviando:

```
nome
↓
Mouse

preco
↓
150
```

para:

```
Produto
```

E dentro do componente:

```javascript
function Produto({ nome, preco })
```

estamos recebendo essas informações.

A lógica principal é:

```
COMPONENTE PAI
↓
PROPS
↓
COMPONENTE FILHO
```

# ⭐ Conclusão

Nesta aula aprendemos a transformar componentes estáticos em componentes realmente reutilizáveis. 🚀

Antes:

```jsx
<Produto />
<Produto />
<Produto />
```

Todos eram iguais.

Agora:

```jsx
<Produto
  nome="Mouse"
  preco={100}
/>

<Produto
  nome="Teclado"
  preco={250}
/>

<Produto
  nome="Monitor"
  preco={1200}
/>
```

Temos:

```javascript
MESMO COMPONENTE
+
DADOS DIFERENTES
=
INTERFACES DIFERENTES
```

Essa ideia é fundamental em React. ⚛️

Na próxima aula vamos trabalhar com:

# 🎨 Estilização no React

Vamos aprender a deixar nossos componentes visualmente organizados utilizando CSS, className, estilos e classes dinâmicas. 🚀
