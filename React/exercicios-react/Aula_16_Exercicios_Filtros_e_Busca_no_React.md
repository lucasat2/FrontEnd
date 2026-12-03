# Exercícios — Aula 16: Filtros e Busca no React

> Aula de referência: [[⚛️Aula_16_Filtros_e_Busca_no_React|abrir a aula completa]]

🔗 [[⚛️Aula_16_Filtros_e_Busca_no_React#🛠️ Mini tutorial 2 — Busca por texto|Rever filtro por texto]] 🔗 [[⚛️Aula_16_Filtros_e_Busca_no_React#🛠️ Mini tutorial 4 — Busca em tempo real|Rever busca em tempo real]]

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

```text
🔎 Buscar curso...
```

Conforme o usuário digitar, mostre apenas os cursos compatíveis.

A busca deve funcionar independentemente de maiúsculas e minúsculas.

Mostre também:

```text
Resultados: 2
```

🔗 [[⚛️Aula_16_Filtros_e_Busca_no_React#🛠️ Mini tutorial 5 — Busca em objetos|Rever filtro de objetos]] 🔗 [[⚛️Aula_16_Filtros_e_Busca_no_React#🛠️ Mini tutorial 7 — Busca + categoria|Rever filtro combinado]]

# 🧪 Exercício 2 — Catálogo de produtos

Crie produtos com:

```text
id
nome
categoria
preco
```

Categorias:

```text
Periféricos
Monitores
Computadores
```

Crie filtros para:

```text
🔎 nome
🗂️ categoria
```

O usuário deve conseguir pesquisar algo como:

```text
Mouse
```

e escolher:

```text
Periféricos
```

Mostre uma mensagem quando nenhum produto for encontrado.

🔗 [[⚛️Aula_16_Filtros_e_Busca_no_React#🛠️ Mini tutorial 8 — Filtro por salário|Rever filtro numérico]] 🔗 [[⚛️Aula_16_Filtros_e_Busca_no_React#🛠️ Mini tutorial 9 — Contador de resultados|Rever contador de resultados]]

# 🚀 Exercício 3 — Prática maior: Catálogo de vagas

Crie uma aplicação chamada:

```text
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

```text
Buscar vaga...
```

A busca deve procurar pelo:

```text
cargo
```

## 🗂️ Filtro de área

Crie um select com:

```text
Todas
Frontend
Backend
Dados
```

## 💰 Filtro de salário

Crie um campo:

```text
Salário mínimo
```

Se o usuário digitar:

```text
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

```javascript
Vaga.jsx
```

Ele deverá mostrar:

```text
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

```text
vagasFiltradas.length === 0
```

mostre:

```text
😕 Nenhuma vaga encontrada com esses filtros.
```

## 🧹 Limpar filtros

Crie:

```text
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

```text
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
