# Aula 9

Status: Não iniciada

# ⚛️ Aula 9 — Renderização Condicional no React

> [!abstract]
> 🎯 **Tema da aula:** aprendendo a mostrar conteúdos diferentes de acordo com condições.

## 🎯 Objetivos da aula

Ao final desta aula, você deverá ser capaz de:

- ✅ entender o que é renderização condicional;

- ✅ utilizar if;

- ✅ utilizar operador ternário;

- ✅ utilizar &&;

- ✅ mostrar conteúdos diferentes de acordo com o estado;

- ✅ criar interfaces de login e status;

- ✅ combinar condições com useState;

- ✅ escolher a melhor forma de renderizar conteúdos diferentes.

# 🧠 1. O que é renderização condicional?

Renderização condicional significa:

> mostrar uma coisa ou outra dependendo de uma condição.

Exemplo:

```
Usuário não está logado
↓
Mostrar botão "Entrar"
```

Se o usuário estiver logado:

```
Usuário está logado
↓
Mostrar perfil e botão "Sair"
```

A interface muda com base em uma condição.

# 🔀 2. Condições no React

Podemos tomar decisões usando JavaScript.

Exemplo:

```javascript
const idade = 20;
```

Podemos perguntar:

```
idade >= 18
```

Resultado:

```javascript
true
```

No React podemos usar esse resultado para decidir o que mostrar.

# 🛠️ Mini tutorial 1 — Primeira condição

## 1️⃣ Crie uma variável

```javascript
const idade = 20;
```

## 2️⃣ Crie uma mensagem

```javascript
const mensagem =
  idade >= 18
    ? "Maior de idade"
    : "Menor de idade";
```

## 3️⃣ Mostre na interface

```jsx
function App() {

  const idade = 20;

  const mensagem =
    idade >= 18
      ? "Maior de idade"
      : "Menor de idade";

  return (
    <h1>
      {mensagem}
    </h1>
  );
}
```

Resultado:

```
Maior de idade
```

# 🧩 3. Utilizando if antes do return

Também podemos utilizar if.

Exemplo:

```jsx
function Status({ online }) {

  if (online) {
    return <p>🟢 Online</p>;
  }

  return <p>🔴 Offline</p>;
}
```

Nesse caso:

```
online = true
↓
🟢 Online
```

e:

```
online = false
↓
🔴 Offline
```

# 🛠️ Mini tutorial 2 — Componente de status

Crie:

```
Status.jsx
```

Código:

```jsx
function Status({ online }) {

  if (online) {
    return (
      <p>
        🟢 Usuário online
      </p>
    );
  }

  return (
    <p>
      🔴 Usuário offline
    </p>
  );
}

export default Status;
```

No App.jsx:

```jsx
<Status online={true} />
```

ou:

```jsx
<Status online={false} />
```

# 🔁 4. Operador ternário

O ternário é muito útil quando temos duas opções.

Estrutura:

```
condicao
  ? valorVerdadeiro
  : valorFalso
```

Exemplo:

```javascript
{logado
  ? "Sair"
  : "Entrar"}
```

Se:

```javascript
logado = true
```

mostra:

```
Sair
```

Se:

```javascript
logado = false
```

mostra:

```
Entrar
```

# 🛠️ Mini tutorial 3 — Botão de login

```jsx
import { useState } from "react";

function App() {

  const [logado, setLogado] = useState(false);

  return (
    <div>

      <h2>
        {logado
          ? "Bem-vindo!"
          : "Você está desconectado"}
      </h2>

      <button
        onClick={() =>
          setLogado(!logado)
        }
      >
        {logado
          ? "Sair"
          : "Entrar"}
      </button>

    </div>
  );
}
```

Temos:

```
Desconectado
↓ clique
Conectado
↓ clique
Desconectado
```

# 👁️ 5. Utilizando &&

Quando queremos apenas mostrar ou esconder um conteúdo, podemos utilizar:

```
condicao && elemento
```

Exemplo:

```jsx
{logado && (
  <p>
    Acesso liberado
  </p>
)}
```

Se:

```javascript
logado = true
```

o conteúdo aparece.

Se:

```javascript
logado = false
```

não aparece nada.

# 🛠️ Mini tutorial 4 — Mensagem de boas-vindas

```jsx
import { useState } from "react";

function App() {

  const [logado, setLogado] = useState(false);

  return (
    <div>

      <button
        onClick={() =>
          setLogado(!logado)
        }
      >
        Alterar login
      </button>

      {logado && (
        <p>
          🎉 Bem-vindo ao sistema!
        </p>
      )}

    </div>
  );
}
```

# 🧠 6. Quando usar if, ternário ou &&?

Uma forma simples de pensar:

```
if
↓
quando a lógica é maior
```

```
ternário
↓
quando existem duas opções
```

```
&&
↓
quando queremos apenas mostrar ou esconder algo
```

# 📦 7. Renderizando componentes diferentes

Podemos mostrar componentes inteiros dependendo da condição.

Exemplo:

```jsx
{logado
  ? <Painel />
  : <Login />
}
```

Isso permite trocar partes inteiras da interface.

# 🛠️ Mini tutorial 5 — Login ou painel

Crie:

```jsx
function Login() {
  return (
    <div>
      <h2>Faça login</h2>
      <button>Entrar</button>
    </div>
  );
}
```

Depois:

```jsx
function Painel() {
  return (
    <div>
      <h2>Meu painel</h2>
      <p>Bem-vindo ao sistema.</p>
    </div>
  );
}
```

No App:

```jsx
import { useState } from "react";

function App() {

  const [logado, setLogado] = useState(false);

  return (
    <div>

      {logado
        ? <Painel />
        : <Login />
      }

      <button
        onClick={() =>
          setLogado(!logado)
        }
      >
        Alterar acesso
      </button>

    </div>
  );
}
```

# 🧑‍💼 8. Condições usando valores além de booleanos

Não precisamos usar apenas:

```javascript
true
false
```

Podemos comparar strings.

Exemplo:

```javascript
const perfil = "admin";
```

Depois:

```jsx
{perfil === "admin" && (
  <button>
    Painel administrativo
  </button>
)}
```

# 🛠️ Mini tutorial 6 — Perfil de usuário

```jsx
function Usuario({ nome, perfil }) {
  return (
    <div>

      <h2>
        {nome}
      </h2>

      <p>
        Perfil: {perfil}
      </p>

      {perfil === "admin" && (
        <button>
          Acessar painel administrativo
        </button>
      )}

    </div>
  );
}
```

Uso:

```jsx
<Usuario
  nome="Ana"
  perfil="admin"
/>

<Usuario
  nome="Carlos"
  perfil="cliente"
/>
```

Só Ana verá o botão administrativo.

# 📦 9. Condições com números

Também podemos testar números.

Exemplo:

```javascript
const estoque = 5;
```

Podemos fazer:

```javascript
{estoque > 0
  ? "Produto disponível"
  : "Produto esgotado"}
```

# 🛠️ Mini tutorial 7 — Status de estoque

```jsx
function Produto({
  nome,
  estoque
}) {
  return (
    <div>

      <h2>
        {nome}
      </h2>

      <p>
        {estoque > 0
          ? `📦 ${estoque} unidades disponíveis`
          : "❌ Produto esgotado"}
      </p>

    </div>
  );
}
```

# 🚨 10. Condições múltiplas

Às vezes temos mais de duas situações.

Exemplo:

```
nota >= 9
↓
Excelente

nota >= 7
↓
Bom

nota >= 5
↓
Regular

abaixo de 5
↓
Ruim
```

Nesse caso pode ser mais claro usar if.

# 🛠️ Mini tutorial 8 — Classificação por nota

```jsx
function Avaliacao({ nota }) {

  let classificacao;

  if (nota >= 9) {
    classificacao = "Excelente";
  } else if (nota >= 7) {
    classificacao = "Bom";
  } else if (nota >= 5) {
    classificacao = "Regular";
  } else {
    classificacao = "Ruim";
  }

  return (
    <div>

      <p>
        Nota: {nota}
      </p>

      <p>
        {classificacao}
      </p>

    </div>
  );
}
```

# 🎯 11. Condições com estado

Um uso muito comum é:

```
estado
↓
condição
↓
interface
```

Exemplo:

```javascript
const [modoEdicao, setModoEdicao] =
  useState(false);
```

Podemos fazer:

```jsx
{modoEdicao
  ? <input />
  : <p>Nome do usuário</p>
}
```

# 🛠️ Mini tutorial 9 — Modo de edição

```jsx
import { useState } from "react";

function App() {

  const [editando, setEditando] =
    useState(false);

  return (
    <div>

      {editando
        ? (
          <input
            placeholder="Digite seu nome"
          />
        )
        : (
          <p>
            Ana Souza
          </p>
        )
      }

      <button
        onClick={() =>
          setEditando(!editando)
        }
      >
        {editando
          ? "Salvar"
          : "Editar"}
      </button>

    </div>
  );
}
```

# 🧱 12. Podemos combinar condições

Exemplo:

```jsx
{logado && perfil === "admin" && (
  <button>
    Área administrativa
  </button>
)}
```

Esse botão só aparece se:

```javascript
logado = true
E
perfil = admin
```

# 🛠️ Mini tutorial 10 — Acesso restrito

```jsx
function Painel({
  logado,
  perfil
}) {
  return (
    <div>

      {logado && (
        <p>
          Usuário autenticado
        </p>
      )}

      {logado && perfil === "admin" && (
        <button>
          Gerenciar usuários
        </button>
      )}

    </div>
  );
}
```

# 🚨 13. Erros comuns

## ❌ Ternário sem segunda opção

Ternário precisa de:

```
condição
?
verdadeiro
:
falso
```

Exemplo:

```javascript
{logado
  ? "Sair"
  : "Entrar"}
```

Se quiser apenas mostrar algo quando for verdadeiro, use:

```jsx
{logado && (
  <p>Bem-vindo</p>
)}
```

## ❌ Confundir = com ===

Evite:

```javascript
perfil = "admin"
```

quando quer comparar.

Use:

```javascript
perfil === "admin"
```

## ❌ Criar condições difíceis de ler

Evite ternários gigantes.

Quando a lógica crescer, prefira:

```
if
```

ou variáveis auxiliares.

# 🧠 Revisão rápida

## ❓ Como mostrar duas opções?

```javascript
{condicao
  ? "Opção A"
  : "Opção B"}
```

## ❓ Como mostrar algo apenas quando for true?

```jsx
{condicao && (
  <p>Conteúdo</p>
)}
```

## ❓ Quando usar if?

Quando a lógica possui várias condições ou precisa ficar mais legível.

## ❓ Podemos comparar strings?

Sim. ✅

```javascript
perfil === "admin"
```

## ❓ Podemos comparar números?

Sim. ✅

```
estoque > 0
```

# 🧪 Exercício 1 — Status de estoque

Crie um componente:

```
Produto.jsx
```

Ele deve receber:

```
nome
estoque
```

Se estoque for maior que 0, mostre:

```
✅ Produto disponível
```

e:

```
5 unidades disponíveis
```

Se for igual a 0, mostre:

```
❌ Produto esgotado
```

Crie pelo menos três produtos com estoques diferentes.

# 🧪 Exercício 2 — Painel de aluno

Crie um componente:

```
Aluno.jsx
```

Ele deve receber:

```
nome
nota
presenca
```

Regras:

```
nota >= 7 e presenca >= 75
↓
✅ Aprovado
```

Caso contrário:

```
❌ Reprovado
```

Mostre também uma mensagem extra quando a nota for maior ou igual a:

```
9
```

Mensagem:

```
🌟 Excelente desempenho!
```

# 🚀 Exercício 3 — Prática maior: Painel de login

Crie uma aplicação chamada:

```
painel-login
```

Ela deverá simular um sistema simples de autenticação.

## ⚡ Estado principal

Crie:

```javascript
const [logado, setLogado] = useState(false);
```

## 🚪 Estado desconectado

Quando:

```javascript
logado = false
```

mostrar:

```
🔒 Usuário desconectado

Faça login para acessar sua conta.

[ Entrar ]
```

## 👤 Estado conectado

Quando:

```javascript
logado = true
```

mostrar:

```
👋 Olá, Mariana!

Meu perfil
Configurações
Meus pedidos

[ Sair ]
```

## 🖱️ Botão entrar

Ao clicar:

```javascript
setLogado(true);
```

## 🚪 Botão sair

Ao clicar:

```javascript
setLogado(false);
```

## 🧩 Componentes sugeridos

```
App
│
├── Login
└── PainelUsuario
```

## 🔐 Desafio dentro da prática

Crie também:

```javascript
const perfil = "admin";
```

Se:

```javascript
perfil === "admin"
```

e o usuário estiver logado, mostre:

```
🛠️ Painel Administrativo
```

Caso contrário, esse item não deve aparecer.

## ✅ Resultado esperado

Desconectado:

```
🔒 Usuário desconectado

[ Entrar ]
```

Depois do clique:

```
👋 Olá, Mariana!

Meu perfil
Configurações
Meus pedidos
Painel Administrativo

[ Sair ]
```

# ✅ Checklist da aula

- Entendi renderização condicional.

  Sei utilizar if.

  Sei utilizar ternário.

  Sei utilizar &&.

  Sei comparar strings.

  Sei comparar números.

  Consigo mostrar componentes diferentes.

  Sei combinar condições com useState.

  Sei criar interfaces de login.

  Completei os três exercícios.

# 🎯 O que você precisa dominar antes da próxima aula

Você deve conseguir olhar para:

```jsx
{logado
  ? <Painel />
  : <Login />
}
```

e entender:

```
Se logado for true
↓
mostra Painel

Senão
↓
mostra Login
```

Também deve entender:

```jsx
{admin && (
  <button>
    Painel administrativo
  </button>
)}
```

como:

```
Se admin for true
↓
mostrar botão
```

# ⭐ Conclusão

Nesta aula aprendemos a fazer o React tomar decisões. 🧠⚛️

Agora nossa interface pode mudar de acordo com:

```
👤 usuário
📦 estoque
⭐ nota
🔐 login
⚙️ estado
```

A lógica central foi:

```
Condição
↓
React avalia
↓
escolhe o que renderizar
```

Na próxima aula vamos aprender a trabalhar com vários dados de uma vez:

# 📚 Aula 10 — Listas e map()

Vamos transformar arrays como:

```javascript
["Mouse", "Teclado", "Monitor"]
```

em vários elementos na tela automaticamente. 🚀
