# Aula 12 — Introdução ao DOM
Status: Não iniciada
## 🎯 Objetivos da aula
Ao final desta aula, você deverá ser capaz de:
Compreender o que é o DOM e sua importância para páginas web.
Selecionar elementos HTML utilizando JavaScript.
Alterar textos, conteúdos, estilos e atributos.
Trabalhar com eventos como click, submit, mouseover e keydown.
# 1. O que é o DOM?
DOM é a sigla para Document Object Model, ou Modelo de Objeto do Documento.
Quando o navegador carrega um arquivo HTML, ele transforma a página em uma estrutura de objetos que pode ser acessada e modificada pelo JavaScript.
Considere esta página:
```html
<html>
  <body>
    <h1 id="titulo">Bem-vindo!</h1>
    <p>Este é um parágrafo.</p>
    <button id="botao">Clique aqui</button>
  </body>
</html>
```

O navegador organiza esses elementos como uma árvore:
document
html
body
h1
p
button
Cada tag é representada por um nó que pode ser manipulado.
Com o DOM, o JavaScript consegue:
Acessar elementos da página.
Alterar textos e estilos.
Modificar atributos.
Adicionar ou remover elementos.
Responder às ações do usuário.
[!tip] 💡
O HTML cria a estrutura, o CSS define a aparência e o JavaScript utiliza o DOM para tornar a página interativa.
# 2. Preparando o exemplo
Crie um arquivo index.html:
```html
<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <title>Aula de DOM</title>
</head>
<body>
  <h1 id="titulo">Bem-vindo ao meu site!</h1>

  <p class="mensagem">Primeira mensagem</p>
  <p class="mensagem">Segunda mensagem</p>

  <button id="botao">Clique aqui</button>

  <form id="formulario">
    <input id="nome" type="text" placeholder="Digite seu nome">
    <button type="submit">Enviar</button>
  </form>

  <script src="script.js"></script>
</body>
</html>
```

Depois, crie o arquivo script.js.
A tag script foi colocada no final do body para que os elementos HTML já existam quando o JavaScript for executado.
# 3. Selecionando elementos
JavaScript oferece diferentes métodos para localizar elementos no DOM.
## 3.1. getElementById()
Seleciona um elemento pelo seu id: ^rev-getelementbyid
```javascript
const titulo = document.getElementById("titulo");

console.log(titulo.innerText);
```

Resultado:
```javascript
Bem-vindo ao meu site!
```

Não utilizamos # em getElementById().
## 3.2. querySelector()
Seleciona o primeiro elemento que corresponde a um seletor CSS: ^rev-queryselector
```javascript
const titulo = document.querySelector("#titulo");
const paragrafo = document.querySelector(".mensagem");
const botao = document.querySelector("button");
```

Podemos utilizar:
#titulo para selecionar um id.
.mensagem para selecionar uma classe.
button para selecionar uma tag.
## 3.3. querySelectorAll()
Seleciona todos os elementos que correspondem ao seletor e retorna uma NodeList: ^rev-queryselectorall
```javascript
const mensagens = document.querySelectorAll(".mensagem");

mensagens.forEach(function(mensagem) {
  console.log(mensagem.innerText);
});
```

# 4. Alterando textos e conteúdos
## 4.1. innerText e textContent
As duas propriedades permitem acessar ou modificar textos: ^rev-alterar-texto
```javascript
const titulo = document.querySelector("#titulo");

titulo.innerText = "Título alterado!";
```

Também podemos usar:
```javascript
titulo.textContent = "Aprendendo DOM";
```

Para os exemplos básicos desta aula, os dois apresentam resultados parecidos. O innerText representa o texto visível, enquanto textContent retorna todo o conteúdo textual do elemento.
## 4.2. innerHTML
O innerHTML permite inserir conteúdo interpretado como HTML: ^rev-innerhtml
```javascript
const paragrafo = document.querySelector(".mensagem");

paragrafo.innerHTML = "<strong>Texto em negrito</strong>";
```

[!warning] ⚠️
Use innerHTML com cuidado. Para inserir apenas texto, prefira innerText ou textContent.
# 5. Alterando estilos e atributos
## 5.1. Alterando estilos
A propriedade style permite modificar o CSS diretamente:
```javascript
const titulo = document.querySelector("#titulo");

titulo.style.color = "blue";
titulo.style.fontSize = "30px";
titulo.style.backgroundColor = "lightgray";
```

Propriedades CSS com hífen são escritas em camelCase:
font-size se torna fontSize.
background-color se torna backgroundColor.
## 5.2. Alterando atributos
O método setAttribute() modifica atributos HTML:
```javascript
const botao = document.querySelector("#botao");

botao.setAttribute("class", "btn btn-primary");
botao.setAttribute("title", "Clique para continuar");
```

Ele também pode alterar atributos como src, href, id e alt.
# 6. Eventos no DOM
Eventos são ações que acontecem no navegador.
Alguns eventos comuns são:
click: quando um elemento é clicado.
submit: quando um formulário é enviado.
mouseover: quando o mouse passa sobre um elemento.
keydown: quando uma tecla é pressionada.
Utilizamos addEventListener() para executar uma função quando um evento acontecer.
## 6.1. Evento de clique
```javascript
const botao = document.querySelector("#botao");

botao.addEventListener("click", function() {
  alert("Botão clicado!");
});
```

A função passada para addEventListener() é chamada quando o usuário clica no botão.
## 6.2. Evento de envio
```javascript
const formulario = document.querySelector("#formulario");

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  console.log("Formulário enviado!");
});
```

O método event.preventDefault() impede o comportamento padrão do formulário, que normalmente recarregaria ou mudaria a página.
## 6.3. Evento do mouse
```javascript
const titulo = document.querySelector("#titulo");

titulo.addEventListener("mouseover", function() {
  titulo.style.color = "red";
});
6.4. Evento do teclado
```

```javascript
const campoNome = document.querySelector("#nome");

campoNome.addEventListener("keydown", function(event) {
  console.log("Tecla pressionada:", event.key);
});
```

O objeto event contém informações sobre o evento. Nesse exemplo, event.key informa qual tecla foi pressionada.
# 7. Exemplo integrado
Vamos mostrar o nome digitado quando o formulário for enviado.
Adicione ao HTML:
```javascript
<p id="resultado"></p>
```

No JavaScript:
```javascript
const formulario = document.querySelector("#formulario");
const campoNome = document.querySelector("#nome");
const resultado = document.querySelector("#resultado");

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  const nome = campoNome.value;

  resultado.innerText = "Olá, " + nome + "!";
  resultado.style.color = "green";
});
```

O programa:
Aguarda o envio do formulário.
Impede o recarregamento da página.
Lê o valor do input.
Altera o texto e a cor do parágrafo.
# 8. Prática da aula
Crie uma página com:
Um título.
Um parágrafo.
Um botão.
Um formulário com um campo de nome.
Utilizando JavaScript:
Selecione os elementos.
Ao clicar no botão, altere o texto do parágrafo.
Quando o mouse passar sobre o título, altere sua cor.
Ao enviar o formulário, impeça o recarregamento da página.
Mostre o nome digitado em outro elemento HTML.
Uma possível resolução
```javascript
const titulo = document.querySelector("#titulo");
const paragrafo = document.querySelector("#mensagem");
const botao = document.querySelector("#botao");
const formulario = document.querySelector("#formulario");
const campoNome = document.querySelector("#nome");
const resultado = document.querySelector("#resultado");

botao.addEventListener("click", function() {
  paragrafo.innerText = "O botão foi clicado!";
});

titulo.addEventListener("mouseover", function() {
  titulo.style.color = "blue";
});

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  resultado.innerText = "Olá, " + campoNome.value + "!";
});
```

# 9. Perguntas de revisão
O que significa DOM?
Como o navegador representa os elementos HTML?
Para que serve getElementById()?
Qual é a diferença entre querySelector() e querySelectorAll()?
O que é uma NodeList?
Para que servem innerText e innerHTML?
Como podemos alterar o estilo de um elemento?
Para que serve setAttribute()?
O que é um evento?
Para que serve addEventListener()?
O que event.preventDefault() faz?
Qual propriedade permite ler o valor de um input?
# Resumo da aula
Nesta aula, aprendemos que:
O DOM representa a página como uma árvore de objetos.
O JavaScript pode acessar e modificar elementos HTML.
getElementById(), querySelector() e querySelectorAll() selecionam elementos.
innerText, textContent e innerHTML alteram conteúdos.
A propriedade style modifica estilos.
setAttribute() altera atributos HTML.
addEventListener() permite responder a eventos.
click, submit, mouseover e keydown são eventos comuns.
event.preventDefault() impede o comportamento padrão de um evento.
## 🔜 Próxima aula
Na próxima aula, aprofundaremos o trabalho com formulários e validações, utilizando os eventos e o DOM estudados aqui.
