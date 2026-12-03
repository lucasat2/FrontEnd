# Aula 12

Status: Não iniciada

# ⚛️ Aula 12 — Formulários no React

> [!abstract]
> 🎯 **Tema da aula:** aprendendo a capturar, controlar e enviar informações digitadas pelo usuário.

## 🎯 Objetivos da aula

Ao final desta aula, você deverá ser capaz de:

- ✅ entender o que é um formulário controlado;

- ✅ utilizar input;

- ✅ utilizar value;

- ✅ utilizar onChange;

- ✅ capturar dados digitados;

- ✅ armazenar dados em estado;

- ✅ utilizar onSubmit;

- ✅ utilizar preventDefault();

- ✅ fazer validações simples;

- ✅ limpar o formulário após o envio.

# 🧠 1. O que é um formulário?

Formulários permitem que o usuário envie informações para a aplicação.

Exemplos:

```
👤 Nome
📧 E-mail
📱 Telefone
🔐 Senha
🎓 Curso
💬 Mensagem
```

Em React, normalmente conectamos cada campo a um estado.

A lógica é:

```
Usuário digita
↓
onChange captura
↓
estado é atualizado
↓
interface acompanha
```

# ✍️ 2. Criando um input simples

Podemos criar:

```jsx
<input
  placeholder="Digite seu nome"
/>
```

Esse campo funciona.

Mas o React ainda não está controlando o valor digitado.

Para isso utilizamos:

# ⚡ useState

# 🛠️ Mini tutorial 1 — Capturando texto digitado

## 1️⃣ Importe useState

```javascript
import { useState } from "react";
```

## 2️⃣ Crie o estado

```javascript
const [nome, setNome] = useState("");
```

O valor inicial é:

```
""
```

ou seja:

```
texto vazio
```

## 3️⃣ Adicione onChange

```jsx
<input
  onChange={(event) =>
    setNome(event.target.value)
  }
/>
```

## 4️⃣ Mostre o valor

```jsx
<p>
  Nome: {nome}
</p>
```

## ✅ Código completo

```jsx
import { useState } from "react";

function App() {

  const [nome, setNome] = useState("");

  return (
    <div>

      <input
        placeholder="Digite seu nome"
        onChange={(event) =>
          setNome(event.target.value)
        }
      />

      <p>
        Nome: {nome}
      </p>

    </div>
  );
}

export default App;
```

Digite:

```
Ana
```

A interface mostrará:

```
Nome: Ana
```

# 🧠 3. O que é event.target.value?

Quando o usuário digita em:

```jsx
<input />
```

o evento contém informações sobre aquele campo.

```javascript
event.target
```

representa o elemento.

E:

```javascript
event.target.value
```

representa o valor digitado.

Podemos pensar:

```
event
↓
campo alterado
↓
value
↓
texto digitado
```

# 🔗 4. O que é um input controlado?

Podemos conectar o campo diretamente ao estado:

```jsx
<input
  value={nome}
  onChange={(event) =>
    setNome(event.target.value)
  }
/>
```

Agora:

```
estado
↕
input
```

O React controla o valor do campo.

Isso é chamado de:

# 📝 Input controlado

# 🛠️ Mini tutorial 2 — Criando um input controlado

```jsx
import { useState } from "react";

function App() {

  const [email, setEmail] = useState("");

  return (
    <div>

      <input
        type="email"
        placeholder="Digite seu e-mail"
        value={email}
        onChange={(event) =>
          setEmail(event.target.value)
        }
      />

      <p>
        {email}
      </p>

    </div>
  );
}
```

Temos:

```
value
↓
valor atual

onChange
↓
atualiza o valor
```

# 📦 5. Vários campos

Um formulário normalmente possui vários dados.

Exemplo:

```javascript
const [nome, setNome] = useState("");
const [email, setEmail] = useState("");
const [telefone, setTelefone] = useState("");
```

Cada campo pode controlar seu próprio estado.

# 🛠️ Mini tutorial 3 — Formulário com três campos

```jsx
import { useState } from "react";

function App() {

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");

  return (
    <div>

      <input
        placeholder="Nome"
        value={nome}
        onChange={(event) =>
          setNome(event.target.value)
        }
      />

      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(event) =>
          setEmail(event.target.value)
        }
      />

      <input
        placeholder="Telefone"
        value={telefone}
        onChange={(event) =>
          setTelefone(event.target.value)
        }
      />

    </div>
  );
}
```

# 📨 6. Enviando o formulário

Para detectar o envio, utilizamos:

```
onSubmit
```

Exemplo:

```jsx
<form onSubmit={enviarFormulario}>
```

A função:

```javascript
function enviarFormulario(event) {
}
```

será executada quando o formulário for enviado.

# 🛠️ Mini tutorial 4 — Primeiro submit

## 1️⃣ Crie a função

```javascript
function enviarFormulario(event) {
  event.preventDefault();

  alert("Formulário enviado!");
}
```

## 2️⃣ Adicione ao form

```jsx
<form onSubmit={enviarFormulario}>
```

## 3️⃣ Crie o botão

```jsx
<button type="submit">
  Enviar
</button>
```

## ✅ Exemplo completo

```jsx
function App() {

  function enviarFormulario(event) {
    event.preventDefault();

    alert("Formulário enviado!");
  }

  return (
    <form onSubmit={enviarFormulario}>

      <input
        placeholder="Seu nome"
      />

      <button type="submit">
        Enviar
      </button>

    </form>
  );
}
```

# 🚫 7. Por que usar preventDefault()?

Quando um formulário HTML é enviado, o navegador normalmente tenta recarregar a página.

No React isso geralmente não é desejado.

Utilizamos:

```javascript
event.preventDefault();
```

para impedir esse comportamento.

A lógica fica:

```
submit
↓
preventDefault()
↓
React controla o envio
```

# 📋 8. Capturando os dados no submit

Podemos acessar os estados dentro da função.

Exemplo:

```javascript
function enviarFormulario(event) {

  event.preventDefault();

  console.log(nome);
  console.log(email);
}
```

Assim podemos utilizar os dados digitados.

# 🛠️ Mini tutorial 5 — Mostrando os dados enviados

```jsx
import { useState } from "react";

function App() {

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");

  function enviar(event) {

    event.preventDefault();

    alert(
      `Nome: ${nome}\nE-mail: ${email}`
    );
  }

  return (
    <form onSubmit={enviar}>

      <input
        placeholder="Nome"
        value={nome}
        onChange={(event) =>
          setNome(event.target.value)
        }
      />

      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(event) =>
          setEmail(event.target.value)
        }
      />

      <button type="submit">
        Cadastrar
      </button>

    </form>
  );
}
```

# 🧹 9. Limpando o formulário

Depois do envio podemos limpar os campos.

Exemplo:

```javascript
setNome("");
setEmail("");
```

Como os inputs utilizam:

```javascript
value={nome}
```

e:

```javascript
value={email}
```

eles serão limpos automaticamente.

# 🛠️ Mini tutorial 6 — Limpando após o envio

```javascript
function enviar(event) {

  event.preventDefault();

  alert("Cadastro realizado!");

  setNome("");
  setEmail("");
}
```

Fluxo:

```
Usuário preenche
↓
envia
↓
dados são utilizados
↓
estado volta para ""
↓
campos ficam vazios
```

# ⚠️ 10. Validação básica

Não queremos permitir envio de dados vazios.

Podemos testar:

```javascript
if (nome === "") {
  alert("Digite seu nome");
  return;
}
```

O:

```javascript
return
```

interrompe a função.

# 🛠️ Mini tutorial 7 — Validando campos obrigatórios

```javascript
function enviar(event) {

  event.preventDefault();

  if (nome === "") {
    alert("Preencha o nome");
    return;
  }

  if (email === "") {
    alert("Preencha o e-mail");
    return;
  }

  alert("Cadastro realizado!");
}
```

Agora o formulário só continua se os campos estiverem preenchidos.

# 🧠 11. Validando vários campos de uma vez

Podemos também fazer:

```javascript
if (nome === "" || email === "") {
  alert("Preencha todos os campos");
  return;
}
```

O operador:

```
||
```

significa:

```
OU
```

Então:

```
nome vazio
OU
email vazio
↓
mostrar erro
```

# ✂️ 12. Evitando espaços vazios

Imagine que o usuário digita apenas:

```
"     "
```

Tecnicamente existe texto.

Podemos utilizar:

```javascript
nome.trim()
```

O .trim() remove espaços no início e no final.

Exemplo:

```javascript
if (nome.trim() === "") {
  alert("Digite um nome válido");
}
```

# 🛠️ Mini tutorial 8 — Validação com trim()

```javascript
function enviar(event) {

  event.preventDefault();

  if (
    nome.trim() === "" ||
    email.trim() === ""
  ) {
    alert("Preencha todos os campos");
    return;
  }

  alert("Dados enviados!");
}
```

# 🔢 13. Inputs numéricos

Podemos usar:

```jsx
<input type="number" />
```

Exemplo:

```javascript
const [idade, setIdade] = useState("");
```

Depois:

```jsx
<input
  type="number"
  value={idade}
  onChange={(event) =>
    setIdade(event.target.value)
  }
/>
```

Mesmo com type="number", o valor recebido inicialmente é tratado como texto.

Se precisar de número, podemos converter.

# 🛠️ Mini tutorial 9 — Convertendo para número

```javascript
onChange={(event) =>
  setIdade(Number(event.target.value))
}
```

Agora:

```
"20"
```

vira:

```
20
```

# 📋 14. Select

Formulários também podem possuir opções.

Exemplo:

```jsx
<select>
  <option>Front-end</option>
  <option>Back-end</option>
  <option>Dados</option>
</select>
```

Podemos controlar com estado.

# 🛠️ Mini tutorial 10 — Select controlado

```javascript
const [area, setArea] = useState("Frontend");
```

Depois:

```jsx
<select
  value={area}
  onChange={(event) =>
    setArea(event.target.value)
  }
>
  <option value="Frontend">
    Front-end
  </option>

  <option value="Backend">
    Back-end
  </option>

  <option value="Dados">
    Dados
  </option>
</select>
```

# 📝 15. Textarea

Para textos maiores utilizamos:

```jsx
<textarea />
```

Exemplo:

```javascript
const [mensagem, setMensagem] = useState("");
```

Depois:

```jsx
<textarea
  value={mensagem}
  onChange={(event) =>
    setMensagem(event.target.value)
  }
/>
```

# 🧩 16. Exemplo completo de formulário

```jsx
import { useState } from "react";

function App() {

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("Frontend");

  function enviar(event) {

    event.preventDefault();

    if (
      nome.trim() === "" ||
      email.trim() === ""
    ) {
      alert("Preencha todos os campos");
      return;
    }

    alert(
      `Inscrição realizada!\nNome: ${nome}\nÁrea: ${area}`
    );

    setNome("");
    setEmail("");
    setArea("Frontend");
  }

  return (
    <form onSubmit={enviar}>

      <input
        placeholder="Nome"
        value={nome}
        onChange={(event) =>
          setNome(event.target.value)
        }
      />

      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(event) =>
          setEmail(event.target.value)
        }
      />

      <select
        value={area}
        onChange={(event) =>
          setArea(event.target.value)
        }
      >
        <option value="Frontend">
          Front-end
        </option>

        <option value="Backend">
          Back-end
        </option>

        <option value="Dados">
          Dados
        </option>
      </select>

      <button type="submit">
        Inscrever
      </button>

    </form>
  );
}
```

# 🚨 17. Erros comuns

## ❌ Esquecer onChange em input controlado

Se utilizar:

```javascript
value={nome}
```

sem atualizar o estado, o campo ficará travado.

Use:

```javascript
onChange={(event) =>
  setNome(event.target.value)
}
```

## ❌ Esquecer preventDefault()

Sem:

```javascript
event.preventDefault();
```

o formulário pode recarregar a página.

## ❌ Atualizar o estado errado

Evite:

```jsx
<input
  value={email}
  onChange={(event) =>
    setNome(event.target.value)
  }
/>
```

O campo de e-mail deve atualizar:

```
setEmail
```

## ❌ Validar depois de enviar

Faça a validação antes de continuar o processo.

Exemplo:

```
submit
↓
validar
↓
se estiver correto
↓
enviar
```

# 🧠 Revisão rápida

## ❓ Como capturar o valor de um input?

```javascript
event.target.value
```

## ❓ Como controlar um input?

```jsx
<input
  value={nome}
  onChange={(event) =>
    setNome(event.target.value)
  }
/>
```

## ❓ Como detectar envio?

```jsx
<form onSubmit={enviar}>
```

## ❓ Como impedir recarregamento?

```javascript
event.preventDefault();
```

## ❓ Como limpar um campo?

```javascript
setNome("");
```

# 🧪 Exercício 1 — Cadastro simples

Crie um formulário com:

```
👤 Nome
📧 E-mail
📱 Telefone
```

Crie um estado para cada campo.

Ao enviar:

```
Cadastro realizado!
```

Mostre os dados no console.log().

Não permita envio se algum campo estiver vazio.

Depois do envio, limpe os campos.

# 🧪 Exercício 2 — Formulário de avaliação

Crie um formulário com:

```
👤 Nome
⭐ Nota
💬 Comentário
```

Para a nota, utilize:

```
1
2
3
4
5
```

através de um select.

O comentário deve usar:

```
textarea
```

Ao enviar, mostre:

```
Obrigado pela avaliação!

Nome: Ana
Nota: 5
Comentário: Excelente atendimento!
```

Valide nome e comentário antes do envio.

# 🚀 Exercício 3 — Prática maior: Inscrição em evento

Crie uma aplicação chamada:

```
inscricao-evento
```

Ela deverá possuir um formulário de inscrição.

## 📋 Campos obrigatórios

Crie:

```
👤 Nome
📧 E-mail
🎂 Idade
🎓 Área de interesse
💬 Por que deseja participar?
```

## ⚡ Estados

Crie estados para:

```
nome
email
idade
area
motivo
```

## 🎓 Área de interesse

Utilize um select com:

```
Front-end
Back-end
Dados
Inteligência Artificial
```

## 📝 Motivo

Utilize:

```jsx
<textarea />
```

## 🔎 Validação

Não permita envio se:

```
nome estiver vazio
e-mail estiver vazio
idade estiver vazia
motivo estiver vazio
```

Também valide:

```
idade >= 16
```

Se for menor:

```
A idade mínima é 16 anos.
```

## 📨 Envio

Quando estiver tudo correto, mostre:

```javascript
🎉 Inscrição realizada!

Nome: Mariana
E-mail: mariana@email.com
Idade: 22
Área: Front-end
```

## 🧹 Limpeza

Após o envio:

```javascript
setNome("");
setEmail("");
setIdade("");
setArea("Frontend");
setMotivo("");
```

O formulário deve voltar ao estado inicial.

## ✅ Resultado esperado

Antes:

```
INSCRIÇÃO NO EVENTO

Nome:
[                ]

E-mail:
[                ]

Idade:
[                ]

Área:
[ Front-end ▼ ]

Por que deseja participar?
[                  ]

[ Realizar inscrição ]
```

Depois do envio:

```javascript
🎉 Inscrição realizada!

Nome: Mariana
E-mail: mariana@email.com
Idade: 22
Área: Front-end
```

# ✅ Checklist da aula

- Sei criar inputs controlados.

  Sei utilizar value.

  Sei utilizar onChange.

  Sei capturar event.target.value.

  Sei utilizar vários estados em formulários.

  Sei utilizar onSubmit.

  Sei utilizar preventDefault().

  Sei fazer validações básicas.

  Sei limpar campos após o envio.

  Sei utilizar select.

  Sei utilizar textarea.

  Completei os três exercícios.

# 🎯 O que você precisa dominar antes da próxima aula

Você deve entender:

```jsx
<input
  value={nome}
  onChange={(event) =>
    setNome(event.target.value)
  }
/>
```

como:

```
usuário digita
↓
onChange
↓
event.target.value
↓
setNome()
↓
estado atualizado
```

E:

```jsx
<form onSubmit={enviar}>
```

como:

```
usuário envia
↓
função executar
↓
preventDefault()
↓
validar
↓
usar os dados
```

# ⭐ Conclusão

Nesta aula aprendemos a transformar campos de formulário em dados controlados pelo React. 📝⚛️

Agora nossa aplicação consegue:

```
⌨️ receber dados
📦 armazenar dados
🔎 validar dados
📨 processar envio
🧹 limpar os campos
```

A combinação principal foi:

```
useState
+
value
+
onChange
+
onSubmit
```

Na próxima aula vamos aprender a fazer componentes diferentes trabalharem com o mesmo estado:

# 🔗 Aula 13 — Comunicação entre Componentes

Vamos trabalhar com:

```
Componente Pai
↓
Props
↓
Componente Filho
```

e também com funções enviadas por Props para permitir que componentes filhos alterem informações controladas pelo componente pai. ⚛️🚀
