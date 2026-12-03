# Exercícios — Aula 18: Custom Hooks e Organização de Aplicações

> Aula de referência: [[⚛️Aula_18 _Custom Hooks e Organização de Aplicações|abrir a aula completa]]

🔗 [[⚛️Aula_18 _Custom Hooks e Organização de Aplicações#🛠️ Mini tutorial 1 — Criando seu primeiro Custom Hook|Rever criação de Hook]] 🔗 [[⚛️Aula_18 _Custom Hooks e Organização de Aplicações#🛠️ Mini tutorial 3 — Contador completo|Rever contador com Hook]]

# 🧪 Exercício 1 — useContador

Crie:

```javascript
useContador.js
```

Ele deverá controlar:

```text
contador
```

e fornecer:

```text
aumentar
diminuir
zerar
```

Adicione também suporte a:

```text
valorInicial
```

Exemplo:

```javascript
const {
  contador,
  aumentar,
  diminuir,
  zerar
} = useContador(10);
```

O contador deverá iniciar em:

```text
10
```

🔗 [[⚛️Aula_18 _Custom Hooks e Organização de Aplicações#🛠️ Mini tutorial 5 — useFavorito|Rever useFavorito]]

# 🧪 Exercício 2 — useFavorito

Crie:

```javascript
useFavorito.js
```

O Hook deve retornar:

```text
favorito
alternarFavorito
```

Utilize em um componente:

```javascript
Produto.jsx
```

Mostre:

```text
Notebook Gamer

[ ♡ Favoritar ]
```

Depois do clique:

```text
Notebook Gamer

[ ♥ Favoritado ]
```

Crie três produtos.

Cada produto deve controlar seu favorito de forma independente.

🔗 [[⚛️Aula_18 _Custom Hooks e Organização de Aplicações#🛠️ Mini tutorial 8 — Hook configurável|Rever Hook configurável]] 🔗 [[⚛️Aula_18 _Custom Hooks e Organização de Aplicações#🛠️ Mini tutorial 6 — Separando uma chamada de API|Rever separação de lógica]]

# 🚀 Exercício 3 — Prática maior: Sistema de avaliação

Crie uma aplicação chamada:

```text
avaliacao-react
```

Ela deverá utilizar um Custom Hook para controlar uma avaliação de:

```text
1 a 5 estrelas
```

## 📁 Estrutura sugerida

```text
src/
│
├── components/
│   ├── Avaliacao.jsx
│   ├── Estrelas.jsx
│   └── Resultado.jsx
│
├── hooks/
│   └── useAvaliacao.js
│
├── App.jsx
└── main.jsx
```

## 🪝 useAvaliacao.js

Crie:

```javascript
import { useState } from "react";

function useAvaliacao() {

  const [nota, setNota] = useState(0);

  function avaliar(valor) {

    if (
      valor >= 1 &&
      valor <= 5
    ) {
      setNota(valor);
    }

  }

  function reiniciar() {
    setNota(0);
  }

  return {
    nota,
    avaliar,
    reiniciar
  };
}

export default useAvaliacao;
```

## ⭐ Estrelas.jsx

O componente deve receber:

```text
avaliar
```

Crie cinco botões:

```text
⭐ 1

⭐ 2

⭐ 3

⭐ 4

⭐ 5
```

Exemplo:

```jsx
<button
  onClick={() => avaliar(1)}
>
  ⭐
</button>
```

Repita para os valores até:

```text
5
```

## 🧠 Resultado.jsx

Receba:

```text
nota
```

Mostre mensagens diferentes.

```text
1 estrela
↓
Muito ruim
```

```text
2 estrelas
↓
Ruim
```

```text
3 estrelas
↓
Regular
```

```text
4 estrelas
↓
Muito bom
```

```text
5 estrelas
↓
Excelente
```

Se:

```javascript
nota = 0
```

mostre:

```text
Selecione uma avaliação.
```

## 🛠️ Montando Avaliacao.jsx

Utilize:

```javascript
const {
  nota,
  avaliar,
  reiniciar
} = useAvaliacao();
```

Depois:

```jsx
<Estrelas
  avaliar={avaliar}
/>

<Resultado
  nota={nota}
/>

<button onClick={reiniciar}>
  Reiniciar avaliação
</button>
```

## ✅ Resultado esperado

Inicialmente:

```text
⭐ AVALIE NOSSO SERVIÇO

☆ ☆ ☆ ☆ ☆

Selecione uma avaliação.
```

Ao escolher:

```text
⭐ ⭐ ⭐ ⭐ ⭐

Nota: 5

Excelente
```

Ao clicar:

```text
Reiniciar avaliação
```

volta para:

```text
Nota: 0

Selecione uma avaliação.
```
