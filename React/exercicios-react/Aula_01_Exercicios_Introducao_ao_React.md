# Exercícios — Aula 01: Introdução ao React

> Aula de referência: [[⚛️Aula_01_Introducao_ao_React|abrir a aula completa]]

🔗 [[⚛️Aula_01_Introducao_ao_React#15. Criando nosso primeiro componente|Rever criação de componente]]

# 🧠 Exercício

Agora crie uma página de perfil profissional.

Ela deverá possuir:

### Informações

```text
Nome
Profissão
Cidade
Descrição profissional
```

Mostrar pelo menos:

```text
HTML
CSS
JavaScript
React
```

```text
LinkedIn
GitHub
Contato
```

# 📁 Estrutura obrigatória

Utilize pelo menos quatro componentes.

Exemplo:

```text
App
│
├── Header
├── Perfil
├── Tecnologias
└── RedesSociais
```

# 🚫 Não faça tudo no App.jsx

Evite:

```jsx
function App() {
  return (
    <div>

      <h1>...</h1>

      <p>...</p>

      <h2>...</h2>

      <p>...</p>

      <button>...</button>

    </div>
  );
}
```

Nosso objetivo é praticar:

# Componentização

🔗 [[⚛️Aula_01_Introducao_ao_React#17. Importando nosso componente|Rever importação de componente]]

# 🚀 Desafio da aula

Crie o componente:

```javascript
RedesSociais.jsx
```

Ele deverá mostrar:

```text
GitHub
LinkedIn
Instagram
```

Depois importe no:

```javascript
App.jsx
```

Resultado esperado:

```text
App
│
├── Titulo
├── Perfil
├── Tecnologias
├── RedesSociais
└── BotaoContato
```

🔗 [[⚛️Aula_01_Introducao_ao_React#18. Criando mais componentes|Rever composição de componentes]]

# 🔥 Desafio extra

Crie também:

```javascript
Experiencia.jsx
```

Mostrando:

```text
Cargo
Empresa
Período
Descrição
```

Depois adicione ao perfil.

# 🧩 Mini exercício de componentização

Observe a seguinte página:

```text
---------------------------------

LOGO

Home | Cursos | Contato

APRENDA PROGRAMAÇÃO

Curso React
Curso Python
Curso JavaScript

Entre em contato

© 2026

---------------------------------
```

Como poderíamos dividir essa interface?

Uma possibilidade:

```text
App
│
├── Header
│
├── Navbar
│
├── Banner
│
├── Cursos
│   ├── Curso
│   ├── Curso
│   └── Curso
│
├── Contato
│
└── Footer
```

Não é necessário programar.

O objetivo é apenas identificar possíveis componentes.
