> [!abstract]
> 🎯 **Tema da aula:** aprendendo a reutilizar lógica, organizar melhor o projeto e criar seus próprios Hooks.

## 🎯 Objetivos da aula

> [!abstract]
> Ao final desta aula, você deverá ser capaz de:

- ✅ entender o que é um Custom Hook;

- ✅ identificar lógicas que podem ser reutilizadas;

- ✅ criar um Hook personalizado;

- ✅ utilizar useState dentro de um Custom Hook;

- ✅ retornar valores e funções de um Hook;

- ✅ organizar melhor as pastas do projeto;

- ✅ separar componentes, páginas, Hooks e serviços;

- ✅ entender responsabilidade de cada arquivo;

- ✅ aplicar boas práticas básicas de organização.

# 🧠 1. O problema: repetir lógica

Imagine que temos dois componentes diferentes que precisam de um contador.

Exemplo:

```javascript
const [contador, setContador] = useState(0);

function aumentar() {
  setContador(contador + 1);
}

function diminuir() {
  setContador(contador - 1);
}
```

Agora imagine repetir isso em:

```javascript
Carrinho.jsx
Quantidade.jsx
Pontuacao.jsx
Painel.jsx
```

O código começa a se repetir.

Em React podemos reutilizar não apenas componentes.

Também podemos reutilizar:

# 🧠 Lógica

Para isso criamos:

# 🪝 Custom Hooks

# 🪝 2. O que é um Custom Hook?

> [!info]
> Um Custom Hook é uma função criada por nós que utiliza Hooks do React.

Exemplo:

```javascript
function useContador() {
}
```

Ele pode conter:

```
useState
useEffect
funções
regras
```

Depois podemos utilizar essa lógica em diferentes componentes.

# 📌 3. Regra de nome

Custom Hooks começam com:

```
use
```

Exemplos:

```
useContador
useFavorito
useCarrinho
useFormulario
useBusca
```

Essa convenção é importante porque indica ao React e aos desenvolvedores que aquela função trabalha com Hooks.

# 🛠️ Mini tutorial 1 — Criando seu primeiro Custom Hook

## 1️⃣ Crie uma pasta

Dentro de:

```
src/
```

crie:

```
hooks/
```

## 2️⃣ Crie o arquivo

```
useContador.js
```

## 3️⃣ Importe useState

```javascript
import { useState } from "react";
```

## 4️⃣ Crie o Hook

```javascript
function useContador() {

  const [contador, setContador] =
    useState(0);

  return {
    contador
  };
}

export default useContador;
```

Agora temos nossa primeira lógica reutilizável.

# 📦 4. Retornando valores

O Hook pode devolver informações.

Exemplo:

```javascript
return {
  contador
};
```

Depois, em um componente:

```javascript
const { contador } = useContador();
```

Agora o componente consegue utilizar o valor.

# 🛠️ Mini tutorial 2 — Utilizando o Hook

No App.jsx:

```jsx
import useContador from "./hooks/useContador";

function App() {

  const { contador } = useContador();

  return (
    <h1>
      {contador}
    </h1>
  );
}

export default App;
```

Resultado inicial:

```
0
```

# ⚙️ 5. Retornando funções

Um Custom Hook pode retornar também funções.

Exemplo:

```javascript
function aumentar() {
  setContador(contador + 1);
}
```

Depois:

```javascript
return {
  contador,
  aumentar
};
```

# 🛠️ Mini tutorial 3 — Contador completo

Edite:

```
useContador.js
```

para:

```javascript
import { useState } from "react";

function useContador() {

  const [contador, setContador] =
    useState(0);

  function aumentar() {
    setContador(
      (anterior) => anterior + 1
    );
  }

  function diminuir() {
    setContador(
      (anterior) => anterior - 1
    );
  }

  function zerar() {
    setContador(0);
  }

  return {
    contador,
    aumentar,
    diminuir,
    zerar
  };
}

export default useContador;
```

No componente:

```javascript
const {
  contador,
  aumentar,
  diminuir,
  zerar
} = useContador();
```

Uso:

```jsx
<h1>
  {contador}
</h1>

<button onClick={diminuir}>
  -
</button>

<button onClick={zerar}>
  Zerar
</button>

<button onClick={aumentar}>
  +
</button>
```

# 🧠 6. O que aconteceu?

Antes:

```
Componente
↓
estado
↓
funções
↓
interface
```

Agora:

```
Custom Hook
↓
estado + lógica
↓
Componente
↓
interface
```

O componente fica mais focado em:

```
mostrar a interface
```

E o Hook fica responsável por:

```
controlar a lógica
```

# ♻️ 7. Reutilizando o Hook

Podemos usar:

```javascript
useContador()
```

em mais de um componente.

Exemplo:

```javascript
ContadorLikes.jsx

ContadorProdutos.jsx

ContadorPontos.jsx
```

Cada um pode usar a mesma lógica.

# 🛠️ Mini tutorial 4 — Dois contadores independentes

```jsx
function Curtidas() {

  const {
    contador,
    aumentar
  } = useContador();

  return (
    <button onClick={aumentar}>
      ❤️ {contador}
    </button>
  );
}
```

Outro componente:

```jsx
function Pontuacao() {

  const {
    contador,
    aumentar
  } = useContador();

  return (
    <button onClick={aumentar}>
      ⭐ {contador}
    </button>
  );
}
```

Cada uso do Hook possui seu próprio estado.

# ❤️ 8. Criando um Hook de favorito

Também podemos extrair lógica booleana.

Exemplo:

```javascript
const [favorito, setFavorito] =
  useState(false);

function alternarFavorito() {
  setFavorito(!favorito);
}
```

Podemos transformar em:

```
useFavorito
```

# 🛠️ Mini tutorial 5 — useFavorito

Crie:

```
hooks/useFavorito.js
```

Código:

```javascript
import { useState } from "react";

function useFavorito() {

  const [favorito, setFavorito] =
    useState(false);

  function alternarFavorito() {
    setFavorito(
      (anterior) => !anterior
    );
  }

  return {
    favorito,
    alternarFavorito
  };
}

export default useFavorito;
```

Uso:

```javascript
const {
  favorito,
  alternarFavorito
} = useFavorito();
```

Na interface:

```jsx
<button onClick={alternarFavorito}>
  {favorito
    ? "♥ Favoritado"
    : "♡ Favoritar"}
</button>
```

# 🎯 9. Quando criar um Custom Hook?

Custom Hooks fazem sentido quando existe uma lógica que:

```
é reutilizável
ou
deixa o componente grande
ou
possui várias regras
```

Exemplos:

```
🛒 carrinho
❤️ favoritos
🔎 busca
📝 formulários
🌐 requisições
⏱️ timers
```

Não precisamos criar um Hook para cada linha de código.

O objetivo é melhorar:

```
organização
+
reutilização
+
clareza
```

# 📁 10. Organização de pastas

Conforme a aplicação cresce, podemos organizar melhor o projeto.

Uma estrutura simples:

```
src/
│
├── components/
│
├── pages/
│
├── hooks/
│
├── services/
│
├── App.jsx
└── main.jsx
```

Cada pasta possui uma responsabilidade.

# 🧩 11. Pasta components

Utilizada para partes reutilizáveis da interface.

Exemplo:

```
components/
│
├── Button.jsx
├── Card.jsx
├── Header.jsx
├── Input.jsx
└── Footer.jsx
```

Pergunta:

> [!question]
> Esse elemento pode ser reutilizado em várias partes da aplicação?

Se sim, ele pode ser um bom candidato para components.

# 📄 12. Pasta pages

Utilizada para telas ou páginas completas.

Exemplo:

```
pages/
│
├── Home.jsx
├── Produtos.jsx
├── Contato.jsx
└── Perfil.jsx
```

Esses componentes normalmente estão associados a rotas.

# 🪝 13. Pasta hooks

Utilizada para lógica reutilizável.

Exemplo:

```
hooks/
│
├── useContador.js
├── useFavorito.js
└── useBusca.js
```

# 🌐 14. Pasta services

Podemos utilizar:

```
services/
```

para códigos relacionados a serviços externos.

Por exemplo:

```
services/
└── api.js
```

Em vez de deixar várias URLs espalhadas pelos componentes.

# 🛠️ Mini tutorial 6 — Separando uma chamada de API

Crie:

```
services/api.js
```

Código:

```javascript
export async function buscarUsuario(id) {

  const resposta = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );

  if (!resposta.ok) {
    throw new Error(
      "Erro ao buscar usuário"
    );
  }

  return resposta.json();
}
```

No componente:

```javascript
import { buscarUsuario } from "./services/api";
```

Depois:

```javascript
const dados =
  await buscarUsuario(1);
```

Agora:

```
componente
↓
cuida da interface
```

e:

```
service
↓
cuida da comunicação externa
```

# 🧠 15. Separação de responsabilidades

Uma aplicação organizada pode seguir:

```
Componente
↓
interface
```

```
Hook
↓
lógica reutilizável
```

```
Service
↓
dados externos
```

```
Page
↓
tela completa
```

Essa divisão ajuda bastante quando o projeto cresce.

# 🛠️ Mini tutorial 7 — Antes e depois

## ❌ Tudo no App.jsx

```
App.jsx
│
├── dados
├── formulário
├── fetch
├── contador
├── cards
├── menu
└── footer
```

Pode funcionar no início.

Mas fica difícil de manter.

## ✅ Separado

```javascript
App.jsx

components/
pages/
hooks/
services/
```

Agora cada parte possui uma responsabilidade mais clara.

# 📦 16. Retornando objetos de Hooks

Um padrão comum é:

```javascript
return {
  valor,
  funcao1,
  funcao2
};
```

Depois usamos desestruturação:

```javascript
const {
  valor,
  funcao1,
  funcao2
} = useMeuHook();
```

Isso facilita bastante a leitura.

# 🎛️ 17. Custom Hook com valor inicial

Também podemos permitir configurações.

Exemplo:

```javascript
function useContador(valorInicial = 0) {
```

Depois:

```javascript
const [contador, setContador] =
  useState(valorInicial);
```

Agora podemos fazer:

```javascript
useContador(10);
```

O contador começa em:

```
10
```

# 🛠️ Mini tutorial 8 — Hook configurável

```javascript
import { useState } from "react";

function useContador(valorInicial = 0) {

  const [contador, setContador] =
    useState(valorInicial);

  function aumentar() {
    setContador(
      (anterior) => anterior + 1
    );
  }

  function zerar() {
    setContador(valorInicial);
  }

  return {
    contador,
    aumentar,
    zerar
  };
}

export default useContador;
```

Uso:

```javascript
const contadorA = useContador();

const contadorB = useContador(10);
```

# ⚠️ 18. Regras básicas dos Hooks

> [!warning]
> Hooks devem seguir algumas regras importantes.

## ✅ Utilize no topo do componente ou Hook

Exemplo:

```javascript
function Produto() {

  const [favorito, setFavorito] =
    useState(false);

}
```

## ❌ Evite chamar dentro de if

Evite:

```javascript
if (logado) {
  const [nome, setNome] = useState("");
}
```

## ❌ Evite chamar dentro de loops

Evite:

```javascript
for (...) {
  useState();
}
```

Hooks precisam ser chamados de forma previsível.

# 🚨 19. Erros comuns

## ❌ Criar Hook sem começar com use

Evite:

```
contadorPersonalizado
```

Prefira:

```
useContador
```

## ❌ Transformar qualquer função em Custom Hook

Se a função não usa Hooks e é apenas um cálculo comum, ela pode ser uma função JavaScript normal.

Exemplo:

```javascript
function calcularTotal(preco, quantidade) {
  return preco * quantidade;
}
```

Não precisa ser:

```
useCalcularTotal
```

## ❌ Colocar interface dentro do Hook

Um Hook deve focar principalmente em lógica.

Evite retornar:

```jsx
<h1>...</h1>
```

do Custom Hook.

Componentes cuidam da interface.

## ❌ Criar abstrações cedo demais

Se uma lógica aparece uma única vez e é simples, talvez não precise virar Hook.

Primeiro busque clareza.

Depois reutilização.

# 🧠 Revisão rápida

## ❓ O que é um Custom Hook?

Uma função que utiliza Hooks e encapsula lógica reutilizável.

## ❓ Como deve começar o nome?

```
use
```

## ❓ Onde podemos guardar?

```
src/hooks/
```

## ❓ O Hook pode retornar funções?

Sim. ✅

```javascript
return {
  valor,
  atualizar
};
```

## ❓ O mesmo Hook pode ser usado por vários componentes?

Sim. ✅

Cada utilização pode possuir seu próprio estado.

# 🧪 Exercício 1 — useContador

Crie:

```
useContador.js
```

Ele deverá controlar:

```
contador
```

e fornecer:

```
aumentar
diminuir
zerar
```

Adicione também suporte a:

```
valorInicial
```

Exemplo:

```javascript
const {
  contador,
  aumentar,
  diminuir,
  zerar
} = useContador(10);
```

O contador deverá iniciar em:

```
10
```

# 🧪 Exercício 2 — useFavorito

Crie:

```
useFavorito.js
```

O Hook deve retornar:

```
favorito
alternarFavorito
```

Utilize em um componente:

```
Produto.jsx
```

Mostre:

```
Notebook Gamer

[ ♡ Favoritar ]
```

Depois do clique:

```
Notebook Gamer

[ ♥ Favoritado ]
```

Crie três produtos.

Cada produto deve controlar seu favorito de forma independente.

# 🚀 Exercício 3 — Prática maior: Sistema de avaliação

Crie uma aplicação chamada:

```
avaliacao-react
```

Ela deverá utilizar um Custom Hook para controlar uma avaliação de:

```
1 a 5 estrelas
```

## 📁 Estrutura sugerida

```
src/
│
├── components/
│   ├── Avaliacao.jsx
│   ├── Estrelas.jsx
│   └── Resultado.jsx
│
├── hooks/
│   └── useAvaliacao.js
│
├── App.jsx
└── main.jsx
```

## 🪝 useAvaliacao.js

Crie:

```javascript
import { useState } from "react";

function useAvaliacao() {

  const [nota, setNota] = useState(0);

  function avaliar(valor) {

    if (
      valor >= 1 &&
      valor <= 5
    ) {
      setNota(valor);
    }

  }

  function reiniciar() {
    setNota(0);
  }

  return {
    nota,
    avaliar,
    reiniciar
  };
}

export default useAvaliacao;
```

## ⭐ Estrelas.jsx

O componente deve receber:

```
avaliar
```

Crie cinco botões:

```
⭐ 1

⭐ 2

⭐ 3

⭐ 4

⭐ 5
```

Exemplo:

```jsx
<button
  onClick={() => avaliar(1)}
>
  ⭐
</button>
```

Repita para os valores até:

```
5
```

## 🧠 Resultado.jsx

Receba:

```
nota
```

Mostre mensagens diferentes.

```
1 estrela
↓
Muito ruim
```

```
2 estrelas
↓
Ruim
```

```
3 estrelas
↓
Regular
```

```
4 estrelas
↓
Muito bom
```

```
5 estrelas
↓
Excelente
```

Se:

```javascript
nota = 0
```

mostre:

```
Selecione uma avaliação.
```

## 🛠️ Montando Avaliacao.jsx

Utilize:

```javascript
const {
  nota,
  avaliar,
  reiniciar
} = useAvaliacao();
```

Depois:

```jsx
<Estrelas
  avaliar={avaliar}
/>

<Resultado
  nota={nota}
/>

<button onClick={reiniciar}>
  Reiniciar avaliação
</button>
```

## ✅ Resultado esperado

Inicialmente:

```
⭐ AVALIE NOSSO SERVIÇO

☆ ☆ ☆ ☆ ☆

Selecione uma avaliação.
```

Ao escolher:

```
⭐ ⭐ ⭐ ⭐ ⭐

Nota: 5

Excelente
```

Ao clicar:

```
Reiniciar avaliação
```

volta para:

```
Nota: 0

Selecione uma avaliação.
```

# ✅ Checklist da aula

- Entendi o que é um Custom Hook.

  Sei criar uma pasta hooks.

  Sei criar uma função começando com use.

  Sei utilizar useState dentro de um Hook.

  Sei retornar valores.

  Sei retornar funções.

  Sei utilizar um Hook dentro de um componente.

  Entendi que cada uso possui estado independente.

  Entendi a diferença entre componente, Hook e service.

  Sei organizar componentes e páginas.

  Conheço as regras básicas dos Hooks.

  Completei os três exercícios.

# 🎯 O que você precisa dominar ao final do curso

Você deve conseguir observar:

```javascript
const {
  nota,
  avaliar,
  reiniciar
} = useAvaliacao();
```

e entender:

```
useAvaliacao
↓
controla a lógica

nota
↓
valor atual

avaliar
↓
altera a nota

reiniciar
↓
volta ao estado inicial
```

Também deve compreender uma organização como:

```
src/
│
├── components/
├── pages/
├── hooks/
├── services/
├── App.jsx
└── main.jsx
```

como uma forma de separar responsabilidades.

# 🏁 Revisão geral do curso

Ao longo das 18 aulas aprendemos:

```javascript
⚛️ React

✨ JSX

🧩 Componentes

📦 Props

🎨 CSS

🖱️ Eventos

⚡ useState

🔄 Strings e booleanos

🔀 Renderização condicional

📚 map()

🧺 Arrays no estado

📝 Formulários

🔗 Comunicação entre componentes

⏱️ useEffect

🌐 APIs

🔎 Filtros

🧭 React Router

🪝 Custom Hooks
```

# 🧠 A evolução do aluno

No início:

```
HTML
CSS
JavaScript
```

Depois:

```
Componentes
↓
Props
↓
Estado
↓
Eventos
```

Em seguida:

```
Listas
↓
Formulários
↓
Comunicação
↓
APIs
```

E finalmente:

```
Rotas
↓
Organização
↓
Custom Hooks
```

# ⭐ Conclusão

Nesta última aula aprendemos que React não é apenas criar componentes. ⚛️

Também precisamos aprender a organizar:

```
🧩 interface

🧠 lógica

🌐 serviços

📄 páginas
```

Custom Hooks ajudam a transformar:

```
lógica repetida
```

em:

```
lógica reutilizável
```

A ideia final é:

```
COMPONENTES
↓
cuidam da interface

CUSTOM HOOKS
↓
cuidam de lógica reutilizável

SERVICES
↓
cuidam de comunicação externa

PAGES
↓
organizam as telas
```

Você percorreu os principais fundamentos necessários para começar a criar aplicações React modernas:

```
dados
+
componentes
+
estado
+
interatividade
+
APIs
+
navegação
+
organização
```

Agora o próximo passo é combinar esses conceitos em aplicações maiores e resolver problemas cada vez mais próximos de projetos reais. 🚀⚛️
