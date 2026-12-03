# Aula 14 - Execução Síncrona, Assíncrona e Async e Await — Exercícios
## Exercícios
🔗 Rever · Arquivos index.html e script.js do exemplo · Consultar uma tarefa com fetch()
### Exercício 1 — Mostrar a tarefa na página
Crie dois arquivos e abra a página pelo Live Server. Este exemplo precisa de internet.
Use o exemplo da aula para carregar a tarefa de ID 1 ao clicar em “Buscar tarefa”. Confira se aparecem o título e a situação da tarefa. Use a página como base para os desafios a seguir.
## Desafios
🔗 Rever · Página de consulta de tarefas · ID no endereço da requisição
### Desafio 1 — Consultar outra tarefa
Troque o ID da tarefa de 1 para 2 e observe o resultado.
🔗 Rever · Página de consulta de tarefas · Ler o valor de um input · Validar dados em JavaScript
### Desafio 2 — Escolher o ID no formulário
Adicione um input numérico para escolher o ID. Valide se é um inteiro positivo antes da consulta.
🔗 Rever · Verificar resposta.ok e tratar falhas · Mensagem de erro na página
### Desafio 3 — Consultar um ID inexistente
Teste um ID inexistente e observe a mensagem de erro.
🔗 Rever · Aguardar a resposta e o JSON · Reativar o botão no finally
### Desafio 4 — Explicar o fluxo da consulta
Explique por que usamos dois await e por que o botão é reativado no finally.
## Perguntas de revisão
🔗 Rever · Operações assíncronas e saída do temporizador · Como a event loop agenda o callback
### Questão 1 — Ordem de execução
Por que “Fim” aparece antes do callback de setTimeout?
🔗 Rever · Callbacks em operações diferentes
### Questão 2 — Callbacks síncronos e assíncronos
Um callback é sempre assíncrono?
🔗 Rever · Função async e retorno
### Questão 3 — Retorno de função async
O que uma função async retorna?
🔗 Rever · Espera dentro de uma função async
### Questão 4 — Efeito de await na interface
O await bloqueia a página inteira?
🔗 Rever · Tratamento do erro com catch · Código que reativa o botão no finally
### Questão 5 — catch e finally
Qual a diferença entre catch e finally?
🔗 Rever · Verificação de resposta.ok
### Questão 6 — Resposta HTTP com erro
Por que verificamos resposta.ok?
