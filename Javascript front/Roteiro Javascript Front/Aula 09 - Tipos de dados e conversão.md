# Aula 9: Tipos de dados e conversão
Status: Não iniciada
## Objetivos da aula
Ao final desta aula, o aluno deverá ser capaz de:
Identificar os tipos de dados primitivos do JavaScript.
Verificar o tipo de um valor utilizando typeof.
Realizar conversões explícitas entre tipos.
Entender como acontece a conversão implícita, chamada de coerção.
Diferenciar os operadores == e ===.
Prever como os operadores se comportam ao receber tipos diferentes.
## 1. O que são tipos de dados?
Um tipo de dado informa ao JavaScript qual é a natureza de determinado valor.
Observe:
```javascript
let nome = "Leonel";
let idade = 36;
let estaEstudando = true;
```

Embora todas sejam variáveis, elas armazenam valores de tipos diferentes:
"Leonel" é uma string.
36 é um número.
true é um booleano.
O tipo do valor influencia diretamente as operações que o JavaScript consegue realizar.
```javascript
console.log(10+5);// 15console.log("10"+"5");// "105"
```

Nos dois casos utilizamos o operador +, mas o resultado muda porque os valores possuem tipos diferentes.
## 2. Tipos primitivos
O JavaScript possui sete tipos primitivos:
string
number
boolean
undefined
null
symbol
bigint
Valores primitivos são imutáveis. Isso significa que o próprio valor não pode ser modificado internamente.
Uma variável pode receber outro valor:
```javascript
let nome = "Ana"; nome = "Carlos";
```

Nesse caso, a string "Ana" não foi modificada. A variável nome passou a guardar uma nova string.
## 2.1. String
Strings representam textos ou sequências de caracteres.
Podemos criar uma string utilizando:
Aspas duplas.
Aspas simples.
Crases, conhecidas como template strings.
```javascript
let nome = "Ana"
let cidade = 'Juiz de Fora'
let mensagem = `Olá,${nome}!`
console.log(mensagem);
```

Resultado:
```javascript
Olá, Ana!
```

## 2.2. Number
O tipo number representa números inteiros e números decimais.
```javascript
let idade = 25
let altura = 1.75
let temperatura = -3
```

Diferentemente de algumas outras linguagens, o JavaScript não possui tipos separados para números inteiros e decimais. Todos eles utilizam o tipo number.
```javascript
console.log(typeof25);
```

O JavaScript também possui o valor especial NaN, que significa “Not a Number”.
```javascript
let resultado = Number("Olá")
console.log(resultado)
```

Apesar do nome “Not a Number”, o tipo de NaN é number.
## 2.3. Boolean
O tipo boolean possui apenas dois valores:
```javascript
true
false
```

Ele normalmente é utilizado para representar condições.
```javascript
let usuarioLogado = true
let pagamentoAprovado = false
```

Também aparece como resultado de comparações:
```javascript
console.log(10 > 5) // true
console.log(10===5) // false
```

## 2.4. Undefined
undefined representa uma variável que ainda não recebeu um valor.
```javascript
let endereco
console.log(endereco) // undefined
console.log(typeof endereco); // "undefined"
```

Geralmente, undefined é atribuído automaticamente pelo próprio JavaScript.
## 2.5. Null
null representa a ausência intencional de um valor.
```javascript
let usuarioSelecionado = null;
```

Nesse exemplo, a variável existe, mas informa que nenhum usuário foi selecionado.
Existe uma particularidade histórica no JavaScript:
```javascript
console.log(typeof null); // "object"
```

Apesar desse resultado, null é um valor primitivo. O retorno "object" é um comportamento antigo da linguagem, mantido por compatibilidade.
## 2.6. Symbol
symbol cria valores únicos, mesmo quando possuem a mesma descrição.
```javascript
let id1 = Symbol("id")
let id2 = Symbol("id")
console.log(id1 === id2) // false
```

Symbols são usados principalmente em situações mais avançadas, como na criação de propriedades únicas em objetos.
## 2.7. BigInt
bigint representa números inteiros maiores do que o tipo number consegue armazenar com segurança.
Para criar um bigint, adicionamos a letra n ao final do número:
```javascript
let numeroMuitoGrande = 9007199254740993n
console.log(numeroMuitoGrande)
console.log(typeof numeroMuitoGrande); // "bigint"
```

Não podemos misturar diretamente number e bigint em operações matemáticas:
```javascript
let numeroGrande = 100n;
let numeroComum = 1 ;//
console.log(numeroGrande + numeroComum); // TypeError
```

Os dois valores precisam ser do mesmo tipo:
```javascript
console.log(numeroGrande + BigInt(numeroComum));// 110n
```

## 3. Tipos compostos
Além dos tipos primitivos, o JavaScript possui objetos.
Objetos armazenam conjuntos de informações e podem ter uma estrutura mais complexa.
### Objeto literal
```javascript
let aluno = {
    nome:"Ana",
    idade:20
};
Array
```

Arrays armazenam listas de valores:
```javascript
let notas = [8,9,10];
Função
```

```javascript
function cumprimentar() {
	console.log("Olá!");
}
```

Objetos, arrays e funções fazem parte do grupo dos tipos não primitivos.
```javascript
console.log(typeof aluno);// "object"
console.log(typeof notas);// "object"
console.log(typeof cumprimentar); // "function"
```

Para verificar especificamente se um valor é um array, podemos utilizar:
```javascript
console.log(Array.isArray(notas));// true
```

## 4. Verificando tipos com typeof
O operador typeof retorna uma string indicando o tipo de um valor.
```javascript
console.log(typeof "Olá");// "string"
console.log(typeof 10);// "number"
console.log(typeof true);// "boolean"
console.log(typeof undefined);// "undefined"
console.log(typeof 100n);// "bigint"
console.log(typeof Symbol());// "symbol"
```

Também podemos verificar o tipo de uma variável:
```javascript
let preco = 29.90;
console.log(typeof preco);// "number"
```

Atenção: typeof não converte o valor. Ele apenas informa qual é o seu tipo.
## 5. Conversão de tipos
Conversão de tipos é o processo de transformar um valor de determinado tipo em outro.
Existem duas formas principais:
Conversão explícita.
Conversão implícita, também chamada de coerção.
## 5.1. Conversão explícita
A conversão explícita acontece quando o programador solicita diretamente que um valor seja convertido.
As funções mais utilizadas são:
```javascript
String()
Number()
Boolean()
```

## 5.2. Conversão para string
A função String() converte um valor para string.
```javascript
let numero = 100;
letnumeroConvertido = String(numero);
console.log(numeroConvertido);// "100"
console.log(typeofnumeroConvertido);// "string"
```

Também podemos converter booleanos:
```javascript
console.log(String(true));// "true"
console.log(String(false));// "false"
```

## 5.3. Conversão para number
A função Number() tenta converter um valor para número.
```javascript
let texto = "123";
let numero = Number(texto);
console.log(numero);// 123
console.log(typeof numero);// "number"
```

Uma string que não representa um número válido resulta em NaN:
```javascript
let resultado = Number("Olá");
console.log(resultado);// NaN
```

Outros exemplos:
```javascript
console.log(Number("10"));// 10
console.log(Number("10.5"));// 10.5
console.log(Number(""));// 0
console.log(Number(true));// 1
console.log(Number(false));// 0
console.log(Number(null));// 0
console.log(Number(undefined));// NaN
```

Podemos verificar se um resultado é NaN utilizando:
```javascript
let resultado = Number("JavaScript");
console.log(Number.isNaN(resultado)); // true
```

## 5.4. Conversão para boolean
A função Boolean() converte um valor para true ou false.
```javascript
let texto = "JavaScript";
let valorBooleano = Boolean(texto);
console.log(valorBooleano);// true
Valores falsy
```

Os seguintes valores são convertidos para false:
```javascript
false
0
0n
""
null
undefined
NaN
```

Exemplos:
```javascript
console.log(Boolean(0));// false
console.log(Boolean(""));// false
console.log(Boolean(null));// false
console.log(Boolean(undefined));// false
console.log(Boolean(NaN));// false
Valores truthy
```

Praticamente todos os outros valores são convertidos para true.
```javascript
console.log(Boolean(1));// true
console.log(Boolean(-10));// true
console.log(Boolean("Olá"));// true
console.log(Boolean("false"));// true
console.log(Boolean([]));// true
console.log(Boolean({}));// true
```

A string "false" é verdadeira na conversão para boolean porque ela não está vazia.
## 6. Conversão implícita ou coerção
A conversão implícita acontece quando o próprio JavaScript converte um valor automaticamente.
Isso ocorre principalmente em:
Operações matemáticas.
Concatenações.
Comparações.
Estruturas condicionais.
## 6.1. Coerção com o operador +
O operador + pode realizar duas operações: ^rev-coercao-com-o-operador
Adição de números.
Concatenação de strings.
Quando um dos valores é uma string, normalmente o outro valor também é convertido para string.
```javascript
let numero = 5;
let texto = "Olá!";
console.log(numero+texto);// "5Olá!"
```

Outro exemplo:
```javascript
let a = 10;
let b = "20";
console.log(a+b); // "1020"
```

O número 10 foi convertido para a string "10" e os valores foram concatenados.
A ordem também pode mudar o resultado:
```javascript
console.log(10 + 5 + "2");// "152"
console.log("2" + 10 + 5);// "2105"
```

## 6.2. Coerção com booleanos
Em operações matemáticas:
true é convertido para 1.
false é convertido para 0.
```javascript
let numero = 10;
console.log(numero+true);// 11
console.log(numero+false);// 10
```

## 6.3. Coerção com outros operadores matemáticos
Os operadores -, * e / tentam converter os valores para números.
```javascript
console.log("10"-5);// 5
console.log("10"*2);// 20
console.log("10"/2);// 5
```

Se a conversão não for possível, o resultado será NaN:
```javascript
console.log("Olá"-5);// NaN
```

Observe a diferença:
```javascript
console.log("10"+5);// "105"
console.log("10"-5);// 5
```

Com +, acontece concatenação porque existe uma string.
Com -, o JavaScript tenta converter a string para número.
## 7. Comparação entre tipos
O JavaScript possui dois operadores principais para verificar igualdade:
==: igualdade com coerção.
===: igualdade estrita.
## 7.1. Igualdade com ==
O operador == compara os valores e pode realizar conversão de tipos.
```javascript
console.log(5=="5");// true
console.log(true==1);// true
console.log(false==0);// true
```

Esses resultados acontecem porque o JavaScript converte os valores antes da comparação.
Isso pode gerar comportamentos difíceis de prever:
```javascript
console.log("" == 0);// true
console.log(false == "");// true
console.log(null == undefined);// true
```

## 7.2. Igualdade estrita com ===
O operador === compara o valor e o tipo, sem realizar coerção. ^rev-igualdade-estrita
```javascript
console.log(5 === "5");// false
console.log(true === 1);// false
console.log(false === 0);// false
console.log(5 === 5);// true
```

Na maioria das situações, é recomendado utilizar ===, pois seu comportamento é mais previsível.
## 7.3. Diferença entre != e !==
Também existem operadores para verificar se dois valores são diferentes:
!=: diferença com coerção.
!==: diferença estrita.
```javascript
console.log(5 != "5"); // false
console.log(5 !== "5"); // true
```

No primeiro caso, "5" é convertido para número.
No segundo, os valores são considerados diferentes porque possuem tipos diferentes.
## 8. Coerção em estruturas condicionais
As condições de um if também realizam conversão para booleano.
```javascript
let nome = "Ana";
if (nome) {
	console.log("O nome foi preenchido.");
}
```

Como "Ana" é uma string não vazia, ela é considerada um valor truthy.
Com uma string vazia:
```javascript
let nome = "";
if (nome) {
	console.log("O nome foi preenchido.");
} else {
	console.log("O nome está vazio.");
}
```

Resultado:
```javascript
O nome está vazio.
```

## 9. Exemplo prático: recebendo dados de um formulário
Dados recebidos de campos HTML normalmente chegam ao JavaScript como strings. ^rev-valores-recebidos-de-um-formulario
Imagine que o usuário digitou sua idade:
```javascript
let idadeDigitada = "18"; console.log(typeof idadeDigitada);// "string"
```

Para realizar uma comparação numérica com segurança, podemos converter o valor:
```javascript
let idade = Number(idadeDigitada);

if (Number.isNaN(idade)) {
	console.log("Digite uma idade válida.");
} else if (idade >= 18) {
	console.log("Usuário maior de idade.");
} else {
	console.log("Usuário menor de idade.");
}
```

Esse tipo de conversão será muito comum ao trabalharmos com:
Formulários.
APIs.
Bancos de dados.
Parâmetros de URL.
Informações armazenadas no navegador.
## 10. Prática guiada
Antes de executar o código, tente descobrir o resultado e o tipo de cada expressão:
```javascript
console.log(10 + "5");
console.log("10" - 5);
console.log(true + 2);
console.log(false + 10);
console.log(Number("25"));
console.log(Number("Olá"));
console.log(Boolean(""));
console.log(Boolean("false"));
console.log(5 == "5");
console.log(5 === "5");
```

## 11. Desafio
Crie três variáveis simulando dados recebidos de um formulário:
```javascript
let nome = "Ana";
let idade = "20";
let possuiIngresso = "false";
```

Faça as conversões necessárias para que:
idade seja transformada em número.
possuiIngresso seja transformada em booleano corretamente.
O programa verifique se a pessoa possui pelo menos 18 anos e tem ingresso.
Resultado esperado:
```javascript
Entrada permitida.
```

Cuidado: Boolean("false") retorna true, porque "false" é uma string preenchida.
### Possível solução
```javascript
let nome = "Ana";
let idade = "20";
let possuiIngresso = "false";

let idadeConvertida = Number(idade);
let ingressoConvertido = possuiIngresso === "true";

if (idadeConvertida >= 18 && ingressoConvertido) {
	console.log(`${nome}: entrada permitida.`);
} else {
	console.log(`${nome}: entrada não permitida.`);
}
```

## Resumo da aula
Nesta aula aprendemos que:
O JavaScript possui sete tipos primitivos.
Objetos, arrays e funções são tipos não primitivos.
typeof pode ser utilizado para verificar tipos.
String(), Number() e Boolean() realizam conversões explícitas.
A coerção acontece quando o JavaScript converte valores automaticamente.
O operador + pode somar ou concatenar.
Os operadores ,  e / tentam converter os valores para números.
== permite coerção de tipos.
=== compara o valor e o tipo.
É recomendado preferir === para evitar resultados inesperados.
