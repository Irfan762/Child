import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Games = ({ sessionId }) => {
  const [games, setGames] = useState([]);
  const [selectedGame, setSelectedGame] = useState(null);
  const [gameState, setGameState] = useState({});
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    loadGames();
  }, []);

  const loadGames = async () => {
    try {
      const response = await axios.get('/api/games');
      setGames(response.data.games);
    } catch (error) {
      console.error('Error loading games:', error);
    }
  };

  const startGame = (game) => {
    setSelectedGame(game);
    setIsPlaying(true);
    initializeGameState(game);
  };

  const initializeGameState = (game) => {
    switch (game.id) {
      case 'color-match':
        setGameState({
          colors: ['red', 'blue', 'green', 'yellow', 'purple', 'orange'],
          targetColor: 'red',
          score: 0,
          timeLeft: 60
        });
        break;
      case 'animal-quiz':
        setGameState({
          currentQuestion: 0,
          score: 0,
          questions: [
            { question: "Which animal is known as the king of the jungle?", options: ["Lion", "Tiger", "Elephant", "Bear"], correct: 0 },
            { question: "What do pandas love to eat?", options: ["Fish", "Bamboo", "Meat", "Fruits"], correct: 1 },
            { question: "Which bird cannot fly?", options: ["Eagle", "Sparrow", "Penguin", "Parrot"], correct: 2 }
          ]
        });
        break;
      case 'story-builder':
        setGameState({
          story: "",
          currentStep: 0,
          prompts: ["Once upon a time, there was a magical...", "They lived in a wonderful...", "One day, they discovered something amazing..."]
        });
        break;
      case 'number-puzzle':
        setGameState({
          sequence: [2, 4, 6, 8],
          userAnswer: '',
          score: 0,
          level: 1
        });
        break;
      case 'helper-hero':
        setGameState({
          scenario: "A friend dropped their magical books. What would you do?",
          options: ["Help pick them up with a smile", "Walk away quietly", "Laugh at them", "Tell a grown-up"],
          score: 0,
          currentScenario: 0
        });
        break;
      default:
        setGameState({});
    }
  };

  const recordGameActivity = async (gameId, score, timeSpent, completed) => {
    try {
      await axios.post('/api/games/play', {
        sessionId,
        gameId,
        score,
        timeSpent,
        completed
      });
    } catch (error) {
      console.error('Error recording game activity:', error);
    }
  };

  const finishGame = (score, timeSpent) => {
    recordGameActivity(selectedGame.id, score, timeSpent, true);
    setIsPlaying(false);
    setSelectedGame(null);
    setGameState({});
  };

  const getGameIcon = (category) => {
    const icons = {
      art: '🎨',
      science: '🔬',
      stories: '📚',
      puzzles: '🧩',
      helping: '💝'
    };
    return icons[category] || '🎮';
  };

  const renderGameContent = () => {
    if (!selectedGame || !isPlaying) return null;

    switch (selectedGame.id) {
      case 'color-match':
        return <ColorMatchGame gameState={gameState} setGameState={setGameState} onFinish={finishGame} />;
      case 'animal-quiz':
        return <AnimalQuizGame gameState={gameState} setGameState={setGameState} onFinish={finishGame} />;
      case 'story-builder':
        return <StoryBuilderGame gameState={gameState} setGameState={setGameState} onFinish={finishGame} />;
      case 'number-puzzle':
        return <NumberPuzzleGame gameState={gameState} setGameState={setGameState} onFinish={finishGame} />;
      case 'helper-hero':
        return <HelperHeroGame gameState={gameState} setGameState={setGameState} onFinish={finishGame} />;
      default:
        return <div>This magical game is still being created! ✨</div>;
    }
  };

  if (isPlaying && selectedGame) {
    return (
      <div className="card">
        <div className="game-header">
          <h2>{getGameIcon(selectedGame.category)} {selectedGame.name}</h2>
          <button className="btn btn-secondary" onClick={() => setIsPlaying(false)}>
            Back to Games 🏠
          </button>
        </div>
        {renderGameContent()}
      </div>
    );
  }

  return (
    <div className="card">
      <h2>🎮 Magical Learning Games</h2>
      <p>Play these enchanted games and discover what makes your heart sparkle! Each game is a magical adventure. ✨</p>
      
      <div className="games-grid">
        {games.map((game) => (
          <div key={game.id} className="game-card" onClick={() => startGame(game)}>
            <div className="game-icon">{getGameIcon(game.category)}</div>
            <h3>{game.name}</h3>
            <p>{game.description}</p>
            <div className="game-difficulty">
              Magic Level: <span className={`difficulty-${game.difficulty}`}>{game.difficulty}</span>
            </div>
            <button className="btn" style={{ marginTop: '15px' }}>
              Start Adventure! 🚀
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// Magical game components
const ColorMatchGame = ({ gameState, setGameState, onFinish }) => {
  const [startTime] = useState(Date.now());

  const selectColor = (color) => {
    if (color === gameState.targetColor) {
      const newScore = gameState.score + 10;
      const newTarget = gameState.colors[Math.floor(Math.random() * gameState.colors.length)];
      setGameState({ ...gameState, score: newScore, targetColor: newTarget });
      
      if (newScore >= 50) {
        onFinish(newScore, (Date.now() - startTime) / 1000);
      }
    }
  };

  return (
    <div className="color-match-game">
      <h3>🌈 Find the magical color: <span style={{color: gameState.targetColor, textShadow: '0 0 10px currentColor'}}>{gameState.targetColor}</span></h3>
      <p>✨ Magic Points: {gameState.score}</p>
      <div className="color-grid">
        {gameState.colors.map((color, index) => (
          <div
            key={index}
            className="color-box"
            style={{ 
              backgroundColor: color, 
              width: '80px', 
              height: '80px', 
              margin: '10px',
              cursor: 'pointer',
              borderRadius: '15px',
              display: 'inline-block',
              boxShadow: `0 0 20px ${color}40`
            }}
            onClick={() => selectColor(color)}
          />
        ))}
      </div>
    </div>
  );
};

const AnimalQuizGame = ({ gameState, setGameState, onFinish }) => {
  const [startTime] = useState(Date.now());

  const selectAnswer = (answerIndex) => {
    const isCorrect = answerIndex === gameState.questions[gameState.currentQuestion].correct;
    const newScore = gameState.score + (isCorrect ? 10 : 0);
    const nextQuestion = gameState.currentQuestion + 1;

    if (nextQuestion >= gameState.questions.length) {
      onFinish(newScore, (Date.now() - startTime) / 1000);
    } else {
      setGameState({ ...gameState, score: newScore, currentQuestion: nextQuestion });
    }
  };

  const currentQ = gameState.questions[gameState.currentQuestion];

  return (
    <div className="animal-quiz-game">
      <h3>🐾 Animal Magic Question {gameState.currentQuestion + 1} of {gameState.questions.length}</h3>
      <p>🌟 Magic Points: {gameState.score}</p>
      <div className="question">
        <h4>{currentQ.question}</h4>
        <div className="options">
          {currentQ.options.map((option, index) => (
            <button
              key={index}
              className="btn btn-secondary"
              onClick={() => selectAnswer(index)}
              style={{ display: 'block', margin: '10px 0', width: '100%' }}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const StoryBuilderGame = ({ gameState, setGameState, onFinish }) => {
  const [startTime] = useState(Date.now());
  const [currentInput, setCurrentInput] = useState('');

  const addToStory = () => {
    if (!currentInput.trim()) return;

    const newStory = gameState.story + gameState.prompts[gameState.currentStep] + " " + currentInput + ". ";
    const nextStep = gameState.currentStep + 1;

    if (nextStep >= gameState.prompts.length) {
      onFinish(100, (Date.now() - startTime) / 1000);
    } else {
      setGameState({ ...gameState, story: newStory, currentStep: nextStep });
      setCurrentInput('');
    }
  };

  return (
    <div className="story-builder-game">
      <h3>📖 Create Your Magical Story!</h3>
      <div className="story-display" style={{background: 'rgba(255,255,255,0.1)', padding: '20px', borderRadius: '15px', margin: '20px 0'}}>
        <p>{gameState.story}</p>
        <p><strong style={{color: '#ff6b6b'}}>{gameState.prompts[gameState.currentStep]}</strong></p>
      </div>
      <div className="story-input">
        <input
          type="text"
          value={currentInput}
          onChange={(e) => setCurrentInput(e.target.value)}
          placeholder="Continue your magical story..."
          style={{ width: '100%', padding: '15px', margin: '10px 0', borderRadius: '25px', border: 'none', fontSize: '16px' }}
        />
        <button className="btn" onClick={addToStory}>
          Add Magic ✨
        </button>
      </div>
    </div>
  );
};

const NumberPuzzleGame = ({ gameState, setGameState, onFinish }) => {
  const [startTime] = useState(Date.now());

  const checkAnswer = () => {
    const correctAnswer = gameState.sequence[gameState.sequence.length - 1] + 2;
    if (parseInt(gameState.userAnswer) === correctAnswer) {
      const newScore = gameState.score + 10;
      const newSequence = [...gameState.sequence, correctAnswer, correctAnswer + 2];
      
      if (newScore >= 30) {
        onFinish(newScore, (Date.now() - startTime) / 1000);
      } else {
        setGameState({ 
          ...gameState, 
          score: newScore, 
          sequence: newSequence, 
          userAnswer: '',
          level: gameState.level + 1
        });
      }
    } else {
      alert("Try again! Look for the magical pattern. ✨");
    }
  };

  return (
    <div className="number-puzzle-game">
      <h3>🔢 Find the Magic Number!</h3>
      <p>⭐ Magic Points: {gameState.score} | Level: {gameState.level}</p>
      <div className="sequence" style={{background: 'rgba(255,255,255,0.1)', padding: '20px', borderRadius: '15px', margin: '20px 0'}}>
        <p style={{fontSize: '24px'}}>Magic Sequence: {gameState.sequence.join(', ')}, ?</p>
      </div>
      <div className="answer-input">
        <input
          type="number"
          value={gameState.userAnswer}
          onChange={(e) => setGameState({ ...gameState, userAnswer: e.target.value })}
          placeholder="What magical number comes next?"
          style={{ padding: '15px', margin: '10px 0', borderRadius: '25px', border: 'none', fontSize: '16px' }}
        />
        <button className="btn" onClick={checkAnswer}>
          Check Magic ✓
        </button>
      </div>
    </div>
  );
};

const HelperHeroGame = ({ gameState, setGameState, onFinish }) => {
  const [startTime] = useState(Date.now());

  const selectOption = (optionIndex) => {
    const isGoodChoice = optionIndex === 0; // First option is always the helpful one
    const newScore = gameState.score + (isGoodChoice ? 20 : 0);
    
    onFinish(newScore, (Date.now() - startTime) / 1000);
  };

  return (
    <div className="helper-hero-game">
      <h3>💝 Be a Magical Helper Hero!</h3>
      <p>🌟 Magic Points: {gameState.score}</p>
      <div className="scenario" style={{background: 'rgba(255,255,255,0.1)', padding: '20px', borderRadius: '15px', margin: '20px 0'}}>
        <h4>{gameState.scenario}</h4>
        <div className="options">
          {gameState.options.map((option, index) => (
            <button
              key={index}
              className="btn btn-secondary"
              onClick={() => selectOption(index)}
              style={{ display: 'block', margin: '10px 0', width: '100%' }}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Games;