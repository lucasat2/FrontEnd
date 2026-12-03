# ⚛️ Aula 11 — Manipulando Arrays no Estado

> 🎯 **Tema da aula:** aprendendo a adicionar, remover e atualizar itens de uma lista usando useState.

## 🎯 Objetivos da aula

Ao final desta aula, você deverá ser capaz de:

- ✅ criar estados que armazenam arrays;

- ✅ adicionar itens em uma lista;

- ✅ utilizar spread operator;

- ✅ remover itens com .filter();

- ✅ atualizar a interface automaticamente;

- ✅ entender por que não devemos alterar arrays diretamente;

- ✅ criar listas dinâmicas;

- ✅ combinar useState, map() e eventos.

# 🧠 1. Arrays também podem ser estado

Até agora usamos estados como:

```javascript
const [contador, setContador] = useState(0);
```

e:

```javascript
const [mensagem, setMensagem] = useState("Olá");
```

Também podemos guardar arrays:

```javascript
const [tarefas, setTarefas] = useState([]);
```

Agora o estado:

```
tarefas
```

guarda uma lista.

# 📦 2. Criando uma lista inicial

Podemos iniciar vazio:

```javascript
const [tarefas, setTarefas] = useState([]);
```

Ou com dados:

```javascript
const [tarefas, setTarefas] = useState([
  "Estudar React",
  "Fazer exercícios"
]);
```

# 🛠️ Mini tutorial 1 — Mostrando um array do estado

## 1️⃣ Crie o estado

```javascript
const [tarefas, setTarefas] = useState([
  "Estudar React",
  "Praticar JavaScript"
]);
```

## 2️⃣ Renderize com map()

```jsx
{tarefas.map((tarefa) => (
  <p key={tarefa}>
    {tarefa}
  </p>
))}
```

## 3️⃣ Código completo

```jsx
import { useState } from "react";

function App() {

  const [tarefas, setTarefas] = useState([
    "Estudar React",
    "Praticar JavaScript"
  ]);

  return (
    <div>

      {tarefas.map((tarefa) => (
        <p key={tarefa}>
          {tarefa}
        </p>
      ))}

    </div>
  );
}

export default App;
```

# ➕ 3. Adicionando itens

Para adicionar um item, precisamos criar um novo array.

Exemplo:

```
setTarefas([
  ...tarefas,
  "Nova tarefa"
]);
```

O:

```
...
```

é chamado de:

# 📦 Spread Operator

# 🧠 4. O que faz o spread operator?

Imagine:

```javascript
const tarefas = [
  "Estudar",
  "Praticar"
];
```

Quando fazemos:

```javascript
[
  ...tarefas,
  "Revisar"
]
```

o resultado será:

```
Estudar
Praticar
Revisar
```

Podemos pensar assim:

```
...tarefas
↓
copie os itens antigos

+
novo item
↓
crie um novo array
```

# 🛠️ Mini tutorial 2 — Adicionando um item

```jsx
import { useState } from "react";

function App() {

  const [tarefas, setTarefas] = useState([
    "Estudar React"
  ]);

  function adicionarTarefa() {
    setTarefas([
      ...tarefas,
      "Praticar useState"
    ]);
  }

  return (
    <div>

      <button onClick={adicionarTarefa}>
        Adicionar tarefa
      </button>

      {tarefas.map((tarefa) => (
        <p key={tarefa}>
          {tarefa}
        </p>
      ))}

    </div>
  );
}
```

A cada clique, o novo item é adicionado.

# 🚫 5. Não use push() para atualizar estado

Em JavaScript comum podemos fazer:

```javascript
tarefas.push("Nova tarefa");
```

Mas com estado, evite isso.

O problema é que:

```
push()
↓
altera o array original
```

React trabalha melhor quando criamos um novo array.

✅ Prefira:

```
setTarefas([
  ...tarefas,
  "Nova tarefa"
]);
```

# 🧩 6. Adicionando objetos

Em aplicações reais, normalmente usamos objetos.

Exemplo:

```javascript
const [produtos, setProdutos] = useState([
  {
    id: 1,
    nome: "Mouse"
  }
]);
```

Podemos adicionar:

```javascript
const novoProduto = {
  id: 2,
  nome: "Teclado"
};
```

Depois:

```
setProdutos([
  ...produtos,
  novoProduto
]);
```

# 🛠️ Mini tutorial 3 — Adicionando objeto

```jsx
import { useState } from "react";

function App() {

  const [produtos, setProdutos] = useState([
    {
      id: 1,
      nome: "Mouse"
    }
  ]);

  function adicionarProduto() {

    const novoProduto = {
      id: 2,
      nome: "Teclado"
    };

    setProdutos([
      ...produtos,
      novoProduto
    ]);
  }

  return (
    <div>

      <button onClick={adicionarProduto}>
        Adicionar produto
      </button>

      {produtos.map((produto) => (
        <p key={produto.id}>
          {produto.nome}
        </p>
      ))}

    </div>
  );
}
```

# 🗑️ 7. Removendo itens

Para remover itens, podemos usar:

```javascript
filter()
```

O .filter() cria um novo array apenas com os itens que passam pela condição.

Exemplo:

```javascript
const numeros = [1, 2, 3, 4];
```

Se fizermos:

```javascript
numeros.filter((numero) => numero !== 2);
```

resultado:

```
1
3
4
```

O número 2 foi removido.

# 🛠️ Mini tutorial 4 — Removendo item por id

Imagine:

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

Crie:

```javascript
function removerProduto(id) {

  const novaLista = produtos.filter(
    (produto) => produto.id !== id
  );

  setProdutos(novaLista);
}
```

Depois:

```jsx
<button
  onClick={() => removerProduto(produto.id)}
>
  Remover
</button>
```

# 🧠 8. Como filter() funciona nesse caso?

Suponha:

```javascript
id para remover = 2
```

Temos:

```
Mouse → id 1
Teclado → id 2
Monitor → id 3
```

A condição:

```javascript
produto.id !== id
```

mantém:

```
1
3
```

e remove:

```
2
```

# 🛠️ Mini tutorial 5 — Lista com botão remover

```jsx
import { useState } from "react";

function App() {

  const [produtos, setProdutos] = useState([
    {
      id: 1,
      nome: "Mouse"
    },
    {
      id: 2,
      nome: "Teclado"
    },
    {
      id: 3,
      nome: "Monitor"
    }
  ]);

  function removerProduto(id) {

    setProdutos(
      produtos.filter(
        (produto) => produto.id !== id
      )
    );

  }

  return (
    <div>

      {produtos.map((produto) => (
        <div key={produto.id}>

          <p>
            {produto.nome}
          </p>

          <button
            onClick={() =>
              removerProduto(produto.id)
            }
          >
            Remover
          </button>

        </div>
      ))}

    </div>
  );
}
```

# 🔄 9. Atualizando um item

Também podemos modificar um item específico usando:

```javascript
map()
```

Imagine:

```javascript
const [tarefas, setTarefas] = useState([
  {
    id: 1,
    texto: "Estudar React",
    concluida: false
  }
]);
```

Queremos alterar:

```
concluida
```

para:

```javascript
true
```

# 🛠️ Mini tutorial 6 — Atualizando objeto da lista

```javascript
function concluirTarefa(id) {

  const novasTarefas = tarefas.map(
    (tarefa) => {

      if (tarefa.id === id) {
        return {
          ...tarefa,
          concluida: true
        };
      }

      return tarefa;
    }
  );

  setTarefas(novasTarefas);
}
```

Aqui:

```
map()
↓
percorre tudo
↓
encontra o item
↓
cria uma nova versão dele
```

# 🔁 10. Alternando um valor

Podemos ir além.

Em vez de sempre colocar:

```javascript
concluida: true
```

podemos alternar:

```javascript
concluida: !tarefa.concluida
```

Assim:

```
false
↓
true
↓
false
```

# 🛠️ Mini tutorial 7 — Marcar e desmarcar tarefa

```javascript
function alternarTarefa(id) {

  setTarefas(
    tarefas.map((tarefa) => {

      if (tarefa.id === id) {
        return {
          ...tarefa,
          concluida: !tarefa.concluida
        };
      }

      return tarefa;
    })
  );
}
```

# 🧠 11. Três operações principais

Com arrays em estado, você usará muito:

```
➕ adicionar
↓
spread operator

🗑️ remover
↓
filter()

🔄 atualizar
↓
map()
```

Essa combinação aparece o tempo todo em React.

# 📦 12. Contando itens

Como o estado é um array, podemos usar:

```javascript
tarefas.length
```

Exemplo:

```jsx
<p>
  Total: {tarefas.length}
</p>
```

Se houver 4 tarefas:

```
Total: 4
```

# 🛠️ Mini tutorial 8 — Contador automático

```jsx
<p>
  Itens na lista: {produtos.length}
</p>
```

Quando um item for adicionado:

```
3
↓
4
```

Quando for removido:

```
4
↓
3
```

Sem precisar atualizar o número manualmente.

# 🧹 13. Limpando uma lista

Também podemos zerar o array:

```javascript
setTarefas([]);
```

Exemplo:

```jsx
<button
  onClick={() => setTarefas([])}
>
  Limpar lista
</button>
```

Agora:

```
["Mouse", "Teclado"]
↓
[]
```

# 🛠️ Mini tutorial 9 — Botão limpar

```javascript
function limparLista() {
  setProdutos([]);
}
```

Uso:

```jsx
<button onClick={limparLista}>
  Limpar lista
</button>
```

# 🚨 14. Erros comuns

## ❌ Usar push()

Evite:

```javascript
tarefas.push(novaTarefa);
```

Prefira:

```
setTarefas([
  ...tarefas,
  novaTarefa
]);
```

## ❌ Usar splice() diretamente

Evite alterar o array original.

Para remover, use:

```javascript
filter()
```

## ❌ Esquecer de atualizar o estado

Fazer:

```javascript
const novaLista = tarefas.filter(...);
```

não basta.

Você precisa:

```javascript
setTarefas(novaLista);
```

## ❌ Reutilizar ids

Evite:

```
id 1
id 1
id 1
```

Cada item deve ter um identificador único.

# 🧠 Revisão rápida

## ❓ Como criar estado com array?

```javascript
const [itens, setItens] = useState([]);
```

## ❓ Como adicionar?

```
setItens([
  ...itens,
  novoItem
]);
```

## ❓ Como remover?

```javascript
setItens(
  itens.filter(
    (item) => item.id !== id
  )
);
```

## ❓ Como atualizar?

```javascript
setItens(
  itens.map((item) => {
    // retorna item atualizado
  })
);
```

## ❓ Como limpar?

```javascript
setItens([]);
```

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

```
➕ Adicionar convidado
```

que inclua:

```
Mariana
```

Adicione também um botão:

```
🗑️ Remover
```

em cada convidado.

Mostre no topo:

```
Convidados: 2
```

utilizando:

```javascript
convidados.length
```

# 🧪 Exercício 2 — Carrinho simples

Crie um estado com:

```
produtos no carrinho
```

Cada item deve possuir:

```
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

```
🛒 Carrinho

Mouse
R$ 150
[ Remover ]

Teclado
R$ 300
[ Remover ]
```

Adicione:

```
Itens no carrinho: 2
```

e um botão:

```
Limpar carrinho
```

# 🚀 Exercício 3 — Prática maior: Lista de compras

Crie uma aplicação chamada:

```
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

```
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

```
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

```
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

```
Total de itens: 4
```

utilizando:

```javascript
itens.length
```

## 🧹 Limpar lista

Adicione:

```
Limpar lista
```

que faça:

```javascript
setItens([]);
```

## ✅ Resultado esperado

```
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

# ✅ Checklist da aula

- Sei criar estado com array.

  Sei utilizar spread operator.

  Sei adicionar itens.

  Sei remover itens com filter().

  Sei atualizar itens com map().

  Entendi por que não devo usar push() diretamente.

  Sei utilizar .length.

  Sei limpar uma lista.

  Sei combinar arrays, estado e eventos.

  Completei os três exercícios.

# 🎯 O que você precisa dominar antes da próxima aula

Você deve entender:

```
setItens([
  ...itens,
  novoItem
]);
```

como:

```
itens antigos
+
novo item
↓
novo array
```

Também deve compreender:

```javascript
itens.filter(
  (item) => item.id !== id
)
```

como:

```
percorra a lista
↓
remova o item escolhido
↓
retorne nova lista
```

E:

```javascript
itens.map(...)
```

como uma forma de atualizar itens já existentes.

# ⭐ Conclusão

Nesta aula aprendemos a transformar listas estáticas em listas realmente dinâmicas. 📚⚛️

Agora conseguimos:

```
➕ adicionar
🗑️ remover
🔄 atualizar
🧹 limpar
📊 contar
```

A combinação principal foi:

```javascript
useState
+
map()
+
filter()
+
spread operator
```

Essas ferramentas aparecem em praticamente qualquer aplicação React que trabalhe com dados.

Na próxima aula vamos aprender a receber informações digitadas pelo usuário:

# 📝 Aula 12 — Formulários no React

Vamos trabalhar com:

```javascript
inputs
onChange
value
onSubmit
preventDefault()
```

e começar a criar formulários controlados. ⚛️🚀
