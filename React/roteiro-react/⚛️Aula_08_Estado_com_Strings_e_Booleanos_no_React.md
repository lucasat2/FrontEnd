# ⚛️ Aula 8 — Estado com Strings e Booleanos no React

> 🎯 **Tema da aula:** aprendendo a controlar textos, visibilidade e estados de verdadeiro ou falso.

## 🎯 Objetivos da aula

Ao final desta aula, você deverá ser capaz de:

- ✅ criar estados com textos;

- ✅ criar estados booleanos;

- ✅ alternar entre true e false;

- ✅ mostrar e esconder elementos;

- ✅ alterar textos da interface;

- ✅ criar botões com estados diferentes;

- ✅ combinar eventos com useState;

- ✅ construir interfaces mais interativas.

# 🧠 1. Nem todo estado precisa ser número

Na aula anterior trabalhamos principalmente com:

```
0
1
2
3
```

Mas um estado também pode guardar:

```javascript
texto
true
false
```

Exemplo com texto:

```javascript
const [mensagem, setMensagem] = useState("Olá");
```

Exemplo com booleano:

```javascript
const [aberto, setAberto] = useState(false);
```

# ✍️ 2. Estado com texto

Podemos guardar uma string em um estado.

Exemplo:

```javascript
const [status, setStatus] = useState("Offline");
```

Depois alterar:

```javascript
setStatus("Online");
```

A interface também muda.

# 🛠️ Mini tutorial 1 — Alterando um texto

## 1️⃣ Importe useState

```javascript
import { useState } from "react";
```

## 2️⃣ Crie o estado

```javascript
const [mensagem, setMensagem] = useState(
  "Nenhuma ação realizada"
);
```

## 3️⃣ Mostre na tela

```jsx
<p>
  {mensagem}
</p>
```

## 4️⃣ Crie um botão

```jsx
<button
  onClick={() =>
    setMensagem("Produto adicionado!")
  }
>
  Adicionar
</button>
```

## ✅ Código completo

```jsx
import { useState } from "react";

function App() {

  const [mensagem, setMensagem] = useState(
    "Nenhuma ação realizada"
  );

  return (
    <div>

      <p>
        {mensagem}
      </p>

      <button
        onClick={() =>
          setMensagem("Produto adicionado!")
        }
      >
        Adicionar
      </button>

    </div>
  );
}

export default App;
```

Resultado:

```
Nenhuma ação realizada
↓ clique
Produto adicionado!
```

# 🔄 3. Podemos trocar entre vários textos

Exemplo:

```javascript
const [status, setStatus] = useState("Pendente");
```

Depois:

```javascript
setStatus("Aprovado");
```

ou:

```javascript
setStatus("Cancelado");
```

Isso é útil para:

```
📦 status de pedido
👤 status de usuário
🎫 status de ingresso
💬 mensagens
```

# 🛠️ Mini tutorial 2 — Status de pedido

```jsx
import { useState } from "react";

function App() {

  const [status, setStatus] = useState("Pendente");

  return (
    <div>

      <h2>
        Pedido: {status}
      </h2>

      <button
        onClick={() =>
          setStatus("Aprovado")
        }
      >
        Aprovar
      </button>

      <button
        onClick={() =>
          setStatus("Cancelado")
        }
      >
        Cancelar
      </button>

    </div>
  );
}
```

# ✅ 4. Estado booleano

Booleano é um valor que pode ser:

```javascript
true
```

ou:

```javascript
false
```

Exemplo:

```javascript
const [aberto, setAberto] = useState(false);
```

Podemos interpretar:

```
false
↓
fechado

true
↓
aberto
```

# 👁️ 5. Booleanos são muito usados para mostrar e esconder

Imagine:

```
Ver descrição
```

Estado inicial:

```javascript
const [mostrarDescricao, setMostrarDescricao] =
  useState(false);
```

Quando clicamos:

```javascript
setMostrarDescricao(true);
```

Podemos usar esse estado para controlar a interface.

# 🛠️ Mini tutorial 3 — Mostrar e esconder descrição

## 1️⃣ Crie o estado

```javascript
const [mostrarDescricao, setMostrarDescricao] =
  useState(false);
```

## 2️⃣ Crie o botão

```jsx
<button
  onClick={() =>
    setMostrarDescricao(true)
  }
>
  Ver descrição
</button>
```

## 3️⃣ Mostre a descrição

```jsx
{mostrarDescricao && (
  <p>
    Notebook com 16GB de RAM e SSD.
  </p>
)}
```

Agora a descrição aparece quando o valor for:

```javascript
true
```

# 🔁 6. Alternando entre true e false

Em vez de apenas ativar:

```javascript
setMostrarDescricao(true);
```

podemos alternar:

```javascript
setMostrarDescricao(!mostrarDescricao);
```

Se estiver:

```javascript
false
```

vira:

```javascript
true
```

Se estiver:

```javascript
true
```

vira:

```javascript
false
```

# 🛠️ Mini tutorial 4 — Botão alternável

```jsx
import { useState } from "react";

function App() {

  const [aberto, setAberto] = useState(false);

  return (
    <div>

      <button
        onClick={() =>
          setAberto(!aberto)
        }
      >
        Alternar descrição
      </button>

      {aberto && (
        <p>
          Esta descrição pode ser mostrada ou escondida.
        </p>
      )}

    </div>
  );
}
```

# 🧠 7. Entendendo o operador !

O símbolo:

```
!
```

significa:

```
negação
```

Se temos:

```javascript
true
```

então:

```javascript
!true
```

vira:

```javascript
false
```

Se temos:

```javascript
false
```

então:

```javascript
!false
```

vira:

```javascript
true
```

Por isso:

```javascript
setAberto(!aberto);
```

é muito usado em interfaces.

# ❤️ 8. Favoritar produto

Outro uso comum:

```
♡ Favoritar
↓
♥ Favoritado
```

Podemos criar:

```javascript
const [favorito, setFavorito] = useState(false);
```

Depois:

```javascript
setFavorito(!favorito);
```

# 🛠️ Mini tutorial 5 — Botão de favorito

```jsx
import { useState } from "react";

function Produto() {

  const [favorito, setFavorito] = useState(false);

  return (
    <div>

      <h2>
        Notebook Gamer
      </h2>

      <button
        onClick={() =>
          setFavorito(!favorito)
        }
      >
        {favorito
          ? "♥ Favoritado"
          : "♡ Favoritar"}
      </button>

    </div>
  );
}
```

A interface muda com base no valor do estado.

# 🔀 9. Texto baseado em estado

No exemplo anterior usamos:

```javascript
{favorito
  ? "♥ Favoritado"
  : "♡ Favoritar"}
```

Isso significa:

```
Se favorito for true
↓
♥ Favoritado

Senão
↓
♡ Favoritar
```

Esse operador se chama:

# 🔀 Operador ternário

# 🧠 10. Estrutura do ternário

A estrutura é:

```
condicao ? valorSeVerdadeiro : valorSeFalso
```

Exemplo:

```
logado
  ? "Sair"
  : "Entrar"
```

Outro:

```
estoque > 0
  ? "Disponível"
  : "Sem estoque"
```

# 🛠️ Mini tutorial 6 — Status online

```jsx
import { useState } from "react";

function App() {

  const [online, setOnline] = useState(false);

  return (
    <div>

      <h2>
        {online
          ? "🟢 Online"
          : "🔴 Offline"}
      </h2>

      <button
        onClick={() =>
          setOnline(!online)
        }
      >
        Alterar status
      </button>

    </div>
  );
}
```

# 👁️ 11. Mostrando elementos com &&

Outra forma importante é:

```
condicao && elemento
```

Exemplo:

```jsx
{aberto && (
  <p>
    Conteúdo visível
  </p>
)}
```

Se:

```javascript
aberto = true
```

o conteúdo aparece.

Se:

```javascript
aberto = false
```

não aparece.

# 🛠️ Mini tutorial 7 — Mostrar especificações

```jsx
import { useState } from "react";

function Produto() {

  const [mostrar, setMostrar] = useState(false);

  return (
    <div>

      <h2>
        Smartphone Pro
      </h2>

      <button
        onClick={() =>
          setMostrar(!mostrar)
        }
      >
        {mostrar
          ? "Ocultar especificações"
          : "Mostrar especificações"}
      </button>

      {mostrar && (
        <div>

          <p>
            Memória: 256GB
          </p>

          <p>
            RAM: 8GB
          </p>

          <p>
            Câmera: 50MP
          </p>

        </div>
      )}

    </div>
  );
}
```

Aqui temos dois usos do mesmo estado:

```
muda o texto do botão
+
mostra ou esconde conteúdo
```

# 🔐 12. Exemplo de senha

Booleanos também podem controlar:

```
mostrar senha
```

Estado:

```javascript
const [mostrarSenha, setMostrarSenha] =
  useState(false);
```

Podemos utilizar:

```javascript
type={mostrarSenha ? "text" : "password"}
```

# 🛠️ Mini tutorial 8 — Mostrar senha

```jsx
import { useState } from "react";

function App() {

  const [mostrarSenha, setMostrarSenha] =
    useState(false);

  return (
    <div>

      <input
        type={
          mostrarSenha
            ? "text"
            : "password"
        }
        value="123456"
        readOnly
      />

      <button
        onClick={() =>
          setMostrarSenha(!mostrarSenha)
        }
      >
        {mostrarSenha
          ? "Ocultar senha"
          : "Mostrar senha"}
      </button>

    </div>
  );
}
```

# 📦 13. Combinando Props e estado

Podemos receber dados por Props:

```javascript
function Produto({
  nome,
  preco,
  descricao
})
```

e criar um estado interno:

```javascript
const [favorito, setFavorito] = useState(false);
```

Isso significa:

```
Props
↓
dados recebidos

Estado
↓
dados que mudam
```

Essa diferença é muito importante.

# 🛠️ Mini tutorial 9 — Produto completo

```jsx
import { useState } from "react";

function Produto({
  nome,
  preco,
  descricao
}) {

  const [favorito, setFavorito] = useState(false);

  const [mostrarDescricao, setMostrarDescricao] =
    useState(false);

  return (
    <div>

      <h2>
        {nome}
      </h2>

      <p>
        R$ {preco}
      </p>

      <button
        onClick={() =>
          setFavorito(!favorito)
        }
      >
        {favorito
          ? "♥ Favoritado"
          : "♡ Favoritar"}
      </button>

      <button
        onClick={() =>
          setMostrarDescricao(
            !mostrarDescricao
          )
        }
      >
        {mostrarDescricao
          ? "Ocultar descrição"
          : "Ver descrição"}
      </button>

      {mostrarDescricao && (
        <p>
          {descricao}
        </p>
      )}

    </div>
  );
}

export default Produto;
```

Agora o componente possui duas interações independentes.

# 🚨 14. Erros comuns

## ❌ Comparar sem necessidade

Evite:

```javascript
if (favorito === true)
```

quando pode usar:

```javascript
if (favorito)
```

## ❌ Esquecer de alternar

Se escrever:

```javascript
setFavorito(true);
```

o favorito será ativado, mas não poderá voltar para false.

Para alternar:

```javascript
setFavorito(!favorito);
```

## ❌ Misturar Props com estado

Props:

```
dados recebidos
```

Estado:

```
dados que podem mudar
```

Exemplo:

```
nome
```

pode vir por Prop.

Já:

```
favorito
```

pode ser estado.

# 🧠 Revisão rápida

## ❓ Como criar estado booleano?

```javascript
const [aberto, setAberto] = useState(false);
```

## ❓ Como alternar?

```javascript
setAberto(!aberto);
```

## ❓ Como mostrar algo apenas se for true?

```jsx
{aberto && (
  <p>Conteúdo</p>
)}
```

## ❓ Como mudar um texto?

```javascript
{aberto
  ? "Fechar"
  : "Abrir"}
```

## ❓ Como criar estado com string?

```javascript
const [status, setStatus] = useState("Pendente");
```

# 🧪 Exercício 1 — Botão de presença

Crie uma aplicação com:

```
Status: Ausente
```

e um botão:

```
Marcar presença
```

Ao clicar:

```
Status: Presente
```

O texto do botão deve mudar para:

```
Remover presença
```

Ao clicar novamente, deve voltar ao estado inicial.

Utilize:

```javascript
true
false
```

para controlar a presença.

# 🧪 Exercício 2 — Card de curso expansível

Crie um componente:

```
Curso.jsx
```

Ele deve receber:

```
nome
professor
descricao
```

Mostre inicialmente:

```
Nome do curso
Professor
[ Ver descrição ]
```

Quando clicar:

```
Nome do curso
Professor
Descrição do curso
[ Ocultar descrição ]
```

Crie três cursos diferentes reutilizando o mesmo componente.

# 🚀 Exercício 3 — Prática maior: Produto interativo

Crie uma aplicação chamada:

```
produto-interativo
```

Ela deverá mostrar um produto com:

```
Nome
Preço
Descrição
Especificações
Favorito
```

## 📦 Props do produto

O componente deve receber:

```
nome
preco
descricao
especificacoes
```

Exemplo:

```jsx
<Produto
  nome="Notebook Gamer"
  preco={4500}
  descricao="Notebook voltado para jogos e desenvolvimento."
  especificacoes="16GB RAM, SSD 1TB, RTX 4060"
/>
```

## ⚡ Estados obrigatórios

Crie:

```
favorito
```

e:

```
mostrarDetalhes
```

Ambos devem iniciar como:

```javascript
false
```

## ❤️ Favorito

Botão inicial:

```
♡ Favoritar
```

Depois do clique:

```
♥ Favoritado
```

Clique novamente para desfavoritar.

## 👁️ Detalhes

Botão inicial:

```
Ver detalhes
```

Ao clicar, mostrar:

```
Descrição
Especificações
```

O botão muda para:

```
Ocultar detalhes
```

## ✅ Resultado esperado

```
Notebook Gamer

R$ 4500

[ ♡ Favoritar ]

[ Ver detalhes ]
```

Depois da interação:

```
Notebook Gamer

R$ 4500

[ ♥ Favoritado ]

[ Ocultar detalhes ]

Notebook voltado para jogos e desenvolvimento.

16GB RAM, SSD 1TB, RTX 4060
```

# ✅ Checklist da aula

- Sei criar estado com texto.

  Sei criar estado booleano.

  Entendi true e false.

  Sei alternar estado com !.

  Sei mudar textos com ternário.

  Sei mostrar elementos com &&.

  Consigo mostrar e esconder conteúdo.

  Consigo criar botões com dois estados.

  Sei combinar Props com estado.

  Completei os três exercícios.

# 🎯 O que você precisa dominar antes da próxima aula

Você deve entender:

```javascript
const [aberto, setAberto] = useState(false);
```

como:

```
aberto
↓
estado atual

setAberto
↓
altera o estado

false
↓
estado inicial
```

E também:

```javascript
setAberto(!aberto);
```

como:

```
false
↓
true
↓
false
↓
true
```

# ⭐ Conclusão

Nesta aula aprendemos a criar interfaces que mudam entre estados diferentes. 🚀

Agora conseguimos fazer:

```
♡ Favoritar
↓
♥ Favoritado
```

```
Ver detalhes
↓
Ocultar detalhes
```

```
Offline
↓
Online
```

A lógica central foi:

```
Estado booleano
↓
true ou false
↓
interface muda
```

Na próxima aula vamos aprofundar essa ideia com:

# 🔀 Aula 9 — Renderização Condicional

Vamos aprender a mostrar interfaces completamente diferentes de acordo com condições, como:

```
Usuário desconectado
↓
Entrar
```

e:

```
Usuário conectado
↓
Perfil
Configurações
Sair
```

⚛️🚀
