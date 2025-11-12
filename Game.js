import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';

const GameContainer = styled.section`
  padding: 6rem 0;
  background: rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  color: white;
  margin-bottom: 2rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
`;

const GameDescription = styled.p`
  text-align: center;
  color: rgba(255, 255, 255, 0.9);
  font-size: 1.1rem;
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const GameWrapper = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
  align-items: flex-start;
`;

const GameBoard = styled.div`
  position: relative;
  width: 400px;
  height: 400px;
  background: #1a1a2e;
  border: 3px solid var(--primary-green);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
`;

const GameInfo = styled.div`
  background: rgba(255, 255, 255, 0.95);
  padding: 2rem;
  border-radius: 20px;
  min-width: 300px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const Score = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary-green);
  margin-bottom: 1rem;
`;

const Instructions = styled.div`
  margin-bottom: 2rem;
  
  h3 {
    color: var(--text-dark);
    margin-bottom: 1rem;
  }
  
  ul {
    list-style: none;
    padding: 0;
  }
  
  li {
    margin-bottom: 0.5rem;
    color: var(--text-light);
    
    &::before {
      content: "🎮 ";
      margin-right: 0.5rem;
    }
  }
`;

const GameControls = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const ControlButton = styled.button`
  background: ${props => props.primary ? 'linear-gradient(45deg, var(--primary-green), var(--secondary-green))' : 'transparent'};
  color: ${props => props.primary ? 'white' : 'var(--primary-green)'};
  border: 2px solid var(--primary-green);
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  flex: 1;
  min-width: 120px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(46, 139, 87, 0.3);
  }
`;

// Componentes do jogo
const TrashCan = styled.div`
  position: absolute;
  width: 20px;
  height: 20px;
  background: var(--primary-green);
  border-radius: 50%;
  transition: all 0.1s ease;
  z-index: 10;
  
  &::before {
    content: "🗑️";
    position: absolute;
    top: -5px;
    left: -5px;
    font-size: 30px;
  }
`;

const Leaf = styled.div`
  position: absolute;
  width: 15px;
  height: 15px;
  background: var(--accent-green);
  border-radius: 50% 0;
  animation: pulse 2s infinite;
  
  &::before {
    content: "🍃";
    position: absolute;
    top: -8px;
    left: -8px;
    font-size: 30px;
  }
`;

const Human = styled.div`
  position: absolute;
  width: 20px;
  height: 20px;
  background: #ff6b6b;
  border-radius: 50%;
  animation: pulse 1.5s infinite;
  
  &::before {
    content: "👤";
    position: absolute;
    top: -5px;
    left: -5px;
    font-size: 30px;
  }
`;

const Game = ({ gameStats, updateGameStats }) => {
  const [gameState, setGameState] = useState('ready'); // ready, playing, paused, gameOver
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [trashPosition, setTrashPosition] = useState({ x: 200, y: 200 });
  const [leaves, setLeaves] = useState([]);
  const [humans, setHumans] = useState([]);
  const [keys, setKeys] = useState({});
  const gameRef = useRef(null);
  const gameLoopRef = useRef(null);

  // Inicializar elementos do jogo
  useEffect(() => {
    initializeGame();
  }, []);

  // Controles do teclado
  useEffect(() => {
    const handleKeyDown = (e) => {
      setKeys(prev => ({ ...prev, [e.key]: true }));
    };

    const handleKeyUp = (e) => {
      setKeys(prev => ({ ...prev, [e.key]: false }));
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Loop do jogo
  useEffect(() => {
    if (gameState === 'playing') {
      gameLoopRef.current = setInterval(() => {
        updateGame();
      }, 100);
    } else {
      clearInterval(gameLoopRef.current);
    }

    return () => clearInterval(gameLoopRef.current);
  }, [gameState, trashPosition, leaves, humans, keys]);

  const initializeGame = () => {
    // Criar folhas aleatórias
    const newLeaves = [];
    for (let i = 0; i < 20; i++) {
      newLeaves.push({
        id: i,
        x: Math.random() * 360 + 20,
        y: Math.random() * 360 + 20,
        collected: false
      });
    }
    setLeaves(newLeaves);

    // Criar humanos aleatórios
    const newHumans = [];
    for (let i = 0; i < 3; i++) {
      newHumans.push({
        id: i,
        x: Math.random() * 360 + 20,
        y: Math.random() * 360 + 20,
        direction: Math.random() * Math.PI * 2,
        speed: 1
      });
    }
    setHumans(newHumans);
  };

  const updateGame = () => {
    // Mover lixeira
    let newX = trashPosition.x;
    let newY = trashPosition.y;
    const speed = 3;

    if (keys.ArrowLeft || keys.a || keys.A) newX = Math.max(10, newX - speed);
    if (keys.ArrowRight || keys.d || keys.D) newX = Math.min(370, newX + speed);
    if (keys.ArrowUp || keys.w || keys.W) newY = Math.max(10, newY - speed);
    if (keys.ArrowDown || keys.s || keys.S) newY = Math.min(370, newY + speed);

    setTrashPosition({ x: newX, y: newY });

    // Verificar colisões com folhas
    setLeaves(prevLeaves => 
      prevLeaves.map(leaf => {
        if (leaf.collected) return leaf;
        
        const distance = Math.sqrt(
          Math.pow(leaf.x - newX, 2) + Math.pow(leaf.y - newY, 2)
        );
        
        if (distance < 25) {
          setScore(prev => prev + 10);
          return { ...leaf, collected: true };
        }
        
        return leaf;
      })
    );

    // Mover humanos
    setHumans(prevHumans =>
      prevHumans.map(human => {
        const newHumanX = human.x + Math.cos(human.direction) * human.speed;
        const newHumanY = human.y + Math.sin(human.direction) * human.speed;
        
        // Bater nas paredes
        let newDirection = human.direction;
        if (newHumanX <= 10 || newHumanX >= 370) {
          newDirection = Math.PI - human.direction;
        }
        if (newHumanY <= 10 || newHumanY >= 370) {
          newDirection = -human.direction;
        }
        
        return {
          ...human,
          x: Math.max(10, Math.min(370, newHumanX)),
          y: Math.max(10, Math.min(370, newHumanY)),
          direction: newDirection
        };
      })
    );

    // Verificar colisões com humanos
    const hitHuman = humans.some(human => {
      const distance = Math.sqrt(
        Math.pow(human.x - newX, 2) + Math.pow(human.y - newY, 2)
      );
      return distance < 25;
    });

    if (hitHuman) {
      setLives(prev => {
        const newLives = prev - 1;
        if (newLives <= 0) {
          setGameState('gameOver');
          updateGameStats({
            totalGames: gameStats.totalGames + 1,
            highScore: Math.max(gameStats.highScore, score)
          });
        }
        return newLives;
      });
    }

    // Verificar vitória
    const remainingLeaves = leaves.filter(leaf => !leaf.collected).length;
    if (remainingLeaves === 0) {
      setGameState('gameOver');
      updateGameStats({
        totalGames: gameStats.totalGames + 1,
        highScore: Math.max(gameStats.highScore, score),
        totalLeaves: gameStats.totalLeaves + 20
      });
    }
  };

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setLives(3);
    setTrashPosition({ x: 200, y: 200 });
    initializeGame();
  };

  const pauseGame = () => {
    setGameState(gameState === 'playing' ? 'paused' : 'playing');
  };

  const resetGame = () => {
    setGameState('ready');
    setScore(0);
    setLives(3);
    setTrashPosition({ x: 200, y: 200 });
    setLeaves([]);
    setHumans([]);
  };

  return (
    <GameContainer id="game">
      <Container>
        <SectionTitle>Jogo da Sustentabilidade</SectionTitle>
        <GameDescription>
          Ajude a lixeira a coletar folhas e evitar os humanos! Use as setas do teclado ou WASD para se mover.
        </GameDescription>

        <GameWrapper>
          <GameBoard ref={gameRef}>
            <TrashCan 
              style={{ 
                left: trashPosition.x - 10, 
                top: trashPosition.y - 10 
              }} 
            />
            
            {leaves.map(leaf => 
              !leaf.collected && (
                <Leaf
                  key={leaf.id}
                  style={{ 
                    left: leaf.x - 7.5, 
                    top: leaf.y - 7.5 
                  }} 
                />
              )
            )}
            
            {humans.map(human => (
              <Human
                key={human.id}
                style={{ 
                  left: human.x - 10, 
                  top: human.y - 10 
                }} 
              />
            ))}
            
            {gameState === 'ready' && (
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'rgba(0, 0, 0, 0.8)',
                color: 'white',
                padding: '2rem',
                borderRadius: '10px',
                textAlign: 'center'
              }}>
                <h3>Pressione "Iniciar" para começar!</h3>
              </div>
            )}
            
            {gameState === 'paused' && (
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'rgba(0, 0, 0, 0.8)',
                color: 'white',
                padding: '2rem',
                borderRadius: '10px',
                textAlign: 'center'
              }}>
                <h3>Jogo Pausado</h3>
              </div>
            )}
            
            {gameState === 'gameOver' && (
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'rgba(0, 0, 0, 0.8)',
                color: 'white',
                padding: '2rem',
                borderRadius: '10px',
                textAlign: 'center'
              }}>
                <h3>Fim de Jogo!</h3>
                <p>Pontuação: {score}</p>
                <p>Vidas: {lives}</p>
              </div>
            )}
          </GameBoard>

          <GameInfo>
            <Score>Pontuação: {score}</Score>
            <Score>Vidas: {lives}</Score>
            <Score>Recorde: {gameStats.highScore}</Score>
            
            <Instructions>
              <h3>Como Jogar:</h3>
              <ul>
                <li>Use as setas ou WASD para mover</li>
                <li>Colete as folhas verdes (🍃)</li>
                <li>Evite os humanos (👤)</li>
                <li>Colete todas as folhas para vencer!</li>
              </ul>
            </Instructions>

            <GameControls>
              {gameState === 'ready' && (
                <ControlButton primary onClick={startGame}>
                  Iniciar
                </ControlButton>
              )}
              
              {gameState === 'playing' && (
                <ControlButton onClick={pauseGame}>
                  Pausar
                </ControlButton>
              )}
              
              {gameState === 'paused' && (
                <ControlButton primary onClick={pauseGame}>
                  Continuar
                </ControlButton>
              )}
              
              {(gameState === 'gameOver' || gameState === 'paused') && (
                <ControlButton onClick={resetGame}>
                  Reiniciar
                </ControlButton>
              )}
            </GameControls>
          </GameInfo>
        </GameWrapper>
      </Container>
    </GameContainer>
  );
};

export default Game;








