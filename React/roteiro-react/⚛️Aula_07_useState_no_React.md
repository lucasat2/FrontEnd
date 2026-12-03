# Aula 7

Status: Não iniciada

# ⚛️ Aula 7 — useState no React

> [!abstract]
> 🎯 **Tema da aula:** aprendendo a criar valores que mudam na interface.

## 🎯 Objetivos da aula

Ao final desta aula, você deverá ser capaz de:

- ✅ entender o que é estado;

- ✅ compreender para que serve useState;

- ✅ criar um estado;

- ✅ alterar um estado;

- ✅ atualizar a interface com base em uma ação;

- ✅ trabalhar com números;

- ✅ trabalhar com textos;

- ✅ evitar alterar o estado diretamente;

- ✅ utilizar funções para atualizar valores.

# 🧠 1. O que é estado?

Estado é uma informação que pode mudar durante o uso da aplicação.

Exemplos:

```
Quantidade no carrinho
Número de curtidas
Senha atual
Pontuação
Nome digitado
Produto favorito
```

Imagine:

```
Carrinho: 0
```

O usuário clica em:

```
Adicionar
```

Agora:

```
Carrinho: 1
```

O valor mudou.

Essa informação precisa ser controlada pelo React.

Para isso utilizamos:

# ⚡ useState

# 🔄 2. Por que uma variável comum não é suficiente?

Podemos tentar:

```javascript
let contador = 0;
```

Depois:

```javascript
function aumentar() {
  contador = contador + 1;
}
```

O valor muda no JavaScript.

Mas o React não necessariamente atualiza a interface.

O React precisa saber:

> "Esse valor mudou e a tela precisa ser atualizada."

É isso que o estado faz.

# ⚡ 3. O que é useState?

useState é um Hook do React.

Ele permite criar um valor que:

```
fica armazenado
+
pode ser atualizado
+
atualiza a interface
```

Exemplo:

```javascript
const [contador, setContador] = useState(0);
```

Aqui temos:

```
contador
↓
valor atual

setContador
↓
função que atualiza

0
↓
valor inicial
```

# 🛠️ Mini tutorial 1 — Criando seu primeiro estado

## 1️⃣ Importe useState

No topo do arquivo:

```javascript
import { useState } from "react";
```

## 2️⃣ Crie o estado

Dentro do componente:

```javascript
const [contador, setContador] = useState(0);
```

## 3️⃣ Mostre o valor

```jsx
<h1>
  {contador}
</h1>
```

Código:

```jsx
import { useState } from "react";

function App() {

  const [contador, setContador] = useState(0);

  return (
    <div>

      <h1>
        {contador}
      </h1>

    </div>
  );
}

export default App;
```

Resultado inicial:

```
0
```

# ➕ 4. Atualizando o estado

Para alterar o valor usamos:

```javascript
setContador()
```

Exemplo:

```javascript
setContador(contador + 1);
```

Isso significa:

```javascript
valor atual
+
1
=
novo valor
```

# 🛠️ Mini tutorial 2 — Botão para aumentar

Adicione:

```javascript
function aumentar() {
  setContador(contador + 1);
}
```

Depois:

```jsx
<button onClick={aumentar}>
  Aumentar
</button>
```

Código completo:

```jsx
import { useState } from "react";

function App() {

  const [contador, setContador] = useState(0);

  function aumentar() {
    setContador(contador + 1);
  }

  return (
    <div>

      <h1>
        {contador}
      </h1>

      <button onClick={aumentar}>
        Aumentar
      </button>

    </div>
  );
}

export default App;
```

Agora:

```
0
↓ clique
1
↓ clique
2
↓ clique
3
```

# 🔄 5. O React atualiza a interface

Quando fazemos:

```javascript
setContador(contador + 1);
```

acontece:

```
Usuário clica
↓
função executa
↓
estado muda
↓
React atualiza a tela
```

Esse processo é uma das ideias mais importantes do React.

# ➖ 6. Diminuindo o valor

Podemos criar:

```javascript
function diminuir() {
  setContador(contador - 1);
}
```

E usar:

```jsx
<button onClick={diminuir}>
  Diminuir
</button>
```

Agora podemos aumentar e diminuir.

# 🛠️ Mini tutorial 3 — Contador completo

```jsx
import { useState } from "react";

function App() {

  const [contador, setContador] = useState(0);

  function aumentar() {
    setContador(contador + 1);
  }

  function diminuir() {
    setContador(contador - 1);
  }

  function zerar() {
    setContador(0);
  }

  return (
    <div>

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

    </div>
  );
}

export default App;
```

Agora temos três ações:

```
➖ diminuir
🔄 zerar
➕ aumentar
```

# 🚫 7. Não altere o estado diretamente

Evite:

```javascript
contador = contador + 1;
```

Isso ignora o mecanismo de atualização do React.

Utilize:

```javascript
setContador(contador + 1);
```

A regra é:

```
Estado
↓
sempre atualizado
↓
pela função set
```

# 🧠 8. Entendendo o nome das variáveis

Podemos criar:

```javascript
const [idade, setIdade] = useState(18);
```

Ou:

```javascript
const [quantidade, setQuantidade] = useState(1);
```

Ou:

```javascript
const [nome, setNome] = useState("Ana");
```

O padrão normalmente é:

```
valor
setValor
```

Exemplo:

```
preco
setPreco
```

```
pontuacao
setPontuacao
```

# 🔢 9. Estado com números

Exemplo:

```javascript
const [quantidade, setQuantidade] = useState(1);
```

Podemos fazer:

```javascript
setQuantidade(quantidade + 1);
```

Muito usado em:

```
🛒 carrinho
🎟️ ingressos
👥 quantidade de pessoas
⭐ pontuação
```

# 🛠️ Mini tutorial 4 — Quantidade de produto

```jsx
import { useState } from "react";

function Produto() {

  const [quantidade, setQuantidade] = useState(1);

  function adicionar() {
    setQuantidade(quantidade + 1);
  }

  return (
    <div>

      <h2>
        Mouse Gamer
      </h2>

      <p>
        Quantidade: {quantidade}
      </p>

      <button onClick={adicionar}>
        Adicionar
      </button>

    </div>
  );
}
```

A cada clique a quantidade aumenta.

# ✍️ 10. Estado com texto

O estado não precisa ser número.

Podemos usar texto:

```javascript
const [mensagem, setMensagem] = useState("Olá");
```

Depois:

```javascript
setMensagem("Bem-vindo!");
```

# 🛠️ Mini tutorial 5 — Alterando uma mensagem

```jsx
import { useState } from "react";

function App() {

  const [mensagem, setMensagem] = useState(
    "Clique no botão"
  );

  function alterarMensagem() {
    setMensagem("Você clicou!");
  }

  return (
    <div>

      <h2>
        {mensagem}
      </h2>

      <button onClick={alterarMensagem}>
        Alterar mensagem
      </button>

    </div>
  );
}
```

Resultado:

```
Clique no botão
↓ clique
Você clicou!
```

# 🛒 11. Exemplo prático — Carrinho

Podemos criar:

```javascript
const [carrinho, setCarrinho] = useState(0);
```

Depois:

```javascript
function adicionarCarrinho() {
  setCarrinho(carrinho + 1);
}
```

Na interface:

```jsx
<p>
  Carrinho: {carrinho}
</p>
```

Esse padrão aparece em muitas aplicações reais.

# 🛠️ Mini tutorial 6 — Carrinho simples

```jsx
import { useState } from "react";

function App() {

  const [carrinho, setCarrinho] = useState(0);

  function adicionar() {
    setCarrinho(carrinho + 1);
  }

  return (
    <div>

      <h1>
        Loja Tech
      </h1>

      <p>
        🛒 Carrinho: {carrinho}
      </p>

      <button onClick={adicionar}>
        Adicionar produto
      </button>

    </div>
  );
}
```

# 🧮 12. Atualizando com base no valor anterior

Existe também uma forma muito importante:

```javascript
setContador((valorAnterior) => valorAnterior + 1);
```

Em vez de:

```javascript
setContador(contador + 1);
```

Isso é útil quando o novo valor depende diretamente do anterior.

# 🛠️ Mini tutorial 7 — Usando valor anterior

```javascript
function aumentar() {
  setContador(
    (valorAnterior) => valorAnterior + 1
  );
}
```

Podemos pensar:

```
valor anterior
↓
+ 1
↓
novo valor
```

Para iniciantes, as duas formas ajudam:

```javascript
setContador(contador + 1);
```

e:

```javascript
setContador((anterior) => anterior + 1);
```

Mas a segunda é mais segura quando várias atualizações dependem do estado anterior.

# ⚡ 13. Vários estados no mesmo componente

Podemos ter mais de um.

Exemplo:

```javascript
const [curtidas, setCurtidas] = useState(0);

const [compartilhamentos, setCompartilhamentos] =
  useState(0);
```

Cada estado controla uma informação diferente.

# 🛠️ Mini tutorial 8 — Painel social

```jsx
import { useState } from "react";

function App() {

  const [curtidas, setCurtidas] = useState(0);
  const [compartilhamentos, setCompartilhamentos] =
    useState(0);

  return (
    <div>

      <p>
        ❤️ Curtidas: {curtidas}
      </p>

      <button
        onClick={() => setCurtidas(curtidas + 1)}
      >
        Curtir
      </button>

      <p>
        📤 Compartilhamentos: {compartilhamentos}
      </p>

      <button
        onClick={() =>
          setCompartilhamentos(
            compartilhamentos + 1
          )
        }
      >
        Compartilhar
      </button>

    </div>
  );
}
```

Temos dois estados independentes.

# 📦 14. Estado dentro de componentes

Cada componente pode possuir seu próprio estado.

Exemplo:

```jsx
function Produto() {

  const [quantidade, setQuantidade] = useState(0);

  return (
    <div>

      <p>
        Quantidade: {quantidade}
      </p>

      <button
        onClick={() =>
          setQuantidade(quantidade + 1)
        }
      >
        Adicionar
      </button>

    </div>
  );
}
```

Se utilizarmos:

```jsx
<Produto />
<Produto />
```

cada componente terá seu próprio estado.

# 🧠 15. Estado pertence ao componente

Imagine:

```
Produto 1
Quantidade: 2

Produto 2
Quantidade: 0
```

Cada Produto controla sua própria quantidade.

Isso acontece porque cada instância do componente possui seu próprio estado.

# 🛠️ Mini tutorial 9 — Dois produtos independentes

```jsx
function Produto({ nome }) {

  const [quantidade, setQuantidade] = useState(0);

  return (
    <div>

      <h2>
        {nome}
      </h2>

      <p>
        Quantidade: {quantidade}
      </p>

      <button
        onClick={() =>
          setQuantidade(quantidade + 1)
        }
      >
        Adicionar
      </button>

    </div>
  );
}
```

No App:

```jsx
<Produto nome="Mouse" />

<Produto nome="Teclado" />
```

Você pode aumentar a quantidade de um sem alterar o outro.

# 🚧 16. Criando limites

Nem sempre queremos permitir qualquer valor.

Imagine:

```
Quantidade: 0
```

Se o usuário clicar em diminuir, não queremos:

```
Quantidade: -1
```

Podemos proteger a função.

```javascript
function diminuir() {
  if (quantidade > 0) {
    setQuantidade(quantidade - 1);
  }
}
```

# 🛠️ Mini tutorial 10 — Impedindo números negativos

```javascript
function diminuir() {

  if (contador > 0) {
    setContador(contador - 1);
  }

}
```

Agora:

```
1
↓
0
↓
continua 0
```

# 🚨 17. Erros comuns

## ❌ Esquecer de importar useState

Se utilizar:

```javascript
useState(0)
```

precisa ter:

```javascript
import { useState } from "react";
```

## ❌ Alterar diretamente

Evite:

```
contador++;
```

Utilize:

```javascript
setContador(contador + 1);
```

## ❌ Chamar o setter durante a renderização

Evite:

```javascript
setContador(1);
```

solto dentro do componente.

Isso pode causar renderizações contínuas.

Atualizações devem acontecer em situações como:

```
clique
evento
efeito
```

## ❌ Confundir valor com função de atualização

Em:

```javascript
const [contador, setContador] = useState(0);
```

temos:

```javascript
contador
=
valor
```

e:

```javascript
setContador
=
função de atualização
```

# 🧠 Revisão rápida

## ❓ Como importar useState?

```javascript
import { useState } from "react";
```

## ❓ Como criar um estado?

```javascript
const [contador, setContador] = useState(0);
```

## ❓ Como atualizar?

```javascript
setContador(contador + 1);
```

## ❓ O que acontece depois?

```
Estado muda
↓
React renderiza novamente
↓
Interface mostra o novo valor
```

## ❓ Posso ter vários estados?

Sim. ✅

# 🧪 Exercício 1 — Contador de curtidas

Crie uma aplicação que mostre:

```
❤️ Curtidas: 0
```

Crie um botão:

```
Curtir
```

A cada clique:

```
0
1
2
3
4
```

Adicione também:

```
Remover curtida
```

Não permita valores negativos.

# 🧪 Exercício 2 — Controle de ingressos

Crie um componente:

```
Ingresso.jsx
```

Ele deverá receber:

```
evento
preco
```

Exemplo:

```jsx
<Ingresso
  evento="Festival de Tecnologia"
  preco={50}
/>
```

Dentro do componente, crie um estado:

```
quantidade
```

Valor inicial:

```
1
```

Crie botões:

```
➖
➕
```

Mostre:

```
Festival de Tecnologia

Ingressos: 3

Valor unitário: R$ 50

Total: R$ 150
```

O total deve ser calculado com:

```
quantidade × preco
```

Não permita quantidade menor que:

```
1
```

# 🚀 Exercício 3 — Prática maior: Sistema de senhas

Crie uma aplicação chamada:

```
painel-senhas
```

Ela deverá simular um painel de atendimento.

## 📺 Interface inicial

Mostre:

```
PAINEL DE ATENDIMENTO

Senha atual

15
```

## 🎮 Botões

Crie:

```
⬅️ Voltar senha

🔄 Reiniciar

➡️ Próxima senha
```

## ⚡ Estado

Crie:

```javascript
const [senha, setSenha] = useState(15);
```

## ➡️ Próxima senha

Ao clicar:

```
15
↓
16
↓
17
↓
18
```

## ⬅️ Voltar senha

Ao clicar:

```
18
↓
17
↓
16
```

Não permita valores menores que:

```
0
```

## 🔄 Reiniciar

O botão:

```
Reiniciar
```

deve retornar para:

```
0
```

## 📦 Componentes sugeridos

```
App
│
├── Header
├── PainelSenha
└── Controles
```

## 💡 Exemplo de lógica

Próxima:

```javascript
function proximaSenha() {
  setSenha(senha + 1);
}
```

Voltar:

```javascript
function voltarSenha() {
  if (senha > 0) {
    setSenha(senha - 1);
  }
}
```

Reiniciar:

```javascript
function reiniciar() {
  setSenha(0);
}
```

## ✅ Resultado esperado

```
PAINEL DE ATENDIMENTO

Senha atual

18

[ Voltar senha ]

[ Reiniciar ]

[ Próxima senha ]
```

Ao clicar nos botões, o número deve mudar imediatamente na tela.

# ✅ Checklist da aula

- Entendi o conceito de estado.

  Sei importar useState.

  Sei criar um estado.

  Sei identificar o valor atual.

  Sei identificar a função de atualização.

  Sei atualizar números.

  Sei atualizar textos.

  Entendi que o React atualiza a interface.

  Sei impedir valores inválidos.

  Entendi que cada componente pode ter seu próprio estado.

  Completei os três exercícios.

# 🎯 O que você precisa dominar antes da próxima aula

Você deve olhar para:

```javascript
const [contador, setContador] = useState(0);
```

e entender:

```
contador
↓
valor atual

setContador
↓
altera o valor

0
↓
valor inicial
```

Também deve compreender:

```javascript
setContador(contador + 1);
```

como:

```
valor atual
↓
+ 1
↓
novo estado
↓
interface atualizada
```

# ⭐ Conclusão

Nesta aula aprendemos um dos conceitos mais importantes do React:

# ⚡ Estado

Agora nossas interfaces não apenas respondem a eventos.

Elas conseguem:

```
🖱️ receber uma ação
↓
⚙️ executar uma função
↓
⚡ alterar o estado
↓
🖥️ atualizar a interface
```

Exemplo:

```
Carrinho: 0
↓ clique
Carrinho: 1
↓ clique
Carrinho: 2
```

A partir daqui, podemos começar a criar interfaces muito mais dinâmicas.

Na próxima aula vamos continuar trabalhando com estado, mas usando outros tipos de valores:

# 🔄 Aula 8 — Estado com Strings e Booleanos

Vamos criar interações como:

```
♡ Favoritar
↓
♥ Favoritado
```

e:

```
Ver descrição
↓
Ocultar descrição
```

⚛️🚀
