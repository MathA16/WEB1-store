Web1 Store – API REST de Gerenciamento de Produtos
1. Descrição do projeto

O Web1 Store é uma API REST desenvolvida para realizar o gerenciamento de produtos de uma loja virtual. A aplicação permite cadastrar, consultar, atualizar e excluir produtos, utilizando operações CRUD (Create, Read, Update e Delete).

A API também disponibiliza recursos de pesquisa e filtragem de produtos por categoria e nome, facilitando a consulta de informações.

Os dados são armazenados em um banco de dados PostgreSQL hospedado no Supabase, com acesso realizado por meio do Prisma ORM 8.

O projeto utiliza uma arquitetura modular, separando as responsabilidades em rotas, controllers e repositories, proporcionando melhor organização e manutenção do código.

2. Tecnologias utilizadas

As seguintes tecnologias foram utilizadas no desenvolvimento:

Node.js 24.11 ou superior: ambiente de execução JavaScript no servidor.
Express 5: framework para criação da API REST e gerenciamento de rotas.
PostgreSQL: sistema gerenciador de banco de dados relacional.
Supabase: plataforma utilizada para hospedagem do banco de dados PostgreSQL.
Prisma ORM 8: ferramenta de comunicação e manipulação dos dados no banco.
JavaScript (ES Modules): linguagem utilizada no desenvolvimento da aplicação.
npm: gerenciador de pacotes e dependências.
Postman ou Insomnia: ferramentas para testar os endpoints da API.
3. Instruções para instalação e configuração
3.1. Pré-requisitos

Antes de iniciar, é necessário possuir:

Node.js versão 24.11 ou superior.
npm instalado.
Conta no Supabase.
Banco de dados PostgreSQL configurado no Supabase.
Git instalado.
Editor de código, como Visual Studio Code.
3.2. Clonar o repositório

Abra o terminal e execute:

bash
git clone URL_DO_SEU_REPOSITORIO


Entre na pasta do projeto:

bash
cd web1-store

3.3. Instalar as dependências

Execute o comando:

bash
npm install


Esse comando instalará as dependências definidas no arquivo package.json.

3.4. Configurar as variáveis de ambiente

Na raiz do projeto, crie um arquivo chamado .env.

Adicione a variável de conexão com o banco de dados:

env
DATABASE_URL="SUA_URL_DE_CONEXAO_DO_SUPABASE"


Substitua o valor pelo endereço de conexão disponibilizado pelo Supabase.

Importante: não compartilhe nem versione o arquivo .env, pois ele contém informações sensíveis de conexão com o banco de dados.

3.5. Configuração do banco de dados

O projeto utiliza um banco PostgreSQL hospedado no Supabase.

Certifique-se de que:

O projeto no Supabase esteja criado.
O banco PostgreSQL esteja disponível.
A variável DATABASE_URL esteja configurada corretamente.
O modelo Produto e a estrutura do banco estejam preparados conforme o projeto.

Não é necessário criar novas tabelas ou executar novas migrações para esta etapa do CRUD, pois a estrutura do banco já está preparada.

4. Instruções para executar a aplicação

Após concluir a instalação e a configuração, execute a aplicação utilizando:

bash
npm run dev


O servidor será iniciado em ambiente de desenvolvimento.

A API estará disponível no endereço:

text
http://localhost:3000


Para acessar os recursos de produtos, utilize a rota base:

text
http://localhost:3000/produtos


Observação: mantenha o terminal aberto enquanto estiver utilizando a aplicação.

5. Endpoints disponíveis

A API disponibiliza os seguintes endpoints para gerenciamento dos produtos:

Método HTTP	Endpoint	Descrição
GET	/produtos	Lista todos os produtos.
GET	/produtos/:id	Busca um produto pelo ID.
POST	/produtos	Cadastra um novo produto.
PUT	/produtos/:id	Atualiza todos os campos editáveis de um produto.
PATCH	/produtos/:id	Atualiza parcialmente um produto.
DELETE	/produtos/:id	Exclui um produto.
GET	/produtos?categoria=Informática	Filtra produtos por categoria.
GET	/produtos?busca=mouse	Busca produtos pelo nome.
GET	/produtos?categoria=Informática&busca=mouse	Combina os filtros de categoria e nome.
5.1. Listar todos os produtos

Método: GET

http
GET http://localhost:3000/produtos


Retorna todos os produtos cadastrados.

5.2. Buscar produto por ID

Método: GET

http
GET http://localhost:3000/produtos/1


Retorna os dados do produto correspondente ao identificador informado.

5.3. Cadastrar produto

Método: POST

http
POST http://localhost:3000/produtos
Content-Type: application/json


Corpo da requisição:

json
{
  "nome": "Mouse Gamer",
  "preco": 99.90,
  "categoria": "Informática"
}


Cadastra um novo produto no banco de dados.

5.4. Atualizar produto completamente

Método: PUT

http
PUT http://localhost:3000/produtos/1
Content-Type: application/json


Corpo da requisição:

json
{
  "nome": "Mouse Gamer RGB",
  "preco": 129.90,
  "categoria": "Periféricos"
}


Substitui os dados editáveis do produto. Todos os campos devem ser informados.

5.5. Atualizar produto parcialmente

Método: PATCH

http
PATCH http://localhost:3000/produtos/1
Content-Type: application/json


Corpo da requisição:

json
{
  "preco": 149.90
}


Atualiza somente os campos informados, mantendo os demais dados inalterados.

5.6. Excluir produto

Método: DELETE

http
DELETE http://localhost:3000/produtos/1


Remove o produto correspondente ao identificador informado.

Em caso de sucesso, retorna o status 204 No Content, sem conteúdo no corpo da resposta.

5.7. Filtrar produtos por categoria

Método: GET

http
GET http://localhost:3000/produtos?categoria=Informática


Retorna somente os produtos pertencentes à categoria informada.

5.8. Buscar produtos pelo nome

Método: GET

http
GET http://localhost:3000/produtos?busca=mouse


Retorna os produtos cujos nomes contenham o termo pesquisado, sem diferenciar letras maiúsculas e minúsculas.

5.9. Combinar filtros

Método: GET

http
GET http://localhost:3000/produtos?categoria=Informática&busca=mouse


Retorna os produtos que atendam simultaneamente aos dois critérios:

Categoria igual a Informática.
Nome contendo o termo mouse.
6. Exemplos de requisições e respostas

Os exemplos abaixo ilustram o comportamento esperado da API.

6.1. Resposta ao listar produtos

Requisição:

http
GET /produtos


Resposta esperada:

Status: 200 OK

json
[
  {
    "id": 1,
    "nome": "Mouse Gamer",
    "preco": 99.90,
    "categoria": "Informática"
  },
  {
    "id": 2,
    "nome": "Teclado Mecânico",
    "preco": 249.90,
    "categoria": "Periféricos"
  }
]

6.2. Resposta ao cadastrar produto

Requisição:

http
POST /produtos


Corpo:

json
{
  "nome": "Monitor LED",
  "preco": 899.90,
  "categoria": "Informática"
}


Resposta esperada:

Status: 201 Created

json
{
  "id": 3,
  "nome": "Monitor LED",
  "preco": 899.90,
  "categoria": "Informática"
}

6.3. Resposta ao atualizar produto

Requisição:

http
PATCH /produtos/1


Corpo:

json
{
  "preco": 159.90
}


Resposta esperada:

Status: 200 OK

json
{
  "id": 1,
  "nome": "Mouse Gamer",
  "preco": 159.90,
  "categoria": "Informática"
}

6.4. Resposta ao buscar produto inexistente

Requisição:

http
GET /produtos/99999


Resposta esperada:

Status: 404 Not Found

O produto não foi encontrado.

6.5. Resposta ao enviar dados inválidos

Requisição:

http
PATCH /produtos/1


Corpo:

json
{
  "preco": -50
}


Resposta esperada:

Status: 422 Unprocessable Content

O valor informado é inválido, pois o preço deve ser um número finito maior ou igual a zero.

6.6. Resposta ao excluir produto

Requisição:

http
DELETE /produtos/1


Resposta esperada:

Status: 204 No Content

A exclusão foi realizada com sucesso. Não existe conteúdo no corpo da resposta.

Observação: os exemplos de respostas JSON são ilustrativos. A representação exata pode variar conforme a implementação da função de formatação dos produtos.

7. Códigos HTTP utilizados

A API utiliza códigos de status HTTP para informar o resultado das operações.

Código	Descrição	Quando é utilizado
200	OK	Consulta ou atualização realizada com sucesso.
201	Created	Produto cadastrado com sucesso.
204	No Content	Produto excluído com sucesso, sem retorno de conteúdo.
400	Bad Request	Identificador inválido na requisição.
404	Not Found	Produto não encontrado.
422	Unprocessable Content	Dados inválidos, campos obrigatórios ausentes, campos não permitidos ou corpo vazio no PATCH.
Resumo dos códigos por operação
GET: retorna 200 quando a consulta é realizada com sucesso.
POST: retorna 201 quando um produto é cadastrado.
PUT: retorna 200 quando o produto é atualizado.
PATCH: retorna 200 quando a atualização parcial é realizada.
DELETE: retorna 204 quando o produto é excluído.
400: utilizado quando o identificador informado é inválido.
404: utilizado quando o produto solicitado não existe.
422: utilizado quando os dados enviados não atendem às regras de validação.
8. Organização do projeto

A estrutura de diretórios está organizada da seguinte maneira:

text
web1-store/
├── src/
│   ├── controllers/
│   │   └── produtoController.js
│   ├── repositories/
│   │   └── produtoRepository.js
│   ├── routes/
│   │   └── produtoRoutes.js
│   └── prisma/
│       ├── contract.prisma
│       ├── contract.json
│       ├── contract.d.ts
│       └── db.ts
├── migrations/
├── .env
├── .env.example
├── .gitignore
├── prisma.config.ts
├── tsconfig.json
├── app.js
├── package.json
└── package-lock.json

Responsabilidade dos diretórios
controllers: recebe as requisições HTTP, valida os dados e prepara as respostas.
repositories: contém as operações de acesso e manipulação dos dados no banco.
routes: define os endpoints e associa cada rota ao seu controller.
prisma: contém os arquivos de configuração e contratos utilizados pelo Prisma ORM.
migrations: armazena os arquivos de migração do banco de dados.
9. Testes da API

Para testar as funcionalidades, recomenda-se utilizar o Postman ou Insomnia.

Realize testes das seguintes operações:

Listagem de todos os produtos.
Busca de produto pelo ID.
Cadastro de um novo produto.
Atualização completa utilizando PUT.
Atualização parcial utilizando PATCH.
Exclusão de produto utilizando DELETE.
Filtro de produtos por categoria.
Busca de produtos pelo nome.
Combinação dos filtros de categoria e nome.
Validação de erros para IDs e dados inválidos.

Após realizar as operações, acesse o painel do Supabase e confira se as alterações foram persistidas corretamente na tabela de produtos.

10. Considerações finais

O projeto Web1 Store permite aplicar na prática os principais conceitos de desenvolvimento de APIs REST, incluindo operações CRUD, métodos HTTP, validação de dados, organização em camadas, consultas com filtros e integração com banco de dados relacional.

A aplicação representa uma base para futuras melhorias, como autenticação de usuários, autorização com JWT, paginação, ordenação, documentação com Swagger e implementação de testes automatizados.