# 🚀 Guia de Configuração - LinkBio Platform

## 📋 Pré-requisitos

- **Node.js** 16+ 
- **PostgreSQL** 12+
- **npm** ou **yarn**

## 🛠️ Instalação Passo a Passo

### 1. Clone e Instale Dependências

```bash
# Clone o repositório
git clone <seu-repositorio>
cd linkbio-platform

# Instale todas as dependências
npm run install-all
```

### 2. Configure o Banco de Dados PostgreSQL

```sql
-- Conecte ao PostgreSQL e execute:
CREATE DATABASE linkbio_db;
CREATE USER linkbio_user WITH PASSWORD 'sua_senha_segura';
GRANT ALL PRIVILEGES ON DATABASE linkbio_db TO linkbio_user;
```

### 3. Configure as Variáveis de Ambiente

#### Backend (.env)
```bash
# Copie o arquivo de exemplo
cp server/.env.example server/.env

# Edite server/.env com suas configurações:
NODE_ENV=development
PORT=5000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=linkbio_db
DB_USER=linkbio_user
DB_PASSWORD=sua_senha_segura

# JWT (GERE CHAVES SEGURAS!)
JWT_SECRET=sua_chave_jwt_super_segura_aqui
JWT_REFRESH_SECRET=sua_chave_refresh_super_segura_aqui

# File Upload
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=5242880

# Domain API (opcional - para compra de domínios)
NAMECHEAP_API_USER=seu_api_user
NAMECHEAP_API_KEY=sua_api_key
NAMECHEAP_USERNAME=seu_username
```

#### Frontend (.env)
```bash
# Crie arquivo .env no diretório client
echo "REACT_APP_API_URL=http://localhost:5000/api" > client/.env
```

### 4. Inicialize o Banco de Dados

```bash
# Execute o seed para criar dados iniciais
cd server
npm run seed
```

**Usuários criados:**
- **Admin:** admin@linkbio.com / admin123
- **Teste:** test@linkbio.com / test123

### 5. Inicie o Sistema

```bash
# Na raiz do projeto
npm run dev
```

**URLs de Acesso:**
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **Admin:** http://localhost:3000/admin

## 🔧 Scripts Disponíveis

### Projeto Principal
```bash
npm run dev          # Inicia frontend e backend
npm run install-all  # Instala todas as dependências
npm run build        # Build do frontend
```

### Backend
```bash
cd server
npm run dev          # Desenvolvimento com nodemon
npm start            # Produção
npm run seed         # Inicializar dados
```

### Frontend
```bash
cd client
npm start            # Desenvolvimento
npm run build        # Build para produção
npm test             # Testes
```

## 📁 Estrutura do Projeto

```
linkbio-platform/
├── client/                 # Frontend React + TypeScript
│   ├── public/
│   ├── src/
│   │   ├── components/     # Componentes UI
│   │   ├── contexts/       # Contextos React
│   │   ├── pages/          # Páginas da aplicação
│   │   │   ├── Auth/       # Login/Register
│   │   │   ├── Dashboard/  # Dashboard do usuário
│   │   │   ├── Admin/      # Painel administrativo
│   │   │   └── Public/     # Páginas públicas
│   │   ├── services/       # Serviços de API
│   │   ├── types/          # Tipos TypeScript
│   │   └── utils/          # Utilitários
│   └── package.json
├── server/                 # Backend Node.js + Express
│   ├── middleware/         # Middlewares
│   ├── models/            # Modelos Sequelize
│   ├── routes/            # Rotas da API
│   ├── scripts/           # Scripts utilitários
│   └── uploads/           # Arquivos enviados
└── README.md
```

## 🌐 Funcionalidades Implementadas

### ✅ Frontend (React + TypeScript)
- **Autenticação completa** (login/registro/logout)
- **Dashboard responsivo** com estatísticas
- **Editor de páginas** com preview ao vivo
- **Drag & drop** para reordenar links
- **Upload de imagens** (avatars, thumbnails)
- **Personalização completa** (cores, estilos, CSS)
- **Sistema multilíngue** (Português/Inglês)
- **Analytics detalhados** com gráficos
- **Gerenciamento de domínios**
- **Painel administrativo** completo

### ✅ Backend (Node.js + Express)
- **API RESTful** completa
- **Autenticação JWT** com refresh tokens
- **Banco PostgreSQL** com Sequelize ORM
- **Upload de arquivos** com Sharp
- **Analytics em tempo real**
- **Sistema de planos** de assinatura
- **Integração para domínios** personalizados
- **Segurança** (Helmet, rate limiting, validações)

### ✅ Funcionalidades Especiais
- **Páginas públicas** responsivas
- **Modais para imagens/vídeos**
- **Sub-links internos**
- **SEO otimizado**
- **Domínios personalizados**
- **Sistema de analytics** completo
- **Painel administrativo**

## 🔒 Segurança

- Senhas hasheadas com **bcrypt**
- **JWT** com refresh tokens
- **Rate limiting** implementado
- **Validação** de entrada em todas as rotas
- **Headers de segurança** com Helmet
- **Upload de arquivos** com validação

## 📊 Analytics

O sistema inclui analytics detalhados:
- Visualizações de página
- Cliques em links
- Estatísticas por dispositivo
- Dados geográficos (preparado)
- Gráficos temporais

## 🚀 Deploy em Produção

### Frontend (Netlify/Vercel)
```bash
cd client
npm run build
# Deploy da pasta build/
```

### Backend (Heroku/Railway/DigitalOcean)
```bash
# Configure variáveis de ambiente
# Deploy do diretório server/
```

### Banco de Dados
- Configure PostgreSQL em produção
- Execute: `npm run seed`

## 🔧 Personalização

### Cores e Tema
Edite `client/tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Suas cores personalizadas
      }
    }
  }
}
```

### Traduções
Edite `client/src/utils/translations.ts` para adicionar idiomas.

## 🐛 Solução de Problemas

### Erro de Conexão com Banco
```bash
# Verifique se PostgreSQL está rodando
sudo service postgresql status

# Teste a conexão
psql -h localhost -U linkbio_user -d linkbio_db
```

### Erro de Dependências
```bash
# Limpe cache e reinstale
rm -rf node_modules client/node_modules server/node_modules
npm run install-all
```

### Erro de CORS
Verifique se as URLs no arquivo `.env` estão corretas.

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique os logs do console
2. Consulte a documentação da API
3. Abra uma issue no repositório

---

**Sistema desenvolvido com ❤️ usando React + TypeScript + Node.js**