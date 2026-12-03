# Exercícios — Aula 11: Manipulando Arrays no Estado

# 🧪 Exercício 1 — Lista de convidados

Crie um estado:

```javascript
const [convidados, setConvidados] = useState([
  {
    id: 1,
    nome: "Ana"
  },
  {
    id: 2,
    nome: "Carlos"
  }
]);
```

Mostre todos usando:

```javascript
map()
```

Adicione um botão:

```text
➕ Adicionar convidado
```

que inclua:

```text
Mariana
```

Adicione também um botão:

```text
🗑️ Remover
```

em cada convidado.

Mostre no topo:

```text
Convidados: 2
```

utilizando:

```javascript
convidados.length
```

# 🧪 Exercício 2 — Carrinho simples

Crie um estado com:

```text
produtos no carrinho
```

Cada item deve possuir:

```text
id
nome
preco
```

Exemplo:

```javascript
{
  id: 1,
  nome: "Mouse",
  preco: 150
}
```

A interface deverá mostrar:

```text
🛒 Carrinho

Mouse
R$ 150
[ Remover ]

Teclado
R$ 300
[ Remover ]
```

Adicione:

```text
Itens no carrinho: 2
```

e um botão:

```text
Limpar carrinho
```

# 🚀 Exercício 3 — Prática maior: Lista de compras

Crie uma aplicação chamada:

```text
lista-compras
```

Ela deverá permitir adicionar, marcar e remover itens.

## 📦 Estado inicial

Crie:

```javascript
const [itens, setItens] = useState([
  {
    id: 1,
    nome: "Arroz",
    comprado: false
  },
  {
    id: 2,
    nome: "Feijão",
    comprado: false
  },
  {
    id: 3,
    nome: "Café",
    comprado: true
  }
]);
```

## 🧩 Cada item deve mostrar

```text
Arroz
Status: Pendente

[ Marcar como comprado ]

[ Remover ]
```

Se:

```javascript
comprado = true
```

mostrar:

```text
Café
Status: Comprado
```

## 🔄 Alterar status

Crie uma função:

```javascript
function alternarComprado(id) {

  setItens(
    itens.map((item) => {

      if (item.id === id) {
        return {
          ...item,
          comprado: !item.comprado
        };
      }

      return item;
    })
  );
}
```

## 🗑️ Remover item

Crie:

```javascript
function removerItem(id) {

  setItens(
    itens.filter(
      (item) => item.id !== id
    )
  );
}
```

## ➕ Adicionar item

Crie um botão:

```text
Adicionar leite
```

Ao clicar, adicione:

```javascript
{
  id: 4,
  nome: "Leite",
  comprado: false
}
```

utilizando spread operator.

## 📊 Informações da lista

Mostre:

```text
Total de itens: 4
```

utilizando:

```javascript
itens.length
```

## 🧹 Limpar lista

Adicione:

```text
Limpar lista
```

que faça:

```javascript
setItens([]);
```

## ✅ Resultado esperado

```text
🛒 LISTA DE COMPRAS

Total de itens: 4

Arroz
Pendente
[ Marcar como comprado ]
[ Remover ]

Feijão
Pendente
[ Marcar como comprado ]
[ Remover ]

Café
Comprado
[ Marcar como pendente ]
[ Remover ]

Leite
Pendente
[ Marcar como comprado ]
[ Remover ]

[ Adicionar leite ]

[ Limpar lista ]
```
