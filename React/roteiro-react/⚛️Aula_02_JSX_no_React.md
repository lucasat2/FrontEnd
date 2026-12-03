# Aula 2

Status: Não iniciada

# ⚛️ Aula 2 — JSX no React

> [!abstract]
> 🎯 **Tema da aula:** aprendendo a escrever interfaces dentro do JavaScript utilizando JSX.

## 🎯 Objetivos da aula

Ao final desta aula, você deverá ser capaz de:

- ✅ entender o que é JSX;

- ✅ compreender por que React utiliza JSX;

- ✅ identificar as principais diferenças entre HTML e JSX;

- ✅ inserir JavaScript dentro da interface;

- ✅ utilizar variáveis dentro do JSX;

- ✅ realizar cálculos dentro da interface;

- ✅ utilizar expressões JavaScript;

- ✅ trabalhar com atributos;

- ✅ utilizar className;

- ✅ compreender fragments;

- ✅ construir uma interface dinâmica simples.

# 🔄 1. Relembrando a aula anterior

Na primeira aula aprendemos que React trabalha com:

```
Aplicação
↓
Componentes
↓
Pequenas partes da interface
```

Criamos componentes como:

```jsx
function Titulo() {
  return <h1>Minha aplicação</h1>;
}
```

Mas existe algo diferente nesse código. 👀

Observe:

```jsx
return <h1>Minha aplicação</h1>;
```

Estamos escrevendo algo parecido com HTML...

dentro de um arquivo JavaScript. 🤯

Isso é possível graças ao:

# ✨ JSX

# 🧠 2. O que é JSX?

JSX significa:

```
JavaScript XML
```

É uma sintaxe utilizada pelo React para facilitar a criação de interfaces. 🖥️

Com JSX podemos escrever:

```jsx
function App() {
  return (
    <h1>Olá, React!</h1>
  );
}
```

Mesmo parecendo HTML, isso está dentro de JavaScript. ⚙️

# 💡 3. Por que utilizar JSX?

Sem JSX, poderíamos criar elementos utilizando JavaScript.

Algo semelhante a:

```javascript
React.createElement(
  "h1",
  null,
  "Olá, React!"
);
```

Com JSX:

```jsx
<h1>Olá, React!</h1>
```

Muito mais simples. 😄

Podemos pensar assim:

```
JavaScript tradicional
↓
mais código

JSX
↓
interface mais legível
```

# ⚠️ 4. JSX parece HTML, mas não é HTML

Essa é uma diferença importante. 🚨

Observe:

```jsx
<h1>Minha página</h1>
```

Visualmente parece HTML.

Mas JSX possui algumas regras próprias. 📚

Por exemplo:

HTML:

```jsx
<div class="card">
```

JSX:

```jsx
<div className="card">
```

Por quê? 🤔

Porque:

```
class
```

já possui outro significado dentro do JavaScript.

Por isso React utiliza:

```
className
```

# 🏷️ 5. Primeira regra: className

❌ Errado em JSX:

```jsx
<div class="produto">
  Produto
</div>
```

✅ Correto:

```jsx
<div className="produto">
  Produto
</div>
```

Outro exemplo:

```jsx
<h1 className="titulo">
  Loja Tech
</h1>
```

# 🧱 6. Segunda regra: JSX precisa estar organizado dentro de um elemento

Observe:

```jsx
function App() {
  return (
    <h1>Minha loja</h1>
    <p>Produtos em promoção</p>
  );
}
```

❌ Esse código causará erro.

O componente está tentando retornar dois elementos separados.

Podemos resolver colocando tudo dentro de:

```jsx
<div>
```

Exemplo:

```jsx
function App() {
  return (
    <div>
      <h1>Minha loja</h1>
      <p>Produtos em promoção</p>
    </div>
  );
}
```

Agora temos um único elemento principal. ✅

# 🧩 7. Fragment

Nem sempre queremos criar uma div apenas para envolver elementos.

React permite utilizar:

```jsx
<>
</>
```

Chamamos isso de:

# 🧩 Fragment

Exemplo:

```jsx
function App() {
  return (
    <>
      <h1>Minha loja</h1>
      <p>Produtos em promoção</p>
    </>
  );
}
```

O Fragment organiza o JSX sem criar uma div extra na página. ✨

# ⚙️ 8. JavaScript dentro do JSX

Agora chegamos a uma das partes mais importantes. 🚀

Dentro do JSX podemos executar expressões JavaScript utilizando:

```json
{ }
```

As chaves significam:

> 💡 Execute JavaScript aqui.

Exemplo:

```jsx
function App() {
  const nome = "Ana";

  return (
    <h1>Olá, {nome}</h1>
  );
}
```

Resultado:

```
Olá, Ana
```

# 📦 9. Variáveis dentro do JSX

Podemos criar:

```javascript
const produto = "Notebook";
```

e utilizar:

```jsx
<h2>{produto}</h2>
```

Exemplo completo:

```jsx
function App() {
  const produto = "Notebook Gamer";
  const preco = 4500;

  return (
    <div>
      <h1>{produto}</h1>
      <p>R$ {preco}</p>
    </div>
  );
}
```

Resultado:

```
Notebook Gamer

R$ 4500
```

# 🧮 10. Realizando cálculos dentro do JSX

As chaves também podem executar cálculos. ➕➖✖️➗

Exemplo:

```javascript
const preco = 100;
```

Podemos fazer:

```jsx
<p>Preço com desconto: R$ {preco * 0.9}</p>
```

Resultado:

```
Preço com desconto: R$ 90
```

Outro exemplo:

```jsx
const quantidade = 3;
const preco = 50;

<p>Total: R$ {quantidade * preco}</p>
```

Resultado:

```
Total: R$ 150
```

# 🧠 11. Expressões dentro do JSX

Podemos executar diversas expressões. ⚡

Exemplo:

```jsx
const nome = "react";

<h1>{nome.toUpperCase()}</h1>
```

Resultado:

```
REACT
```

Também podemos fazer:

```jsx
const nome = "Mariana";

<p>Seu nome possui {nome.length} letras.</p>
```

Ou:

```jsx
const numero = 10;

<p>Dobro: {numero * 2}</p>
```

# 🚫 12. O que não podemos fazer diretamente nas chaves?

As chaves trabalham melhor com expressões.

✅ Podemos fazer:

```javascript
{preco * 0.9}
```

✅ Podemos fazer:

```javascript
{nome.toUpperCase()}
```

✅ Podemos fazer:

```javascript
{idade >= 18 ? "Maior de idade" : "Menor de idade"}
```

Mas não escrevemos diretamente algo como:

```javascript
{
  if (idade >= 18) {
    ...
  }
}
```

Mais adiante aprenderemos maneiras corretas de trabalhar com condições no React. 🔜

# ✍️ 13. Strings e variáveis

Podemos misturar texto comum e variáveis.

Exemplo:

```jsx
const nome = "Carlos";

<p>Olá, {nome}. Seja bem-vindo!</p>
```

Também podemos utilizar template strings antes do JSX:

```jsx
const nome = "Carlos";

const mensagem = `Olá, ${nome}!`;

return <p>{mensagem}</p>;
```

# 🛍️ 14. Criando um produto dinâmico

Vamos criar:

```jsx
function App() {
  const produto = "Teclado Mecânico";
  const preco = 300;
  const desconto = 0.1;

  return (
    <div>
      <h1>{produto}</h1>

      <p>
        Preço: R$ {preco}
      </p>

      <p>
        Desconto: {desconto * 100}%
      </p>

      <p>
        Preço final: R$ {preco - preco * desconto}
      </p>
    </div>
  );
}
```

Resultado:

```
Teclado Mecânico

Preço: R$ 300

Desconto: 10%

Preço final: R$ 270
```

# 📦 15. Podemos usar objetos

JavaScript normalmente organiza dados utilizando objetos.

Exemplo:

```javascript
const produto = {
  nome: "Mouse Gamer",
  preco: 180,
  marca: "TechPro"
};
```

Podemos acessar:

```jsx
<h2>{produto.nome}</h2>

<p>{produto.marca}</p>

<p>R$ {produto.preco}</p>
```

# 🧱 16. Exemplo com objeto completo

```jsx
function App() {

  const produto = {
    nome: "Monitor Ultrawide",
    marca: "Vision",
    preco: 1800,
    estoque: 7
  };

  return (
    <div>

      <h1>
        {produto.nome}
      </h1>

      <p>
        Marca: {produto.marca}
      </p>

      <p>
        Preço: R$ {produto.preco}
      </p>

      <p>
        Estoque: {produto.estoque}
      </p>

    </div>
  );
}

export default App;
```

Agora nossa interface está utilizando informações de um objeto JavaScript. 🔗

# 🖼️ 17. Atributos com JSX

Também podemos utilizar JavaScript dentro dos atributos.

Exemplo:

```javascript
const imagem = "https://site.com/imagem.jpg";
```

Depois:

```jsx
<img src={imagem} />
```

Observe:

```javascript
src={imagem}
```

Não escrevemos:

```javascript
src="imagem"
```

porque isso mostraria literalmente o texto:

```
imagem
```

# 🖼️ 18. Exemplo com imagem

```jsx
function App() {

  const nome = "Notebook Gamer";

  const imagem =
    "https://via.placeholder.com/300";

  return (
    <div>

      <h1>{nome}</h1>

      <img
        src={imagem}
        alt={nome}
      />

    </div>
  );
}
```

Podemos utilizar uma variável em:

```
src
```

e também:

```
alt
```

# 🏷️ 19. Atributos importantes no JSX

Alguns exemplos comuns:

```jsx
<img
  src={imagem}
  alt={nome}
/>
```

```jsx
<a href={link}>
  Acessar
</a>
```

```jsx
<div className="card">
```

```jsx
<input
  placeholder="Digite seu nome"
/>
```

# 🔒 20. Tags precisam ser fechadas

No HTML podemos encontrar:

```jsx
<img>
```

No JSX precisamos fechar:

```jsx
<img />
```

O mesmo acontece com:

```jsx
<input />
```

```jsx
<br />
```

```
hr />
```

Portanto:

```
JSX
↓
tags sem conteúdo precisam ser fechadas
```

# 💬 21. Comentários no JSX

No JavaScript:

```
// comentário
```

Dentro do JSX utilizamos:

```javascript
{/* comentário */}
```

Exemplo:

```jsx
function App() {
  return (
    <div>

      {/* Título principal */}

      <h1>Loja Tech</h1>

    </div>
  );
}
```

# 🚨 22. Erros comuns de iniciantes

## ❌ Erro 1

Usar:

```
class
```

em vez de:

```
className
```

## ❌ Erro 2

Não fechar uma tag:

```jsx
<img>
```

✅ Correto:

```jsx
<img />
```

## ❌ Erro 3

Retornar vários elementos sem elemento principal:

```jsx
return (
  <h1>Título</h1>
  <p>Texto</p>
);
```

✅ Correto:

```jsx
return (
  <>
    <h1>Título</h1>
    <p>Texto</p>
  </>
);
```

## ❌ Erro 4

Esquecer das chaves:

```jsx
const nome = "Ana";

<h1>nome</h1>
```

Resultado:

```
nome
```

✅ Correto:

```jsx
<h1>{nome}</h1>
```

Resultado:

```
Ana
```

# 💻 Prática guiada

# 🛒 Atividade — Card de produto

Vamos criar uma página de produto utilizando JSX.

## 📦 Dados do produto

```javascript
const produto = {
  nome: "Headset Gamer",
  marca: "SoundTech",
  preco: 350,
  desconto: 0.15,
  estoque: 12
};
```

# 1️⃣ Passo 1 — Exibir o nome

```jsx
<h1>{produto.nome}</h1>
```

# 2️⃣ Passo 2 — Mostrar marca

```jsx
<p>
  Marca: {produto.marca}
</p>
```

# 3️⃣ Passo 3 — Mostrar preço

```jsx
<p>
  Preço: R$ {produto.preco}
</p>
```

# 4️⃣ Passo 4 — Mostrar desconto

```jsx
<p>
  Desconto: {produto.desconto * 100}%
</p>
```

# 5️⃣ Passo 5 — Calcular preço final

Podemos calcular diretamente:

```jsx
<p>
  Preço final:
  R$ {produto.preco - produto.preco * produto.desconto}
</p>
```

# ✅ Resultado completo

```jsx
function App() {

  const produto = {
    nome: "Headset Gamer",
    marca: "SoundTech",
    preco: 350,
    desconto: 0.15,
    estoque: 12
  };

  return (
    <div className="produto">

      <h1>
        {produto.nome}
      </h1>

      <p>
        Marca: {produto.marca}
      </p>

      <p>
        Preço: R$ {produto.preco}
      </p>

      <p>
        Desconto: {produto.desconto * 100}%
      </p>

      <p>
        Preço final: R$
        {produto.preco - produto.preco * produto.desconto}
      </p>

      <p>
        Estoque disponível: {produto.estoque}
      </p>

    </div>
  );
}

export default App;
```

# 🧠 Observe

Temos dados JavaScript:

```javascript
const produto = {
  nome: "Headset Gamer",
  preco: 350
};
```

e interface JSX:

```jsx
<h1>{produto.nome}</h1>
```

O JSX conecta:

```
JavaScript
+
Interface
```

Essa é uma das características mais importantes do React. ⚛️

# 🧪 Exercício 1

Crie um card de curso.

Utilize:

```javascript
const curso = {
  nome: "React para Iniciantes",
  professor: "Carlos Silva",
  cargaHoraria: 40,
  preco: 297,
  vagas: 15
};
```

Mostre na página:

```
React para Iniciantes

Professor: Carlos Silva

Carga horária: 40 horas

Preço: R$ 297

Vagas disponíveis: 15
```

# 🎬 Exercício 2

Crie um card de filme.

Dados:

```javascript
const filme = {
  titulo: "Interestelar",
  diretor: "Christopher Nolan",
  ano: 2014,
  duracao: 169,
  nota: 9
};
```

A interface deverá mostrar:

```
Interestelar

Diretor: Christopher Nolan

Ano: 2014

Duração: 169 minutos

Nota: 9/10
```

# 👨‍💻 Exercício 3

Crie um perfil de funcionário.

Utilize:

```javascript
const funcionario = {
  nome: "Mariana Souza",
  cargo: "Desenvolvedora Front-end",
  salario: 5000,
  bonus: 0.1
};
```

Mostre:

```
Mariana Souza

Cargo:
Desenvolvedora Front-end

Salário:
R$ 5000

Bônus:
10%

Salário + bônus:
R$ 5500
```

O último valor deverá ser calculado dentro do JSX. 🧮

# 🚀 Desafio principal

## 🛍️ Card de loja virtual

Crie um produto utilizando:

```javascript
const produto = {
  nome: "Smartphone Pro X",
  marca: "NextPhone",
  preco: 3200,
  desconto: 0.2,
  estoque: 8,
  parcelas: 12
};
```

A página deverá mostrar:

```
Smartphone Pro X

NextPhone

Preço original:
R$ 3200

Desconto:
20%

Preço promocional:
R$ 2560

12x de R$ 213,33

8 unidades disponíveis
```

# 📌 Regra do desafio

Os valores:

```
Preço promocional
Valor da parcela
Percentual de desconto
```

não podem ser escritos manualmente.

Eles precisam ser calculados utilizando JavaScript. ⚙️

# 🔥 Desafio extra

Adicione:

```javascript
const vendido = 32;
```

Mostre:

```
32 unidades vendidas
```

Depois mostre:

```
Total vendido:
R$ ...
```

Calculando:

```
quantidade vendida × preço promocional
```

# 🧩 Exercício de interpretação

Observe:

```javascript
const nome = "Notebook";

const preco = 4000;

const desconto = 0.25;
```

O que será mostrado? 🤔

```jsx
<h1>{nome}</h1>

<p>
  R$ {preco - preco * desconto}
</p>
```

Resposta esperada:

```
Notebook

R$ 3000
```

# 🛠️ Exercício de correção

Encontre os erros:

```jsx
function App() {

  const nome = "React";

  return (

    <h1 class="titulo">
      nome
    </h1>

    <img src="imagem">

  );
}
```

1.  Uso de:

```
class
```

em vez de:

```
className
```

1.  A variável:

```
nome
```

não está entre chaves.

1.  Existem dois elementos principais.

2.  A tag:

```
img
```

não está fechada.

# ✅ Uma possível correção

```jsx
function App() {

  const nome = "React";

  const imagem =
    "https://via.placeholder.com/300";

  return (
    <>

      <h1 className="titulo">
        {nome}
      </h1>

      <img
        src={imagem}
        alt={nome}
      />

    </>
  );
}
```

# ✅ Checklist da aula

Marque conforme avançar. 📋

- Entendi o que é JSX.

  Entendi a relação entre JavaScript e JSX.

  Sei utilizar className.

  Sei utilizar {} dentro do JSX.

  Consegui mostrar uma variável na interface.

  Consegui fazer cálculos dentro do JSX.

  Sei utilizar objetos no JSX.

  Entendi como utilizar atributos com variáveis.

  Sei fechar corretamente tags como img e input.

  Entendi o que é Fragment.

  Concluí a prática guiada.

  Concluí os exercícios.

  Concluí o desafio.

# 🧠 Revisão rápida

## ❓ O que é JSX?

Uma sintaxe utilizada pelo React para criar interfaces dentro do JavaScript.

## ❓ Como executar JavaScript dentro do JSX?

Utilizando:

```json
{ }
```

Exemplo:

```jsx
<h1>{nome}</h1>
```

## ❓ Como utilizar classes?

```javascript
className="card"
```

## ❓ Como utilizar uma variável em um atributo?

```jsx
<img src={imagem} />
```

## ❓ Como retornar vários elementos?

Podemos utilizar:

```jsx
<>
  <h1>Título</h1>
  <p>Texto</p>
</>
```

## ❓ Como mostrar uma propriedade de um objeto?

```javascript
{produto.nome}
```

## ❓ Podemos realizar cálculos?

Sim. ✅

```javascript
{preco * quantidade}
```

# 🎯 O que você precisa dominar antes da próxima aula

Você deve conseguir observar:

```javascript
const nome = "Maria";
```

e entender que:

```jsx
<h1>{nome}</h1>
```

mostrará:

```
Maria
```

Também deve compreender esta lógica:

```
Dados JavaScript
↓
{ }
↓
JSX
↓
Interface
```

Esse conceito será utilizado praticamente durante todo o React. ⚛️

# 📝 Atividade para entregar

Crie uma aplicação chamada:

```
produto-react
```

Crie um objeto contendo:

```
nome
categoria
marca
preco
desconto
estoque
parcelas
```

A interface deverá apresentar:

- 🏷️ nome do produto;

- 📂 categoria;

- 🏢 marca;

- 💰 preço original;

- 📉 percentual de desconto;

- 🤑 preço final;

- 📦 quantidade disponível;

- 💳 valor das parcelas.

## 📌 Regras

Os valores de:

```
desconto
preço final
valor das parcelas
```

devem ser calculados.

Não escreva os resultados diretamente no HTML.

# ⭐ Conclusão

Nesta aula aprendemos que JSX permite misturar:

```
Interface
+
JavaScript
```

Podemos criar dados:

```javascript
const preco = 100;
```

e utilizá-los diretamente na interface:

```jsx
<p>R$ {preco}</p>
```

Também podemos transformar esses dados:

```jsx
<p>R$ {preco * 0.9}</p>
```

Essa capacidade torna nossas interfaces muito mais dinâmicas. 🚀

Na próxima aula vamos avançar para um dos conceitos mais importantes do React:

# 🧩 Componentes e Componentização

Vamos aprender a transformar interfaces em partes pequenas, organizadas e reutilizáveis. ⚛️🚀
