# Exercícios — Aula 06: Eventos no React

> Aula de referência: [[⚛️Aula_06_Eventos_no_React|abrir a aula completa]]

🔗 [[⚛️Aula_06_Eventos_no_React#🛠️ Mini tutorial 2 — Criando várias ações|Rever várias ações]]

# 🧪 Exercício 1 — Painel de ações

Crie uma aplicação com quatro botões:

```text
🛒 Adicionar ao carrinho
❤️ Favoritar
📤 Compartilhar
ℹ️ Ver detalhes
```

Cada botão deve executar uma função diferente.

Exemplo de ações:

```text
Produto adicionado ao carrinho!
Produto favoritado!
Link compartilhado!
Detalhes exibidos!
```

Use alert() ou console.log().

🔗 [[⚛️Aula_06_Eventos_no_React#🛠️ Mini tutorial 5 — Enviando um valor no clique|Rever valor no clique]] 🔗 [[⚛️Aula_06_Eventos_no_React#🛠️ Mini tutorial 7 — Descobrindo qual botão foi clicado|Rever identificação do botão]]

# 🧪 Exercício 2 — Card de produto interativo

Crie um componente:

```javascript
Produto.jsx
```

Ele deve receber:

```text
nome
preco
```

e exibir:

```text
Nome do produto
Preço
Botão "Ver detalhes"
Botão "Comprar"
```

Ao clicar em:

```text
Ver detalhes
```

mostre:

```text
Produto: Mouse Gamer - R$ 150
```

Ao clicar em:

```text
Comprar
```

mostre:

```text
Compra iniciada!
```

Crie três produtos diferentes reutilizando o componente.

🔗 [[⚛️Aula_06_Eventos_no_React#🛠️ Mini tutorial 9 — Formulário sem recarregar a página|Rever submit sem recarregar]] 🔗 [[⚛️Aula_06_Eventos_no_React#📤 13. Passando funções por Props|Rever funções por Props]]

# 🚀 Exercício 3 — Prática maior: Painel de delivery

Crie uma aplicação chamada:

```text
delivery-react
```

Ela deverá possuir:

```text
Header
Produto
BotaoAcao
Footer
```

## 📁 Estrutura sugerida

```text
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

```text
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

```text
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

```text
Hambúrguer Especial

Pão, carne, queijo e molho especial

R$ 29,90

[ Adicionar ao carrinho ]
[ Favoritar ]
[ Ver ingredientes ]
```

Cada botão deve realizar uma ação diferente.
