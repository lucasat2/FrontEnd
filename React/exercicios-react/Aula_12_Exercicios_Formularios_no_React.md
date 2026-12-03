# Exercícios — Aula 12: Formulários no React

> Aula de referência: [[⚛️Aula_12_Formularios_no_React|abrir a aula completa]]

🔗 [[⚛️Aula_12_Formularios_no_React#🛠️ Mini tutorial 3 — Formulário com três campos|Rever vários campos]] 🔗 [[⚛️Aula_12_Formularios_no_React#🛠️ Mini tutorial 6 — Limpando após o envio|Rever limpeza do formulário]]

# 🧪 Exercício 1 — Cadastro simples

Crie um formulário com:

```text
👤 Nome
📧 E-mail
📱 Telefone
```

Crie um estado para cada campo.

Ao enviar:

```text
Cadastro realizado!
```

Mostre os dados no console.log().

Não permita envio se algum campo estiver vazio.

Depois do envio, limpe os campos.

🔗 [[⚛️Aula_12_Formularios_no_React#🛠️ Mini tutorial 7 — Validando campos obrigatórios|Rever validação]] 🔗 [[⚛️Aula_12_Formularios_no_React#🛠️ Mini tutorial 8 — Validação com trim()|Rever trim()]]

# 🧪 Exercício 2 — Formulário de avaliação

Crie um formulário com:

```text
👤 Nome
⭐ Nota
💬 Comentário
```

Para a nota, utilize:

```text
1
2
3
4
5
```

através de um select.

O comentário deve usar:

```text
textarea
```

Ao enviar, mostre:

```text
Obrigado pela avaliação!

Nome: Ana
Nota: 5
Comentário: Excelente atendimento!
```

Valide nome e comentário antes do envio.

🔗 [[⚛️Aula_12_Formularios_no_React#🛠️ Mini tutorial 4 — Primeiro submit|Rever submit]] 🔗 [[⚛️Aula_12_Formularios_no_React#🛠️ Mini tutorial 10 — Select controlado|Rever select controlado]]

# 🚀 Exercício 3 — Prática maior: Inscrição em evento

Crie uma aplicação chamada:

```text
inscricao-evento
```

Ela deverá possuir um formulário de inscrição.

## 📋 Campos obrigatórios

Crie:

```text
👤 Nome
📧 E-mail
🎂 Idade
🎓 Área de interesse
💬 Por que deseja participar?
```

## ⚡ Estados

Crie estados para:

```text
nome
email
idade
area
motivo
```

## 🎓 Área de interesse

Utilize um select com:

```text
Front-end
Back-end
Dados
Inteligência Artificial
```

## 📝 Motivo

Utilize:

```jsx
<textarea />
```

## 🔎 Validação

Não permita envio se:

```text
nome estiver vazio
e-mail estiver vazio
idade estiver vazia
motivo estiver vazio
```

Também valide:

```text
idade >= 16
```

Se for menor:

```text
A idade mínima é 16 anos.
```

## 📨 Envio

Quando estiver tudo correto, mostre:

```text
🎉 Inscrição realizada!

Nome: Mariana
E-mail: mariana@email.com
Idade: 22
Área: Front-end
```

## 🧹 Limpeza

Após o envio:

```javascript
setNome("");
setEmail("");
setIdade("");
setArea("Frontend");
setMotivo("");
```

O formulário deve voltar ao estado inicial.

## ✅ Resultado esperado

Antes:

```text
INSCRIÇÃO NO EVENTO

Nome:
[                ]

E-mail:
[                ]

Idade:
[                ]

Área:
[ Front-end ▼ ]

Por que deseja participar?
[                  ]

[ Realizar inscrição ]
```

Depois do envio:

```text
🎉 Inscrição realizada!

Nome: Mariana
E-mail: mariana@email.com
Idade: 22
Área: Front-end
```
