# 📦 Sistema de Controle de Estoque

Sistema fullstack para gerenciamento de produtos e categorias, desenvolvido com Java Spring Boot no back-end e HTML, CSS e JavaScript no front-end.

## ⚙️ Back-end
API desenvolvida em Java Spring Boot.  
[github.com/guilrmachado/controle-estoque](https://github.com/guilrmachado/controle-estoque)

---

## 🖥️ Telas do Sistema

### Página de Produtos
> Listagem completa com busca, cadastro, edição, remoção e registro de vendas.

![Página de Produtos](prints/produtos.png)

### Modal de Cadastro / Edição
> Formulário com seleção de categoria integrada à API.

![Modal de Cadastro](prints/modal-cadastro.png)

### Registrar Venda
> Baixa automática do estoque com validação de quantidade disponível.

![Modal de Venda](prints/modal-venda.png)

### Página de Categorias
> Gerenciamento de categorias com listagem, cadastro e remoção.

![Página de Categorias](prints/categorias.png)

---

## 🚀 Tecnologias Utilizadas

**Back-end**
- Java 17
- Spring Boot (Web, Data JPA, Validation, Security)
- SQL Server
- Docker
- JUnit 5 + Mockito

**Front-end**
- HTML5
- CSS3
- JavaScript (Fetch API, async/await)

---

## ⚙️ Como Rodar Localmente

### Pré-requisitos
- Java 17+
- Docker Desktop
- VS Code com extensão Live Server

### 1. Subir o banco de dados

```bash
docker-compose up -d
```

### 2. Rodar o back-end

Abra o projeto no IntelliJ e rode a aplicação, ou via terminal:

```bash
./mvnw spring-boot:run
```

A API estará disponível em `http://localhost:8080`.

### 3. Rodar o front-end

Abra a pasta do front-end no VS Code, clique com botão direito em `produtos.html` e selecione **Open with Live Server**.

O sistema estará disponível em `http://127.0.0.1:5500/produtos.html`.

---

## 📋 Endpoints da API

### Produtos

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/produtos` | Lista todos os produtos |
| GET | `/produtos/{id}` | Busca produto por ID |
| POST | `/produtos` | Cadastra novo produto |
| PUT | `/produtos/{id}` | Atualiza produto |
| DELETE | `/produtos/{id}` | Remove produto |
| POST | `/produtos/{id}/vender` | Registra venda e baixa o estoque |

### Categorias

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/categorias` | Lista todas as categorias |
| GET | `/categorias/{id}` | Busca categoria por ID |
| POST | `/categorias` | Cadastra nova categoria |
| DELETE | `/categorias/{id}` | Remove categoria |

---

## 🧪 Testes

Cobertura de testes unitários na camada de serviço com JUnit 5 e Mockito.

```bash
./mvnw test
```

---

## 💡 Funcionalidades

- Cadastro, edição e remoção de produtos
- Cadastro e remoção de categorias
- Registro de vendas com baixa automática de estoque
- Produto é inativado automaticamente quando o estoque chega a zero
- Tratamento global de exceções com mensagens de erro padronizadas
- Busca de produtos por nome no front-end
- Interface responsiva com modais

---

## 👨‍💻 Autor

**Guilherme Rodrigues Machado**  
[LinkedIn](https://linkedin.com/in/guilrmachado) · [GitHub](https://github.com/guilrmachado)
