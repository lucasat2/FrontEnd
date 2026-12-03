# Aula 6

Status: Não iniciada

# ⚛️ Aula 6 — Eventos no React

> [!abstract]
> 🎯 **Tema da aula:** aprendendo a fazer a interface responder às ações do usuário.

## 🎯 Objetivos da aula

Ao final desta aula, você deverá ser capaz de:

- ✅ entender o que são eventos;

- ✅ utilizar onClick;

- ✅ criar funções para responder a eventos;

- ✅ passar funções para elementos;

- ✅ utilizar eventos com botões;

- ✅ trabalhar com event;

- ✅ compreender a diferença entre passar e executar uma função;

- ✅ criar interações simples com o usuário.

# 🖱️ 1. O que são eventos?

Eventos são ações que acontecem na interface.

Exemplos:

```
🖱️ clicar em um botão
⌨️ digitar em um campo
🖱️ passar o mouse
📨 enviar um formulário
🎯 selecionar uma opção
```

O React permite detectar essas ações e executar código.

Exemplo:

```jsx
<button onClick={comprar}>
  Comprar
</button>
```

Quando o usuário clicar, a função:

```
comprar
```

será executada.

# ⚙️ 2. Criando um evento de clique

Vamos criar uma função simples.

```javascript
function comprar() {
  alert("Produto adicionado!");
}
```

Depois conectamos ao botão:

```jsx
<button onClick={comprar}>
  Comprar
</button>
```

A lógica é:

```
Clique
↓
onClick
↓
função
↓
ação
```

# 🛠️ Mini tutorial 1 — Seu primeiro onClick

## 1️⃣ Crie o componente

```jsx
function App() {

  function mostrarMensagem() {
    alert("Olá!");
  }

  return (
    <button onClick={mostrarMensagem}>
      Clique aqui
    </button>
  );
}
```

## 2️⃣ Execute a aplicação

Clique no botão.

Resultado:

```
Olá!
```

🎉 Seu primeiro evento está funcionando.

# ⚠️ 3. Passar uma função não é executar uma função

Observe:

```javascript
onClick={mostrarMensagem}
```

Estamos passando a função.

Agora veja:

```javascript
onClick={mostrarMensagem()}
```

Nesse caso estamos executando a função imediatamente.

Isso normalmente é um erro.

✅ Correto:

```javascript
onClick={mostrarMensagem}
```

❌ Evite:

```javascript
onClick={mostrarMensagem()}
```

# 🧠 4. Por que isso acontece?

Quando escrevemos:

```
mostrarMensagem
```

estamos entregando a função para o React.

Quando escrevemos:

```javascript
mostrarMensagem()
```

estamos dizendo:

> Execute agora.

Por isso o padrão é:

```
evento
↓
recebe a função
↓
função executa depois da ação
```

# 🛠️ Mini tutorial 2 — Criando várias ações

Vamos criar três botões.

```jsx
function App() {

  function comprar() {
    alert("Compra iniciada");
  }

  function favoritar() {
    alert("Produto favoritado");
  }

  function compartilhar() {
    alert("Link compartilhado");
  }

  return (
    <div>

      <button onClick={comprar}>
        Comprar
      </button>

      <button onClick={favoritar}>
        Favoritar
      </button>

      <button onClick={compartilhar}>
        Compartilhar
      </button>

    </div>
  );
}
```

Cada botão possui uma função diferente.

# 📦 5. Eventos dentro de componentes

Também podemos criar eventos dentro de componentes.

Exemplo:

```jsx
function Produto() {

  function comprar() {
    alert("Produto comprado!");
  }

  return (
    <div>

      <h2>
        Mouse Gamer
      </h2>

      <button onClick={comprar}>
        Comprar
      </button>

    </div>
  );
}
```

O evento pertence ao componente.

# 🛠️ Mini tutorial 3 — Evento em um componente

Crie:

```
Produto.jsx
```

Código:

```jsx
function Produto({
  nome,
  preco
}) {

  function mostrarDetalhes() {
    alert(`${nome} custa R$ ${preco}`);
  }

  return (
    <div>

      <h2>
        {nome}
      </h2>

      <p>
        R$ {preco}
      </p>

      <button onClick={mostrarDetalhes}>
        Ver detalhes
      </button>

    </div>
  );
}

export default Produto;
```

No App.jsx:

```jsx
<Produto
  nome="Teclado Mecânico"
  preco={300}
/>
```

Ao clicar:

```
Teclado Mecânico custa R$ 300
```

# 🧩 6. Funções anônimas em eventos

Também podemos escrever:

```jsx
<button
  onClick={() => {
    alert("Olá!");
  }}
>
  Clique
</button>
```

Essa função:

```javascript
() => {}
```

é uma arrow function.

Ela é útil quando queremos executar algo curto.

# 🛠️ Mini tutorial 4 — Usando arrow function

Podemos fazer:

```jsx
<button
  onClick={() => alert("Pedido enviado!")}
>
  Fazer pedido
</button>
```

É uma forma curta de criar uma ação.

Para ações maiores, normalmente é melhor criar uma função separada.

# 🎯 7. Passando valores para uma função

Imagine que queremos enviar um nome.

Temos:

```javascript
function mostrarProduto(nome) {
  alert(nome);
}
```

Não podemos fazer:

```javascript
onClick={mostrarProduto("Mouse")}
```

porque executaria imediatamente.

Utilizamos:

```javascript
onClick={() => mostrarProduto("Mouse")}
```

# 🛠️ Mini tutorial 5 — Enviando um valor no clique

```jsx
function App() {

  function mostrarProduto(nome) {
    alert(`Produto: ${nome}`);
  }

  return (
    <div>

      <button
        onClick={() => mostrarProduto("Mouse")}
      >
        Mostrar Mouse
      </button>

      <button
        onClick={() => mostrarProduto("Teclado")}
      >
        Mostrar Teclado
      </button>

    </div>
  );
}
```

Resultado:

```
Produto: Mouse
```

ou:

```
Produto: Teclado
```

# 🖱️ 8. Outros eventos

Além de:

```
onClick
```

existem vários outros eventos.

Exemplos:

```
onMouseEnter
onMouseLeave
onChange
onSubmit
onFocus
onBlur
```

Nesta aula vamos apenas conhecer alguns deles.

# 🛠️ Mini tutorial 6 — Evento de mouse

```jsx
function App() {

  function entrou() {
    console.log("Mouse entrou");
  }

  function saiu() {
    console.log("Mouse saiu");
  }

  return (
    <div
      onMouseEnter={entrou}
      onMouseLeave={saiu}
    >
      Passe o mouse aqui
    </div>
  );
}
```

Abra o console do navegador.

Quando o mouse entrar:

```
Mouse entrou
```

Quando sair:

```
Mouse saiu
```

# ⌨️ 9. O objeto event

Eventos também podem fornecer informações.

Exemplo:

```javascript
function mostrarEvento(event) {
  console.log(event);
}
```

Depois:

```jsx
<button onClick={mostrarEvento}>
  Clique
</button>
```

O parâmetro:

```
event
```

possui informações sobre o evento.

# 🛠️ Mini tutorial 7 — Descobrindo qual botão foi clicado

```jsx
function App() {

  function identificar(event) {
    console.log(event.target);
  }

  return (
    <button onClick={identificar}>
      Comprar
    </button>
  );
}
```

No console aparecerá o elemento clicado.

Podemos também fazer:

```javascript
console.log(event.target.innerText);
```

Resultado:

```
Comprar
```

# 📝 10. Eventos em inputs

Em campos de texto utilizamos muito:

```
onChange
```

Exemplo:

```jsx
<input
  onChange={(event) => {
    console.log(event.target.value);
  }}
/>
```

Toda vez que o usuário digitar, o valor será mostrado no console.

# 🛠️ Mini tutorial 8 — Capturando texto digitado

```jsx
function App() {

  function mostrarTexto(event) {
    console.log(event.target.value);
  }

  return (
    <input
      placeholder="Digite seu nome"
      onChange={mostrarTexto}
    />
  );
}
```

Digite:

```
Ana
```

No console aparecerá:

```
A
An
Ana
```

Mais adiante usaremos isso junto com:

# ⚡ useState

# 📨 11. Eventos em formulários

Um formulário pode utilizar:

```
onSubmit
```

Exemplo:

```jsx
function App() {

  function enviarFormulario(event) {
    event.preventDefault();

    alert("Formulário enviado!");
  }

  return (
    <form onSubmit={enviarFormulario}>

      <input
        placeholder="Seu nome"
      />

      <button type="submit">
        Enviar
      </button>

    </form>
  );
}
```

# 🧠 12. O que faz preventDefault?

Normalmente, ao enviar um formulário, o navegador tenta recarregar a página.

Com:

```javascript
event.preventDefault();
```

evitamos esse comportamento.

Assim podemos controlar o formulário com JavaScript.

# 🛠️ Mini tutorial 9 — Formulário sem recarregar a página

## 1️⃣ Crie a função

```javascript
function enviar(event) {
  event.preventDefault();
  alert("Cadastro realizado!");
}
```

## 2️⃣ Adicione no formulário

```jsx
<form onSubmit={enviar}>
```

## 3️⃣ Crie o botão

```jsx
<button type="submit">
  Cadastrar
</button>
```

Agora o clique envia o formulário sem recarregar a página.

# 📤 13. Passando funções por Props

Podemos também enviar uma função como Prop.

Exemplo:

```jsx
function Botao({
  texto,
  acao
}) {
  return (
    <button onClick={acao}>
      {texto}
    </button>
  );
}
```

No App:

```javascript
function comprar() {
  alert("Compra realizada!");
}
```

Depois:

```jsx
<Botao
  texto="Comprar"
  acao={comprar}
/>
```

Isso torna o componente muito mais reutilizável.

# 🛠️ Mini tutorial 10 — Botão reutilizável com evento

Crie:

```
Botao.jsx
```

Código:

```jsx
function Botao({
  texto,
  acao
}) {
  return (
    <button onClick={acao}>
      {texto}
    </button>
  );
}

export default Botao;
```

No App.jsx:

```jsx
function App() {

  function comprar() {
    alert("Comprando...");
  }

  function cancelar() {
    alert("Cancelado!");
  }

  return (
    <div>

      <Botao
        texto="Comprar"
        acao={comprar}
      />

      <Botao
        texto="Cancelar"
        acao={cancelar}
      />

    </div>
  );
}
```

Agora o mesmo botão pode executar ações diferentes. ♻️

# 🚨 14. Erros comuns

## ❌ Executar a função direto

Errado:

```javascript
onClick={comprar()}
```

✅ Correto:

```javascript
onClick={comprar}
```

## ❌ Passar argumento sem arrow function

Errado:

```javascript
onClick={mostrarProduto("Mouse")}
```

✅ Correto:

```javascript
onClick={() => mostrarProduto("Mouse")}
```

## ❌ Esquecer preventDefault

Se estiver trabalhando com formulário:

```javascript
function enviar(event) {
```

normalmente será necessário:

```javascript
event.preventDefault();
```

# 🧠 Revisão rápida

## ❓ Como detectar clique?

```javascript
onClick={funcao}
```

## ❓ Como passar um valor?

```javascript
onClick={() => funcao(valor)}
```

## ❓ Como capturar texto de input?

```javascript
event.target.value
```

## ❓ Como impedir recarregamento do formulário?

```javascript
event.preventDefault();
```

## ❓ Podemos passar uma função por Props?

Sim. ✅

```jsx
<Botao acao={comprar} />
```

# 🧪 Exercício 1 — Painel de ações

Crie uma aplicação com quatro botões:

```
🛒 Adicionar ao carrinho
❤️ Favoritar
📤 Compartilhar
ℹ️ Ver detalhes
```

Cada botão deve executar uma função diferente.

Exemplo de ações:

```
Produto adicionado ao carrinho!
Produto favoritado!
Link compartilhado!
Detalhes exibidos!
```

Use alert() ou console.log().

# 🧪 Exercício 2 — Card de produto interativo

Crie um componente:

```
Produto.jsx
```

Ele deve receber:

```
nome
preco
```

e exibir:

```
Nome do produto
Preço
Botão "Ver detalhes"
Botão "Comprar"
```

Ao clicar em:

```
Ver detalhes
```

mostre:

```
Produto: Mouse Gamer - R$ 150
```

Ao clicar em:

```
Comprar
```

mostre:

```
Compra iniciada!
```

Crie três produtos diferentes reutilizando o componente.

# 🚀 Exercício 3 — Prática maior: Painel de delivery

Crie uma aplicação chamada:

```
delivery-react
```

Ela deverá possuir:

```
Header
Produto
BotaoAcao
Footer
```

## 📁 Estrutura sugerida

```
src/
│
├── components/
│   ├── Header.jsx
│   ├── Produto.jsx
│   ├── BotaoAcao.jsx
│   └── Footer.jsx
│
├── App.jsx
└── main.jsx
```

## 🍔 Produto

O componente deve receber:

```
nome
descricao
preco
```

Exemplo:

```jsx
<Produto
  nome="Hambúrguer Especial"
  descricao="Pão, carne, queijo e molho especial"
  preco={29.90}
/>
```

## 🖱️ Botões

Cada produto deverá ter:

```
🛒 Adicionar ao carrinho
❤️ Favoritar
ℹ️ Ver ingredientes
```

Cada botão deve executar uma função.

## 💡 Exemplo

```javascript
function adicionarCarrinho() {
  alert("Produto adicionado ao carrinho!");
}
```

Outro:

```javascript
function favoritar() {
  alert("Produto favoritado!");
}
```

E:

```javascript
function verIngredientes() {
  alert("Pão, carne, queijo e molho especial");
}
```

## ♻️ BotaoAcao.jsx

Crie um componente reutilizável:

```jsx
function BotaoAcao({
  texto,
  acao
}) {
  return (
    <button onClick={acao}>
      {texto}
    </button>
  );
}

export default BotaoAcao;
```

Utilize dentro de Produto.jsx.

## ✅ Resultado esperado

Cada produto deve possuir:

```
Hambúrguer Especial

Pão, carne, queijo e molho especial

R$ 29,90

[ Adicionar ao carrinho ]
[ Favoritar ]
[ Ver ingredientes ]
```

Cada botão deve realizar uma ação diferente.

# ✅ Checklist da aula

- Entendi o que são eventos.

  Sei utilizar onClick.

  Sei criar funções para eventos.

  Entendi a diferença entre passar e executar uma função.

  Sei utilizar arrow function em eventos.

  Sei passar valores para funções.

  Conheci onChange.

  Conheci onSubmit.

  Sei utilizar event.target.

  Sei utilizar preventDefault().

  Sei passar funções através de Props.

  Completei os três exercícios.

# 🎯 O que você precisa dominar antes da próxima aula

Você deve conseguir entender:

```jsx
<button onClick={comprar}>
  Comprar
</button>
```

como:

```
Usuário clica
↓
onClick detecta
↓
comprar é executada
```

Também deve compreender:

```javascript
onClick={() => comprar("Mouse")}
```

como uma forma de passar valores para uma função.

# ⭐ Conclusão

Nesta aula nossos componentes começaram a responder ao usuário. 🚀

Agora eles já conseguem:

```
🧩 existir
📦 receber dados
🎨 ter estilo
🖱️ responder a ações
```

A próxima etapa é ainda mais importante:

# ⚡ Aula 7 — useState

Vamos aprender a fazer a interface mudar quando o usuário interagir.

Por exemplo:

```
Carrinho: 0
↓ clique
Carrinho: 1
↓ clique
Carrinho: 2
```

É aqui que o React começa a ficar realmente dinâmico. ⚛️
