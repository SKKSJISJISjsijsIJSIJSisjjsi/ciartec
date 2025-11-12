const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Dados em memória (sem banco de dados)
let gameStats = {
  highScore: 0,
  totalGames: 0,
  totalLeaves: 0,
  totalHumans: 0
};

// Middleware
app.use(cors());
app.use(express.json());

// Servir arquivos estáticos do diretório public
app.use(express.static(path.join(__dirname, 'client/public')));

// Rotas da API
app.get('/api/ciartec-info', (req, res) => {
  res.json({
    nome: "CIARTEC",
    descricao: "Semana de Ciências, Artes e Tecnologia - Evento educacional interdisciplinar",
    missao: "Fomentar a criatividade, inovação e integração entre diferentes campos do conhecimento",
    visao: "Ser referência em eventos educacionais que integram ciências, artes e tecnologia",
    valores: [
      "Educação Interdisciplinar",
      "Inovação",
      "Criatividade",
      "Integração Comunitária"
    ],
    estatisticas: {
      estudantes: "500+ estudantes participantes",
      projetos: "50+ projetos apresentados",
      escolas: "20+ escolas envolvidas",
      areas: "3 áreas integradas (Ciências, Artes, Tecnologia)"
    }
  });
});

app.get('/api/game-stats', (req, res) => {
  res.json(gameStats);
});

app.post('/api/game-stats', (req, res) => {
  const { highScore, totalGames, totalLeaves, totalHumans } = req.body;
  
  // Atualizar estatísticas em memória
  if (highScore !== undefined) gameStats.highScore = Math.max(gameStats.highScore, highScore);
  if (totalGames !== undefined) gameStats.totalGames += totalGames;
  if (totalLeaves !== undefined) gameStats.totalLeaves += totalLeaves;
  if (totalHumans !== undefined) gameStats.totalHumans += totalHumans;
  
  res.json({ success: true, message: 'Estatísticas salvas!', stats: gameStats });
});

// Servir o arquivo HTML principal
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`🌐 Acesse: http://localhost:${PORT}`);
  console.log(`🎮 Jogo da Sustentabilidade funcionando!`);
});
