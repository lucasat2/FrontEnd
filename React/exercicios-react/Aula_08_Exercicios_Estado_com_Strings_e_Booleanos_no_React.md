# Exercícios — Aula 08: Estado com Strings e Booleanos no React

> Aula de referência: [[⚛️Aula_08_Estado_com_Strings_e_Booleanos_no_React|abrir a aula completa]]

🔗 [[⚛️Aula_08_Estado_com_Strings_e_Booleanos_no_React#🛠️ Mini tutorial 4 — Botão alternável|Rever estado booleano]]

# 🧪 Exercício 1 — Botão de presença

Crie uma aplicação com:

```text
Status: Ausente
```

e um botão:

```text
Marcar presença
```

Ao clicar:

```text
Status: Presente
```

O texto do botão deve mudar para:

```text
Remover presença
```

Ao clicar novamente, deve voltar ao estado inicial.

Utilize:

```text
true
false
```

para controlar a presença.

🔗 [[⚛️Aula_08_Estado_com_Strings_e_Booleanos_no_React#🛠️ Mini tutorial 3 — Mostrar e esconder descrição|Rever mostrar e esconder conteúdo]]

# 🧪 Exercício 2 — Card de curso expansível

Crie um componente:

```javascript
Curso.jsx
```

Ele deve receber:

```text
nome
professor
descricao
```

Mostre inicialmente:

```text
Nome do curso
Professor
[ Ver descrição ]
```

Quando clicar:

```text
Nome do curso
Professor
Descrição do curso
[ Ocultar descrição ]
```

Crie três cursos diferentes reutilizando o mesmo componente.

🔗 [[⚛️Aula_08_Estado_com_Strings_e_Booleanos_no_React#🛠️ Mini tutorial 9 — Produto completo|Rever Props e estado]]

# 🚀 Exercício 3 — Prática maior: Produto interativo

Crie uma aplicação chamada:

```text
produto-interativo
```

Ela deverá mostrar um produto com:

```text
Nome
Preço
Descrição
Especificações
Favorito
```

## 📦 Props do produto

O componente deve receber:

```text
nome
preco
descricao
especificacoes
```

Exemplo:

```jsx
<Produto
  nome="Notebook Gamer"
  preco={4500}
  descricao="Notebook voltado para jogos e desenvolvimento."
  especificacoes="16GB RAM, SSD 1TB, RTX 4060"
/>
```

## ⚡ Estados obrigatórios

Crie:

```text
favorito
```

e:

```text
mostrarDetalhes
```

Ambos devem iniciar como:

```javascript
false
```

## ❤️ Favorito

Botão inicial:

```text
♡ Favoritar
```

Depois do clique:

```text
♥ Favoritado
```

Clique novamente para desfavoritar.

## 👁️ Detalhes

Botão inicial:

```text
Ver detalhes
```

Ao clicar, mostrar:

```text
Descrição
Especificações
```

O botão muda para:

```text
Ocultar detalhes
```

## ✅ Resultado esperado

```text
Notebook Gamer

R$ 4500

[ ♡ Favoritar ]

[ Ver detalhes ]
```

Depois da interação:

```text
Notebook Gamer

R$ 4500

[ ♥ Favoritado ]

[ Ocultar detalhes ]

Notebook voltado para jogos e desenvolvimento.

16GB RAM, SSD 1TB, RTX 4060
```
