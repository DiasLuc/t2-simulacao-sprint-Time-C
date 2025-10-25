# API de Agendamento de Salas de Reunião

## Descrição
API REST para agendamento e gerenciamento de salas de reunião, com autenticação JWT, documentação Swagger e armazenamento em banco de dados em memória.

## Funcionalidades
- Autenticação de usuários com email corporativo
- Criação, consulta e exclusão de salas de reunião
- Criação, consulta e exclusão de agendamentos de salas
- Documentação da API via Swagger

## Estrutura do Projeto
- `src/models`: Modelos de dados
- `src/services`: Lógica de negócio
- `src/controllers`: Controladores das rotas
- `src/routes`: Rotas da API
- `src/middleware`: Middleware de autenticação JWT
- `Database`: Arquivos JSON de usuários e salas
- `recursos`: Documentação Swagger

## Como executar
1. Instale as dependências:
   ```cmd
   npm install express jsonwebtoken swagger-ui-express
   ```
2. Inicie o servidor:
   ```cmd
   node src/server.js
   ```
3. Acesse a documentação Swagger em [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

## Autenticação
- Realize login em `/api/usuarios/login` para obter o token JWT
- Utilize o token no header `Authorization: Bearer <token>` para acessar os endpoints protegidos

## Banco de Dados
- Os dados de salas e usuários são carregados dos arquivos JSON em `Database`.
- Os agendamentos são mantidos em memória durante a execução da API.

## Documentação Swagger
- O arquivo Swagger está disponível em `recursos/swagger.json` e pode ser visualizado via endpoint `/api-docs`.
