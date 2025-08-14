# LinkBio - Sistema Completo de Link.bio

Sistema completo e responsivo de Link.bio com painel administrativo e dashboard do cliente, desenvolvido com React + TypeScript no frontend e Node.js + Express no backend.

## 🚀 Funcionalidades

### 📄 Página Pública do Perfil
- ✅ Foto de perfil, nome, descrição e botões de links
- ✅ Ícones ou miniaturas de imagem em cada botão
- ✅ Sub-links que levam para seções internas da página
- ✅ Modais pop-up com imagens ou vídeos responsivos
- ✅ Múltiplas páginas independentes por cliente com URLs diferentes

### 🎛️ Dashboard do Cliente
- ✅ Edição completa do perfil e páginas
- ✅ Drag-and-drop para reordenar elementos
- ✅ Personalização de cores, tamanhos e estilos dos botões
- ✅ Upload de ícones/imagens e biblioteca de ícones
- ✅ Estatísticas detalhadas:
  - Número de acessos por página
  - Cliques individuais por botão
  - Gráficos de desempenho (diário, semanal, mensal)
- ✅ Sistema para domínio próprio com instruções DNS
- ✅ Integração para compra de domínios
- ✅ Gerenciamento de múltiplas páginas

### 🔧 Área Administrativa
- ✅ Controle de usuários/clientes
- ✅ Definição de planos (gratuito, pago mensal/anual)
- ✅ Painel de estatísticas gerais da plataforma
- ✅ Gestão de vendas de domínios

### 🎨 Extras
- ✅ Preview ao vivo das alterações
- ✅ Suporte multilíngue (Português e Inglês)
- ✅ SEO básico para cada página
- ✅ Sistema otimizado para carregamento rápido
- ✅ Design responsivo e moderno

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 18** com **TypeScript**
- **Tailwind CSS** para estilização
- **React Router DOM** para roteamento
- **Axios** para requisições HTTP
- **React Beautiful DnD** para drag-and-drop
- **Chart.js** para gráficos
- **React Hot Toast** para notificações
- **Framer Motion** para animações
- **Headless UI** para componentes acessíveis

### Backend
- **Node.js** com **Express**
- **PostgreSQL** com **Sequelize ORM**
- **JWT** para autenticação
- **Multer** + **Sharp** para upload de imagens
- **Bcrypt** para hash de senhas
- **Helmet** para segurança
- **CORS** para controle de acesso

## 📋 Pré-requisitos

- Node.js 16+ 
- PostgreSQL 12+
- npm ou yarn

## 🚀 Instalação

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/linkbio-platform.git
cd linkbio-platform
```

### 2. Instale as dependências
```bash
# Instalar dependências do projeto principal e dos subprojetos
npm run install-all
```

### 3. Configure o banco de dados

#### PostgreSQL
```sql
-- Criar banco de dados
CREATE DATABASE linkbio_db;

-- Criar usuário (opcional)
CREATE USER linkbio_user WITH PASSWORD 'sua_senha';
GRANT ALL PRIVILEGES ON DATABASE linkbio_db TO linkbio_user;
```

### 4. Configure as variáveis de ambiente

#### Backend (.env)
```bash
cp server/.env.example server/.env
```

Edite o arquivo `server/.env`:
```env
NODE_ENV=development
PORT=5000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=linkbio_db
DB_USER=postgres
DB_PASSWORD=sua_senha

# JWT
JWT_SECRET=seu_jwt_secret_super_seguro
JWT_REFRESH_SECRET=seu_refresh_secret_super_seguro

# File Upload
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=5242880

# Domain API (Namecheap exemplo)
NAMECHEAP_API_USER=seu_api_user
NAMECHEAP_API_KEY=sua_api_key
NAMECHEAP_USERNAME=seu_username
```

#### Frontend (.env)
```bash
# Criar arquivo .env no diretório client
echo "REACT_APP_API_URL=http://localhost:5000/api" > client/.env
```

### 5. Execute as migrações do banco
```bash
cd server
npm run migrate
```

### 6. Inicie o servidor de desenvolvimento
```bash
# Na raiz do projeto
npm run dev
```

Isso iniciará:
- Backend na porta 5000
- Frontend na porta 3000

## 📁 Estrutura do Projeto

```
linkbio-platform/
├── client/                 # Frontend React + TypeScript
│   ├── public/
│   ├── src/
│   │   ├── components/     # Componentes reutilizáveis
│   │   ├── contexts/       # Contextos React
│   │   ├── pages/          # Páginas da aplicação
│   │   ├── services/       # Serviços de API
│   │   ├── types/          # Tipos TypeScript
│   │   ├── utils/          # Utilitários e traduções
│   │   └── App.tsx
│   ├── package.json
│   └── tailwind.config.js
├── server/                 # Backend Node.js + Express
│   ├── middleware/         # Middlewares customizados
│   ├── models/            # Modelos Sequelize
│   ├── routes/            # Rotas da API
│   ├── uploads/           # Arquivos enviados
│   ├── index.js
│   └── package.json
├── package.json           # Scripts principais
└── README.md
```

## 🔧 Scripts Disponíveis

### Projeto Principal
```bash
npm run dev          # Inicia frontend e backend em desenvolvimento
npm run install-all  # Instala dependências de todos os projetos
npm run build        # Build do frontend para produção
```

### Backend
```bash
cd server
npm run dev          # Inicia servidor em modo desenvolvimento
npm start            # Inicia servidor em modo produção
```

### Frontend
```bash
cd client
npm start            # Inicia em modo desenvolvimento
npm run build        # Build para produção
npm test             # Executa testes
```

## 🌐 Endpoints da API

### Autenticação
- `POST /api/auth/register` - Registrar usuário
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Renovar token

### Usuários
- `GET /api/users/profile` - Buscar perfil
- `PUT /api/users/profile` - Atualizar perfil
- `POST /api/users/avatar` - Upload de avatar
- `PUT /api/users/password` - Alterar senha

### Páginas
- `GET /api/pages` - Listar páginas do usuário
- `POST /api/pages` - Criar página
- `GET /api/pages/:id` - Buscar página
- `PUT /api/pages/:id` - Atualizar página
- `DELETE /api/pages/:id` - Deletar página
- `POST /api/pages/:id/duplicate` - Duplicar página

### Links
- `GET /api/links?pageId=:id` - Listar links da página
- `POST /api/links` - Criar link
- `PUT /api/links/:id` - Atualizar link
- `DELETE /api/links/:id` - Deletar link
- `PUT /api/links/reorder` - Reordenar links

### Páginas Públicas
- `GET /api/public/:username` - Página pública do usuário
- `GET /api/public/:username/:pageName` - Página específica

## 🎨 Personalização

### Temas e Cores
O sistema usa Tailwind CSS com cores personalizáveis. Edite `client/tailwind.config.js` para alterar o tema:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Suas cores primárias
      }
    }
  }
}
```

### Traduções
Adicione ou edite traduções em `client/src/utils/translations.ts`:

```typescript
export const translations = {
  pt: {
    // Traduções em português
  },
  en: {
    // Traduções em inglês
  }
}
```

## 🚀 Deploy

### Frontend (Netlify/Vercel)
```bash
cd client
npm run build
# Deploy da pasta build/
```

### Backend (Heroku/Railway)
```bash
# Configurar variáveis de ambiente
# Fazer deploy do diretório server/
```

### Banco de Dados
- Configure PostgreSQL em produção
- Execute migrações: `npm run migrate`

## 🔒 Segurança

- Senhas hasheadas com bcrypt
- JWT com refresh tokens
- Rate limiting implementado
- Validação de entrada em todas as rotas
- Headers de segurança com Helmet
- Upload de arquivos com validação

## 📊 Monitoramento

O sistema inclui analytics detalhados:
- Visualizações de página
- Cliques em links
- Estatísticas por dispositivo
- Dados geográficos
- Gráficos temporais

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para suporte, envie um email para suporte@linkbio.com ou abra uma issue no GitHub.

---

Desenvolvido com ❤️ usando React + TypeScript + Node.js