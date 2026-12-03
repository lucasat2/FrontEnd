# Exercícios — Aula 15: Consumo de APIs no React

> Aula de referência: [[⚛️Aula_15_Consumo_de_APIs_no_React|abrir a aula completa]]

🔗 [[⚛️Aula_15_Consumo_de_APIs_no_React#🛠️ Mini tutorial 1 — Sua primeira requisição|Rever fetch]] 🔗 [[⚛️Aula_15_Consumo_de_APIs_no_React#🛠️ Mini tutorial 8 — API com useEffect|Rever API com useEffect]]

# 🧪 Exercício 1 — Buscar usuário

Utilize:

```text
JSONPlaceholder
```

para buscar um usuário.

Exemplo de endpoint:

```text
https://jsonplaceholder.typicode.com/users/1
```

Crie um botão:

```text
👤 Buscar usuário
```

Mostre:

```text
Nome
E-mail
Telefone
Site
```

Crie também:

```text
⏳ Carregando...
```

enquanto a requisição estiver acontecendo.

🔗 [[⚛️Aula_15_Consumo_de_APIs_no_React#🛠️ Mini tutorial 8 — API com useEffect|Rever busca com useEffect]] 🔗 [[⚛️Aula_15_Consumo_de_APIs_no_React#🛠️ Mini tutorial 9 — Montando uma URL dinâmica|Rever URL dinâmica]]

# 🧪 Exercício 2 — Buscar post

Crie um estado:

```text
postId
```

O usuário deverá digitar um número.

Utilize uma API para buscar:

```text
https://jsonplaceholder.typicode.com/posts/1
```

Substitua o último número pelo valor digitado.

Mostre:

```text
📝 Título

Texto do post
```

Se ocorrer erro, mostre uma mensagem na interface.

🔗 [[⚛️Aula_15_Consumo_de_APIs_no_React#🛠️ Mini tutorial 10 — Consulta de CEP completa|Rever consulta de CEP]]

# 🚀 Exercício 3 — Prática maior: Consulta de CEP

Crie uma aplicação chamada:

```text
consulta-cep
```

Ela deverá permitir pesquisar um endereço através de um CEP.

## ⚡ Estados

Crie:

```text
cep
endereco
carregando
erro
```

## 🔎 Campo de busca

Mostre:

```text
Digite o CEP:

[ 36000000 ]

[ Buscar endereço ]
```

## 🌐 Requisição

Utilize:

```text
fetch(
  `https://viacep.com.br/ws/${cep}/json/`
)
```

## ⏳ Durante a consulta

Mostre:

```text
⏳ Consultando endereço...
```

## ❌ Em caso de erro

Mostre:

```text
Não foi possível encontrar o CEP.
```

## 📍 Em caso de sucesso

Mostre:

```text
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

```text
📍 CONSULTA DE CEP

[ Digite o CEP ]

[ Buscar ]
```

Durante:

```text
⏳ Consultando endereço...
```

Depois:

```text
📍 ENDEREÇO ENCONTRADO

Rua: Avenida Exemplo
Bairro: Centro
Cidade: Juiz de Fora
Estado: MG
CEP: 36000-000
```
