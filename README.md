# CIARTEC - Site Educacional e Interativo

Um site informativo e interativo sobre o CIARTEC (Semana de Ciências, Artes e Tecnologia), um evento educacional interdisciplinar que integra diferentes campos do conhecimento. O site inclui um jogo educativo sobre sustentabilidade.

## 🎮 Características

- **Design Educacional**: Cores azul e verde que remetem à educação e sustentabilidade
- **Modo Claro/Escuro**: Alternância manual com detecção automática do sistema
- **Jogo Educativo**: Jogo interativo sobre sustentabilidade (lixeira, folhas, humanos)
- **100% Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Informativo**: Conteúdo completo sobre o evento CIARTEC
- **Moderno**: Interface com animações suaves e efeitos visuais
- **Acessível**: Boas práticas de acessibilidade e contraste
- **PWA**: Funciona como aplicativo instalável

## 🚀 Tecnologias Utilizadas

### Backend
- Node.js
- Express.js
- CORS
- Dotenv

### Frontend
- HTML5 semântico
- CSS3 com variáveis e animações
- JavaScript puro (ES6+)
- Font Awesome para ícones
- Google Fonts (Inter)
- Service Worker (PWA)

## 📦 Instalação

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm (incluído com Node.js)

### 🔧 Instalando Node.js e npm

**Opção 1 - Download Direto (Recomendado):**
1. Acesse: https://nodejs.org/
2. Baixe a versão LTS (recomendada)
3. Execute o instalador e siga as instruções
4. Reinicie o terminal/PowerShell

**Opção 2 - Via Chocolatey:**
```powershell
choco install nodejs
```

**Opção 3 - Via Winget (Windows 10/11):**
```powershell
winget install OpenJS.NodeJS
```

**Verificar instalação:**
```powershell
node --version
npm --version
```

### 🚀 Instalação Automática

**Windows (PowerShell):**
```powershell
.\install.ps1
```

**Windows (CMD):**
```cmd
install.bat
```

### 📋 Instalação Manual

1. **Instale as dependências do backend**
   ```bash
   npm install
   ```

2. **Instale as dependências do frontend**
   ```bash
   cd client
   npm install
   cd ..
   ```

## 🎯 Como Executar

### Desenvolvimento

1. **Executar backend e frontend simultaneamente**
   ```bash
   npm run dev
   ```

2. **Ou executar separadamente:**
   
   **Backend (Terminal 1):**
   ```bash
   npm run server
   ```
   
   **Frontend (Terminal 2):**
   ```bash
   npm run client
   ```

### Produção

1. **Build do frontend**
   ```bash
   npm run build
   ```

2. **Executar servidor**
   ```bash
   npm start
   ```

## 🎮 Como Jogar

1. Acesse a seção "Jogo" no site
2. Clique em "Iniciar"
3. Use as setas do teclado ou WASD para mover a lixeira
4. Colete as folhas verdes (🍃) para ganhar pontos
5. Evite os humanos (👤) para não perder vidas
6. Colete todas as folhas para vencer!

## 🎨 Design

O site utiliza um esquema de cores sustentável:
- **Azul Primário**: #1e3c72
- **Azul Secundário**: #2a5298
- **Verde Primário**: #2E8B57
- **Verde Secundário**: #3CB371
- **Verde Acento**: #90EE90

## 📱 Responsividade

O site é totalmente responsivo e funciona em:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (até 767px)

## 🔧 Estrutura do Projeto

```
projetoCiartec/
├── client/                 # Frontend React
│   ├── public/            # Arquivos estáticos
│   ├── src/               # Código fonte React
│   │   ├── components/    # Componentes React
│   │   ├── App.js         # Componente principal
│   │   └── index.js       # Ponto de entrada
│   └── package.json       # Dependências do frontend
├── server.js              # Servidor Express
├── package.json           # Dependências do backend
└── README.md             # Este arquivo
```

## 🌱 Sobre o Ciartec

O Ciartec é um projeto inovador focado em:
- Sustentabilidade tecnológica
- Reciclagem inteligente
- Conscientização ambiental
- Soluções verdes para o futuro


## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

---

Desenvolvido com ❤️ para um mundo mais sustentável! 🌱
