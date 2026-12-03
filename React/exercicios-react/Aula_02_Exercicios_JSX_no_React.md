# Exercícios — Aula 02: JSX no React

> Aula de referência: [[⚛️Aula_02_JSX_no_React|abrir a aula completa]]

🔗 [[⚛️Aula_02_JSX_no_React#📦 9. Variáveis dentro do JSX|Rever variáveis no JSX]] 🔗 [[⚛️Aula_02_JSX_no_React#🖼️ 17. Atributos com JSX|Rever atributos no JSX]]

# 🧪 Exercício 1

Crie um card de curso.

Utilize:

```javascript
const curso = {
  nome: "React para Iniciantes",
  professor: "Carlos Silva",
  cargaHoraria: 40,
  preco: 297,
  vagas: 15
};
```

Mostre na página:

```text
React para Iniciantes

Professor: Carlos Silva

Carga horária: 40 horas

Preço: R$ 297

Vagas disponíveis: 15
```

🔗 [[⚛️Aula_02_JSX_no_React#📦 9. Variáveis dentro do JSX|Rever variáveis no JSX]] 🔗 [[⚛️Aula_02_JSX_no_React#🖼️ 17. Atributos com JSX|Rever atributos no JSX]]

# 🎬 Exercício 2

Crie um card de filme.

Dados:

```javascript
const filme = {
  titulo: "Interestelar",
  diretor: "Christopher Nolan",
  ano: 2014,
  duracao: 169,
  nota: 9
};
```

A interface deverá mostrar:

```text
Interestelar

Diretor: Christopher Nolan

Ano: 2014

Duração: 169 minutos

Nota: 9/10
```

🔗 [[⚛️Aula_02_JSX_no_React#🧮 10. Realizando cálculos dentro do JSX|Rever cálculos no JSX]]

# 👨‍💻 Exercício 3

Crie um perfil de funcionário.

Utilize:

```javascript
const funcionario = {
  nome: "Mariana Souza",
  cargo: "Desenvolvedora Front-end",
  salario: 5000,
  bonus: 0.1
};
```

Mostre:

```text
Mariana Souza

Cargo:
Desenvolvedora Front-end

Salário:
R$ 5000

Bônus:
10%

Salário + bônus:
R$ 5500
```

O último valor deverá ser calculado dentro do JSX. 🧮

# 🚀 Desafio principal

## 🛍️ Card de loja virtual

Crie um produto utilizando:

```javascript
const produto = {
  nome: "Smartphone Pro X",
  marca: "NextPhone",
  preco: 3200,
  desconto: 0.2,
  estoque: 8,
  parcelas: 12
};
```

A página deverá mostrar:

```text
Smartphone Pro X

NextPhone

Preço original:
R$ 3200

Desconto:
20%

Preço promocional:
R$ 2560

12x de R$ 213,33

8 unidades disponíveis
```

# 📌 Regra do desafio

Os valores:

```text
Preço promocional
Valor da parcela
Percentual de desconto
```

não podem ser escritos manualmente.

Eles precisam ser calculados utilizando JavaScript. ⚙️

# 🔥 Desafio extra

Adicione:

```javascript
const vendido = 32;
```

Mostre:

```text
32 unidades vendidas
```

Depois mostre:

```text
Total vendido:
R$ ...
```

Calculando:

```text
quantidade vendida × preço promocional
```

# 🧩 Exercício de interpretação

Observe:

```javascript
const nome = "Notebook";

const preco = 4000;

const desconto = 0.25;
```

O que será mostrado? 🤔

```jsx
<h1>{nome}</h1>

<p>
  R$ {preco - preco * desconto}
</p>
```

# 🛠️ Exercício de correção

Encontre os erros:

```jsx
function App() {

  const nome = "React";

  return (

    <h1 class="titulo">
      nome
    </h1>

    <img src="imagem">

  );
}
```

1.  Uso de:

```text
class
```

em vez de:

```text
className
```

1.  A variável:

```text
nome
```

não está entre chaves.

1.  Existem dois elementos principais.

2.  A tag:

```text
img
```

não está fechada.
