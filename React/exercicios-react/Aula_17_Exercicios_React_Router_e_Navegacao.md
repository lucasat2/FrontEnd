# Exercícios — Aula 17: React Router e Navegação

> Aula de referência: [[⚛️Aula_17_ React Router e Navegação|abrir a aula completa]]

## 🧪 Exercícios Práticos

🔗 [[⚛️Aula_17_ React Router e Navegação#🛠️ Mini tutorial 2 — Criando suas primeiras rotas|Rever rotas]] 🔗 [[⚛️Aula_17_ React Router e Navegação#🛠️ Mini tutorial 3 — Criando um menu|Rever Link]] 🔗 [[⚛️Aula_17_ React Router e Navegação#🛠️ Mini tutorial 4 — Layout compartilhado|Rever layout compartilhado]]

> [!todo] Exercício 1 — Site institucional Crie uma aplicação com quatro páginas: 🏠 Home, 🏢 Empresa, 🛠️ Serviços, 📞 Contato.

- **Rotas:** /, /empresa, /servicos, /contato.

- Crie um componente Menu.jsx com \<Link\> para todas as páginas.

- O Header e o Footer devem permanecer visíveis durante a navegação.

🔗 [[⚛️Aula_17_ React Router e Navegação#🛠️ Mini tutorial 6 — Lista com rotas dinâmicas|Rever rotas dinâmicas]] 🔗 [[⚛️Aula_17_ React Router e Navegação#🛠️ Mini tutorial 7 — Encontrando o item da URL|Rever useParams()]]

> [!todo] Exercício 2 — Catálogo de produtos Crie um array com id, nome, preco, e descricao.

- Na rota /produtos, renderize a lista com .map().

- Cada card deve ter um \<Link\> para ver detalhes. O endereço deve ser /produto/:id.

- Crie o componente \<DetalhesProduto /\> e utilize useParams() para encontrar e exibir o produto correto.

🔗 [[⚛️Aula_17_ React Router e Navegação#🛠️ Mini tutorial 5 — Sua primeira rota dinâmica|Rever rota dinâmica]] 🔗 [[⚛️Aula_17_ React Router e Navegação#🛠️ Mini tutorial 8 — Criando uma página 404|Rever página 404]]

> [!todo] Exercício 3 — Prática maior: Site de academia (academia-router) Crie as páginas: 🏠 Home, 🏋️ Modalidades, 💳 Planos, 📞 Contato, 😕 NotFound.

- Crie uma rota dinâmica /modalidade/:id onde o usuário possa ler os detalhes de modalidades (Musculação, Funcional, Spinning).

- Na página de detalhes adicione um link de voltar: \[ Voltar para modalidades \].

- Preencha as outras páginas com dados fictícios para praticar o roteamento completo.
