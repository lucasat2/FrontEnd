# Aula 18 — APIs REST e Requisições HTTP com Fetch
Status: Não iniciada
## 🎯 Objetivos da aula
Entender como APIs HTTP permitem a comunicação entre sistemas.
Consumir recursos com fetch() e async/await.
Relacionar métodos HTTP às operações de uma API.
Manipular e exibir dados com map(), filter() e DOM.
Esta aula reúne eventos, arrays, JSON e programação assíncrona em uma aplicação prática.
# 1. O que é uma API?
Uma API (Interface de Programação de Aplicações) define como um software pode utilizar funcionalidades de outro. Podemos consultar clima, usuários, produtos ou pedidos.
Existem APIs que não usam HTTP, como as APIs do DOM. Aqui estudaremos APIs web acessadas por HTTP.
O front-end envia uma requisição; o servidor processa e devolve uma resposta. Essa resposta pode conter JSON, texto, arquivos ou nenhum corpo.
## 1.1. Vocabulário essencial
Recurso: algo acessado na API, como usuário ou tarefa.
Endpoint: endereço de uma operação ou recurso.
Método HTTP: ação solicitada.
Headers: informações sobre a requisição ou resposta.
Body: conteúdo enviado ou recebido.
Status HTTP: código que informa o resultado.
Exemplo: em GET https://jsonplaceholder.typicode.com/users/1, o método é GET e a URL identifica o usuário 1.
# 2. APIs RESTful e métodos HTTP
REST significa Representational State Transfer (Transferência de Estado Representacional). Criado em 2000 por Roy Fielding, ele define como os computadores devem se comunicar na web utilizando o protocolo HTTP.
APIs que seguem seus princípios são chamadas RESTful. Usar HTTP e JSON, por si só, não garante que uma API siga REST.
Recursos: As entidades ou dados de negócio manipulados pela API são considerados recursos (como usuarios, produtos ou pedidos). Cada tipo de recurso é acessado por meio de uma URL base específica (Endpoint). Ex: https://exemplo.com.
Stateless (Sem estado): Cada requisição feita pelo cliente ao servidor deve conter todas as informações necessárias para ser compreendida. O servidor não guarda memória de requisições anteriores.
Formatos de dados: A comunicação geralmente usa formatos leves e universais, sendo o JSON o mais popular, embora também aceite XML.
Verbos HTTP: O REST utiliza os métodos nativos do HTTP para indicar qual ação está sendo feita no recurso (CRUD):
O contrato da API define campos, respostas e operações disponíveis. Consulte a documentação antes de integrar.
## 2.1. Status que você encontrará
200: operação bem-sucedida.
201: recurso criado.
204: sucesso sem corpo de resposta.
400: requisição inválida.
401: autenticação ausente ou inválida.
403: acesso proibido.
404: recurso não encontrado.
500: erro interno no servidor.
# 3. Consultando com fetch()
fetch() é fornecido pelo ambiente, como o navegador, e retorna uma Promise.
```javascript
async function obterUsuarios() {
  try {
    const resposta = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!resposta.ok) {
      throw new Error("Erro HTTP: " + resposta.status);
    }

    const usuarios = await resposta.json();

    usuarios.forEach((usuario) => {
      console.log(usuario.name, usuario.email);
    });
  } catch (erro) {
    console.error("Falha na consulta:", erro.message);
  }
}

obterUsuarios();
```

GET é o método padrão. Não precisamos enviar Content-Type em uma consulta sem corpo.
fetch() não rejeita automaticamente por status 404 ou 500: verificamos resposta.ok. Falhas de rede ou leitura do JSON também podem chegar ao catch.
## 3.1. A mesma consulta com then()
```javascript
fetch("https://jsonplaceholder.typicode.com/users")
  .then((resposta) => {
    if (!resposta.ok) {
      throw new Error("Erro HTTP: " + resposta.status);
    }
    return resposta.json();
  })
  .then((usuarios) => console.log(usuarios))
  .catch((erro) => console.error(erro.message));
```

São duas formas de consumir Promises. Escolha uma forma para cada exemplo e evite executar ambas se quiser fazer apenas uma consulta.
# 4. Criar, atualizar e excluir tarefas
O JSONPlaceholder é uma API de demonstração. POST, PUT, PATCH e DELETE são simulados e não persistem as alterações. Execute os exemplos separadamente: um POST não cria uma tarefa consultável depois.
Para reduzir repetição, defina primeiro esta função:
```javascript
const BASE_URL = "https://jsonplaceholder.typicode.com";

async function requisitar(caminho, opcoes = {}) {
  const resposta = await fetch(BASE_URL + caminho, opcoes);

  if (!resposta.ok) {
    throw new Error("Erro HTTP: " + resposta.status);
  }

  if (resposta.status === 204) {
    return null;
  }

  const texto = await resposta.text();
  return texto ? JSON.parse(texto) : null;
}
```

Essa função foi feita para respostas JSON ou vazias. Outras APIs podem exigir outro tratamento.
## 4.1. POST — criar
```javascript
async function criarTarefa() {
  try {
    const tarefa = await requisitar("/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: 1,
        title: "Estudar JavaScript",
        completed: false
      })
    });

    console.log("Criação simulada:", tarefa);
  } catch (erro) {
    console.error(erro.message);
  }
}

criarTarefa();
4.2. GET — consultar
```

```javascript
async function listarTarefas() {
  try {
    const tarefas = await requisitar("/todos?userId=1");
    console.log(tarefas);
  } catch (erro) {
    console.error(erro.message);
  }
}

listarTarefas();
```

A parte depois de ? contém um parâmetro de consulta. Aqui filtramos pelo usuário.
## 4.3. PUT — substituir
```javascript
async function substituirTarefa() {
  try {
    const tarefa = await requisitar("/todos/1", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: 1,
        userId: 1,
        title: "Estudar JavaScript — atualizado",
        completed: true
      })
    });

    console.log("Substituição simulada:", tarefa);
  } catch (erro) {
    console.error(erro.message);
  }
}

substituirTarefa();
4.4. PATCH — atualizar parte
```

```javascript
async function concluirTarefa() {
  try {
    const tarefa = await requisitar("/todos/1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: true })
    });

    console.log("Atualização simulada:", tarefa);
  } catch (erro) {
    console.error(erro.message);
  }
}

concluirTarefa();
4.5. DELETE — excluir
```

```javascript
async function excluirTarefa() {
  try {
    await requisitar("/todos/1", { method: "DELETE" });
    console.log("Exclusão simulada com sucesso.");
  } catch (erro) {
    console.error(erro.message);
  }
}

excluirTarefa();
```

Uma API pode retornar 204 no DELETE. Nesse caso, não tente interpretar um corpo inexistente com json().
# 5. Manipulando os dados
Dentro de uma função async, após consultar usuários:
```javascript
const usuarios = await requisitar("/users");

const nomes = usuarios.map((usuario) => usuario.name);
const selecionados = usuarios.filter((usuario) =>
  usuario.name.toLowerCase().includes("leanne")
);

console.log(nomes);
console.log(selecionados);
```

map() transforma os itens; filter() seleciona os que atendem à condição. Filtrar no navegador não altera os dados do servidor.
# 6. Projeto de encerramento — lista de usuários
Crie os arquivos e abra pelo Live Server.
index.html
```html
<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lista de usuários</title>
</head>
<body>
  <h1>Usuários</h1>
  <button id="carregar">Carregar usuários</button>

  <label for="busca">Buscar por nome:</label>
  <input id="busca" type="search">

  <p id="status" aria-live="polite">Aguardando consulta.</p>
  <ul id="lista"></ul>

  <script src="script.js"></script>
</body>
</html>
```

script.js — exemplo independente dos anteriores
```javascript
const botao = document.querySelector("#carregar");
const busca = document.querySelector("#busca");
const status = document.querySelector("#status");
const lista = document.querySelector("#lista");

let usuarios = [];

function renderizar() {
  const termo = busca.value.trim().toLowerCase();

  const filtrados = usuarios.filter((usuario) =>
    usuario.name.toLowerCase().includes(termo)
  );

  lista.replaceChildren();

  filtrados.forEach((usuario) => {
    const item = document.createElement("li");
    item.textContent = usuario.name + " — " + usuario.email;
    lista.append(item);
  });

  status.textContent = filtrados.length + " usuário(s) encontrado(s).";
}

async function carregarUsuarios() {
  botao.disabled = true;
  status.textContent = "Carregando...";

  try {
    const resposta = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!resposta.ok) {
      throw new Error("Erro HTTP: " + resposta.status);
    }

    const dados = await resposta.json();

    if (!Array.isArray(dados)) {
      throw new Error("Resposta inesperada.");
    }

    usuarios = dados;
    renderizar();
  } catch (erro) {
    status.textContent = "Não foi possível carregar os usuários.";
    console.error(erro);
  } finally {
    botao.disabled = false;
  }
}

botao.addEventListener("click", carregarUsuarios);
busca.addEventListener("input", renderizar);
```

Os dados ficam em memória. A busca reutiliza o array sem fazer uma nova requisição a cada tecla. textContent exibe os dados como texto.
## Desafios
Mostre também a cidade do usuário.
Exiba uma mensagem específica quando a busca não encontrar resultados.
Crie uma versão que consulta tarefas e filtra as pendentes.
Teste no modo Offline e confirme que o botão volta a funcionar.
Inspecione URL, método, status e resposta na aba Network.
# 7. Cuidados na integração
CORS: o servidor define quais origens podem acessar a resposta pelo navegador. Bibliotecas e mode: "no-cors" não liberam a leitura de uma resposta bloqueada.
Autenticação: algumas APIs exigem token ou cookie. Envie credenciais apenas conforme o contrato.
Segredos: chaves secretas de serviço não devem estar no código entregue ao navegador.
Limites de uso: consulte a documentação para conhecer quotas e paginação.
Dados: uma resposta JSON válida ainda precisa ter a estrutura esperada.
# ✅ Resumo da aula 18
Você integrou JavaScript a APIs usando HTTP, JSON, Promises e DOM. Praticou GET, POST, PUT, PATCH e DELETE, tratamento de erros e manipulação de arrays.
## Perguntas de revisão
O que é um endpoint?
Qual é a diferença entre PUT e PATCH?
fetch() rejeita por um status 404?
Como tratar uma resposta 204?
Qual a diferença entre filtrar na API e no navegador?
Por que uma biblioteca HTTP não resolve CORS sozinha?
## 📚 Material de apoio
MDN — Usando Fetch
MDN — Métodos HTTP
JSONPlaceholder
## 🔜 Aula extra
Na aula 19, conheceremos ferramentas que simplificam requisições e ajudam a gerenciar dados de APIs.
