# Aula 17 — Programação Orientada a Objetos (POO)
Status: Não iniciada
## 🎯 Objetivos da aula
Compreender os conceitos básicos de Programação Orientada a Objetos (POO).
Criar classes, instanciar objetos e utilizar propriedades e métodos.
Entender herança, polimorfismo, encapsulamento e abstração.
Aplicar esses conceitos em pequenos exemplos práticos.
Nas aulas anteriores, usamos objetos para organizar dados. Agora vamos reunir dados e comportamentos em classes. Execute os exemplos separadamente no console ou em um arquivo script.js, evitando repetir declarações com o mesmo nome.
# 1. O que é POO?
Programação Orientada a Objetos é uma forma de organizar o código em objetos que possuem estado (dados) e comportamentos (ações).
Por exemplo, um carro pode ter marca, modelo e cor, além de ações como ligar e exibir detalhes.
Uma classe funciona como um modelo para criar objetos semelhantes. Cada objeto criado a partir dela é uma instância.
A POO pode ajudar a organizar responsabilidades, reutilizar comportamentos e manter regras próximas dos dados que elas controlam.
[!tip] 💡
JavaScript também cria objetos sem classes e oferece outras formas de organizar código. Suas classes utilizam o sistema de protótipos da linguagem. Usaremos a sintaxe class para aprender POO.
## 1.1. Conceitos principais
# 2. Criando classes e objetos
```javascript
class Carro {
  constructor(marca, modelo, cor) {
    this.marca = marca;
    this.modelo = modelo;
    this.cor = cor;
    this.ligado = false;
  }

  ligar() {
    this.ligado = true;
  }

  exibirDetalhes() {
    return `Marca: ${this.marca}, Modelo: ${this.modelo}, Cor: ${this.cor}`;
  }
}

const meuCarro = new Carro("Toyota", "Corolla", "Preto");
const outroCarro = new Carro("Fiat", "Argo", "Branco");

meuCarro.ligar();

console.log(meuCarro.exibirDetalhes());
console.log(meuCarro.ligado);   // true
console.log(outroCarro.ligado); // false
```

class declara a classe. Por convenção, o nome começa com letra maiúscula.
new cria uma instância e executa seu construtor.
constructor() inicializa o objeto.
this.marca é uma propriedade do objeto; marca é o parâmetro recebido.
ligar() altera o estado; exibirDetalhes() retorna uma informação.
As duas instâncias têm estados independentes: ligar um carro não liga o outro.
## 2.1. Propriedades públicas
```javascript
meuCarro.cor = "Azul";
console.log(meuCarro.cor); // "Azul"
```

As propriedades deste exemplo são públicas e podem ser alteradas diretamente. Mais adiante veremos como controlar alterações com campos privados.
## 2.2. Entendendo this
Nas chamadas meuCarro.ligar() e outroCarro.ligar(), this corresponde ao objeto usado na chamada.
Porém, this depende da forma de chamada. Ao separar um método do objeto, esse vínculo pode se perder:
```javascript
const exibir = meuCarro.exibirDetalhes;

// exibir(); // Falha: this não está vinculado ao carro.

const exibirDoCarro = meuCarro.exibirDetalhes.bind(meuCarro);
console.log(exibirDoCarro());
```

bind() cria uma função com this vinculado ao objeto informado. Isso é útil ao passar métodos como callbacks.
# 3. Abstração
Abstrair significa representar apenas o que é relevante para o sistema.
Em um sistema de estacionamento, talvez precisemos da placa e do horário de entrada, sem modelar todos os detalhes do motor.
Ao chamar carro.ligar(), o restante do programa usa uma operação simples. A classe pode esconder os passos internos dessa ação.
Abstração define como usamos o objeto; encapsulamento controla seus detalhes e seu estado.
# 4. Herança: extends e super
Herança permite criar uma especialização. Um cachorro é um animal: ^rev-herdar-com-extends-e-usar-super
```javascript
class Animal {
  constructor(nome) {
    this.nome = nome;
  }

  apresentar() {
    return `Meu nome é ${this.nome}.`;
  }

  falar() {
    return `${this.nome} faz um som.`;
  }
}

class Cachorro extends Animal {
  constructor(nome, raca) {
    super(nome);
    this.raca = raca;
  }

  falar() {
    return `${this.nome} diz: Au Au!`;
  }
}

const cachorro = new Cachorro("Rex", "Labrador");

console.log(cachorro.apresentar()); // Método herdado
console.log(cachorro.falar());      // Método sobrescrito
console.log(cachorro.raca);         // "Labrador"
```

extends Animal estabelece a herança.
super(nome) chama o construtor da classe pai.
No construtor da classe filha, chame super() antes de acessar this.
falar() na classe filha sobrescreve o comportamento herdado.
A inicialização das propriedades da classe pai acontece quando seu construtor é executado. Campos privados da classe pai não podem ser acessados diretamente pelo código da classe filha.
## 4.1. Reutilizando um método da classe pai
Dentro de um método da classe filha, podemos chamar um método do pai:
```javascript
class CachorroGuia extends Cachorro {
  apresentar() {
    return super.apresentar() + " Sou um cachorro-guia.";
  }
}

const guia = new CachorroGuia("Luna", "Labrador");
console.log(guia.apresentar());
```

Use este trecho depois das classes do exemplo anterior.
# 5. Polimorfismo
Diferentes objetos podem responder à mesma operação de maneiras diferentes.
Adicione este trecho depois de Animal e Cachorro:
```javascript
class Gato extends Animal {
  falar() {
    return `${this.nome} diz: Miau!`;
  }
}

const animais = [
  new Cachorro("Rex", "Labrador"),
  new Gato("Mimi"),
  new Animal("Bicho")
];

animais.forEach((animal) => {
  console.log(animal.falar());
});
```

Saída:
```javascript
Rex diz: Au Au!
Mimi diz: Miau!
Bicho faz um som.
```

O laço chama falar() da mesma maneira, sem precisar de um if para cada tipo. O comportamento depende do objeto.
[!note] 🔎
Neste exemplo, o polimorfismo acontece por sobrescrita. JavaScript não escolhe entre métodos com o mesmo nome pela quantidade ou pelos tipos dos parâmetros, como ocorre na sobrecarga de algumas linguagens. Declarar dois métodos públicos de mesmo nome na mesma classe faz o último substituir o anterior.
Objetos também podem participar de uma operação comum sem herdar da mesma classe, desde que ofereçam o comportamento esperado.
# 6. Encapsulamento e campos privados
Vamos controlar as alterações no saldo de uma conta:
```javascript
class ContaBancaria {
  #saldo;

  constructor(saldoInicial = 0) {
    if (!Number.isFinite(saldoInicial) || saldoInicial < 0) {
      throw new Error("Saldo inicial inválido.");
    }

    this.#saldo = saldoInicial;
  }

  #validarValor(valor) {
    if (!Number.isFinite(valor) || valor <= 0) {
      throw new Error("O valor deve ser um número positivo.");
    }
  }

  depositar(valor) {
    this.#validarValor(valor);
    this.#saldo += valor;
  }

  sacar(valor) {
    this.#validarValor(valor);

    if (valor > this.#saldo) {
      throw new Error("Saldo insuficiente.");
    }

    this.#saldo -= valor;
  }

  obterSaldo() {
    return this.#saldo;
  }
}

const conta = new ContaBancaria(1000);

conta.depositar(500);
conta.sacar(200);

console.log(conta.obterSaldo()); // 1300

try {
  conta.sacar(2000);
} catch (erro) {
  console.error(erro.message); // "Saldo insuficiente."
}
```

#saldo é um campo privado.
#validarValor() é um método privado utilizado internamente.
Métodos públicos permitem modificar o saldo respeitando as regras.
Number.isFinite() rejeita valores como strings, NaN e Infinity.
```javascript
// conta.#saldo = -100; // Erro de sintaxe: acesso privado externo.
```

Mantenha a linha comentada. Se ela for descomentada, o script não será executado, pois o erro acontece na análise do código.
Campos e métodos privados com # fazem parte do JavaScript moderno, padronizados no ES2022; não foram introduzidos junto das classes no ES6.
Exemplo didático de conta: em aplicações financeiras reais, a representação e os cálculos monetários exigem cuidados adicionais. O campo privado controla o acesso no código; ele não criptografa o saldo.
# 7. Complementos úteis
## 7.1. Getter e setter
Permitem expor acesso como propriedade e executar regras na leitura ou escrita:
```javascript
class Produto {
  #preco;

  constructor(nome, preco) {
    this.nome = nome;
    this.preco = preco;
  }

  get preco() {
    return this.#preco;
  }

  set preco(valor) {
    if (!Number.isFinite(valor) || valor < 0) {
      throw new Error("Preço inválido.");
    }

    this.#preco = valor;
  }
}

const produto = new Produto("Caderno", 20);

console.log(produto.preco); // Chama o getter
produto.preco = 25;         // Chama o setter
console.log(produto.preco); // 25
```

O construtor usa o setter para aproveitar a mesma validação. Não é obrigatório criar setters para todo campo: algumas alterações devem acontecer por métodos específicos.
## 7.2. Método estático
Um método static pertence à classe e é chamado sem criar uma instância:
```javascript
class Conversor {
  static paraCentavos(valor) {
    return Math.round(valor * 100);
  }
}

console.log(Conversor.paraCentavos(19.9)); // 1990
```

Compare Conversor.paraCentavos(), chamado na classe, com conta.depositar(), chamado em uma instância.
## 7.3. Composição: um objeto usa outro
Herança representa uma relação “é um”. Composição organiza uma relação “tem um” ou “usa um”. ^rev-composicao-e-relacoes-entre-objetos
Um pedido pode ter produtos, sem herdar da classe Produto:
```javascript
class Pedido {
  constructor() {
    this.produtos = [];
  }

  adicionarProduto(produto) {
    this.produtos.push(produto);
  }

  calcularTotal() {
    return this.produtos.reduce(
      (total, produto) => total + produto.preco,
      0
    );
  }
}

const pedido = new Pedido();
pedido.adicionarProduto(new Produto("Caderno", 20));
pedido.adicionarProduto(new Produto("Caneta", 3.5));

console.log(pedido.calcularTotal()); // 23.5
```

Execute depois da classe Produto. Evite criar herança apenas para reutilizar algumas linhas de código: observe se a relação entre os tipos faz sentido.
# 8. Ligação com a aula de JSON
Converter uma instância para JSON e interpretar o texto novamente não recria automaticamente a instância da classe:
```javascript
const carro = new Carro("Fiat", "Argo", "Branco");
const texto = JSON.stringify(carro);
const dados = JSON.parse(texto);

console.log(dados.marca);                // "Fiat"
console.log(dados instanceof Carro);     // false
console.log(typeof dados.ligar);         // "undefined"

const carroReconstruido = new Carro(
  dados.marca,
  dados.modelo,
  dados.cor
);

console.log(carroReconstruido instanceof Carro); // true
```

Use depois da declaração de Carro. JSON preserva dados compatíveis, mas não os métodos da classe. Campos privados também não entram automaticamente na serialização. Ao reconstruir, o construtor define o estado inicial; neste exemplo, ligado começa como false.
# 9. 🧩 Prática da aula
Parte 1 — Classes
Crie uma classe Aluno com nome e curso.
Adicione apresentar(), retornando uma frase com essas informações.
Crie dois alunos e chame seus métodos.
Parte 2 — Herança e polimorfismo
Crie AlunoBolsista, que herda de Aluno.
Receba nome, curso e percentualBolsa no construtor.
Use super() e sobrescreva apresentar() para incluir a bolsa.
Coloque um aluno comum e um bolsista em um array; chame apresentar() no laço.
Parte 3 — Encapsulamento
Crie Estoque com um campo privado #quantidade.
Implemente adicionar(), retirar() e obterQuantidade().
Aceite apenas quantidades inteiras positivas nas operações.
Impeça uma retirada maior que a quantidade disponível.
Teste sucesso e erro com try/catch.
# 10. Perguntas de revisão
Qual é a diferença entre classe e instância?
O que constructor e new fazem?
Como this funciona em uma chamada objeto.metodo()?
Por que duas instâncias podem ter estados diferentes?
Qual é a função de extends e super?
O que significa sobrescrever um método?
Onde aparece o polimorfismo no laço de animais?
Como campos privados ajudam a manter as regras?
Qual a diferença entre método estático e método de instância?
Quando a composição faz mais sentido que a herança?
JSON.parse() recria os métodos de uma classe?
# ✅ Resumo da aula 17
Classes organizam dados e comportamentos; new cria instâncias.
Propriedades representam o estado, e métodos oferecem operações.
Abstração apresenta uma interface adequada ao problema.
Herança permite especialização e reutilização de comportamentos.
Polimorfismo permite chamar a mesma operação em objetos diferentes.
Encapsulamento controla o acesso ao estado e aplica regras.
Getters, setters e métodos estáticos atendem a necessidades específicas.
Composição permite construir objetos que colaboram entre si.
## 📚 Material de apoio
MDN — Classes
MDN — Elementos privados
MDN — this
