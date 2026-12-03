# Aula 14 — Execução Síncrona, Assíncrona e Async/Await
Status: Não iniciada
## 🎯 Objetivos da aula
Compreender a diferença entre operações síncronas e assíncronas.
Identificar quando utilizar callbacks, Promises e async/await.
Observar a ordem de execução e buscar dados de uma API.
Na aula 13, conhecemos eventos, temporizadores e Promises. Agora vamos entender melhor o fluxo de execução e aplicar esses conceitos com fetch().
# 1. Operações síncronas
No fluxo síncrono, as instruções são executadas em sequência: a próxima começa depois que a anterior termina.
```javascript
console.log("Início");

for (let i = 1; i <= 10000; i++) {
  if (i === 10000) {
    console.log("Operação terminada");
  }
}

console.log("Fim");
```

Saída:
```javascript
Início
Operação terminada
Fim
```

Uma tarefa síncrona demorada ocupa a thread principal e pode impedir que a página responda a cliques enquanto ela executa.
# 2. Operações assíncronas
Uma operação assíncrona permite iniciar uma tarefa e continuar o fluxo sem esperar seu resultado. Isso é útil em requisições de rede e temporizadores.
```javascript
console.log("Início");

setTimeout(() => {
  console.log("Executando depois da espera...");
}, 2000);

console.log("Fim");
```

Saída:
```javascript
Início
Fim
Executando depois da espera...
```

O navegador agenda o callback e continua executando o restante. O callback poderá executar depois de pelo menos dois segundos, quando a thread principal estiver disponível.
## 2.1. Uma visão simples da event loop
O código em execução ocupa a pilha de chamadas. O ambiente do navegador gerencia tarefas como temporizadores e requisições. Quando chega o momento de executar callbacks ou continuar uma função suspensa, esse trabalho aguarda sua vez.
A event loop coordena esse fluxo. O código síncrono atual termina antes de essas continuações executarem.
```javascript
console.log("A");

setTimeout(() => console.log("B"), 0);

console.log("C");
```

Resultado: A → C → B. Mesmo com zero milissegundos, o callback não interrompe o código atual.
[!tip] 💡
Assíncrono não significa que todo o código executa ao mesmo tempo. Um cálculo pesado dentro de um callback ainda pode travar a interface quando esse callback executar.
# 3. Callbacks, Promises e async/await
## 3.1. Callbacks
Um callback é uma função passada como argumento para outra função. O exemplo de setTimeout() usa um callback para executar uma ação depois da espera.
Nem todo callback é assíncrono: o callback de map(), por exemplo, executa durante a chamada do método.
Quando várias tarefas assíncronas dependem umas das outras, callbacks muito aninhados podem dificultar a leitura: é o chamado callback hell.
## 3.2. Promises
Uma Promise representa o resultado de uma operação. Pode estar pendente, cumprida ou rejeitada; também pode permanecer pendente se a operação nunca concluir.
Vamos simular a espera sem depender da internet:
```javascript
function esperar(ms) {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Espera concluída!"), ms);
  });
}

esperar(2000)
  .then((mensagem) => {
    console.log(mensagem);
  })
  .catch((erro) => {
    console.error(erro.message);
  });

console.log("Continuando...");
```

then() trata o sucesso; catch() trata erros. Essa simulação só cumpre a Promise, mas uma requisição real também pode falhar.
## 3.3. Async/await
É outra maneira de consumir Promises:
```javascript
async function executar() {
  console.log("Antes da espera");

  const mensagem = await esperar(2000);

  console.log(mensagem);
  console.log("Depois da espera");
}

executar();
console.log("Código fora da função");
```

Execute junto da definição de esperar(), sem a chamada anterior com then().
Saída:
```javascript
Antes da espera
Código fora da função
Espera concluída!
Depois da espera
```

async: declara uma função que sempre retorna uma Promise.
await: suspende a continuação dessa função até obter o resultado.
O código fora da função continua executando.
Se a Promise for rejeitada, await lança um erro que podemos tratar com try/catch.
[!note] 🔎
Adicionar async não transforma um cálculo pesado em uma tarefa que libera a interface. Nos exemplos desta aula, usamos await dentro de funções async.
# 4. Buscando dados com fetch()
fetch() faz uma requisição HTTP e retorna uma Promise. Vamos consultar uma tarefa de uma API de demonstração:
```javascript
async function obterDados() {
  try {
    console.log("Buscando dados...");

    const resposta = await fetch(
      "https://jsonplaceholder.typicode.com/todos/1"
    );

    if (!resposta.ok) {
      throw new Error("Erro HTTP: " + resposta.status);
    }

    const dados = await resposta.json();
    console.log("Dados recebidos:", dados);
  } catch (erro) {
    console.error("Não foi possível buscar os dados:", erro.message);
  }
}

obterDados();
console.log("Código continua rodando...");
```

Como acompanhar o exemplo:
“Buscando dados...” aparece ao chamar a função.
O primeiro await aguarda a resposta HTTP.
“Código continua rodando...” aparece enquanto a função espera.
resposta.ok indica se o status HTTP está entre 200 e 299.
resposta.json() lê o corpo e interpreta o JSON; também retorna uma Promise.
Os dados aparecem no console, ou o catch mostra o erro.
fetch() não rejeita automaticamente por status como 404 ou 500. Por isso verificamos resposta.ok e lançamos um erro nesses casos.
# 5. Prática — mostrar a tarefa na página
Crie dois arquivos e abra a página pelo Live Server. Este exemplo precisa de internet.
index.html
```html
<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <title>Aula 14 — Async e Await</title>
</head>
<body>
  <h1>Consulta de tarefa</h1>
  <button id="buscar">Buscar tarefa</button>
  <p id="status" aria-live="polite">Aguardando consulta.</p>
  <p id="titulo"></p>

  <script src="script.js"></script>
</body>
</html>
```

script.js
```javascript
const botao = document.querySelector("#buscar");
const status = document.querySelector("#status");
const titulo = document.querySelector("#titulo");

async function buscarTarefa() {
  botao.disabled = true;
  status.textContent = "Carregando...";
  titulo.textContent = "";

  try {
    const resposta = await fetch(
      "https://jsonplaceholder.typicode.com/todos/1"
    );

    if (!resposta.ok) {
      throw new Error("Erro HTTP: " + resposta.status);
    }

    const tarefa = await resposta.json();

    titulo.textContent = tarefa.title;
    status.textContent = tarefa.completed
      ? "Tarefa concluída."
      : "Tarefa pendente.";
  } catch (erro) {
    status.textContent = "Não foi possível carregar a tarefa.";
    console.error(erro);
  } finally {
    botao.disabled = false;
  }
}

botao.addEventListener("click", buscarTarefa);
```

O try contém a tentativa de consulta; o catch trata a falha; o finally reativa o botão tanto no sucesso quanto no erro. O botão desativado evita consultas repetidas enquanto a anterior está em andamento.
## 🧩 Desafios
Troque o ID da tarefa de 1 para 2 e observe o resultado.
Adicione um input numérico para escolher o ID. Valide se é um inteiro positivo antes da consulta.
Teste um ID inexistente e observe a mensagem de erro.
Explique por que usamos dois await e por que o botão é reativado no finally.
# 6. Resumo e revisão
Quando usar operações assíncronas?
Para consultar APIs e serviços externos.
Para agendar ações sem pausar todo o programa.
Para aguardar operações de entrada e saída, como acesso a arquivos ou banco de dados no servidor, usando APIs assíncronas.
Perguntas de revisão
Por que “Fim” aparece antes do callback de setTimeout?
Um callback é sempre assíncrono?
O que uma função async retorna?
O await bloqueia a página inteira?
Qual a diferença entre catch e finally?
Por que verificamos resposta.ok?
## 📚 Material de apoio
Aula 14 da Codi Academy — referência enviada pelo professor; página não acessível durante a elaboração.
MDN — Funções async
MDN — setTimeout
MDN — Usando a Fetch API
