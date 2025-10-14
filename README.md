# CRUD App com Laravel e Angular

Este é um projeto full-stack utilizando **Laravel** no backend e **Angular** no frontend, com banco de dados **MySQL**. Ele está configurado para rodar em containers Docker, utilizando o **Docker Compose** para facilitar a execução do ambiente.

## Requisitos

Antes de rodar o projeto, certifique-se de ter as seguintes ferramentas instaladas:

- [Docker](https://www.docker.com/products/docker-desktop)
- [Docker Compose](https://docs.docker.com/compose/)

## Estrutura do Projeto

- **backend/**: Contém o código do backend em Laravel.
- **frontend/**: Contém o código do frontend em Angular.
- **docker-compose.yml**: Arquivo de configuração para Docker Compose que define os containers para o banco de dados, backend e frontend.

## Como Rodar o Projeto

### 1. Clone o Repositório

```bash
git clone https://github.com/danielleit/crud-app.git
cd crud-app
```

### 2. Configuração do Docker

Certifique-se de que os arquivos Docker para o frontend e backend estão configurados corretamente:

#### **backend/Dockerfile**

Este Dockerfile configura o ambiente PHP com Apache para rodar o Laravel. Ele inclui a instalação de extensões PHP necessárias, como `pdo` e `pdo_mysql`, e configura o ambiente para o Laravel.

#### **frontend/Dockerfile**

O Dockerfile do frontend usa o **Node.js** para rodar o Angular. Ele instala as dependências do projeto e cria a versão de produção do Angular, que é servida pelo **Nginx**.

### 3. Rodando o Projeto com Docker Compose

No diretório raiz do projeto, execute:

```bash
sudo docker-compose up --build
```

Este comando irá:

* Construir os containers do backend, frontend e banco de dados.
* Iniciar os serviços definidos no `docker-compose.yml`.

#### Serviços Rodando:

* **Banco de dados MySQL**: Exposto na porta `3307` (do host para o container).
* **Backend Laravel (PHP + Apache)**: Exposto na porta `8000` (do host para o container).
* **Frontend Angular (Nginx)**: Exposto na porta `4200` (do host para o container).

### 4. Acessando o Projeto

* **Frontend**: [http://localhost:4200](http://localhost:4200)
* **Backend**: [http://localhost:8000](http://localhost:8000)
* **Banco de Dados MySQL**: Porta `3307` no host (use um cliente MySQL, como o MySQL Workbench ou DBeaver).

### 5. Executando as Migrações e Seeders Manualmente

Se você precisar rodar as migrações ou seeders manualmente, pode usar os seguintes comandos dentro do container do backend:

* **Acessar o container do backend**:

  ```bash
  sudo docker exec -it crud-backend bash
  ```

* **Rodar as migrações**:

  ```bash
  php artisan migrate
  ```

* **Rodar os seeders**:

  ```bash
  php artisan db:seed
  ```

### 6. Parando os Containers

Para parar os containers, execute o comando:

```bash
sudo docker-compose down
```

### 7. Logs e Debugging

Para visualizar os logs de um container específico, utilize:

```bash
sudo docker logs <container_id>
```

Exemplo:

```bash
sudo docker logs crud-backend
```

## Estrutura do `docker-compose.yml`

O `docker-compose.yml` configura três serviços:

1. **db (MySQL)**:

   * Utiliza a imagem oficial do MySQL.
   * A senha do usuário root é `rootpass`, e o banco de dados se chama `crud_db`.

2. **backend (Laravel + PHP + Apache)**:

   * Usa a imagem customizada construída a partir do Dockerfile localizado na pasta `backend`.
   * Expõe a porta 8000 para o host.

3. **frontend (Angular + Nginx)**:

   * Usa a imagem customizada construída a partir do Dockerfile localizado na pasta `frontend`.
   * Expõe a porta 4200 para o host.

## Contribuindo

1. **Faça um fork** do repositório.
2. **Crie uma nova branch** (`git checkout -b feature/nome-da-feature`).
3. **Commit suas mudanças** (`git commit -am 'Adiciona nova feature'`).
4. **Push para a branch** (`git push origin feature/nome-da-feature`).
5. **Abra um Pull Request**.

## Licença

Este projeto está licenciado sob a licença MIT - consulte o arquivo [LICENSE](LICENSE) para mais detalhes.
