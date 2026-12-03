# Aula 1: Introdução
Status: Não iniciada
# 🟨 Aula 1 — Introdução ao JavaScript
## 🎯 Objetivos da Aula
Compreender o que é JavaScript e sua importância no desenvolvimento web.
Configurar o ambiente de desenvolvimento para trabalhar com JavaScript.
Aprender como adicionar e executar JavaScript em uma página HTML.
Criar e executar o primeiro script em JavaScript.
# 🧠 O que é JavaScript?
JavaScript é uma linguagem de programação usada para criar interatividade e dinamismo nas páginas web. Ele foi desenvolvido inicialmente para manipular elementos HTML e CSS em navegadores, mas com o tempo, evoluiu para uma linguagem poderosa que pode ser usada em servidores (Node.js), em aplicativos móveis, e muito mais.
## ⚙️ Principais características do JavaScript
### 🔹 Linguagem de alto nível e dinâmica
Isso significa que o JavaScript tem uma sintaxe mais próxima da linguagem humana e não exige a declaração de tipos de dados.
### 🔹 Linguagem de script
JavaScript é executado no lado do cliente (navegador) ou no servidor (Node.js).
### 🔹 Event-driven, ou baseada em eventos
Permite a criação de interações dinâmicas e reativas, como responder a cliques de botões, digitação de texto e muito mais.
### 🔹 Interpretada
O JavaScript é interpretado pelo navegador, ou seja, o código é executado diretamente sem a necessidade de um processo de compilação.
# 🛠️ Configurando o Ambiente de Desenvolvimento
Para começar a programar em JavaScript, não é necessário instalar ferramentas complexas. O ambiente básico de desenvolvimento pode ser configurado utilizando as ferramentas que você já possui no computador:
## 💻 Editor de código, ou IDE
### ✅ Visual Studio Code
Um dos editores de código mais populares e recomendado para programadores JavaScript. Ele é gratuito, leve e oferece diversas funcionalidades, como highlight de sintaxe e auto-completar.
Download: Visual Studio Code
### 🔁 Alternativas
Sublime Text, Atom, ou até mesmo o Bloco de Notas, não recomendado para projetos grandes.
## 🌐 Console do Navegador
Todos os navegadores modernos, como Chrome, Firefox e Edge, vêm com um Console de Desenvolvedor integrado.
Para abrir o console no Google Chrome, por exemplo, você pode clicar com o botão direito na página, selecionar "Inspecionar" e ir até a aba "Console".
Alternativamente, pressione:
Ctrl + Shift + I no Windows
Cmd + Option + I no Mac
para abrir o DevTools.
## 📝 Nota
Não é necessário instalar o JavaScript, pois ele é nativo nos navegadores. Tudo que você precisa fazer é escrever seu código e executá-lo no console ou dentro de páginas HTML.
# 🔗 Como Adicionar JavaScript a uma Página HTML
Existem várias maneiras de adicionar JavaScript a uma página web. Vamos explorar as duas principais:
## 1️⃣ JavaScript Inline
O código JavaScript pode ser inserido diretamente dentro de uma tag <script> na página HTML. Normalmente, o código é colocado no final do documento HTML, logo antes da tag </body>, para garantir que o conteúdo da página seja carregado primeiro.
```html
<!DOCTYPE html>

<html lang="pt-br">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Minha Primeira Página</title>

</head>

<body>

    <h1>Bem-vindo ao meu site!</h1>

    <p>Clique no botão abaixo para exibir uma mensagem.</p>

	    <button id="myButton">Clique aqui!</button>

    <script>

        // Este é o código JavaScript inline

        document.getElementById('myButton').onclick = function() {

            alert('Olá, mundo!');

        };

    </script>

</body>

</html>
```

## 2️⃣ JavaScript Externo
Você também pode criar um arquivo JavaScript separado e referenciá-lo na página HTML, o que facilita a organização do código, especialmente em projetos maiores.
Primeiro, crie um arquivo chamado script.js:
```javascript
// script.js

alert('Olá, mundo!');
```

E depois, adicione o link para o arquivo JavaScript no HTML, logo antes da tag de fechamento </body>:
```html
<!DOCTYPE html>

<html lang="pt-br">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Minha Primeira Página</title>

</head>

<body>

    <h1>Bem-vindo ao meu site!</h1>

    <p>Clique no botão abaixo para exibir uma mensagem.</p>

    <button id="myButton">Clique aqui!</button>

    <script src="script.js"></script>

</body>

</html>
```

# 🚀 Executando o Primeiro Script — "Hello World"
Agora que sabemos como adicionar JavaScript a uma página HTML, vamos criar nosso primeiro script.
## 📌 Passo 1 — Criar o arquivo HTML
Abra o seu editor de código, por exemplo, Visual Studio Code, e crie um novo arquivo HTML com o nome:
```javascript
index.html
```

## 📌 Passo 2 — Escrever o código
Escreva o seguinte código dentro do arquivo HTML:
```html
<!DOCTYPE html>

<html lang="pt-br">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Minha Primeira Página</title>

</head>

<body>

    <h1>Bem-vindo ao meu site!</h1>

    <script>

        // Este é o nosso primeiro script JavaScript

        console.log('Olá, Mundo!');

    </script>

</body>

</html>
```

## 📌 Passo 3 — Abrir o arquivo no navegador
Abra o arquivo no navegador: Dê um clique duplo no arquivo index.html ou abra no seu navegador preferido.
## 📌 Passo 4 — Verificar o resultado
Verifique o resultado: Abra o Console do Navegador, pressionando Ctrl + Shift + I no Chrome e indo até a aba "Console".
Você verá a mensagem:
```javascript
Olá, Mundo!
```

no console.
Isso é tudo! Você acabou de escrever seu primeiro código em JavaScript.
# ✅ Resumo da Aula 1
## 📌 O que é JavaScript
Uma linguagem de programação essencial para criar interatividade nas páginas web.
## 📌 Configuração do ambiente
Utilizamos o editor de código, Visual Studio Code, e o console do navegador para testar nossos scripts.
## 📌 Adicionar JavaScript à página HTML
Através de código inline dentro de <script> ou utilizando arquivos externos.
## 📌 Executando "Hello World"
Primeiros passos no JavaScript com a função console.log() para exibir mensagens no console.
## 🔜 Próxima Aula
Agora, você já sabe como começar a escrever e executar código JavaScript em suas páginas HTML. Na próxima aula, começaremos a explorar as estruturas de controle em JavaScript.
