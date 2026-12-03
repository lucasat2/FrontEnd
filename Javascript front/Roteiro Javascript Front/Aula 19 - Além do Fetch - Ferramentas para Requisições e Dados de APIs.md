# Aula 19 — Além do Fetch: Ferramentas para Requisições e Dados de APIs
Status: Não iniciada
## 🎯 Objetivos da aula
Conhecer ferramentas que simplificam requisições HTTP.
Comparar fetch(), Axios e Ky.
Entender o papel de TanStack Query e SWR em aplicações React.
Conhecer ferramentas para testar e inspecionar APIs.
Esta é uma aula extra de apresentação. Você não precisa dominar todas as ferramentas agora. O conhecimento de HTTP, JSON, Promises e fetch() continua sendo a base.
# 1. Por que usar ferramentas adicionais?
Com fetch(), escrevemos o tratamento de status, a leitura de JSON e as configurações de envio. Em um projeto com muitas requisições, podemos organizar esse trabalho com funções próprias ou bibliotecas.
Há três necessidades diferentes:
Fazer requisições: fetch(), Axios e Ky.
Gerenciar dados remotos na interface: TanStack Query e SWR.
Testar e investigar APIs: Postman, Insomnia, Thunder Client e DevTools.
Não é necessário usar todas em um projeto.
# 2. Revisão: fetch() e uma função reutilizável
Antes de instalar uma biblioteca, podemos reduzir repetição: ^rev-funcao-reutilizavel-com-fetch
```javascript
async function buscarJSON(url) {
  const resposta = await fetch(url);

  if (!resposta.ok) {
    throw new Error("Erro HTTP: " + resposta.status);
  }

  return resposta.json();
}

async function carregar() {
  try {
    const usuarios = await buscarJSON(
      "https://jsonplaceholder.typicode.com/users"
    );
    console.log(usuarios);
  } catch (erro) {
    console.error(erro.message);
  }
}

carregar();
```

Esta função foi feita para respostas JSON. fetch() já atende muitos projetos sem instalar dependências.
# 3. Axios — cliente HTTP
Axios é uma biblioteca de requisições para navegador e Node.js. Oferece atalhos de métodos, configuração compartilhada, timeout e interceptadores.
Para os exemplos com imports desta aula, use um projeto JavaScript com Vite e npm. Um import como "axios" não funciona diretamente em um script comum sem configuração.
Se precisar criar um projeto:
```bash
npm create vite@latest aula-19 -- --template vanilla
cd aula-19
npm install
npm run dev
```

Coloque os exemplos no arquivo de entrada JavaScript do projeto, como src/main.js. Teste uma ferramenta por vez.
## 3.1. Instalação
```bash
npm install axios
3.2. GET com Axios
```

```javascript
import axios from "axios";

async function carregarUsuarios() {
  try {
    const resposta = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    );

    console.log(resposta.data);
  } catch (erro) {
    console.error("Falha na consulta:", erro.message);
  }
}

carregarUsuarios();
```

O corpo interpretado fica em resposta.data. Diferentemente de fetch(), Axios rejeita por padrão respostas com status fora de 200–299. Esse comportamento pode ser configurado.
## 3.3. POST com Axios
```javascript
import axios from "axios";

async function criarTarefa() {
  try {
    const resposta = await axios.post(
      "https://jsonplaceholder.typicode.com/todos",
      { userId: 1, title: "Estudar Axios", completed: false }
    );

    console.log(resposta.data);
  } catch (erro) {
    console.error(erro.message);
  }
}

criarTarefa();
```

Para esse objeto comum, Axios cuida da serialização JSON. A API simula a criação e não persiste a tarefa.
## 3.4. Configuração compartilhada
```javascript
import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000
});

async function consultar() {
  try {
    const resposta = await api.get("/users/1");
    console.log(resposta.data);
  } catch (erro) {
    console.error(erro.message);
  }
}

consultar();
```

A baseURL evita repetir o endereço; timeout limita a espera da requisição.
Interceptadores permitem aplicar regras comuns antes das requisições ou ao receber respostas. Por exemplo, uma aplicação pode centralizar o envio de um token de sessão. Não vamos implementar autenticação nesta aula.
# 4. Ky — uma biblioteca baseada em fetch()
Ky oferece atalhos para métodos, envio de JSON, timeout e tratamento de erros HTTP, mantendo uma interface próxima de fetch().
## 4.1. Instalação
```bash
npm install ky
4.2. GET e POST
```

```javascript
import ky from "ky";

async function testarKy() {
  try {
    const usuarios = await ky.get(
      "https://jsonplaceholder.typicode.com/users"
    ).json();

    console.log(usuarios);

    const tarefa = await ky.post(
      "https://jsonplaceholder.typicode.com/todos",
      {
        json: {
          userId: 1,
          title: "Estudar Ky",
          completed: false
        }
      }
    ).json();

    console.log("Criação simulada:", tarefa);
  } catch (erro) {
    console.error(erro.message);
  }
}

testarKy();
```

A opção json simplifica o envio do objeto. O atalho .json() retorna uma Promise com os dados interpretados. Ky trata status HTTP de erro e possui políticas de repetição de requisições conforme método e configuração; consulte a versão instalada.
# 5. Comparando as opções
Axios é uma opção amplamente conhecida. Ky é outra alternativa útil. Esta apresentação não estabelece um ranking de popularidade.
# 6. TanStack Query e SWR — dados remotos no React
Fazer uma requisição é apenas parte do trabalho. Uma interface também precisa representar carregamento, erros, atualização e reutilização dos dados.
Cache significa guardar resultados para reutilizá-los conforme uma política. Não significa que os dados serão sempre atuais.
TanStack Query e SWR ajudam a gerenciar esses resultados. Você fornece uma função que realiza a requisição usando fetch(), Axios ou outro cliente.
## 6.1. TanStack Query
Também conhecido no ecossistema React como React Query, organiza consultas, cache, revalidação e mutações.
Prévia conceitual em React: requer React, instalação de @tanstack/react-query e um QueryClientProvider configurado no topo da aplicação. Não é código para o projeto vanilla desta aula.
```javascript
import { useQuery } from "@tanstack/react-query";

async function buscarUsuarios() {
  const resposta = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (!resposta.ok) {
    throw new Error("Erro HTTP: " + resposta.status);
  }

  return resposta.json();
}

export function ListaUsuarios() {
  const { data, isPending, isError } = useQuery({
    queryKey: ["usuarios"],
    queryFn: buscarUsuarios
  });

  if (isPending) return <p>Carregando...</p>;
  if (isError) return <p>Erro ao carregar.</p>;

  return (
    <ul>
      {data.map((usuario) => (
        <li key={usuario.id}>{usuario.name}</li>
      ))}
    </ul>
  );
}
```

queryKey identifica os dados no cache.
queryFn é a função que consulta a API.
O resultado informa dados e estados da consulta.
## 6.2. SWR
SWR também oferece hooks para consultar, armazenar em cache e revalidar dados.
Prévia em um projeto React com o pacote swr instalado:
```javascript
import useSWR from "swr";

async function fetcher(url) {
  const resposta = await fetch(url);

  if (!resposta.ok) {
    throw new Error("Erro HTTP: " + resposta.status);
  }

  return resposta.json();
}

export function Perfil() {
  const { data, error, isLoading } = useSWR(
    "https://jsonplaceholder.typicode.com/users/1",
    fetcher
  );

  if (error) return <p>Erro ao carregar.</p>;
  if (isLoading) return <p>Carregando...</p>;

  return <p>{data.name}</p>;
}
```

A URL identifica a consulta e é passada para o fetcher.
[!tip] 💡
TanStack Query e SWR gerenciam o ciclo dos dados na interface. A requisição continua sendo feita pela função fornecida. Estude React e hooks antes de aprofundar nessas ferramentas.
# 7. Ferramentas para testar APIs
## 7.1. Postman, Insomnia e Thunder Client
Permitem montar requisições, configurar método, URL, headers e corpo, e visualizar respostas sem criar uma interface.
Thunder Client é conhecido pela integração com VS Code; Postman e Insomnia oferecem ambientes próprios para trabalho com APIs. Recursos e limites variam por versão e plano.
Teste prático em uma dessas ferramentas:
Selecione POST.
Use https://jsonplaceholder.typicode.com/todos.
Escolha corpo JSON.
Envie o objeto abaixo.
Observe status e resposta.
```json
{
  "userId": 1,
  "title": "Testar uma API",
  "completed": false
}
```

Esse teste representa a mesma operação dos exemplos JavaScript; a ferramenta monta a requisição para você.
## 7.2. DevTools — Network
No navegador, use a aba Network/Rede para verificar requisições reais da aplicação: URL, método, headers, corpo, status e tempo.
Um teste funcionar em um cliente de APIs não garante que funcionará no navegador: restrições como CORS dependem do ambiente.
# 8. Como escolher?
Comece com fetch() para consolidar HTTP e tratamento de respostas.
Considere Axios quando o projeto se beneficiar de suas configurações e recursos.
Considere Ky se quiser uma interface compacta baseada em fetch().
Em React, avalie TanStack Query ou SWR quando precisar gerenciar consultas e cache.
Use um cliente de APIs e a aba Network para entender e depurar requisições.
Nenhuma biblioteca elimina a necessidade de validar dados, tratar falhas ou respeitar autenticação e CORS.
# 9. 🧩 Prática extra
Consulte /users/1 com fetch() e Axios.
Compare onde os dados ficam em cada resposta.
Faça a mesma consulta com Ky, se quiser experimentar outra biblioteca.
Teste uma URL inexistente e observe as diferenças no tratamento de erro.
Repita a consulta em um cliente de APIs e compare com a aba Network.
Explique com suas palavras por que TanStack Query pode usar Axios dentro de uma queryFn.
# ✅ Resumo da aula 19
fetch() é a base nativa para requisições nos ambientes compatíveis.
Axios e Ky simplificam operações HTTP.
TanStack Query e SWR organizam dados remotos na interface.
Clientes de APIs ajudam a testar endpoints; DevTools mostra o que a aplicação realmente envia.
Escolha ferramentas conforme as necessidades do projeto.
## 📚 Material de apoio
Axios — documentação
Ky — documentação
TanStack Query — funções de consulta
SWR — primeiros passos
## 🎓 Encerramento
Você pode continuar praticando com um pequeno catálogo, uma lista de tarefas ou uma consulta de usuários. Combine formulário, validação, requisições e apresentação dos dados para consolidar o curso.
