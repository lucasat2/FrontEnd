# Exercícios — Aula 05: Estilização no React

> Aula de referência: [[⚛️Aula_05_Estilizacao_no_React|abrir a aula completa]]

🔗 [[⚛️Aula_05_Estilizacao_no_React#🛠️ Mini tutorial 3 — Criando um card destacado|Rever card destacado]]

# 🧪 Exercício 1 — Card de produto

Crie um componente:

```javascript
Produto.jsx
```

Ele deve receber:

```text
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

🔗 [[⚛️Aula_05_Estilizacao_no_React#🛠️ Mini tutorial 6 — Botão com cor personalizada|Rever estilo com Props]]

# 🧪 Exercício 2 — Perfil profissional

Crie:

```javascript
Perfil.jsx
```

O componente deve receber:

```text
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

```javascript
Perfil.css
```

e aplique:

- espaçamento;

- borda;

- arredondamento;

- tamanhos de fonte diferentes.

🔗 [[⚛️Aula_05_Estilizacao_no_React#🛠️ Mini tutorial 7 — Exibindo vários cards|Rever vários cards]]

# 🚀 Exercício 3 — Prática maior: Planos de assinatura

Crie uma aplicação chamada:

```text
planos-react
```

A página deverá exibir três planos:

```text
Básico
Pro
Premium
```

## 📁 Estrutura sugerida

```text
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

```text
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

```text
Nome do plano

Descrição

Preço

Botão assinar
```

O plano:

```text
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

```text
display: flex;
gap: 20px;
```

para organizar os planos lado a lado.

## ✅ Resultado esperado

```text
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

```text
Componentes
+
Props
+
CSS
```
