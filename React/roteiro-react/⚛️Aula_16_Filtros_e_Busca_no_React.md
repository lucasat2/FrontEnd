# Aula 16

Status: Não iniciada

# ⚛️ Aula 16 — Filtros e Busca no React

> [!abstract]
> 🎯 **Tema da aula:** aprendendo a pesquisar, filtrar e exibir dados dinamicamente.

## 🎯 Objetivos da aula

Ao final desta aula, você deverá ser capaz de:

- ✅ criar campos de busca;

- ✅ utilizar filter();

- ✅ filtrar arrays por texto;

- ✅ filtrar por categoria;

- ✅ combinar mais de um filtro;

- ✅ criar listas derivadas do estado;

- ✅ atualizar resultados em tempo real;

- ✅ combinar useState, filter() e map();

- ✅ criar interfaces de pesquisa e catálogo.

# 🧠 1. O que é um filtro?

Um filtro permite mostrar apenas os dados que atendem a uma condição.

Imagine esta lista:

```
Mouse Gamer
Teclado Mecânico
Monitor Ultrawide
Notebook
```

Se o usuário pesquisar:

```
Mouse
```

queremos mostrar apenas:

```
Mouse Gamer
```

Para isso podemos usar:

# 🔎 filter()

# 📦 2. Relembrando o filter()

O método:

```javascript
filter()
```

percorre um array e cria um novo array contendo apenas os itens que passam por uma condição.

Exemplo:

```javascript
const numeros = [1, 2, 3, 4, 5];
```

Podemos fazer:

```javascript
const maioresQueDois = numeros.filter(
  (numero) => numero > 2
);
```

Resultado:

```
3
4
5
```

# 🛠️ Mini tutorial 1 — Primeiro filtro

## 1️⃣ Crie um array

```javascript
const produtos = [
  "Mouse",
  "Teclado",
  "Monitor"
];
```

## 2️⃣ Filtre

```javascript
const resultado = produtos.filter(
  (produto) => produto === "Mouse"
);
```

## 3️⃣ Resultado

```
Mouse
```

Podemos pensar:

```
array completo
↓
filter()
↓
condição
↓
novo array
```

# 🔤 3. Filtrando texto com includes()

Para buscas, normalmente não queremos exigir um texto exatamente igual.

Queremos verificar se uma palavra está dentro de outra.

Para isso usamos:

```javascript
includes()
```

Exemplo:

```javascript
"Mouse Gamer".includes("Mouse")
```

Resultado:

```javascript
true
```

Mas:

```javascript
"Mouse Gamer".includes("Teclado")
```

Resultado:

```javascript
false
```

# 🛠️ Mini tutorial 2 — Busca por texto

```javascript
const produtos = [
  "Mouse Gamer",
  "Teclado Mecânico",
  "Monitor Ultrawide"
];

const busca = "Mouse";

const resultado = produtos.filter(
  (produto) =>
    produto.includes(busca)
);
```

Resultado:

```
Mouse Gamer
```

# 🔡 4. Ignorando letras maiúsculas e minúsculas

Existe um problema.

```javascript
"Mouse Gamer".includes("mouse")
```

pode retornar:

```javascript
false
```

porque:

```
Mouse
```

e:

```
mouse
```

são diferentes para o JavaScript.

Podemos resolver usando:

```javascript
toLowerCase()
```

# 🛠️ Mini tutorial 3 — Busca sem diferença entre maiúsculas e minúsculas

```javascript
const resultado = produtos.filter(
  (produto) =>
    produto
      .toLowerCase()
      .includes(
        busca.toLowerCase()
      )
);
```

Agora buscas como:

```
mouse
MOUSE
Mouse
```

funcionam da mesma forma.

# ⚡ 5. Criando busca com useState

Agora vamos conectar o filtro a um campo de texto.

Criamos:

```javascript
const [busca, setBusca] = useState("");
```

Depois:

```jsx
<input
  value={busca}
  onChange={(event) =>
    setBusca(event.target.value)
  }
/>
```

Toda vez que o usuário digitar, o estado muda.

# 🛠️ Mini tutorial 4 — Busca em tempo real

```jsx
import { useState } from "react";

function App() {

  const [busca, setBusca] = useState("");

  const produtos = [
    "Mouse Gamer",
    "Teclado Mecânico",
    "Monitor Ultrawide"
  ];

  const produtosFiltrados =
    produtos.filter((produto) =>
      produto
        .toLowerCase()
        .includes(
          busca.toLowerCase()
        )
    );

  return (
    <div>

      <input
        placeholder="Buscar produto"
        value={busca}
        onChange={(event) =>
          setBusca(event.target.value)
        }
      />

      {produtosFiltrados.map(
        (produto) => (
          <p key={produto}>
            {produto}
          </p>
        )
      )}

    </div>
  );
}
```

Agora o resultado muda conforme o usuário digita.

# 🧠 6. O que são dados derivados?

Observe:

```javascript
const produtosFiltrados =
  produtos.filter(...);
```

Não criamos um novo estado para isso.

Por quê?

Porque produtosFiltrados pode ser calculado usando:

```
produtos
+
busca
```

Esse tipo de valor é chamado de:

# 📊 Dado derivado

A ideia é:

```
estado original
↓
cálculo
↓
resultado
```

# 📦 7. Filtrando arrays de objetos

Na prática, normalmente trabalhamos com objetos.

Exemplo:

```javascript
const vagas = [
  {
    id: 1,
    cargo: "Frontend Developer",
    area: "Frontend"
  },
  {
    id: 2,
    cargo: "Backend Developer",
    area: "Backend"
  }
];
```

Podemos buscar pelo cargo:

```javascript
vagas.filter((vaga) =>
  vaga.cargo
    .toLowerCase()
    .includes(
      busca.toLowerCase()
    )
);
```

# 🛠️ Mini tutorial 5 — Busca em objetos

```javascript
const vagasFiltradas =
  vagas.filter((vaga) =>
    vaga.cargo
      .toLowerCase()
      .includes(
        busca.toLowerCase()
      )
  );
```

Depois:

```jsx
{vagasFiltradas.map((vaga) => (
  <div key={vaga.id}>

    <h2>
      {vaga.cargo}
    </h2>

    <p>
      {vaga.area}
    </p>

  </div>
))}
```

# 🗂️ 8. Filtrando por categoria

Além de buscar por texto, podemos filtrar por categoria.

Exemplo:

```javascript
const [categoria, setCategoria] =
  useState("Todas");
```

Categorias:

```
Todas
Frontend
Backend
Dados
```

# 🛠️ Mini tutorial 6 — Filtro por categoria

Podemos fazer:

```javascript
const vagasFiltradas =
  vagas.filter((vaga) => {

    if (categoria === "Todas") {
      return true;
    }

    return vaga.area === categoria;
  });
```

Se:

```javascript
categoria = Todas
```

todos aparecem.

Se:

```javascript
categoria = Frontend
```

apenas vagas de Frontend aparecem.

# 🎛️ 9. Criando o select de categoria

```jsx
<select
  value={categoria}
  onChange={(event) =>
    setCategoria(event.target.value)
  }
>
  <option value="Todas">
    Todas
  </option>

  <option value="Frontend">
    Frontend
  </option>

  <option value="Backend">
    Backend
  </option>

  <option value="Dados">
    Dados
  </option>
</select>
```

Agora o usuário controla o filtro.

# 🔗 10. Combinando busca e categoria

Podemos usar duas condições dentro do mesmo filter().

Exemplo:

```javascript
const vagasFiltradas =
  vagas.filter((vaga) => {

    const combinaBusca =
      vaga.cargo
        .toLowerCase()
        .includes(
          busca.toLowerCase()
        );

    const combinaCategoria =
      categoria === "Todas" ||
      vaga.area === categoria;

    return (
      combinaBusca &&
      combinaCategoria
    );
  });
```

# 🧠 11. Entendendo a combinação

Temos:

```
combina com a busca
E
combina com a categoria
```

Usamos:

```
&&
```

Então a vaga só aparece quando passar pelas duas regras.

# 🛠️ Mini tutorial 7 — Busca + categoria

```javascript
const [busca, setBusca] =
  useState("");

const [categoria, setCategoria] =
  useState("Todas");

const vagasFiltradas =
  vagas.filter((vaga) => {

    const combinaBusca =
      vaga.cargo
        .toLowerCase()
        .includes(
          busca.toLowerCase()
        );

    const combinaCategoria =
      categoria === "Todas" ||
      vaga.area === categoria;

    return (
      combinaBusca &&
      combinaCategoria
    );
  });
```

# 💰 12. Filtro com números

Também podemos filtrar usando valores numéricos.

Exemplo:

```javascript
vaga.salario >= 5000
```

Podemos criar:

```javascript
const [salarioMinimo, setSalarioMinimo] =
  useState(0);
```

Depois:

```javascript
const combinaSalario =
  vaga.salario >= salarioMinimo;
```

# 🛠️ Mini tutorial 8 — Filtro por salário

Crie:

```jsx
<input
  type="number"
  value={salarioMinimo}
  onChange={(event) =>
    setSalarioMinimo(
      Number(event.target.value)
    )
  }
/>
```

Depois filtre:

```javascript
const vagasFiltradas =
  vagas.filter((vaga) =>
    vaga.salario >= salarioMinimo
  );
```

Se o usuário digitar:

```
5000
```

apenas vagas com salário igual ou superior aparecem.

# 🧩 13. Combinando três filtros

Podemos combinar:

```
🔎 busca
🗂️ categoria
💰 salário mínimo
```

Exemplo:

```javascript
const vagasFiltradas =
  vagas.filter((vaga) => {

    const combinaBusca =
      vaga.cargo
        .toLowerCase()
        .includes(
          busca.toLowerCase()
        );

    const combinaCategoria =
      categoria === "Todas" ||
      vaga.area === categoria;

    const combinaSalario =
      vaga.salario >= salarioMinimo;

    return (
      combinaBusca &&
      combinaCategoria &&
      combinaSalario
    );
  });
```

# 🧠 14. Mostrar quantidade de resultados

Como temos um novo array:

```
vagasFiltradas
```

podemos usar:

```javascript
vagasFiltradas.length
```

Exemplo:

```jsx
<p>
  {vagasFiltradas.length} vagas encontradas
</p>
```

Se houver 3 resultados:

```
3 vagas encontradas
```

# 🛠️ Mini tutorial 9 — Contador de resultados

```jsx
<h2>
  Resultados: {vagasFiltradas.length}
</h2>
```

O número muda automaticamente quando os filtros mudarem.

# 📭 15. Quando nenhum resultado é encontrado

Podemos verificar:

```javascript
vagasFiltradas.length === 0
```

E mostrar:

```jsx
{vagasFiltradas.length === 0 && (
  <p>
    😕 Nenhum resultado encontrado.
  </p>
)}
```

Isso melhora bastante a interface.

# 🧹 16. Limpando filtros

Também podemos criar:

```javascript
function limparFiltros() {
  setBusca("");
  setCategoria("Todas");
  setSalarioMinimo(0);
}
```

Depois:

```jsx
<button onClick={limparFiltros}>
  Limpar filtros
</button>
```

Assim o usuário volta ao estado inicial.

# 🚨 17. Erros comuns

## ❌ Alterar o array original

Não precisamos modificar:

```
vagas
```

O filter() cria uma nova lista.

## ❌ Criar um estado para o resultado filtrado sem necessidade

Evite:

```javascript
const [vagasFiltradas, setVagasFiltradas] =
  useState([]);
```

se o resultado pode ser calculado diretamente.

Prefira:

```javascript
const vagasFiltradas =
  vagas.filter(...);
```

## ❌ Esquecer toLowerCase()

Sem ele, buscas podem falhar por diferença de maiúsculas e minúsculas.

## ❌ Esquecer Number() em filtros numéricos

event.target.value normalmente chega como texto.

Para salário:

```javascript
Number(event.target.value)
```

# 🧠 Revisão rápida

## ❓ Como filtrar uma lista?

```javascript
itens.filter((item) =>
  condição
);
```

## ❓ Como buscar texto?

```javascript
item.nome
  .toLowerCase()
  .includes(
    busca.toLowerCase()
  )
```

## ❓ Como filtrar por categoria?

```javascript
categoria === "Todas" ||
item.categoria === categoria
```

## ❓ Como contar resultados?

```javascript
itensFiltrados.length
```

## ❓ Precisamos guardar o resultado filtrado em estado?

Normalmente não.

Podemos calcular diretamente a partir dos estados existentes.

# 🧪 Exercício 1 — Busca de cursos

Crie um array:

```javascript
const cursos = [
  {
    id: 1,
    nome: "React para Iniciantes"
  },
  {
    id: 2,
    nome: "Python do Zero"
  },
  {
    id: 3,
    nome: "JavaScript Moderno"
  }
];
```

Crie um campo:

```
🔎 Buscar curso...
```

Conforme o usuário digitar, mostre apenas os cursos compatíveis.

A busca deve funcionar independentemente de maiúsculas e minúsculas.

Mostre também:

```
Resultados: 2
```

# 🧪 Exercício 2 — Catálogo de produtos

Crie produtos com:

```
id
nome
categoria
preco
```

Categorias:

```
Periféricos
Monitores
Computadores
```

Crie filtros para:

```
🔎 nome
🗂️ categoria
```

O usuário deve conseguir pesquisar algo como:

```
Mouse
```

e escolher:

```
Periféricos
```

Mostre uma mensagem quando nenhum produto for encontrado.

# 🚀 Exercício 3 — Prática maior: Catálogo de vagas

Crie uma aplicação chamada:

```
catalogo-vagas
```

Ela deverá permitir pesquisar e filtrar oportunidades.

## 📦 Dados

Crie:

```javascript
const vagas = [
  {
    id: 1,
    cargo: "Frontend Developer",
    empresa: "Tech Solutions",
    area: "Frontend",
    salario: 4500
  },
  {
    id: 2,
    cargo: "Backend Developer",
    empresa: "Code Labs",
    area: "Backend",
    salario: 6000
  },
  {
    id: 3,
    cargo: "Analista de Dados",
    empresa: "Data Corp",
    area: "Dados",
    salario: 5500
  },
  {
    id: 4,
    cargo: "React Developer",
    empresa: "Web Studio",
    area: "Frontend",
    salario: 7000
  }
];
```

## ⚡ Estados

Crie:

```javascript
const [busca, setBusca] =
  useState("");

const [area, setArea] =
  useState("Todas");

const [salarioMinimo, setSalarioMinimo] =
  useState(0);
```

## 🔎 Campo de busca

Crie:

```
Buscar vaga...
```

A busca deve procurar pelo:

```
cargo
```

## 🗂️ Filtro de área

Crie um select com:

```
Todas
Frontend
Backend
Dados
```

## 💰 Filtro de salário

Crie um campo:

```
Salário mínimo
```

Se o usuário digitar:

```
5000
```

não mostre vagas abaixo desse valor.

## 🔗 Filtro combinado

Crie:

```javascript
const vagasFiltradas =
  vagas.filter((vaga) => {

    const combinaBusca =
      vaga.cargo
        .toLowerCase()
        .includes(
          busca.toLowerCase()
        );

    const combinaArea =
      area === "Todas" ||
      vaga.area === area;

    const combinaSalario =
      vaga.salario >= salarioMinimo;

    return (
      combinaBusca &&
      combinaArea &&
      combinaSalario
    );
  });
```

## 💼 Componente Vaga

Crie:

```
Vaga.jsx
```

Ele deverá mostrar:

```
💼 Cargo

🏢 Empresa

🗂️ Área

💰 Salário
```

## 📊 Quantidade

Mostre:

```jsx
<p>
  {vagasFiltradas.length} vagas encontradas
</p>
```

## 📭 Nenhum resultado

Quando:

```javascript
vagasFiltradas.length === 0
```

mostre:

```
😕 Nenhuma vaga encontrada com esses filtros.
```

## 🧹 Limpar filtros

Crie:

```javascript
[ Limpar filtros ]
```

que faça:

```javascript
setBusca("");
setArea("Todas");
setSalarioMinimo(0);
```

## ✅ Resultado esperado

Exemplo:

```
💼 VAGAS DE TECNOLOGIA

Buscar:
[ React ]

Área:
[ Frontend ▼ ]

Salário mínimo:
[ 5000 ]

2 vagas encontradas

React Developer
Web Studio
Frontend
R$ 7000

...

[ Limpar filtros ]
```

# ✅ Checklist da aula

- Sei utilizar filter().

  Sei criar uma busca por texto.

  Sei utilizar includes().

  Sei utilizar toLowerCase().

  Sei filtrar arrays de objetos.

  Sei filtrar por categoria.

  Sei filtrar por números.

  Sei combinar vários filtros.

  Sei mostrar quantidade de resultados.

  Sei mostrar mensagem de lista vazia.

  Sei limpar filtros.

  Completei os três exercícios.

# 🎯 O que você precisa dominar antes da próxima aula

Você deve entender:

```javascript
const resultados =
  produtos.filter((produto) =>
    produto.nome
      .toLowerCase()
      .includes(
        busca.toLowerCase()
      )
  );
```

como:

```
array completo
↓
filter()
↓
verifica cada item
↓
mantém os que combinam
↓
novo array
```

Também deve compreender que:

```javascript
estado
+
filter()
+
map()
```

permite criar interfaces de pesquisa totalmente dinâmicas.

# ⭐ Conclusão

Nesta aula aprendemos a transformar listas grandes em interfaces fáceis de pesquisar e explorar. 🔎⚛️

Agora conseguimos criar:

```
🔎 buscas
🗂️ categorias
💰 filtros numéricos
📊 contadores de resultados
🧹 limpeza de filtros
```

A combinação principal foi:

```javascript
useState
+
filter()
+
includes()
+
map()
```

Na próxima aula vamos aprender a organizar uma aplicação em várias páginas sem recarregar o navegador:

# 🧭 Aula 17 — React Router

Vamos trabalhar com rotas como:

```
/
 /cursos
 /produtos
 /contato
```

e navegar entre diferentes telas dentro da mesma aplicação. ⚛️🚀
