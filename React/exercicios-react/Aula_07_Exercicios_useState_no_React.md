# Exercícios — Aula 07: useState no React

> Aula de referência: [[⚛️Aula_07_useState_no_React|abrir a aula completa]]

🔗 [[⚛️Aula_07_useState_no_React#🛠️ Mini tutorial 3 — Contador completo|Rever contador com useState]]

# 🧪 Exercício 1 — Contador de curtidas

Crie uma aplicação que mostre:

```text
❤️ Curtidas: 0
```

Crie um botão:

```text
Curtir
```

A cada clique:

```text
0
1
2
3
4
```

Adicione também:

```text
Remover curtida
```

Não permita valores negativos.

🔗 [[⚛️Aula_07_useState_no_React#🛠️ Mini tutorial 4 — Quantidade de produto|Rever quantidade]] 🔗 [[⚛️Aula_07_useState_no_React#🛠️ Mini tutorial 10 — Impedindo números negativos|Rever limite de estado]]

# 🧪 Exercício 2 — Controle de ingressos

Crie um componente:

```javascript
Ingresso.jsx
```

Ele deverá receber:

```text
evento
preco
```

Exemplo:

```jsx
<Ingresso
  evento="Festival de Tecnologia"
  preco={50}
/>
```

Dentro do componente, crie um estado:

```text
quantidade
```

Valor inicial:

```text
1
```

Crie botões:

```text
➖
➕
```

Mostre:

```text
Festival de Tecnologia

Ingressos: 3

Valor unitário: R$ 50

Total: R$ 150
```

O total deve ser calculado com:

```text
quantidade × preco
```

Não permita quantidade menor que:

```text
1
```

🔗 [[⚛️Aula_07_useState_no_React#🛠️ Mini tutorial 6 — Carrinho simples|Rever atualização de estado]]

# 🚀 Exercício 3 — Prática maior: Sistema de senhas

Crie uma aplicação chamada:

```text
painel-senhas
```

Ela deverá simular um painel de atendimento.

## 📺 Interface inicial

Mostre:

```text
PAINEL DE ATENDIMENTO

Senha atual

15
```

## 🎮 Botões

Crie:

```text
⬅️ Voltar senha

🔄 Reiniciar

➡️ Próxima senha
```

## ⚡ Estado

Crie:

```javascript
const [senha, setSenha] = useState(15);
```

## ➡️ Próxima senha

Ao clicar:

```text
15
↓
16
↓
17
↓
18
```

## ⬅️ Voltar senha

Ao clicar:

```text
18
↓
17
↓
16
```

Não permita valores menores que:

```text
0
```

## 🔄 Reiniciar

O botão:

```text
Reiniciar
```

deve retornar para:

```text
0
```

## 📦 Componentes sugeridos

```text
App
│
├── Header
├── PainelSenha
└── Controles
```

## 💡 Exemplo de lógica

Próxima:

```javascript
function proximaSenha() {
  setSenha(senha + 1);
}
```

Voltar:

```javascript
function voltarSenha() {
  if (senha > 0) {
    setSenha(senha - 1);
  }
}
```

Reiniciar:

```javascript
function reiniciar() {
  setSenha(0);
}
```

## ✅ Resultado esperado

```text
PAINEL DE ATENDIMENTO

Senha atual

18

[ Voltar senha ]

[ Reiniciar ]

[ Próxima senha ]
```

Ao clicar nos botões, o número deve mudar imediatamente na tela.
