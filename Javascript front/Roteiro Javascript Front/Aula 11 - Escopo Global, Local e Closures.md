# Aula 11 — Escopo Global, Local e Closures
Status: Não iniciada
## 🎯 Objetivos da aula
Ao final desta aula, você deverá ser capaz de:
Entender o que é escopo em JavaScript.
Diferenciar escopo global, local e de bloco.
Compreender onde uma variável pode ser acessada.
Identificar diferenças básicas entre var, let e const.
Entender o conceito de closure por meio de exemplos simples.
Aplicar closures em exemplos práticos.
Evitar erros causados pelo acesso a variáveis fora de seu escopo.
# 1. O que é escopo?
O escopo determina em quais partes do código uma variável pode ser acessada.
Podemos imaginar o escopo como o espaço em que uma variável existe.
Se uma variável foi criada fora de uma função, ela pode estar disponível em várias partes do programa. Se foi criada dentro de uma função, normalmente só poderá ser utilizada dentro daquela função.
Nesta aula, estudaremos três tipos principais:
Escopo global.
Escopo local ou de função.
Escopo de bloco.
# 2. Escopo global
Uma variável possui escopo global quando é declarada fora de funções e blocos.
Ela pode ser acessada em diferentes partes do código.
```javascript
const nome = "Ana";

function mostrarNome() {
  console.log(nome);
}

mostrarNome();
console.log(nome);
```

Resultado:
```javascript
Ana
Ana
```

A variável nome foi criada fora da função. Por isso, pode ser acessada tanto dentro quanto fora dela.
[!tip] 💡
Variáveis globais podem ser úteis, mas devem ser utilizadas com cuidado. Quando existem muitas variáveis globais, diferentes partes do programa podem alterá-las e dificultar a compreensão do código.
## Exemplo com alteração de uma variável global
```javascript
let pontos = 0;

function adicionarPonto() {
  pontos++;
}

adicionarPonto();
adicionarPonto();

console.log(pontos); // 2
```

A função conseguiu alterar pontos porque a variável foi declarada no escopo global.
# 3. Escopo local
Uma variável possui escopo local quando é declarada dentro de uma função.
Ela só pode ser acessada dentro da função em que foi criada.
```javascript
function apresentarPessoa() {
  const nome = "Carlos";

  console.log(nome);
}

apresentarPessoa();
```

Resultado:
```javascript
Carlos
```

Se tentarmos acessar nome fora da função, ocorrerá um erro:
```javascript
function apresentarPessoa() {
  const nome = "Carlos";
}

console.log(nome);
```

Resultado:
```javascript
ReferenceError: nome is not defined
```

Isso acontece porque a variável nome existe somente dentro da função apresentarPessoa.
Uma função consegue acessar variáveis criadas fora dela, mas o código externo não consegue acessar diretamente as variáveis criadas dentro da função.
## Exemplo prático
```javascript
const escola = "Codi Academy";

function mostrarAluno() {
  const aluno = "Mariana";

  console.log(escola);
  console.log(aluno);
}

mostrarAluno();

console.log(escola);
// console.log(aluno); // Causaria um erro
```

Nesse exemplo:
escola possui escopo global.
aluno possui escopo local.
A função consegue acessar as duas variáveis.
Fora da função, somente escola pode ser acessada.
# 4. Variáveis com o mesmo nome
Podemos criar uma variável local com o mesmo nome de uma variável global.
```javascript
const nome = "Ana";

function mostrarNome() {
  const nome = "Bruno";

  console.log(nome);
}

mostrarNome();
console.log(nome);
```

Resultado:
```javascript
Bruno
Ana
```

Dentro da função, o JavaScript utiliza a variável mais próxima, que é a variável local.
Fora da função, a variável global continua com o valor "Ana".
[!note] 🔎
A variável local não alterou a variável global. Apesar de possuírem o mesmo nome, elas pertencem a escopos diferentes.
# 5. Escopo de bloco
Um bloco é uma parte do código delimitada por chaves { }.
Blocos aparecem em estruturas como:
if.
else.
for.
while.
As variáveis declaradas com let e const possuem escopo de bloco.
```javascript
if (true) {
  const mensagem = "Dentro do bloco";

  console.log(mensagem);
}

// console.log(mensagem); // Causaria um erro
```

A variável mensagem só existe dentro do bloco do if.
## Exemplo com for
```javascript
for (let i = 0; i < 3; i++) {
  console.log(i);
}

// console.log(i); // Causaria um erro
```

A variável i foi declarada com let e só existe dentro do for.
# 6. Diferença entre var, let e const no escopo
let e const respeitam o escopo de bloco. ^rev-diferencas-de-escopo-entre-var-let-e-const
```javascript
if (true) {
  let cidade = "Juiz de Fora";
  const estado = "Minas Gerais";

  console.log(cidade);
  console.log(estado);
}

// console.log(cidade); // Erro
// console.log(estado); // Erro
```

Já var não possui escopo de bloco. Ela possui escopo de função.
```javascript
if (true) {
  var curso = "JavaScript";
}

console.log(curso); // JavaScript
```

Por esse motivo, atualmente é recomendado utilizar:
const quando o valor não será reatribuído.
let quando o valor precisará ser reatribuído.
Evitar var em códigos novos.
# 7. Escopos dentro de outros escopos
Podemos criar funções ou blocos dentro de outras funções.
```javascript
const pais = "Brasil";

function mostrarEndereco() {
  const estado = "Minas Gerais";

  function mostrarCidade() {
    const cidade = "Juiz de Fora";

    console.log(pais);
    console.log(estado);
    console.log(cidade);
  }

  mostrarCidade();
}

mostrarEndereco();
```

A função mostrarCidade consegue acessar:
A variável cidade, criada dentro dela.
A variável estado, criada na função externa.
A variável pais, criada no escopo global.
Entretanto, a função externa não consegue acessar a variável criada dentro da função interna:
```javascript
function exemplo() {
  function funcaoInterna() {
    const mensagem = "Olá";
  }

  // console.log(mensagem); // Erro
}
```

O JavaScript procura uma variável começando pelo escopo atual e depois verifica os escopos externos.
# 8. O que é closure?
Uma closure acontece quando uma função interna continua tendo acesso às variáveis da função externa.
Observe:
```javascript
function criarSaudacao() {
  const nome = "Ana";

  function saudar() {
    console.log("Olá, " + nome + "!");
  }

  return saudar;
}

const saudacao = criarSaudacao();

saudacao();
```

Resultado:
```javascript
Olá, Ana!
```

A função criarSaudacao já terminou sua execução. Mesmo assim, a função saudar continua lembrando da variável nome.
Isso é uma closure.
Closure é quando uma função mantém acesso às variáveis do ambiente em que foi criada.
# 9. Closure com contador
Um uso prático de closure é manter um valor entre diferentes execuções de uma função.
```javascript
function criarContador() {
  let contador = 0;

  function aumentar() {
    contador++;

    console.log(contador);
  }

  return aumentar;
}

const contar = criarContador();

contar();
contar();
contar();
```

Resultado:
```javascript
1
2
3
```

A variável contador não é recriada a cada chamada de contar. Ela permanece armazenada pela função retornada.
Além disso, contador não pode ser alterado diretamente fora de criarContador.
## Dois contadores independentes
```javascript
const contadorA = criarContador();
const contadorB = criarContador();

contadorA(); // 1
contadorA(); // 2

contadorB(); // 1
```

Cada chamada de criarContador cria um novo ambiente e um contador independente.
## 9.1. Vantagens das closures
As closures são especialmente úteis para:
Privacidade de dados: uma variável criada na função externa não pode ser acessada diretamente por outras partes do código.
Manutenção de estado: a função interna consegue lembrar e atualizar valores entre diferentes chamadas.
Criação de funções personalizadas: podemos configurar uma função uma vez e reutilizá-la com aquele valor.
No exemplo do contador, a variável contador funciona como uma variável privada. Ela só pode ser alterada pela função aumentar.
## 9.2. Função de soma com closure
Também podemos utilizar uma closure para criar uma função personalizada de soma:
```javascript
function criarSoma(a) {
  return function(b) {
    return a + b;
  };
}

const somar10 = criarSoma(10);

console.log(somar10(5));  // 15
console.log(somar10(10)); // 20
```

Quando executamos criarSoma(10), o valor 10 fica armazenado na variável a.
A função somar10 recebe um novo valor em b e o soma ao valor que foi lembrado:
somar10(5) calcula 10 + 5.
somar10(10) calcula 10 + 10.
[!tip] 💡
A função retornada lembra o valor de a, mesmo depois que a execução de criarSoma() terminou.
## 9.3. Função de configuração com closure
Closures também podem ser utilizadas para criar funções previamente configuradas:
```javascript
function configurarMensagem(prefixo) {
  return function(mensagem) {
    console.log(prefixo + " " + mensagem);
  };
}

const saudacao = configurarMensagem("Olá");

saudacao("João!");  // Olá João!
saudacao("Maria!"); // Olá Maria!
```

Nesse exemplo:
configurarMensagem() recebe o prefixo "Olá".
A função interna lembra desse prefixo.
A função saudacao pode ser reutilizada com diferentes mensagens.
Não precisamos informar o prefixo novamente em cada chamada.
Podemos criar outra configuração independente:
```javascript
const despedida = configurarMensagem("Até logo,");

despedida("João!");  // Até logo, João!
despedida("Maria!"); // Até logo, Maria!
```

As funções saudacao e despedida foram criadas pela mesma função, mas cada uma mantém sua própria configuração.
# 10. Prática guiada
## Exercício 1 — Identificando os escopos
Observe o código:
```javascript
const produto = "Notebook";

function mostrarProduto() {
  const preco = 3500;

  console.log(produto);
  console.log(preco);
}

mostrarProduto();
```

Responda:
Qual variável possui escopo global?
Qual variável possui escopo local?
produto pode ser acessada dentro da função?
preco pode ser acessada fora da função?
### Respostas
produto possui escopo global.
preco possui escopo local.
Sim.
Não.
## Exercício 2 — Corrigindo o erro
O código abaixo apresenta um erro:
```javascript
function calcularDobro() {
  const resultado = 10 * 2;
}

console.log(resultado);
```

Uma possível correção é retornar o valor:
```javascript
function calcularDobro() {
  const resultado = 10 * 2;

  return resultado;
}

const dobro = calcularDobro();

console.log(dobro);
Exercício 3 — Criando uma closure
```

Complete uma função que armazene uma pontuação:
```javascript
function criarPontuacao() {
  let pontos = 0;

  function adicionar() {
    pontos += 10;

    console.log(pontos);
  }

  return adicionar;
}

const pontuar = criarPontuacao();

pontuar();
pontuar();
pontuar();
```

Resultado esperado:
```javascript
10
20
30
```

# 11. Desafio da aula
Crie uma função chamada criarCofrinho.
Dentro dela:
Crie uma variável saldo começando com zero.
Crie uma função interna chamada depositar.
A cada execução, adicione 10 ao saldo.
Mostre o saldo atualizado no console.
Retorne a função depositar.
Execute a função retornada três vezes.
Resultado esperado:
```javascript
Saldo: R$ 10
Saldo: R$ 20
Saldo: R$ 30
Uma possível resolução
```

```javascript
function criarCofrinho() {
  let saldo = 0;

  function depositar() {
    saldo += 10;

    console.log("Saldo: R$ " + saldo);
  }

  return depositar;
}

const meuCofrinho = criarCofrinho();

meuCofrinho();
meuCofrinho();
meuCofrinho();
```

# 12. Perguntas de revisão
O que o escopo determina?
O que é uma variável global?
O que é uma variável local?
Uma variável criada dentro de uma função pode ser acessada fora dela?
Uma função pode acessar uma variável global?
O que é um bloco de código?
let e const possuem qual tipo de escopo?
Por que devemos evitar var em códigos novos?
O que acontece quando existe uma variável local com o mesmo nome de uma variável global?
O que é uma closure?
Por que o contador do exemplo não volta para zero?
Dois contadores criados pela mesma função compartilham o mesmo valor?
# Resumo da aula
Nesta aula, aprendemos que:
O escopo determina onde uma variável pode ser acessada.
Variáveis globais são declaradas fora de funções e blocos.
Variáveis locais são declaradas dentro de funções.
Variáveis declaradas com let e const possuem escopo de bloco.
var possui escopo de função e deve ser evitada em códigos modernos.
Uma função interna consegue acessar variáveis dos escopos externos.
Closure ocorre quando uma função mantém acesso às variáveis do ambiente em que foi criada.
Closures podem ser utilizadas para manter valores, como contadores e saldos.
## 🔜 Próxima aula
Na próxima aula, começaremos a trabalhar com o DOM, aprendendo como o JavaScript pode selecionar e modificar elementos de uma página HTML.
