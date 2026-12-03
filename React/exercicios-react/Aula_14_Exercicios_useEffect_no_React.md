# Exercícios — Aula 14: useEffect no React

> Aula de referência: [[⚛️Aula_14_useEffect_no_React|abrir a aula completa]]

🔗 [[⚛️Aula_14_useEffect_no_React#🛠️ Mini tutorial 2 — Mensagem ao abrir a aplicação|Rever efeito na abertura]] 🔗 [[⚛️Aula_14_useEffect_no_React#🛠️ Mini tutorial 3 — Observando um contador|Rever efeito com estado]]

# 🧪 Exercício 1 — Contador de acessos

Crie uma aplicação com:

```text
Acessos: 0
```

Ao carregar o componente, utilize:

```javascript
useEffect()
```

para mostrar no console:

```text
Página carregada!
```

Crie também um botão:

```text
Registrar acesso
```

que aumenta o número.

Sempre que acessos mudar, mostre no console:

```text
Total de acessos: 3
```

🔗 [[⚛️Aula_14_useEffect_no_React#🛠️ Mini tutorial 5 — Título baseado no estado|Rever título dinâmico]]

# 🧪 Exercício 2 — Título dinâmico

Crie uma aplicação de carrinho.

Estado inicial:

```text
Carrinho: 0
```

Crie botões:

```text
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

🔗 [[⚛️Aula_14_useEffect_no_React#🛠️ Mini tutorial 7 — Cronômetro com limpeza|Rever intervalo e limpeza]] 🔗 [[⚛️Aula_14_useEffect_no_React#🛠️ Mini tutorial 8 — Controlando o cronômetro|Rever controle do cronômetro]]

# 🚀 Exercício 3 — Prática maior: Cronômetro

Crie uma aplicação chamada:

```text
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

```text
CRONÔMETRO

00 segundos
```

E três botões:

```text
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

```text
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

```text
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

```text
useEffect(() => {
  document.title = `Tempo: ${tempo}s`;
}, [tempo]);
```

Agora a aba deve mostrar:

```text
Tempo: 5s
```

## ✅ Resultado esperado

Inicialmente:

```text
⏱️ CRONÔMETRO

0 segundos

[ Iniciar ]
[ Parar ]
[ Zerar ]
```

Depois de iniciar:

```text
⏱️ CRONÔMETRO

7 segundos

[ Iniciar ]
[ Parar ]
[ Zerar ]
```

Ao parar:

```text
7 segundos
```

permanece parado.

Ao zerar:

```text
0 segundos
```
