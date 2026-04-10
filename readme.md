# API de Cadastro de Usuários

Essa API foi feita usando Node.js, Express e MySQL. Ela permite cadastrar usuários e listar os usuários cadastrados.

## O que precisa ter instalado

* Node.js
* WAMP, XAMPP ou outro servidor com MySQL

## Como configurar

1. Instale as dependências do projeto:

```
npm install
```

2. Inicie o WAMP ou XAMPP

3. Crie um banco de dados chamado:

```
sistema
```

4. Crie a tabela dentro do banco:

```
CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100),
  email VARCHAR(100)
);
```

5. Verifique se as configurações do banco no código estão corretas:

```
host: "localhost"
user: "root"
password: ""
database: "sistema"
```

## Como rodar o projeto

Execute o seguinte comando no terminal:

```
node index.js
```

Se tudo estiver certo, vai aparecer:

```
Servidor rodando http://localhost:3000
```

## Rotas da API

### Criar usuário

* Método: POST
* Rota: /usuario

Exemplo do que enviar:

```
{
  "nome": "Kleberson",
  "email": "kleberson@email.com"
}
```

Resposta esperada:

```
{
  "ok": true,
  "msg": "Usuário salvo"
}
```

### Listar usuários

* Método: GET
* Rota: /usuario

Resposta:

```
[
  {
    "id": 1,
    "nome": "Kleberson",
    "email": "kleberson@email.com"
  }
]
```

## Testes

Você pode testar usando:

* Thunder Client (VS Code)
* Postman

## Observações

* O MySQL precisa estar ligado antes de rodar a API
* A porta 3000 precisa estar livre
* Se der erro, confira o banco e as credenciais
