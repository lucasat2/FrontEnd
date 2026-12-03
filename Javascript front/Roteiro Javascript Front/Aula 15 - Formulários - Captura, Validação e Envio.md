# Aula 15 — Formulários: Captura, Validação e Envio
Status: Não iniciada
## 🎯 Objetivos da aula
Capturar os dados de um formulário HTML com JavaScript.
Validar campos antes de enviar os dados.
Enviar um formulário com fetch(), sem recarregar a página.
Exibir mensagens de carregamento, sucesso e erro.
Na aula 14, buscamos dados de uma API com fetch() e async/await. Agora vamos enviar os dados preenchidos pelo usuário.
# 1. Estrutura de um formulário HTML
Crie um index.html e um script.js. Abra a página com o Live Server.
```html
<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aula 15 — Formulários</title>
</head>
<body>
  <h1>Cadastro de cliente</h1>

  <form id="meuFormulario">
    <div>
      <label for="nome">Nome:</label>
      <input type="text" id="nome" name="nome"
             required minlength="2" maxlength="100">
    </div>

    <div>
      <label for="email">E-mail:</label>
      <input type="email" id="email" name="email" required>
    </div>

    <button type="submit" id="enviar">Enviar</button>
  </form>

  <p id="mensagem" aria-live="polite"></p>

  <script src="script.js"></script>
</body>
</html>
```

Entendendo os atributos:
id: identifica o elemento e permite selecioná-lo no DOM.
for do label: deve ter o mesmo valor do id do campo associado.
name: identifica o campo na coleta de dados do formulário.
required: torna o preenchimento obrigatório.
minlength e maxlength: definem limites de tamanho.
type="email": ativa a verificação de formato feita pelo navegador.
type="submit": solicita o envio do formulário.
# 2. Capturando dados com JavaScript
Coloque este exemplo no script.js:
```javascript
const formulario = document.querySelector("#meuFormulario");

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  const nome = document.querySelector("#nome").value;
  const email = document.querySelector("#email").value;

  console.log({ nome, email });
});
```

submit ocorre ao enviar o formulário, inclusive pelo teclado.
event.preventDefault() cancela o envio padrão, que normalmente causa uma navegação ou recarregamento.
value retorna o valor atual do campo.
{ nome, email } cria um objeto com os valores capturados.
Prefira ouvir o evento submit no formulário, pois ouvir apenas o clique do botão não cobre todas as formas de envio.
## 2.1. Outra forma: elements
O formulário também oferece uma coleção dos seus controles:
```javascript
const campoNome = formulario.elements.namedItem("nome");
const campoEmail = formulario.elements.namedItem("email");

console.log(campoNome.value);
console.log(campoEmail.value);
```

Execute esse trecho dentro do evento para ler os valores no momento do envio. Os nomes usados em namedItem() correspondem aos atributos name dos campos.
## 2.2. Conhecendo FormData
```javascript
const dados = new FormData(formulario);

console.log(dados.get("nome"));
console.log(dados.get("email"));
```

Também deve ser criado no momento da captura. FormData coleta os controles que participam do envio, como campos habilitados com name; checkboxes desmarcados não entram na coleta.
Para o formulário simples desta aula, podemos obter um objeto:
```javascript
const cliente = Object.fromEntries(new FormData(formulario));
console.log(cliente);
```

Se vários campos tiverem o mesmo name, essa conversão guarda apenas o último valor de cada chave. Nesse caso, use getAll() para obter todos os valores.
# 3. Validando o formulário
## 3.1. Validação nativa do HTML
Antes de disparar um envio normal, o navegador verifica regras como required, type="email" e minlength.
Experimente enviar:
Os campos vazios.
Um e-mail sem o símbolo @.
Um nome com apenas uma letra.
Se um campo estiver inválido, o navegador bloqueia o envio e apresenta uma mensagem. Nesse fluxo, o evento submit não é disparado.
## 3.2. Complementando com JavaScript
required não rejeita um nome formado apenas por espaços. Use trim() para remover espaços do início e do fim antes de validar.
Substitua o script anterior por este exemplo:
```javascript
const formulario = document.querySelector("#meuFormulario");
const mensagem = document.querySelector("#mensagem");
const campoNome = formulario.elements.namedItem("nome");
const campoEmail = formulario.elements.namedItem("email");

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  const nome = campoNome.value.trim();
  const email = campoEmail.value.trim();

  if (nome.length < 2) {
    mensagem.textContent = "Digite um nome com pelo menos 2 caracteres.";
    campoNome.focus();
    return;
  }

  mensagem.textContent = "Dados válidos para envio.";
  console.log({ nome, email });
});
```

return encerra o callback antes de continuar. focus() leva o foco ao campo que precisa ser corrigido.
## 3.3. E a expressão regular de e-mail?
Neste formulário, vamos aproveitar type="email" em vez de criar uma regex própria. Regex simples podem rejeitar endereços válidos ou aceitar formatos indesejados.
Uma verificação de formato não comprova que a caixa de e-mail existe ou pertence ao usuário. Essa confirmação exige outro fluxo, como enviar um link de verificação.
[!tip] 💡
A validação no navegador melhora a experiência do usuário. O servidor também precisa validar os dados, pois requisições podem ser enviadas sem passar pelo formulário.
^rev-validacao-tambem-no-servidor
# 4. Enviando sem recarregar a página
Vamos unir captura, validação e requisição assíncrona. Usaremos o JSONPlaceholder, uma API de demonstração que simula a criação e devolve uma resposta, mas não salva o cadastro de forma persistente. Use dados fictícios.
Mantenha o HTML inicial e substitua todo o script.js por:
```javascript
const formulario = document.querySelector("#meuFormulario");
const campoNome = formulario.elements.namedItem("nome");
const campoEmail = formulario.elements.namedItem("email");
const botao = document.querySelector("#enviar");
const mensagem = document.querySelector("#mensagem");

let enviando = false;

formulario.addEventListener("submit", async function(event) {
  event.preventDefault();

  if (enviando) {
    return;
  }

  const nome = campoNome.value.trim();
  const email = campoEmail.value.trim();

  if (nome.length < 2) {
    mensagem.textContent = "Digite um nome com pelo menos 2 caracteres.";
    campoNome.focus();
    return;
  }

  const cliente = { nome, email };

  enviando = true;
  botao.disabled = true;
  mensagem.textContent = "Enviando...";

  try {
    const resposta = await fetch(
      "https://jsonplaceholder.typicode.com/posts",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(cliente)
      }
    );

    if (!resposta.ok) {
      throw new Error("Erro HTTP: " + resposta.status);
    }

    const resultado = await resposta.json();

    mensagem.textContent = "Envio simulado com sucesso!";
    console.log("Resposta da API:", resultado);

    formulario.reset();
  } catch (erro) {
    mensagem.textContent = "Não foi possível enviar. Tente novamente.";
    console.error(erro);
  } finally {
    enviando = false;
    botao.disabled = false;
  }
});
4.1. Entendendo o envio
```

Capturamos e validamos os dados.
method: "POST" indica o método HTTP usado para enviar o objeto.
Content-Type: application/json informa o formato do corpo da requisição.
JSON.stringify(cliente) transforma o objeto em texto JSON.
await fetch() aguarda a resposta.
resposta.ok verifica se o status HTTP está entre 200 e 299.
await resposta.json() lê e interpreta o JSON retornado.
reset() limpa o formulário após o sucesso.
finally reativa o envio tanto no sucesso quanto na falha.
[!note] 🔎
preventDefault() não envia dados por conta própria. Neste exemplo, quem faz a requisição é fetch(). O bloqueio do botão e a variável enviando evitam novos envios enquanto a requisição está pendente.
## 4.2. Como verificar no navegador
Abra as ferramentas do desenvolvedor e a aba Network/Rede. Envie o formulário e observe:
O endereço da requisição e o método POST.
O corpo enviado em Payload.
O status HTTP e o conteúdo em Response/Resposta.
Na aba Console, observe o objeto retornado. A página continua aberta sem recarregar.
## 4.3. JSON ou FormData?
Neste exemplo, a API recebe JSON. Algumas APIs recebem FormData, especialmente quando há upload de arquivos:
```javascript
// Alternativa: use apenas se a API aceitar multipart/form-data.
const dados = new FormData(formulario);

const resposta = await fetch("/clientes", {
  method: "POST",
  body: dados
});
```

Esse trecho precisa estar em uma função async e exige um endpoint real /clientes. Ele é uma alternativa ao envio JSON, não uma etapa adicional do exemplo anterior.
Ao enviar FormData, deixe o navegador definir o Content-Type e o separador multipart automaticamente.
# 5. 🧩 Prática e desafios
Execute o formulário com nome e e-mail fictícios.
Teste um nome composto apenas por espaços.
Adicione um campo “Mensagem” com textarea e name="mensagem". Exija pelo menos 10 caracteres após trim() e inclua o valor no objeto enviado.
Na aba Network, confirme que os três valores aparecem no corpo da requisição.
Ative o modo Offline das ferramentas do desenvolvedor, envie e observe o tratamento de erro. Depois desative o modo Offline.
Confira que, ao falhar, os campos mantêm os valores para uma nova tentativa.
# 6. Perguntas de revisão
Qual é a diferença entre id, name e for?
Por que usamos submit em vez de apenas click?
O que preventDefault() faz?
Por que usar trim() antes de validar?
O que JSON.stringify() retorna?
Qual a função do Content-Type?
Por que verificar resposta.ok?
Qual a diferença entre validar no navegador e validar no servidor?
# ✅ Resumo da aula 15
Nesta aula, você aprendeu a:
Capturar valores com value, elements e FormData.
Combinar validação nativa do HTML com regras em JavaScript.
Cancelar o envio padrão com preventDefault().
Enviar JSON usando fetch() com POST e async/await.
Mostrar o estado do envio e tratar sucesso e erro.
## 📚 Material de apoio
MDN — Validação de formulários
MDN — Usando FormData
MDN — Usando a Fetch API
JSONPlaceholder — API de demonstração
