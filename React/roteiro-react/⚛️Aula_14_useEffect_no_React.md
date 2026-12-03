# Aula 14

Status: Não iniciada

# ⚛️ Aula 14 — useEffect no React

> [!abstract]
> 🎯 **Tema da aula:** aprendendo a executar ações automaticamente quando o componente carrega ou quando algum valor muda.

## 🎯 Objetivos da aula

Ao final desta aula, você deverá ser capaz de:

- ✅ entender o que é um efeito;

- ✅ importar e utilizar useEffect;

- ✅ executar código ao carregar um componente;

- ✅ executar código quando um estado muda;

- ✅ utilizar o array de dependências;

- ✅ entender quando um efeito é executado;

- ✅ criar timers simples;

- ✅ utilizar setInterval;

- ✅ limpar efeitos com clearInterval;

- ✅ evitar efeitos executando de forma desnecessária.

# 🧠 1. O que é useEffect?

Até agora, nossas ações aconteceram principalmente quando o usuário interagia.

Exemplo:

```
Usuário clica
↓
função executa
↓
estado muda
```

Mas existem situações em que queremos que algo aconteça automaticamente.

Exemplos:

```
⏱️ iniciar um cronômetro

📄 executar algo quando a página abrir

📝 alterar o título da aba

🌐 buscar informações externas

🔄 executar algo quando um estado mudar
```

Para isso, React possui o Hook:

# ⚡ useEffect

# 🔎 2. O que é um efeito?

Um efeito é uma ação que acontece em resposta ao ciclo de vida ou a mudanças do componente.

Exemplo:

```
Componente apareceu
↓
executar código
```

Ou:

```
contador mudou
↓
executar código
```

Podemos pensar no useEffect como:

> "Quando isso acontecer, execute esse código."

# 🛠️ Mini tutorial 1 — Seu primeiro useEffect

## 1️⃣ Importe useEffect

No topo do arquivo:

```javascript
import { useEffect } from "react";
```

## 2️⃣ Crie o efeito

Dentro do componente:

```javascript
useEffect(() => {
  console.log("Componente carregado");
}, []);
```

## 3️⃣ Código completo

```jsx
import { useEffect } from "react";

function App() {

  useEffect(() => {
    console.log("Componente carregado");
  }, []);

  return (
    <div>
      <h1>Minha aplicação</h1>
    </div>
  );
}

export default App;
```

Ao abrir a aplicação, o console mostrará:

```
Componente carregado
```

# 🧠 3. Entendendo a estrutura

Observe:

```javascript
useEffect(() => {
  console.log("Executou");
}, []);
```

Temos duas partes principais:

```
função
↓
o que deve acontecer
```

e:

```
[]
↓
quando deve acontecer
```

Esse segundo trecho é chamado de:

# 📦 Array de dependências

# 📦 4. O array de dependências

Exemplo:

```javascript
useEffect(() => {
  console.log("Executou");
}, []);
```

Quando o array está vazio:

```javascript
[]
```

o efeito executa quando o componente é carregado.

Podemos pensar:

```
componente apareceu
↓
useEffect executou
```

# 🛠️ Mini tutorial 2 — Mensagem ao abrir a aplicação

```jsx
import { useEffect } from "react";

function App() {

  useEffect(() => {
    alert("Bem-vindo à aplicação!");
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
    </div>
  );
}
```

Ao carregar o componente, o alerta será executado.

# 🔄 5. Executando quando um estado muda

Também podemos colocar uma variável dentro das dependências.

Exemplo:

```javascript
useEffect(() => {
  console.log("Contador mudou");
}, [contador]);
```

Agora o efeito será executado sempre que:

```
contador
```

mudar.

# 🛠️ Mini tutorial 3 — Observando um contador

## 1️⃣ Crie o estado

```javascript
const [contador, setContador] = useState(0);
```

## 2️⃣ Crie o efeito

```javascript
useEffect(() => {
  console.log(
    `Novo valor: ${contador}`
  );
}, [contador]);
```

## 3️⃣ Adicione o botão

```jsx
<button
  onClick={() =>
    setContador(contador + 1)
  }
>
  Aumentar
</button>
```

## ✅ Código completo

```jsx
import {
  useEffect,
  useState
} from "react";

function App() {

  const [contador, setContador] = useState(0);

  useEffect(() => {
    console.log(
      `Novo valor: ${contador}`
    );
  }, [contador]);

  return (
    <div>

      <h1>
        {contador}
      </h1>

      <button
        onClick={() =>
          setContador(contador + 1)
        }
      >
        Aumentar
      </button>

    </div>
  );
}

export default App;
```

Agora:

```
0
↓ clique
1
↓ useEffect executa
```

# 🧠 6. Três formas importantes de usar useEffect

## 1️⃣ Sem array de dependências

```javascript
useEffect(() => {
  console.log("Executando");
});
```

Pode executar após cada renderização.

## 2️⃣ Array vazio

```javascript
useEffect(() => {
  console.log("Carregou");
}, []);
```

Executa ao montar o componente.

## 3️⃣ Com dependência

```javascript
useEffect(() => {
  console.log("Quantidade mudou");
}, [quantidade]);
```

Executa quando quantidade mudar.

# 🎯 7. useEffect com vários estados

Podemos observar mais de um valor.

Exemplo:

```javascript
useEffect(() => {
  console.log("Dados mudaram");
}, [nome, idade]);
```

O efeito executará quando:

```
nome mudar
OU
idade mudar
```

# 🛠️ Mini tutorial 4 — Monitorando dois valores

```jsx
import {
  useEffect,
  useState
} from "react";

function App() {

  const [nome, setNome] = useState("Ana");
  const [idade, setIdade] = useState(20);

  useEffect(() => {
    console.log(
      `Usuário: ${nome}, ${idade} anos`
    );
  }, [nome, idade]);

  return (
    <div>

      <button
        onClick={() =>
          setNome("Mariana")
        }
      >
        Alterar nome
      </button>

      <button
        onClick={() =>
          setIdade(idade + 1)
        }
      >
        Fazer aniversário
      </button>

    </div>
  );
}
```

# 🖥️ 8. Alterando o título da página

Um exemplo prático de useEffect é modificar:

```
título da aba do navegador
```

Podemos usar:

```javascript
document.title = "Novo título";
```

# 🛠️ Mini tutorial 5 — Título baseado no estado

```jsx
import {
  useEffect,
  useState
} from "react";

function App() {

  const [carrinho, setCarrinho] = useState(0);

  useEffect(() => {
    document.title =
      `Carrinho (${carrinho})`;
  }, [carrinho]);

  return (
    <div>

      <h1>
        🛒 Carrinho: {carrinho}
      </h1>

      <button
        onClick={() =>
          setCarrinho(carrinho + 1)
        }
      >
        Adicionar
      </button>

    </div>
  );
}
```

Agora a aba muda:

```
Carrinho (0)
↓
Carrinho (1)
↓
Carrinho (2)
```

# ⏱️ 9. Trabalhando com setInterval

Podemos executar uma ação repetidamente com:

```javascript
setInterval()
```

Exemplo:

```javascript
setInterval(() => {
  console.log("Executando");
}, 1000);
```

O valor:

```
1000
```

significa:

```javascript
1000 milissegundos
=
1 segundo
```

# 🛠️ Mini tutorial 6 — Criando um contador automático

## 1️⃣ Crie o estado

```javascript
const [tempo, setTempo] = useState(0);
```

## 2️⃣ Crie o efeito

```javascript
useEffect(() => {

  setInterval(() => {
    setTempo(
      (tempoAnterior) =>
        tempoAnterior + 1
    );
  }, 1000);

}, []);
```

## 3️⃣ Mostre o valor

```jsx
<h1>
  {tempo} segundos
</h1>
```

O número começará a aumentar automaticamente.

# ⚠️ 10. Precisamos limpar o intervalo

O exemplo anterior cria um intervalo.

Mas quando o componente deixar de existir, devemos interrompê-lo.

Para isso utilizamos uma função de limpeza.

Exemplo:

```javascript
useEffect(() => {

  const intervalo = setInterval(() => {
    console.log("Executando");
  }, 1000);

  return () => {
    clearInterval(intervalo);
  };

}, []);
```

Essa função é chamada de:

# 🧹 Cleanup

# 🧠 11. Por que fazer cleanup?

Imagine que um componente cria:

```
timer
```

Se ele for removido da tela, não queremos que o timer continue rodando escondido.

A limpeza serve para evitar:

```
processos desnecessários
timers duplicados
comportamentos inesperados
```

# 🛠️ Mini tutorial 7 — Cronômetro com limpeza

```jsx
import {
  useEffect,
  useState
} from "react";

function App() {

  const [tempo, setTempo] = useState(0);

  useEffect(() => {

    const intervalo = setInterval(() => {

      setTempo(
        (tempoAnterior) =>
          tempoAnterior + 1
      );

    }, 1000);

    return () => {
      clearInterval(intervalo);
    };

  }, []);

  return (
    <h1>
      ⏱️ {tempo}s
    </h1>
  );
}

export default App;
```

# ▶️ 12. Cronômetro com iniciar e parar

Agora podemos criar:

```javascript
const [rodando, setRodando] = useState(false);
```

O cronômetro só deve funcionar quando:

```javascript
rodando = true
```

# 🛠️ Mini tutorial 8 — Controlando o cronômetro

```jsx
import {
  useEffect,
  useState
} from "react";

function App() {

  const [tempo, setTempo] = useState(0);
  const [rodando, setRodando] = useState(false);

  useEffect(() => {

    if (!rodando) {
      return;
    }

    const intervalo = setInterval(() => {

      setTempo(
        (anterior) => anterior + 1
      );

    }, 1000);

    return () => {
      clearInterval(intervalo);
    };

  }, [rodando]);

  return (
    <div>

      <h1>
        ⏱️ {tempo}s
      </h1>

      <button
        onClick={() =>
          setRodando(true)
        }
      >
        Iniciar
      </button>

      <button
        onClick={() =>
          setRodando(false)
        }
      >
        Parar
      </button>

    </div>
  );
}
```

# 🔄 13. Por que rodando está nas dependências?

Temos:

```
}, [rodando]);
```

Isso significa:

```
rodando mudou
↓
efeito executa novamente
```

Quando:

```
false
↓
true
```

o intervalo é criado.

Quando:

```
true
↓
false
```

o efeito é limpo.

# 🧠 14. useEffect não substitui eventos

Se uma ação deve acontecer especificamente quando o usuário clicar, normalmente usamos:

```
onClick
```

Exemplo:

```jsx
<button onClick={comprar}>
```

Não precisamos usar useEffect para tudo.

Uma regra simples:

```
usuário fez algo
↓
evento
```

```
algo mudou ou componente carregou
↓
useEffect
```

# 📌 15. Quando useEffect faz sentido?

Exemplos comuns:

```javascript
🌐 buscar dados de uma API

⏱️ timers

🖥️ atualizar document.title

📡 conectar com serviços externos

🔄 reagir a mudanças específicas
```

# 🚨 16. Erros comuns

## ❌ Esquecer o array de dependências

Se escrever:

```javascript
useEffect(() => {
  console.log("Executando");
});
```

o efeito pode executar em toda renderização.

Isso pode não ser o que você deseja.

## ❌ Colocar uma dependência errada

Se o efeito utiliza:

```
contador
```

e precisa reagir quando ele mudar, use:

```javascript
[contador]
```

## ❌ Criar intervalo sem limpar

Evite:

```javascript
useEffect(() => {
  setInterval(() => {
    ...
  }, 1000);
}, []);
```

Prefira guardar o intervalo:

```javascript
const intervalo = setInterval(...)
```

e limpar:

```javascript
clearInterval(intervalo);
```

## ❌ Atualizar estado continuamente sem controle

Cuidado com efeitos como:

```javascript
useEffect(() => {
  setContador(contador + 1);
}, [contador]);
```

Aqui temos:

```
contador muda
↓
efeito executa
↓
contador muda
↓
efeito executa
↓
...
```

Isso pode criar um loop infinito.

# 🧠 Revisão rápida

## ❓ Como importar useEffect?

```javascript
import { useEffect } from "react";
```

## ❓ Como executar ao carregar?

```javascript
useEffect(() => {
  console.log("Carregou");
}, []);
```

## ❓ Como executar quando um estado mudar?

```javascript
useEffect(() => {
  console.log("Mudou");
}, [contador]);
```

## ❓ Como limpar um intervalo?

```javascript
return () => {
  clearInterval(intervalo);
};
```

## ❓ O que significa \[\]?

Executar o efeito na montagem do componente.

# 🧪 Exercício 1 — Contador de acessos

Crie uma aplicação com:

```
Acessos: 0
```

Ao carregar o componente, utilize:

```javascript
useEffect()
```

para mostrar no console:

```
Página carregada!
```

Crie também um botão:

```
Registrar acesso
```

que aumenta o número.

Sempre que acessos mudar, mostre no console:

```
Total de acessos: 3
```

# 🧪 Exercício 2 — Título dinâmico

Crie uma aplicação de carrinho.

Estado inicial:

```
Carrinho: 0
```

Crie botões:

```
Adicionar produto
Remover produto
```

Sempre que a quantidade mudar, altere:

```javascript
document.title
```

para:

```javascript
Carrinho (0)
Carrinho (1)
Carrinho (2)
```

Não permita números negativos.

# 🚀 Exercício 3 — Prática maior: Cronômetro

Crie uma aplicação chamada:

```
cronometro-react
```

Ela deverá controlar um cronômetro em segundos.

## ⚡ Estados

Crie:

```javascript
const [tempo, setTempo] = useState(0);
```

e:

```javascript
const [rodando, setRodando] = useState(false);
```

## ⏱️ Interface

Mostre:

```
CRONÔMETRO

00 segundos
```

E três botões:

```
▶️ Iniciar

⏸️ Parar

🔄 Zerar
```

## ▶️ Iniciar

Quando clicar:

```javascript
setRodando(true);
```

O tempo deve aumentar:

```
0
1
2
3
4
```

um número por segundo.

## ⏸️ Parar

Quando clicar:

```javascript
setRodando(false);
```

o contador deve parar no valor atual.

## 🔄 Zerar

Ao clicar:

```javascript
setTempo(0);
```

O cronômetro deve voltar para:

```
0
```

## ⚙️ useEffect

Utilize:

```javascript
useEffect(() => {

  if (!rodando) {
    return;
  }

  const intervalo = setInterval(() => {

    setTempo(
      (anterior) =>
        anterior + 1
    );

  }, 1000);

  return () => {
    clearInterval(intervalo);
  };

}, [rodando]);
```

## 🖥️ Título da aba

Crie também outro efeito:

```javascript
useEffect(() => {
  document.title = `Tempo: ${tempo}s`;
}, [tempo]);
```

Agora a aba deve mostrar:

```
Tempo: 5s
```

## ✅ Resultado esperado

Inicialmente:

```
⏱️ CRONÔMETRO

0 segundos

[ Iniciar ]
[ Parar ]
[ Zerar ]
```

Depois de iniciar:

```
⏱️ CRONÔMETRO

7 segundos

[ Iniciar ]
[ Parar ]
[ Zerar ]
```

Ao parar:

```
7 segundos
```

permanece parado.

Ao zerar:

```
0 segundos
```

# ✅ Checklist da aula

- Entendi o que é um efeito.

  Sei importar useEffect.

  Sei executar um efeito na montagem.

  Entendi o array de dependências.

  Sei executar um efeito quando um estado muda.

  Sei alterar document.title.

  Sei utilizar setInterval.

  Entendi o conceito de cleanup.

  Sei utilizar clearInterval.

  Sei evitar loops simples.

  Completei os três exercícios.

# 🎯 O que você precisa dominar antes da próxima aula

Você deve entender:

```javascript
useEffect(() => {
  console.log("Carregou");
}, []);
```

como:

```
Componente carregou
↓
executar efeito
```

E:

```javascript
useEffect(() => {
  console.log(contador);
}, [contador]);
```

como:

```
contador mudou
↓
executar efeito
```

Também deve compreender:

```javascript
return () => {
  clearInterval(intervalo);
};
```

como:

```
efeito vai terminar
↓
limpar recurso criado
```

# ⭐ Conclusão

Nesta aula aprendemos a executar ações automaticamente no React. ⚡⚛️

Agora conseguimos trabalhar com situações como:

```
📄 componente carregou
↓
executar ação
```

```
🔄 estado mudou
↓
executar ação
```

```
⏱️ timer iniciado
↓
atualizar interface
```

A combinação principal foi:

```
useEffect
+
dependências
+
estado
+
cleanup
```

Na próxima aula vamos conectar nossa aplicação com dados externos:

# 🌐 Aula 15 — Consumo de APIs

Vamos aprender a trabalhar com:

```javascript
fetch()
async/await
JSON
loading
erro
```

e buscar informações reais na internet usando React. ⚛️🚀
