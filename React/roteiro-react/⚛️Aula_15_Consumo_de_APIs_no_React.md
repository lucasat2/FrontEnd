# Aula 15

Status: Não iniciada

# ⚛️ Aula 15 — Consumo de APIs no React

> [!abstract]
> 🎯 **Tema da aula:** aprendendo a buscar dados externos e exibi-los na interface.

## 🎯 Objetivos da aula

Ao final desta aula, você deverá ser capaz de:

- ✅ entender o que é uma API;

- ✅ entender o que é uma requisição;

- ✅ utilizar fetch();

- ✅ utilizar async/await;

- ✅ trabalhar com JSON;

- ✅ armazenar dados de uma API no estado;

- ✅ criar estados de carregamento;

- ✅ tratar erros simples;

- ✅ buscar dados ao carregar um componente;

- ✅ criar uma interface conectada a dados externos.

# 🌐 1. O que é uma API?

API é uma forma de uma aplicação conversar com outra.

Imagine:

```
Aplicação React
↓
faz uma pergunta
↓
API
↓
responde com dados
```

Por exemplo:

```
React pergunta:
"Qual endereço pertence a este CEP?"

API responde:
"Rua X, Bairro Y, Cidade Z"
```

# 🧠 2. API como uma fonte de dados

Até agora, nossos dados estavam dentro do código.

Exemplo:

```javascript
const usuario = {
  nome: "Ana",
  idade: 25
};
```

Com uma API, os dados podem vir de fora.

Exemplo:

```
Internet
↓
API
↓
JSON
↓
React
↓
Tela
```

# 📦 3. O que é JSON?

Muitas APIs retornam dados em formato JSON.

Exemplo:

```json
{
  "nome": "Ana",
  "idade": 25,
  "cidade": "Juiz de Fora"
}
```

Ele se parece muito com um objeto JavaScript.

Isso facilita bastante o uso no React.

# 📡 4. O que é fetch()?

fetch() é uma função utilizada para fazer requisições.

Exemplo:

```javascript
fetch("https://api.exemplo.com/usuarios");
```

Estamos dizendo:

> Vá até esse endereço e busque os dados.

Mas precisamos esperar a resposta.

Por isso usamos:

# ⏳ async/await

# 🛠️ Mini tutorial 1 — Sua primeira requisição

## 1️⃣ Crie uma função assíncrona

```javascript
async function buscarDados() {
}
```

## 2️⃣ Faça a requisição

```javascript
const resposta = await fetch(
  "https://api.exemplo.com/dados"
);
```

## 3️⃣ Converta para JSON

```javascript
const dados = await resposta.json();
```

## 4️⃣ Veja no console

```javascript
console.log(dados);
```

Estrutura:

```
fetch()
↓
resposta
↓
.json()
↓
dados JavaScript
```

# 🧠 5. Entendendo async e await

Quando escrevemos:

```javascript
await fetch(...)
```

estamos dizendo:

> Espere a resposta antes de continuar.

Por isso a função precisa começar com:

```
async
```

Exemplo:

```javascript
async function buscar() {

  const resposta = await fetch(url);

  const dados = await resposta.json();

}
```

# 📦 6. Guardando dados no estado

Depois de receber os dados, podemos colocar no useState.

Exemplo:

```javascript
const [usuario, setUsuario] = useState(null);
```

Depois:

```javascript
setUsuario(dados);
```

Agora a interface pode utilizar:

```
usuario
```

# 🛠️ Mini tutorial 2 — Salvando resposta no estado

```jsx
import { useState } from "react";

function App() {

  const [dados, setDados] = useState(null);

  async function buscarDados() {

    const resposta = await fetch(
      "https://api.exemplo.com/dados"
    );

    const resultado = await resposta.json();

    setDados(resultado);
  }

  return (
    <div>

      <button onClick={buscarDados}>
        Buscar dados
      </button>

    </div>
  );
}
```

# 🔍 7. Mostrando dados na tela

Imagine que a API retorna:

```json
{
  "nome": "Mariana",
  "cidade": "Juiz de Fora"
}
```

Podemos mostrar:

```jsx
{dados && (
  <div>

    <h2>
      {dados.nome}
    </h2>

    <p>
      {dados.cidade}
    </p>

  </div>
)}
```

O:

```
dados &&
```

garante que só tentaremos mostrar depois que os dados existirem.

# 🛠️ Mini tutorial 3 — Exibindo resultado

```jsx
function App() {

  const [usuario, setUsuario] = useState(null);

  async function buscarUsuario() {

    const resposta = await fetch(
      "https://jsonplaceholder.typicode.com/users/1"
    );

    const dados = await resposta.json();

    setUsuario(dados);
  }

  return (
    <div>

      <button onClick={buscarUsuario}>
        Buscar usuário
      </button>

      {usuario && (
        <div>

          <h2>
            {usuario.name}
          </h2>

          <p>
            {usuario.email}
          </p>

        </div>
      )}

    </div>
  );
}
```

# ⏳ 8. Estado de carregamento

Quando fazemos uma requisição, ela pode demorar.

É importante mostrar algo como:

```
Carregando...
```

Para isso criamos:

```javascript
const [carregando, setCarregando] =
  useState(false);
```

Antes da requisição:

```javascript
setCarregando(true);
```

Depois:

```javascript
setCarregando(false);
```

# 🛠️ Mini tutorial 4 — Criando loading

```javascript
async function buscarUsuario() {

  setCarregando(true);

  const resposta = await fetch(url);

  const dados = await resposta.json();

  setUsuario(dados);

  setCarregando(false);
}
```

Na interface:

```jsx
{carregando && (
  <p>
    ⏳ Carregando...
  </p>
)}
```

# 🚨 9. Tratando erros

Uma requisição pode falhar.

Exemplos:

```
🌐 internet caiu
❌ endereço incorreto
📭 dado não encontrado
🔌 serviço indisponível
```

Podemos utilizar:

```javascript
try
catch
```

# 🛠️ Mini tutorial 5 — try/catch

```javascript
async function buscarDados() {

  try {

    const resposta = await fetch(url);

    const dados = await resposta.json();

    setDados(dados);

  } catch (erro) {

    console.log(erro);

  }

}
```

Se tudo funcionar:

```javascript
try
```

Se ocorrer um erro:

```javascript
catch
```

# 📦 10. Criando um estado de erro

Podemos criar:

```javascript
const [erro, setErro] = useState("");
```

No catch:

```
setErro(
  "Não foi possível carregar os dados"
);
```

Na tela:

```jsx
{erro && (
  <p>
    ❌ {erro}
  </p>
)}
```

# 🛠️ Mini tutorial 6 — Loading + erro

```javascript
async function buscarDados() {

  setCarregando(true);
  setErro("");

  try {

    const resposta = await fetch(url);

    const dados = await resposta.json();

    setDados(dados);

  } catch (erro) {

    setErro(
      "Não foi possível carregar"
    );

  } finally {

    setCarregando(false);

  }

}
```

# 🧠 11. O que é finally?

O bloco:

```
finally
```

executa independentemente do resultado.

Ou seja:

```
sucesso
↓
finally

erro
↓
finally
```

É um bom lugar para:

```javascript
setCarregando(false);
```

# ✅ 12. Verificando se a resposta foi bem-sucedida

fetch() nem sempre gera erro automaticamente quando a API responde com um status ruim.

Podemos verificar:

```javascript
if (!resposta.ok) {
  throw new Error(
    "Erro na requisição"
  );
}
```

Assim conseguimos tratar respostas inválidas.

# 🛠️ Mini tutorial 7 — Verificando response.ok

```javascript
const resposta = await fetch(url);

if (!resposta.ok) {
  throw new Error(
    "Não foi possível buscar os dados"
  );
}

const dados = await resposta.json();
```

Fluxo:

```
fetch
↓
resposta chegou
↓
resposta.ok?
↓
sim → processa
não → erro
```

# 🔄 13. Buscando dados ao carregar o componente

Na aula anterior vimos:

```javascript
useEffect(() => {
}, []);
```

Podemos combinar isso com uma API.

Exemplo:

```javascript
useEffect(() => {
  buscarDados();
}, []);
```

Agora os dados serão buscados quando o componente carregar.

# 🛠️ Mini tutorial 8 — API com useEffect

```jsx
import {
  useEffect,
  useState
} from "react";

function App() {

  const [usuario, setUsuario] =
    useState(null);

  async function buscarUsuario() {

    const resposta = await fetch(
      "https://jsonplaceholder.typicode.com/users/1"
    );

    const dados = await resposta.json();

    setUsuario(dados);
  }

  useEffect(() => {
    buscarUsuario();
  }, []);

  return (
    <div>

      {usuario && (
        <h1>
          {usuario.name}
        </h1>
      )}

    </div>
  );
}
```

Agora não precisamos de um botão para iniciar a busca.

# 🔎 14. Fazendo busca por valor digitado

Também podemos usar um formulário.

Exemplo:

```javascript
const [cep, setCep] = useState("");
```

O usuário digita:

```
36000000
```

Ao clicar em buscar, fazemos uma requisição usando esse valor.

# 🛠️ Mini tutorial 9 — Montando uma URL dinâmica

```javascript
const url =
  `https://viacep.com.br/ws/${cep}/json/`;
```

Se:

```javascript
cep = 36000000
```

a URL será:

```javascript
https://viacep.com.br/ws/36000000/json/
```

Assim podemos consultar dados diferentes.

# 📍 15. Consulta de CEP

Vamos montar:

```javascript
async function buscarCep() {

  const resposta = await fetch(
    `https://viacep.com.br/ws/${cep}/json/`
  );

  const dados = await resposta.json();

  setEndereco(dados);
}
```

O resultado pode possuir informações como:

```
logradouro
bairro
localidade
uf
```

# 🛠️ Mini tutorial 10 — Consulta de CEP completa

```jsx
import { useState } from "react";

function App() {

  const [cep, setCep] = useState("");
  const [endereco, setEndereco] =
    useState(null);

  const [carregando, setCarregando] =
    useState(false);

  const [erro, setErro] = useState("");

  async function buscarCep() {

    if (cep.trim() === "") {
      setErro("Digite um CEP");
      return;
    }

    setCarregando(true);
    setErro("");
    setEndereco(null);

    try {

      const resposta = await fetch(
        `https://viacep.com.br/ws/${cep}/json/`
      );

      if (!resposta.ok) {
        throw new Error(
          "Erro na consulta"
        );
      }

      const dados = await resposta.json();

      if (dados.erro) {
        setErro(
          "CEP não encontrado"
        );
        return;
      }

      setEndereco(dados);

    } catch (erro) {

      setErro(
        "Não foi possível consultar o CEP"
      );

    } finally {

      setCarregando(false);

    }
  }

  return (
    <div>

      <h1>
        📍 Consulta de CEP
      </h1>

      <input
        placeholder="Digite o CEP"
        value={cep}
        onChange={(event) =>
          setCep(event.target.value)
        }
      />

      <button onClick={buscarCep}>
        Buscar
      </button>

      {carregando && (
        <p>
          ⏳ Consultando...
        </p>
      )}

      {erro && (
        <p>
          ❌ {erro}
        </p>
      )}

      {endereco && (
        <div>

          <p>
            Rua: {endereco.logradouro}
          </p>

          <p>
            Bairro: {endereco.bairro}
          </p>

          <p>
            Cidade: {endereco.localidade}
          </p>

          <p>
            Estado: {endereco.uf}
          </p>

        </div>
      )}

    </div>
  );
}

export default App;
```

# 🧠 16. Estados comuns ao consumir APIs

É muito comum termos:

```javascript
const [dados, setDados] = useState(null);
```

```javascript
const [carregando, setCarregando] =
  useState(false);
```

```javascript
const [erro, setErro] = useState("");
```

Cada um possui uma função:

```
dados
↓
resposta da API

carregando
↓
requisição acontecendo

erro
↓
algo deu errado
```

# 🔀 17. Estados diferentes da interface

Uma tela que usa API normalmente pode estar em estados diferentes.

## Antes da busca

```
Digite algo para pesquisar
```

```
⏳ Carregando...
```

```
✅ Dados encontrados
```

```
❌ Não foi possível carregar
```

Essa preocupação melhora bastante a experiência do usuário.

# 🚨 18. Erros comuns

## ❌ Esquecer await

Evite:

```javascript
const resposta = fetch(url);
```

quando precisa esperar a resposta.

Use:

```javascript
const resposta = await fetch(url);
```

## ❌ Esquecer .json()

A resposta ainda precisa ser convertida.

```javascript
const dados =
  await resposta.json();
```

## ❌ Usar dados antes de existirem

Evite:

```jsx
<h1>
  {usuario.name}
</h1>
```

quando:

```javascript
usuario = null
```

Prefira:

```jsx
{usuario && (
  <h1>
    {usuario.name}
  </h1>
)}
```

## ❌ Não limpar erros anteriores

Antes de uma nova busca, pode ser útil:

```javascript
setErro("");
```

Assim uma mensagem antiga não permanece na tela.

## ❌ Esquecer loading no finally

Se ocorrer erro antes de:

```javascript
setCarregando(false);
```

o loading poderia ficar preso.

Por isso:

```
finally
```

é útil.

# 🧠 Revisão rápida

## ❓ Como fazer uma requisição?

```javascript
const resposta =
  await fetch(url);
```

## ❓ Como converter para JSON?

```javascript
const dados =
  await resposta.json();
```

## ❓ Como guardar a resposta?

```javascript
setDados(dados);
```

## ❓ Como tratar erros?

```javascript
try {
  // código
} catch (erro) {
  // tratamento
}
```

## ❓ Como buscar ao carregar?

```javascript
useEffect(() => {
  buscarDados();
}, []);
```

# 🧪 Exercício 1 — Buscar usuário

Utilize:

```
JSONPlaceholder
```

para buscar um usuário.

Exemplo de endpoint:

```javascript
https://jsonplaceholder.typicode.com/users/1
```

Crie um botão:

```
👤 Buscar usuário
```

Mostre:

```
Nome
E-mail
Telefone
Site
```

Crie também:

```
⏳ Carregando...
```

enquanto a requisição estiver acontecendo.

# 🧪 Exercício 2 — Buscar post

Crie um estado:

```
postId
```

O usuário deverá digitar um número.

Utilize uma API para buscar:

```javascript
https://jsonplaceholder.typicode.com/posts/1
```

Substitua o último número pelo valor digitado.

Mostre:

```
📝 Título

Texto do post
```

Se ocorrer erro, mostre uma mensagem na interface.

# 🚀 Exercício 3 — Prática maior: Consulta de CEP

Crie uma aplicação chamada:

```
consulta-cep
```

Ela deverá permitir pesquisar um endereço através de um CEP.

## ⚡ Estados

Crie:

```
cep
endereco
carregando
erro
```

## 🔎 Campo de busca

Mostre:

```
Digite o CEP:

[ 36000000 ]

[ Buscar endereço ]
```

## 🌐 Requisição

Utilize:

```javascript
fetch(
  `https://viacep.com.br/ws/${cep}/json/`
)
```

## ⏳ Durante a consulta

Mostre:

```
⏳ Consultando endereço...
```

## ❌ Em caso de erro

Mostre:

```
Não foi possível encontrar o CEP.
```

## 📍 Em caso de sucesso

Mostre:

```
📍 ENDEREÇO ENCONTRADO

Rua: ...
Bairro: ...
Cidade: ...
Estado: ...
CEP: ...
```

## 🧹 Nova pesquisa

Antes de buscar outro CEP:

```javascript
setEndereco(null);
setErro("");
```

Assim a pesquisa anterior é limpa.

## ✅ Resultado esperado

Inicialmente:

```
📍 CONSULTA DE CEP

[ Digite o CEP ]

[ Buscar ]
```

Durante:

```
⏳ Consultando endereço...
```

Depois:

```
📍 ENDEREÇO ENCONTRADO

Rua: Avenida Exemplo
Bairro: Centro
Cidade: Juiz de Fora
Estado: MG
CEP: 36000-000
```

# ✅ Checklist da aula

- Entendi o que é uma API.

  Entendi o que é JSON.

  Sei utilizar fetch().

  Sei utilizar async/await.

  Sei utilizar .json().

  Sei salvar dados em estado.

  Sei criar loading.

  Sei tratar erros com try/catch.

  Sei utilizar finally.

  Sei verificar response.ok.

  Sei combinar API com useEffect.

  Completei os três exercícios.

# 🎯 O que você precisa dominar antes da próxima aula

Você deve entender este fluxo:

```
React
↓
fetch()
↓
API
↓
resposta
↓
.json()
↓
dados
↓
setState()
↓
interface
```

Também deve compreender a sequência:

```javascript
setCarregando(true);

try {
  // buscar dados
} catch {
  // tratar erro
} finally {
  setCarregando(false);
}
```

como uma estrutura básica para lidar com requisições.

# ⭐ Conclusão

Nesta aula nossa aplicação começou a conversar com sistemas externos. 🌐⚛️

Agora conseguimos:

```
📡 fazer requisições
📦 receber dados
⏳ mostrar carregamento
❌ tratar erros
🖥️ exibir resultados
```

A combinação principal foi:

```javascript
fetch()
+
async/await
+
useState
+
useEffect
```

Na próxima aula vamos trabalhar com dados já carregados e permitir que o usuário encontre exatamente o que procura:

# 🔎 Aula 16 — Filtros e Busca

Vamos combinar:

```javascript
input
+
useState
+
filter()
+
listas
```

para criar buscas e filtros dinâmicos em React. ⚛️🚀
