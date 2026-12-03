# Aula 06 - Objetos — Exercícios
## Exercícios
🔗 Rever · Criar um objeto · Notação de ponto · Notação de colchetes
### Exercício 1 — Criando e Acessando Objetos
Crie um objeto chamado livro que contenha as propriedades titulo, autor e ano. Acesse e imprima as propriedades do objeto utilizando tanto a notação de ponto quanto a notação de colchetes.
Exemplo:
```javascript
let livro = {
  titulo: "O Senhor dos Anéis",
  autor: "J.R.R. Tolkien",
  ano: 1954
};
```

🔗 Rever · Métodos em objetos · this dentro de um método
### Exercício 2 — Métodos em Objetos
Crie um objeto chamado carro com as propriedades marca, modelo, ano e um método chamado informacoes. O método deve mostrar no console uma string no formato: "Este é o carro", this.modelo, "do ano:", this.ano, "da marca:", this.marca..
Exemplo:
```javascript
let carro = {
  marca: "Fusca",
  modelo: "Clássico",
  ano: 1970,
  informacoes: function() {
    return `Este é um ${this.ano} ${this.marca} ${this.modelo}.`;
  }
};
```

Imprima a saída do método informacoes() no console.
🔗 Rever · Desestruturar um objeto · Valores padrão
### Exercício 3 — Desestruturação de Objetos
Crie um objeto usuario com as propriedades nome, email e idade. Utilize a desestruturação para extrair as propriedades para variáveis e imprima cada uma delas no console. Além disso, defina um valor padrão para a propriedade telefone, caso ela não exista no objeto.
Exemplo:
```javascript
let usuario = {
  nome: "Maria",
  email: "maria@exemplo.com",
  idade: 25
};
```

Desestruture as propriedades do objeto e exiba no console.
