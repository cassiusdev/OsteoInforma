# Portal OsteoInforma 💙

**OsteoInforma** é uma plataforma web desenvolvida como projeto de **Atividade Extensionista** focada na Inclusão Digital de pessoas ostomizadas. 

O objetivo do portal é centralizar informações legais, direitos, isenções e um passo a passo prático de como acessar serviços de saúde, com foco inicial no município de Campo Bom/RS. 

Este repositório é um **monorepo** que contém tanto a API (Backend) quanto a interface web (Frontend).

---

## 🛠️ Tecnologias Utilizadas

*   **Frontend:** [Next.js 16](https://nextjs.org/) com App Router, React, e Tailwind CSS.
*   **Backend:** [FastAPI](https://fastapi.tiangolo.com/) (Python) para a construção rápida da API REST.
*   **Banco de Dados:** [SQLite](https://www.sqlite.org/index.html) acoplado via SQLAlchemy ORM.
*   **Autenticação:** JWT (JSON Web Tokens) com hash de senhas via bcrypt.

---

## 🚀 Como rodar o projeto localmente

Para rodar este projeto na sua máquina, você precisará do **Node.js** e do **Python** instalados.

### 1. Configurando o Backend (FastAPI)

Abra um terminal na pasta raiz do projeto e siga os passos:

```bash
# Navegue até a pasta do backend
cd backend

# Crie um ambiente virtual Python
python -m venv venv

# Ative o ambiente virtual
# No Windows:
.\venv\Scripts\activate
# No Linux/Mac:
source venv/bin/activate

# Instale as dependências
pip install fastapi uvicorn sqlalchemy pydantic passlib[bcrypt] python-jose[cryptography] python-multipart "bcrypt<4.0.0"

# (Opcional) Popule o banco de dados com leis reais e um guia de exemplo
python seed_data.py

# Inicie o servidor
uvicorn main:app --reload
```
A API estará rodando em `http://localhost:8000`.

---

### 2. Configurando o Frontend (Next.js)

Abra **um novo terminal** na pasta raiz do projeto e siga os passos:

```bash
# Navegue até a pasta do frontend
cd frontend

# Instale as dependências do Node
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```
O portal estará rodando em `http://localhost:3000`.

---

## 🔑 Acesso Administrativo (Painel)

O projeto possui uma **Área Restrita** onde é possível realizar o CRUD (Criar, Ler, Atualizar, Excluir) de Leis e Instruções sem precisar mexer no código.

*   **URL do Painel:** `http://localhost:3000/admin/login`
*   **E-mail Padrão:** `admin@osteoinforma.com.br`
*   **Senha Padrão:** `admin`

*(Caso você tenha apagado o banco de dados `ostomia.db` e queira recriar o usuário admin, você pode fazer uma requisição POST para `http://localhost:8000/setup-admin` com este email e senha no corpo da requisição).*

---

## 📂 Estrutura do Projeto

```text
ostomia/
├── backend/                  # Código fonte da API em Python
│   ├── auth.py               # Lógica de senhas e JWT
│   ├── database.py           # Configuração de conexão do SQLite
│   ├── main.py               # Rotas e entrypoint do FastAPI
│   ├── models.py             # Modelos do SQLAlchemy (Tabelas do Banco)
│   ├── schemas.py            # Pydantic schemas (Validação de dados in/out)
│   └── seed_data.py          # Script para popular dados iniciais reais
│
└── frontend/                 # Código fonte da interface em Next.js
    ├── app/
    │   ├── admin/            # Rotas protegidas (Painel e Login)
    │   ├── direitos/         # Página pública de Leis
    │   ├── guia-campo-bom/   # Página pública de Instruções locais
    │   ├── globals.css       # Estilos globais e tokens do Tailwind
    │   └── page.tsx          # Home page do portal
    ├── public/               # Ícones e imagens
    └── next.config.ts        # Configuração do Next
```

---

## 👨‍💻 Autor
Desenvolvido por **Cassius Rafael Spengler** para a disciplina de Tecnologia Aplicada à Inclusão Digital da UNINTER.
