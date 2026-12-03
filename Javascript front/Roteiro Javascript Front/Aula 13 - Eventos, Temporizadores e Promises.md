# Aula 13 — Eventos, Temporizadores e Promises
Status: Não iniciada
## 🎯 Objetivos da aula
Ao final desta aula, você deverá ser capaz de:
Adicionar e remover ouvintes de eventos com addEventListener() e removeEventListener().
Agendar ações com setTimeout() e setInterval().
Explicar os estados de uma Promise e tratar sucesso e erro.
Utilizar async/await com try/catch para aguardar operações assíncronas.
# 1. Retomando os eventos do DOM
Na Aula 12, usamos addEventListener() para reagir a cliques e envios de formulários. Um evento é algo que acontece no navegador; um ouvinte é a função chamada quando esse evento ocorre.
Crie um index.html para acompanhar os exemplos:
```html
<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <title>Aula 13</title>
</head>
<body>
  <button id="botao">Enviar pedido</button>
  <button id="desativar">Desativar aviso</button>
  <p id="status">Aguardando pedido.</p>
  <script src="script.js"></script>
</body>
</html>
```

No arquivo script.js:
```javascript
const botao = document.querySelector("#botao");
const status = document.querySelector("#status");

botao.addEventListener("click", function() {
  status.textContent = "Pedido recebido!";
});
```

O primeiro argumento identifica o evento ("click"); o segundo é a função executada quando o clique acontecer. O código continua a rodar normalmente enquanto espera o usuário clicar.
## 1.1. Removendo um ouvinte
Para remover um ouvinte, precisamos guardar a mesma função usada no cadastro:
```javascript
const desativar = document.querySelector("#desativar");

function avisarClique() {
  console.log("Botão clicado!");
}

botao.addEventListener("click", avisarClique);

desativar.addEventListener("click", function() {
  botao.removeEventListener("click", avisarClique);
  console.log("Aviso desativado.");
});
```

Clique no botão principal antes e depois de desativar o aviso. O primeiro ouvinte, que altera o texto, continua ativo; apenas avisarClique foi removida.
[!tip] 💡
removeEventListener() precisa da mesma referência de função e do mesmo tipo de evento. Uma nova função anônima com texto igual não é a mesma função.
# 2. Temporizadores: executar depois ou repetir
setTimeout() e setInterval() são funções do ambiente do navegador. Elas agendam callbacks e não pausam todo o programa. O tempo informado está em milissegundos: 1000 ms = 1 segundo.
## 2.1. setTimeout()
```javascript
console.log("Pedido enviado.");

const temporizador = setTimeout(function() {
  console.log("Pedido pronto!");
}, 3000);

console.log("A cozinha continua trabalhando.");
```

^rev-agendar-e-cancelar-com-settimeout-e-cleartimeout
As duas mensagens sem espera aparecem primeiro. A mensagem “Pedido pronto!” aparece depois de pelo menos três segundos, quando o navegador puder executar o callback. Se necessário, clearTimeout(temporizador) cancela a execução pendente.
## 2.2. setInterval()
```javascript
let segundos = 0;

const intervalo = setInterval(function() {
  segundos++;
  console.log("Tempo de preparo:", segundos);

  if (segundos === 5) {
    clearInterval(intervalo);
    console.log("Contador encerrado.");
  }
}, 1000);
```

^rev-setinterval
setInterval() agenda execuções repetidas; clearInterval() as interrompe. Os intervalos de tempo são aproximados.
# 3. O desafio de organizar callbacks
Um callback é uma função entregue a outra função para ser executada depois. Eventos e temporizadores usam callbacks. Quando várias tarefas dependem umas das outras, o aninhamento pode dificultar a leitura:
```javascript
buscarPedido(function(pedido) {
  verificarPagamento(pedido, function(pagamento) {
    enviarParaCozinha(pagamento, function(resultado) {
      console.log(resultado);
    });
  });
});
```

Esse exemplo apenas ilustra a estrutura; as funções de pedido não foram implementadas aqui. Promises ajudam a representar o resultado futuro dessas tarefas.
# 4. Promises: um resultado que chegará depois
Uma Promise é um objeto que representa uma operação que pode terminar com sucesso ou falha. Seus estados são: ^rev-criar-uma-promise
Pendente: ainda não terminou.
Cumprida: terminou com sucesso (resolve).
Rejeitada: terminou com erro (reject).
Ela inicia em pendente e pode mudar para cumprida ou rejeitada uma única vez.
Vamos simular a consulta de um pedido, sem usar servidor:
```javascript
function consultarPedido(deveFalhar = false) {
  return new Promise(function(resolve, reject) {
    setTimeout(function() {
      if (deveFalhar) {
        reject(new Error("Não foi possível consultar o pedido."));
      } else {
        resolve({ numero: 12, situacao: "Em preparo" });
      }
    }, 2000);
  });
}
```

O construtor new Promise() recebe uma função com resolve e reject. Aqui, setTimeout() simula a espera; consultar um servidor de verdade exigiria uma requisição, que veremos em outra aula.
## 4.1. Consumindo com then() e catch()
```javascript
consultarPedido()
  .then(function(pedido) {
    console.log("Pedido", pedido.numero, ":", pedido.situacao);
  })
  .catch(function(erro) {
    console.error(erro.message);
  });
```

^rev-consumo-da-promise-com-then-e-catch
then() recebe o valor entregue por resolve(). catch() trata a rejeição. Experimente consultarPedido(true) para testar o erro.
Uma Promise pode terminar imediatamente e ainda assim os callbacks de then() são executados depois do código síncrono atual.
# 5. O mesmo exemplo com async/await
async declara uma função assíncrona; ela sempre retorna uma Promise. await espera o resultado de uma Promise dentro dessa função, sem bloquear a página inteira. ^rev-exibir-o-resultado-com-async-e-await
```javascript
async function mostrarPedido() {
  try {
    status.textContent = "Consultando pedido...";

    const pedido = await consultarPedido();
    status.textContent = "Pedido " + pedido.numero + ": " + pedido.situacao;
  } catch (erro) {
    status.textContent = erro.message;
  }
}

botao.addEventListener("click", mostrarPedido);
```

Use este trecho no lugar dos ouvintes anteriores se estiver testando tudo no mesmo script.js. Caso contrário, um clique executará todos os ouvintes cadastrados.
A execução de mostrarPedido() é suspensa no await; o navegador continua respondendo a outros eventos. Se a Promise for rejeitada, o fluxo segue para catch.
[!note] 🔎
async/await organiza a leitura do código, mas não elimina a necessidade de tratar erros. Neste exemplo, troque para consultarPedido(true) e observe o catch.
# 6. Prática da aula — botão de confirmação
Crie uma página com um botão “Confirmar pedido”, um parágrafo de status e um botão “Cancelar espera”.
Ao clicar em “Confirmar pedido”, mostre “Preparando...”.
Após dois segundos, mostre “Pedido confirmado!” usando setTimeout().
Se clicar em “Cancelar espera” antes de terminar, use clearTimeout() e mostre “Pedido cancelado”.
Depois, adapte a confirmação para uma Promise e apresente o resultado com async/await.
Uma possível resolução da primeira parte
```javascript
<button id="confirmar">Confirmar pedido</button>
<button id="cancelar">Cancelar espera</button>
<p id="resultado">Aguardando.</p>
<script src="script.js"></script>
```

```javascript
const confirmar = document.querySelector("#confirmar");
const cancelar = document.querySelector("#cancelar");
const resultado = document.querySelector("#resultado");
let temporizador;

confirmar.addEventListener("click", function() {
  clearTimeout(temporizador);
  resultado.textContent = "Preparando...";

  temporizador = setTimeout(function() {
    resultado.textContent = "Pedido confirmado!";
    temporizador = undefined;
  }, 2000);
});

cancelar.addEventListener("click", function() {
  if (temporizador !== undefined) {
    clearTimeout(temporizador);
    temporizador = undefined;
    resultado.textContent = "Pedido cancelado.";
  }
});
```

# 7. Perguntas de revisão
O que são evento, ouvinte e callback?
Por que removeEventListener() precisa da mesma função usada em addEventListener()?
Qual a diferença entre setTimeout() e setInterval()?
Para que servem clearTimeout() e clearInterval()?
Quais são os três estados de uma Promise?
Quando then() e catch() são executados?
O que async faz com o valor retornado por uma função?
O await bloqueia toda a página?
Como tratar uma Promise rejeitada ao usar await?
# Resumo da aula
Nesta aula, aprendemos que:
Ouvintes reagem a eventos e podem ser removidos usando a mesma referência de função.
Temporizadores agendam callbacks; seus tempos são aproximados e podem ser cancelados.
Promises representam o sucesso ou a falha de uma operação futura.
then()/catch() e async/await são formas de consumir Promises.
try/catch trata uma rejeição ao usar await.
## 🔜 Próxima aula
Na próxima aula, poderemos aplicar esses conceitos a requisições com fetch(), recebendo dados de uma API e mostrando resultados na página.
// async function mostrarPedido() {
