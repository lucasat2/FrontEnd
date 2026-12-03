# Exercícios — Aula 09: Renderização Condicional no React

> Aula de referência: [[⚛️Aula_09_Renderizacao_Condicional_no_React|abrir a aula completa]]

🔗 [[⚛️Aula_09_Renderizacao_Condicional_no_React#🛠️ Mini tutorial 7 — Status de estoque|Rever condição de estoque]]

# 🧪 Exercício 1 — Status de estoque

Crie um componente:

```javascript
Produto.jsx
```

Ele deve receber:

```text
nome
estoque
```

Se estoque for maior que 0, mostre:

```text
✅ Produto disponível
```

e:

```text
5 unidades disponíveis
```

Se for igual a 0, mostre:

```text
❌ Produto esgotado
```

Crie pelo menos três produtos com estoques diferentes.

🔗 [[⚛️Aula_09_Renderizacao_Condicional_no_React#🛠️ Mini tutorial 8 — Classificação por nota|Rever múltiplas condições]]

# 🧪 Exercício 2 — Painel de aluno

Crie um componente:

```javascript
Aluno.jsx
```

Ele deve receber:

```text
nome
nota
presenca
```

Regras:

```text
nota >= 7 e presenca >= 75
↓
✅ Aprovado
```

Caso contrário:

```text
❌ Reprovado
```

Mostre também uma mensagem extra quando a nota for maior ou igual a:

```text
9
```

Mensagem:

```text
🌟 Excelente desempenho!
```

🔗 [[⚛️Aula_09_Renderizacao_Condicional_no_React#🛠️ Mini tutorial 5 — Login ou painel|Rever troca de componentes]] 🔗 [[⚛️Aula_09_Renderizacao_Condicional_no_React#🛠️ Mini tutorial 10 — Acesso restrito|Rever acesso restrito]]

# 🚀 Exercício 3 — Prática maior: Painel de login

Crie uma aplicação chamada:

```text
painel-login
```

Ela deverá simular um sistema simples de autenticação.

## ⚡ Estado principal

Crie:

```javascript
const [logado, setLogado] = useState(false);
```

## 🚪 Estado desconectado

Quando:

```javascript
logado = false
```

mostrar:

```text
🔒 Usuário desconectado

Faça login para acessar sua conta.

[ Entrar ]
```

## 👤 Estado conectado

Quando:

```javascript
logado = true
```

mostrar:

```text
👋 Olá, Mariana!

Meu perfil
Configurações
Meus pedidos

[ Sair ]
```

## 🖱️ Botão entrar

Ao clicar:

```javascript
setLogado(true);
```

## 🚪 Botão sair

Ao clicar:

```javascript
setLogado(false);
```

## 🧩 Componentes sugeridos

```text
App
│
├── Login
└── PainelUsuario
```

## 🔐 Desafio dentro da prática

Crie também:

```javascript
const perfil = "admin";
```

Se:

```javascript
perfil === "admin"
```

e o usuário estiver logado, mostre:

```text
🛠️ Painel Administrativo
```

Caso contrário, esse item não deve aparecer.

## ✅ Resultado esperado

Desconectado:

```text
🔒 Usuário desconectado

[ Entrar ]
```

Depois do clique:

```text
👋 Olá, Mariana!

Meu perfil
Configurações
Meus pedidos
Painel Administrativo

[ Sair ]
```
