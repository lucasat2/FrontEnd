# Exercícios — Aula 13: Comunicação entre Componentes no React

> Aula de referência: [[⚛️Aula_13_Comunicacao_entre_Componentes_no_React|abrir a aula completa]]

🔗 [[⚛️Aula_13_Comunicacao_entre_Componentes_no_React#🛠️ Mini tutorial 5 — Antes e depois da elevação|Rever elevação de estado]]

# 🧪 Exercício 1 — Contador compartilhado

Crie:

```text
App
│
├── Display
└── Controles
```

O estado:

```text
contador
```

deve ficar no App.

O componente:

```text
Display
```

deve receber o valor por Prop.

O componente:

```text
Controles
```

deve receber as funções:

```text
aumentar
diminuir
zerar
```

O resultado deverá ser:

```text
Contador: 5

[ - ]
[ Zerar ]
[ + ]
```

🔗 [[⚛️Aula_13_Comunicacao_entre_Componentes_no_React#🛠️ Mini tutorial 3 — Produto e Carrinho conectados|Rever estado compartilhado]] 🔗 [[⚛️Aula_13_Comunicacao_entre_Componentes_no_React#🛠️ Mini tutorial 7 — Removendo item através do filho|Rever função do filho]]

# 🧪 Exercício 2 — Lista de favoritos

Crie um componente:

```javascript
Produto.jsx
```

Ele deve receber:

```text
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

```text
❤️ Favoritar
```

o componente deve executar uma função do App.

A função deve adicionar o nome do produto ao array.

Mostre em outro componente:

```javascript
Favoritos.jsx
```

a lista:

```text
❤️ Favoritos

Mouse
Teclado
```

🔗 [[⚛️Aula_13_Comunicacao_entre_Componentes_no_React#🛠️ Mini tutorial 3 — Produto e Carrinho conectados|Rever Produto e Carrinho]] 🔗 [[⚛️Aula_13_Comunicacao_entre_Componentes_no_React#🛠️ Mini tutorial 5 — Antes e depois da elevação|Rever elevação de estado]]

# 🚀 Exercício 3 — Prática maior: Carrinho compartilhado

Crie uma aplicação chamada:

```text
carrinho-compartilhado
```

A aplicação terá:

```text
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

```text
nome
preco
adicionar
```

Mostrar:

```text
Mouse Gamer
R$ 150

[ Adicionar ao carrinho ]
```

Ao clicar, execute:

```text
adicionar
```

## 📊 ResumoCarrinho.jsx

Receba:

```text
quantidade
limpar
```

Mostre:

```text
🛒 RESUMO

Itens no carrinho: 3

[ Limpar carrinho ]
```

## 🔗 Comunicação esperada

```text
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

```text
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

```text
🛒 Carrinho: 3
```

Ao clicar:

```text
Limpar carrinho
```

volta para:

```text
🛒 Carrinho: 0
```
