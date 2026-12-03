# Aula 13

Status: Não iniciada

# ⚛️ Aula 13 — Comunicação entre Componentes no React

> [!abstract]
> 🎯 **Tema da aula:** aprendendo a compartilhar dados e ações entre componentes diferentes.

## 🎯 Objetivos da aula

Ao final desta aula, você deverá ser capaz de:

- ✅ entender o fluxo de dados entre componentes;

- ✅ diferenciar componente pai e componente filho;

- ✅ enviar dados por Props;

- ✅ enviar funções por Props;

- ✅ permitir que um componente filho execute uma ação do pai;

- ✅ entender o conceito de elevação de estado;

- ✅ compartilhar o mesmo estado entre componentes;

- ✅ construir interfaces com componentes conectados.

# 🧠 1. O que significa comunicação entre componentes?

Até agora já criamos componentes como:

```
Header
Produto
Botao
Footer
```

Mas em aplicações reais, esses componentes precisam trocar informações.

Exemplo:

```
Produto
↓
botão "Adicionar"
↓
Carrinho aumenta
```

O problema é que:

```
Produto
```

e:

```
Carrinho
```

podem ser componentes diferentes.

Então precisamos fazer esses componentes trabalharem juntos.

# 🌳 2. Componente pai e componente filho

Observe:

```
App
│
├── Header
├── Produto
└── Carrinho
```

Nesse caso:

```
App
```

é o componente pai.

E:

```
Produto
Carrinho
```

são componentes filhos.

Podemos pensar:

```
PAI
↓
FILHOS
```

O componente pai pode enviar informações para os filhos usando:

# 📦 Props

# 📤 3. Dados descem por Props

Já vimos algo como:

```jsx
<Produto
  nome="Mouse"
  preco={150}
/>
```

O fluxo é:

```
App
↓
nome
preco
↓
Produto
```

Chamamos isso de:

```
dados descendo
```

# 🛠️ Mini tutorial 1 — Enviando dados do pai para o filho

## 1️⃣ Crie Produto.jsx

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

export default Produto;
```

## 2️⃣ No App.jsx

```jsx
import Produto from "./components/Produto";

function App() {
  return (
    <div>

      <Produto
        nome="Mouse Gamer"
        preco={150}
      />

    </div>
  );
}

export default App;
```

O App envia os dados.

O Produto recebe.

# 🔄 4. E quando o filho precisa provocar uma mudança no pai?

Agora imagine:

```
App
│
├── Produto
└── Carrinho
```

O estado:

```
carrinho
```

fica no App.

Mas o botão:

```
Adicionar ao carrinho
```

fica dentro de Produto.

Como o Produto altera algo que pertence ao App?

Resposta:

# 📤 Enviando uma função por Props

# 🛠️ Mini tutorial 2 — Filho executando função do pai

## 1️⃣ Crie o estado no App

```javascript
const [carrinho, setCarrinho] = useState(0);
```

## 2️⃣ Crie a função no App

```javascript
function adicionarCarrinho() {
  setCarrinho(carrinho + 1);
}
```

## 3️⃣ Envie a função para Produto

```jsx
<Produto
  nome="Mouse"
  adicionar={adicionarCarrinho}
/>
```

## 4️⃣ Receba no Produto

```jsx
function Produto({
  nome,
  adicionar
}) {
  return (
    <div>

      <h2>
        {nome}
      </h2>

      <button onClick={adicionar}>
        Adicionar ao carrinho
      </button>

    </div>
  );
}
```

Agora o botão que está no filho executa uma função criada no pai.

# 🧠 5. Fluxo completo

Podemos representar assim:

```
App
↓
cria estado carrinho
↓
cria função adicionarCarrinho
↓
envia função por Props
↓
Produto
↓
usuário clica
↓
função do App executa
↓
estado do App muda
```

Essa ideia é muito importante.

# 🛒 6. Compartilhando estado com outro componente

Se o estado:

```javascript
const [carrinho, setCarrinho] = useState(0);
```

está no App, podemos enviar o valor para outro componente.

Exemplo:

```jsx
<Carrinho quantidade={carrinho} />
```

No componente:

```jsx
function Carrinho({
  quantidade
}) {
  return (
    <p>
      🛒 Carrinho: {quantidade}
    </p>
  );
}
```

Agora:

```
Produto
↓
executa função
↓
App atualiza estado
↓
Carrinho recebe novo valor
```

# 🛠️ Mini tutorial 3 — Produto e Carrinho conectados

## App.jsx

```jsx
import { useState } from "react";
import Produto from "./components/Produto";
import Carrinho from "./components/Carrinho";

function App() {

  const [carrinho, setCarrinho] = useState(0);

  function adicionarCarrinho() {
    setCarrinho(carrinho + 1);
  }

  return (
    <div>

      <Carrinho
        quantidade={carrinho}
      />

      <Produto
        nome="Mouse Gamer"
        adicionar={adicionarCarrinho}
      />

    </div>
  );
}

export default App;
```

## Produto.jsx

```jsx
function Produto({
  nome,
  adicionar
}) {
  return (
    <div>

      <h2>
        {nome}
      </h2>

      <button onClick={adicionar}>
        Adicionar
      </button>

    </div>
  );
}

export default Produto;
```

## Carrinho.jsx

```jsx
function Carrinho({
  quantidade
}) {
  return (
    <h2>
      🛒 Carrinho: {quantidade}
    </h2>
  );
}

export default Carrinho;
```

# 🎯 7. Um único estado pode controlar vários componentes

Esse é um princípio importante.

Imagine:

```
App
│
├── Carrinho
├── Produto
├── Produto
└── Produto
```

O App pode controlar:

```
quantidade total
```

e todos os produtos podem usar a mesma função:

```
adicionarCarrinho
```

# 🛠️ Mini tutorial 4 — Vários produtos usando a mesma função

```jsx
<Produto
  nome="Mouse"
  adicionar={adicionarCarrinho}
/>

<Produto
  nome="Teclado"
  adicionar={adicionarCarrinho}
/>

<Produto
  nome="Monitor"
  adicionar={adicionarCarrinho}
/>
```

Todos executam:

```
adicionarCarrinho
```

e atualizam o mesmo estado.

# 🧠 8. O que é elevação de estado?

Imagine dois componentes:

```
Produto
Carrinho
```

Ambos precisam da mesma informação.

Em vez de colocar o estado dentro de um deles, colocamos no pai:

```
App
```

Isso se chama:

# ⬆️ Elevação de estado

Ou:

```
lifting state up
```

A ideia é:

```
estado compartilhado
↓
fica no ancestral comum
↓
filhos recebem por Props
```

# 🛠️ Mini tutorial 5 — Antes e depois da elevação

## ❌ Antes

```
Produto
└── estado carrinho
```

Problema:

```
Carrinho
```

não consegue acessar facilmente esse estado.

## ✅ Depois

```
App
└── estado carrinho
    ├── Produto
    └── Carrinho
```

Agora ambos recebem o que precisam.

# 📦 9. Enviando dados para uma função

Também podemos fazer o filho enviar uma informação de volta através da função.

Exemplo:

```javascript
function adicionarProduto(nome) {
  alert(`${nome} foi adicionado`);
}
```

No filho:

```jsx
<button
  onClick={() =>
    adicionar(nome)
  }
>
  Adicionar
</button>
```

# 🛠️ Mini tutorial 6 — Identificando qual produto foi clicado

## App.jsx

```javascript
function adicionarProduto(nome) {
  alert(
    `${nome} foi adicionado ao carrinho`
  );
}
```

Envie:

```jsx
<Produto
  nome="Mouse"
  adicionar={adicionarProduto}
/>
```

## Produto.jsx

```jsx
function Produto({
  nome,
  adicionar
}) {
  return (
    <div>

      <h2>
        {nome}
      </h2>

      <button
        onClick={() =>
          adicionar(nome)
        }
      >
        Adicionar
      </button>

    </div>
  );
}
```

Resultado:

```
Mouse foi adicionado ao carrinho
```

# 📚 10. Comunicação com listas

Podemos usar:

```javascript
map()
+
Props
+
funções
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

Renderização:

```jsx
{produtos.map((produto) => (
  <Produto
    key={produto.id}
    nome={produto.nome}
    adicionar={adicionarProduto}
  />
))}
```

Todos recebem a mesma função.

# 🛠️ Mini tutorial 7 — Removendo item através do filho

Imagine que o estado está no pai:

```javascript
const [produtos, setProdutos] = useState([
  {
    id: 1,
    nome: "Mouse"
  },
  {
    id: 2,
    nome: "Teclado"
  }
]);
```

No pai:

```javascript
function removerProduto(id) {

  setProdutos(
    produtos.filter(
      (produto) =>
        produto.id !== id
    )
  );

}
```

Envie:

```jsx
<Produto
  id={produto.id}
  nome={produto.nome}
  remover={removerProduto}
/>
```

No filho:

```jsx
<button
  onClick={() =>
    remover(id)
  }
>
  Remover
</button>
```

O filho não altera o estado diretamente.

Ele pede ao pai para fazer isso.

# 🧠 11. Uma regra importante

Normalmente:

```
quem possui o estado
↓
também possui a função que altera o estado
```

Exemplo:

```
App
↓
possui carrinho
↓
possui setCarrinho
↓
envia funções para filhos
```

Isso mantém o fluxo mais organizado.

# 🔄 12. Comunicação em uma direção

React normalmente trabalha com fluxo:

```
PAI
↓
FILHO
```

Os dados descem por Props.

Quando o filho precisa provocar algo no pai:

```
PAI
↓
envia função
↓
FILHO
↓
executa função
↓
PAI atualiza estado
```

Não é o filho alterando diretamente o pai.

Ele executa uma função recebida.

# 🛠️ Mini tutorial 8 — Botão separado do estado

Crie:

```javascript
Contador.jsx
Botao.jsx
```

No App:

```javascript
const [numero, setNumero] = useState(0);

function aumentar() {
  setNumero(numero + 1);
}
```

Use:

```jsx
<Contador numero={numero} />

<Botao acao={aumentar} />
```

## Contador.jsx

```jsx
function Contador({
  numero
}) {
  return (
    <h1>
      {numero}
    </h1>
  );
}
```

## Botao.jsx

```jsx
function Botao({
  acao
}) {
  return (
    <button onClick={acao}>
      Aumentar
    </button>
  );
}
```

Agora:

```
Botao
↓
executa função
↓
App altera estado
↓
Contador recebe novo valor
```

# 🧩 13. Exemplo com quantidade e total

Podemos ter:

```javascript
const [quantidade, setQuantidade] =
  useState(0);

const preco = 50;
```

Enviar:

```jsx
<Resumo
  quantidade={quantidade}
  total={quantidade * preco}
/>
```

E:

```jsx
<Produto
  adicionar={adicionar}
/>
```

Assim componentes diferentes utilizam o mesmo estado.

# 🚨 14. Erros comuns

## ❌ Criar o mesmo estado em vários lugares

Evite:

```
Produto
↓
carrinho

Carrinho
↓
carrinho
```

Você teria duas informações independentes.

Prefira:

```
App
↓
carrinho
├── Produto
└── Carrinho
```

## ❌ Executar a função ao enviar por Props

Errado:

```jsx
<Produto
  adicionar={adicionarCarrinho()}
/>
```

✅ Correto:

```jsx
<Produto
  adicionar={adicionarCarrinho}
/>
```

## ❌ Tentar alterar uma Prop

Evite:

```javascript
function Carrinho({
  quantidade
}) {

  quantidade++;

}
```

quantidade veio por Prop.

Quem deve alterar é o componente que possui o estado.

## ❌ Criar função duplicada em todos os filhos

Se a ação altera o mesmo estado, normalmente é melhor criar a função no pai e enviar por Props.

# 🧠 Revisão rápida

## ❓ Como o pai envia dados?

```jsx
<Produto
  nome="Mouse"
/>
```

## ❓ Como o pai envia uma função?

```jsx
<Produto
  adicionar={adicionar}
/>
```

## ❓ Como o filho executa?

```jsx
<button onClick={adicionar}>
  Adicionar
</button>
```

## ❓ Como enviar um valor para a função?

```jsx
<button
  onClick={() =>
    adicionar(nome)
  }
>
```

## ❓ O que é elevação de estado?

Mover o estado para um componente pai para que vários filhos possam utilizá-lo.

# 🧪 Exercício 1 — Contador compartilhado

Crie:

```
App
│
├── Display
└── Controles
```

O estado:

```
contador
```

deve ficar no App.

O componente:

```
Display
```

deve receber o valor por Prop.

O componente:

```
Controles
```

deve receber as funções:

```
aumentar
diminuir
zerar
```

O resultado deverá ser:

```
Contador: 5

[ - ]
[ Zerar ]
[ + ]
```

# 🧪 Exercício 2 — Lista de favoritos

Crie um componente:

```
Produto.jsx
```

Ele deve receber:

```
id
nome
favoritar
```

No App, crie:

```javascript
const [favoritos, setFavoritos] =
  useState([]);
```

Ao clicar em:

```
❤️ Favoritar
```

o componente deve executar uma função do App.

A função deve adicionar o nome do produto ao array.

Mostre em outro componente:

```
Favoritos.jsx
```

a lista:

```
❤️ Favoritos

Mouse
Teclado
```

# 🚀 Exercício 3 — Prática maior: Carrinho compartilhado

Crie uma aplicação chamada:

```
carrinho-compartilhado
```

A aplicação terá:

```
App
│
├── Header
├── ListaProdutos
│   └── Produto
└── ResumoCarrinho
```

## ⚡ Estado principal

No App.jsx, crie:

```javascript
const [carrinho, setCarrinho] =
  useState(0);
```

## ➕ Função adicionar

Crie:

```javascript
function adicionarCarrinho() {
  setCarrinho(carrinho + 1);
}
```

## 🧹 Função limpar

Crie:

```javascript
function limparCarrinho() {
  setCarrinho(0);
}
```

## 🛍️ Produtos

Crie um array:

```javascript
const produtos = [
  {
    id: 1,
    nome: "Mouse Gamer",
    preco: 150
  },
  {
    id: 2,
    nome: "Teclado Mecânico",
    preco: 300
  },
  {
    id: 3,
    nome: "Monitor",
    preco: 900
  }
];
```

## 🧩 Produto.jsx

O componente deve receber:

```
nome
preco
adicionar
```

Mostrar:

```
Mouse Gamer
R$ 150

[ Adicionar ao carrinho ]
```

Ao clicar, execute:

```
adicionar
```

## 📊 ResumoCarrinho.jsx

Receba:

```
quantidade
limpar
```

Mostre:

```
🛒 RESUMO

Itens no carrinho: 3

[ Limpar carrinho ]
```

## 🔗 Comunicação esperada

```
Produto
↓
executa adicionar
↓
App
↓
atualiza carrinho
↓
ResumoCarrinho
↓
mostra novo valor
```

## ✅ Resultado esperado

Inicialmente:

```
🛒 Carrinho: 0

Mouse Gamer
R$ 150
[ Adicionar ]

Teclado Mecânico
R$ 300
[ Adicionar ]

Monitor
R$ 900
[ Adicionar ]
```

Após três cliques:

```
🛒 Carrinho: 3
```

Ao clicar:

```
Limpar carrinho
```

volta para:

```
🛒 Carrinho: 0
```

# ✅ Checklist da aula

- Entendi componente pai e filho.

  Sei enviar dados por Props.

  Sei enviar funções por Props.

  Sei executar uma função recebida.

  Sei passar argumentos para uma função recebida.

  Entendi onde o estado deve ficar.

  Entendi elevação de estado.

  Sei compartilhar estado entre componentes.

  Sei conectar vários componentes ao mesmo estado.

  Completei os três exercícios.

# 🎯 O que você precisa dominar antes da próxima aula

Você deve entender este fluxo:

```
App
↓
possui estado
↓
envia valor para um filho
↓
envia função para outro filho
↓
filho executa função
↓
App atualiza estado
↓
todos recebem novo valor
```

Exemplo:

```jsx
<Produto
  adicionar={adicionarCarrinho}
/>

<Carrinho
  quantidade={carrinho}
/>
```

A ideia central é:

```
ESTADO NO PAI
↓
PROPS
↓
FILHOS CONECTADOS
```

# ⭐ Conclusão

Nesta aula nossos componentes deixaram de funcionar de forma isolada. 🔗⚛️

Agora conseguimos construir relações como:

```
Produto
↓
Adicionar
↓
Carrinho
```

```
Botão
↓
executa ação
↓
Painel atualiza
```

```
Componente filho
↓
função por Props
↓
estado do pai
↓
outros componentes
```

A combinação principal foi:

```
useState
+
Props
+
Funções
+
Elevação de estado
```

Na próxima aula vamos aprender a executar ações automaticamente quando algo acontece no componente:

# ⏱️ Aula 14 — useEffect

Vamos trabalhar com situações como:

```
Componente carregou
↓
executar ação
```

```
Estado mudou
↓
executar ação
```

e criar nosso primeiro cronômetro automático. ⚛️🚀
