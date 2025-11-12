# 🚀 Como Executar o Projeto Ciartec

## ⚡ Execução Rápida

### 1. Instalar dependências:
```bash
npm install
```

### 2. Executar o projeto:
```bash
npm run dev
```

### 3. Acessar o site:
- **Site**: http://localhost:5000
- **API**: http://localhost:5000/api

## 🎮 Funcionalidades do Site

### ✨ Modo Claro/Escuro
- Botão no canto superior direito
- Detecção automática do tema do sistema
- Transições suaves entre temas

### 🎯 Jogo da Sustentabilidade
- **Lixeira** (🗑️) como personagem principal
- **Folhas** (🍃) para coletar
- **Humanos** (👤) para evitar
- Controles: Setas ou WASD
- Sistema de pontuação e vidas

### 📱 Responsividade
- **Desktop**: Layout completo com sidebar
- **Tablet**: Layout adaptado
- **Mobile**: Menu hambúrguer e layout vertical

### 🎨 Design
- **Cores**: Azul e verde sustentáveis
- **Animações**: Suaves e modernas
- **Tipografia**: Inter (Google Fonts)
- **Ícones**: Font Awesome

## 🔧 Comandos Disponíveis

```bash
# Instalar dependências
npm install

# Executar desenvolvimento (com auto-reload)
npm run dev

# Executar produção
npm start

# Executar servidor
npm run server
```

## 📁 Estrutura do Projeto

```
projetoCiartec/
├── client/
│   └── public/
│       ├── index.html      # Site principal
│       ├── styles.css      # Estilos CSS
│       ├── script.js       # JavaScript
│       ├── manifest.json   # PWA
│       └── sw.js          # Service Worker
├── server.js              # Backend Express
├── package.json           # Dependências
└── README.md             # Documentação
```

## 🎯 Seções do Site

1. **Início**: Hero section com animações
2. **Sobre**: Informações do CIARTEC
3. **Atividades**: Programação do evento
4. **Jogo**: Jogo educativo sobre sustentabilidade

## 🌟 Recursos Especiais

- **PWA**: Pode ser instalado como app
- **Acessibilidade**: Contraste e navegação por teclado
- **Performance**: Service Worker para cache
- **SEO**: Meta tags otimizadas
- **Mobile-first**: Design responsivo

## 🐛 Solução de Problemas

### Porta já em uso:
```bash
# Matar processo na porta 3000
npx kill-port 3000

# Matar processo na porta 5000
npx kill-port 5000
```

### Limpar cache:
```bash
# Limpar node_modules
rm -rf node_modules
rm -rf client/node_modules
npm install
cd client && npm install
```

### Erro de permissão:
- Execute o terminal como administrador
- Ou use `sudo` no Linux/Mac

## 🎉 Pronto!

O site está funcionando com:
- ✅ Design moderno e responsivo
- ✅ Modo claro/escuro
- ✅ Jogo interativo funcionando
- ✅ Navegação suave
- ✅ Animações CSS
- ✅ PWA funcional

**Divirta-se explorando o Ciartec! 🌱**
