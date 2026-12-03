# Aula 19 - Além do Fetch - Ferramentas para Requisições e Dados de APIs — Exercícios
## Exercícios
🔗 Rever · Montar requisições no Postman, Insomnia ou Thunder Client · Comparar com o POST em JavaScript
### Exercício 1 — Fazer um POST em um cliente de API
Selecione POST.
Use https://jsonplaceholder.typicode.com/todos.
Escolha corpo JSON.
Envie o objeto abaixo.
Observe status e resposta.
```json
{
  "userId": 1,
  "title": "Testar uma API",
  "completed": false
}
Desafios
```

🔗 Rever · Função reutilizável com fetch() · GET com Axios · Exemplo com /users/1
### Desafio 1 — Consultar um usuário com fetch() e Axios
Consulte /users/1 com fetch() e Axios.
🔗 Rever · Comparação de respostas com fetch(), Axios e Ky
### Desafio 2 — Localizar os dados na resposta
Compare onde os dados ficam em cada resposta.
🔗 Rever · Instalar Ky · GET com Ky
### Desafio 3 — Repetir a consulta com Ky
Faça a mesma consulta com Ky, se quiser experimentar outra biblioteca.
🔗 Rever · Verificar resposta.ok · Erros HTTP com Axios · Erros HTTP com Ky
### Desafio 4 — Observar o erro de uma URL inexistente
Teste uma URL inexistente e observe as diferenças no tratamento de erro.
🔗 Rever · Testar em um cliente de API · Inspecionar na aba Network
### Desafio 5 — Comparar o cliente de API com o navegador
Repita a consulta em um cliente de APIs e compare com a aba Network.
🔗 Rever · TanStack Query e a função de consulta · Consulta feita com Axios
### Desafio 6 — Explicar o papel de queryFn
Explique com suas palavras por que TanStack Query pode usar Axios dentro de uma queryFn.
