import React, { useState, useEffect, useRef } from 'react';
import './style.css';

// Función auxiliar para manejar rutas de audio
const getAudioPath = (path) => {
  return path.startsWith('/') ? path : `/${path}`;
};

// Efectos de sonido
const successSound = new Audio(getAudioPath('audio/effects/success.mp3'));
const flipSound = new Audio(getAudioPath('audio/effects/flip.mp3'));

// Niveles de aprendizaje organizados según tu estructura
const learningLevels = [
  {
    id: 1,
    name: 'Nivel 1: Básico',
    description: 'Saludos, presentaciones y despedidas',
    difficulty: 'Fácil',
    categories: [
      {
        id: 1,
        name: 'Saludos y presentaciones',
        phrases: [
          {
            id: 1,
            src: 'audio/nivel-1-basico/saludos-y-presentaciones/Good morning.mp3',
            text: 'Good morning!',
            points: 10,
          },
          {
            id: 2,
            src: 'audio/nivel-1-basico/saludos-y-presentaciones/Good afternoon.mp3',
            text: 'Good afternoon!',
            points: 10,
          },
          {
            id: 3,
            src: 'audio/nivel-1-basico/saludos-y-presentaciones/Good evening.mp3',
            text: 'Good evening!',
            points: 10,
          },
          {
            id: 4,
            src: 'audio/nivel-1-basico/saludos-y-presentaciones/Hello.mp3',
            text: 'Hello!',
            points: 10,
          },
          {
            id: 5,
            src: 'audio/nivel-1-basico/saludos-y-presentaciones/How are you.mp3',
            text: 'How are you?',
            points: 10,
          },
          {
            id: 6,
            src: 'audio/nivel-1-basico/saludos-y-presentaciones/Nice to meet you.mp3',
            text: 'Nice to meet you!',
            points: 15,
          },
          {
            id: 7,
            src: 'audio/nivel-1-basico/saludos-y-presentaciones/Whats your name.mp3',
            text: "What's your name?",
            points: 15,
          },
        ],
      },
      {
        id: 2,
        name: 'Despedidas',
        phrases: [
          {
            id: 8,
            src: 'audio/nivel-1-basico/despedidas/Goodbye.mp3',
            text: 'Goodbye!',
            points: 10,
          },
          {
            id: 9,
            src: 'audio/nivel-1-basico/despedidas/See you.mp3',
            text: 'See you!',
            points: 10,
          },
          {
            id: 10,
            src: 'audio/nivel-1-basico/despedidas/Take care.mp3',
            text: 'Take care!',
            points: 10,
          },
          {
            id: 11,
            src: 'audio/nivel-1-basico/despedidas/Have a nice day.mp3',
            text: 'Have a nice day!',
            points: 15,
          },
        ],
      },
    ],
    games: [
      {
        type: 'vocabulary',
        title: 'Memoriza los saludos',
        description: 'Encuentra las parejas de palabras y su traducción',
      },
    ],
    requiredScore: 0,
    badge: '🥉',
  },
  {
    id: 2,
    name: 'Nivel 2: Intermedio',
    description: 'Frases para el día a día y situaciones comunes',
    difficulty: 'Intermedio',
    categories: [
      {
        id: 3,
        name: 'Frases para el día a día',
        phrases: [
          {
            id: 12,
            src: 'audio/nivel-2-intermedio/frases-para-el-dia-a-dia/Please.mp3',
            text: 'Please!',
            points: 15,
          },
          {
            id: 13,
            src: 'audio/nivel-2-intermedio/frases-para-el-dia-a-dia/Thank you.mp3',
            text: 'Thank you!',
            points: 15,
          },
          {
            id: 14,
            src: 'audio/nivel-2-intermedio/frases-para-el-dia-a-dia/I dont understand.mp3',
            text: "I don't understand!",
            points: 20,
          },
          {
            id: 15,
            src: 'audio/nivel-2-intermedio/frases-para-el-dia-a-dia/I need a doctor.mp3',
            text: 'I need a doctor!',
            points: 20,
          },
        ],
      },
    ],
    games: [
      {
        type: 'grammar',
        title: 'Completa las frases',
        description: 'Selecciona la palabra correcta para completar la oración',
      },
    ],
    requiredScore: 100,
    badge: '🥈',
  },
  {
    id: 3,
    name: 'Nivel 3: Avanzado',
    description: 'Conversaciones y expresiones complejas',
    difficulty: 'Avanzado',
    categories: [
      {
        id: 4,
        name: 'Conversaciones',
        phrases: [
          {
            id: 16,
            src: 'audio/nivel-3-avanzado/conversaciones/Where is the nearest bank.mp3',
            text: 'Where is the nearest bank?',
            points: 25,
          },
          {
            id: 17,
            src: 'audio/nivel-3-avanzado/conversaciones/I would like to order coffee.mp3',
            text: 'I would like to order a coffee, please.',
            points: 25,
          },
          {
            id: 18,
            src: 'audio/nivel-3-avanzado/conversaciones/Can you help me please.mp3',
            text: 'Can you help me, please?',
            points: 30,
          },
        ],
      },
    ],
    games: [
      {
        type: 'conversation',
        title: 'Simulación de diálogo',
        description: 'Completa la conversación con las frases correctas',
      },
    ],
    requiredScore: 200,
    badge: '🥇',
  },
];

// Reproductor de audio mejorado
function AudioPlayer({ src }) {
  const audioRef = useRef(null);
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleError = () => {
    console.error(`Error loading audio: ${src}`);
    setError(true);
    setIsLoading(false);
  };

  const handleLoad = () => {
    setIsLoading(false);
    setError(false);
  };

  const retryLoading = () => {
    setError(false);
    setIsLoading(true);
    if (audioRef.current) {
      audioRef.current.load();
    }
  };

  if (error) {
    return (
      <div className="audio-error">
        <p>No se pudo cargar el audio: {src.split('/').pop()}</p>
        <button onClick={retryLoading}>Reintentar</button>
      </div>
    );
  }

  return (
    <div className="audio-player-container">
      {isLoading && <p>Cargando audio...</p>}
      <audio
        ref={audioRef}
        controls
        src={getAudioPath(src)}
        style={{ width: '100%', display: isLoading ? 'none' : 'block' }}
        onError={handleError}
        onLoadedData={handleLoad}
        preload="auto"
      />
    </div>
  );
}

// Grabador de audio mejorado - REINICIO AUTOMÁTICO
function MicRecorder({ target, onResult, onReset, points, resetTrigger }) {
  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState('');
  const [time, setTime] = useState(0);
  const mediaRecorder = useRef(null);
  const audioChunks = useRef([]);
  const timerRef = useRef(null);

  // Reiniciar el grabador cuando cambia resetTrigger
  useEffect(() => {
    resetRecording();
  }, [resetTrigger]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      audioChunks.current = [];

      mediaRecorder.current.ondataavailable = (event) => {
        audioChunks.current.push(event.data);
      };

      mediaRecorder.current.onstop = () => {
        const audioBlob = new Blob(audioChunks.current, { type: 'audio/wav' });
        const url = URL.createObjectURL(audioBlob);
        setAudioURL(url);

        // Simulamos una evaluación
        setTimeout(() => {
          const randomFactor = Math.random();
          let score;

          if (randomFactor > 0.7) {
            score = 100;
          } else if (randomFactor > 0.4) {
            score = 80;
          } else {
            score = 60;
          }

          onResult(score, points);
        }, 1500);
      };

      mediaRecorder.current.start();
      setRecording(true);
      setTime(0);

      timerRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert(
        'No se pudo acceder al micrófono. Asegúrate de permitir el acceso.'
      );
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && recording) {
      mediaRecorder.current.stop();
      mediaRecorder.current.stream.getTracks().forEach((track) => track.stop());
      setRecording(false);
      clearInterval(timerRef.current);
    }
  };

  const resetRecording = () => {
    if (mediaRecorder.current && recording) {
      mediaRecorder.current.stop();
      mediaRecorder.current.stream.getTracks().forEach((track) => track.stop());
      clearInterval(timerRef.current);
    }
    setAudioURL('');
    setTime(0);
    setRecording(false);
    audioChunks.current = [];
    onReset();
  };

  return (
    <div className="recorder-container">
      <div className="recorder-controls">
        {!recording ? (
          !audioURL ? (
            <button onClick={startRecording} className="record-btn">
              🎤 Grabar
            </button>
          ) : (
            <div>
              <audio
                controls
                src={audioURL}
                style={{ width: '100%', marginBottom: '10px' }}
              />
              <div className="recorder-actions">
                <button onClick={resetRecording} className="rerecord-btn">
                  🔄 Volver a grabar
                </button>
              </div>
            </div>
          )
        ) : (
          <div>
            <button onClick={stopRecording} className="stop-btn">
              ⏹️ Detener
            </button>
            <p className="recording-time">Grabando: {time}s</p>
          </div>
        )}
      </div>
      <div className="points-info">Valor: {points} puntos</div>
    </div>
  );
}

// Juego de memoria de vocabulario con efectos de sonido
function VocabularyGame({ onComplete, points, level }) {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    let wordPairs = [];

    if (level.id === 1) {
      wordPairs = [
        { id: 1, word: 'Hello', translation: 'Hola' },
        { id: 2, word: 'Goodbye', translation: 'Adiós' },
        { id: 3, word: 'Thank you', translation: 'Gracias' },
        { id: 4, word: 'Please', translation: 'Por favor' },
        { id: 5, word: 'Good morning', translation: 'Buenos días' },
        { id: 6, word: 'Good afternoon', translation: 'Buenas tardes' },
        { id: 7, word: 'Good evening', translation: 'Buenas noches' },
        {
          id: 8,
          word: 'Nice to meet you',
          translation: 'Encantado de conocerte',
        },
      ];
    } else if (level.id === 2) {
      wordPairs = [
        { id: 1, word: "I don't understand", translation: 'No entiendo' },
        { id: 2, word: 'I need a doctor', translation: 'Necesito un médico' },
        { id: 3, word: 'How much is it', translation: '¿Cuánto cuesta?' },
        { id: 4, word: 'Where is', translation: '¿Dónde está?' },
        { id: 5, word: 'I would like', translation: 'Me gustaría' },
        { id: 6, word: 'What time is it', translation: '¿Qué hora es?' },
        { id: 7, word: 'My name is', translation: 'Mi nombre es' },
        { id: 8, word: "I'm sorry", translation: 'Lo siento' },
      ];
    } else {
      wordPairs = [
        { id: 1, word: 'Bank', translation: 'Banco' },
        { id: 2, word: 'Restaurant', translation: 'Restaurante' },
        { id: 3, word: 'Hotel', translation: 'Hotel' },
        { id: 4, word: 'Hospital', translation: 'Hospital' },
        { id: 5, word: 'Airport', translation: 'Aeropuerto' },
        { id: 6, word: 'Station', translation: 'Estación' },
        { id: 7, word: 'Market', translation: 'Mercado' },
        { id: 8, word: 'Pharmacy', translation: 'Farmacia' },
      ];
    }

    const gameCards = [...wordPairs, ...wordPairs]
      .map((card, index) => ({ ...card, uniqueId: index }))
      .sort(() => Math.random() - 0.5);

    setCards(gameCards);
  }, [level]);

  useEffect(() => {
    if (flipped.length === 2) {
      setDisabled(true);
      const [firstIndex, secondIndex] = flipped;

      if (cards[firstIndex].id === cards[secondIndex].id) {
        // Par encontrado - reproducir sonido de éxito
        successSound.play();
        setSolved([...solved, cards[firstIndex].id]);
        resetCards();
      } else {
        // Par incorrecto - esperar y voltear de nuevo
        setTimeout(resetCards, 1000);
      }
    }
  }, [flipped]);

  useEffect(() => {
    if (solved.length > 0 && solved.length === cards.length / 2) {
      // Juego completado
      setTimeout(() => {
        successSound.play(); // Sonido de victoria
        onComplete(points * 2);
      }, 1000);
    }
  }, [solved]);

  const resetCards = () => {
    setFlipped([]);
    setDisabled(false);
  };

  const handleClick = (index) => {
    if (disabled || flipped.includes(index) || solved.includes(cards[index].id))
      return;

    // Reproducir sonido al voltear carta
    flipSound.play();
    setFlipped([...flipped, index]);
  };

  return (
    <div className="game-container">
      <h3>{level.games[0].title}</h3>
      <p>{level.games[0].description}</p>
      <div className="memory-game">
        {cards.map((card, index) => {
          const isFlipped = flipped.includes(index);
          const isSolved = solved.includes(card.id);

          return (
            <div
              key={card.uniqueId}
              className={`memory-card ${
                isFlipped || isSolved ? 'flipped' : ''
              } ${isSolved ? 'solved' : ''}`}
              onClick={() => handleClick(index)}
            >
              <div className="card-inner">
                <div className="card-front">?</div>
                <div className="card-back">
                  {isFlipped || isSolved
                    ? flipped.indexOf(index) % 2 === 0
                      ? card.word
                      : card.translation
                    : ''}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="game-progress">
        Progreso: {solved.length} / {cards.length / 2} parejas encontradas
      </div>
    </div>
  );
}

// Componente principal de la aplicación
export default function App() {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [currentCategory, setCurrentCategory] = useState(0);
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [gameState, setGameState] = useState('levelSelect');
  const [levelProgress, setLevelProgress] = useState({});
  const [lastResult, setLastResult] = useState(null);
  const [recorderResetTrigger, setRecorderResetTrigger] = useState(0);

  useEffect(() => {
    const initialProgress = {};
    learningLevels.forEach((level) => {
      initialProgress[level.id] = {
        score: 0,
        completed: false,
        categoriesCompleted: 0,
      };
    });
    setLevelProgress(initialProgress);
  }, []);

  const handlePhraseResult = (score, points) => {
    const earnedPoints = Math.floor(points * (score / 100));
    setTotalScore((prev) => prev + earnedPoints);

    const levelId = learningLevels[currentLevel].id;
    setLevelProgress((prev) => ({
      ...prev,
      [levelId]: {
        ...prev[levelId],
        score: prev[levelId].score + earnedPoints,
      },
    }));

    setLastResult({ score, points: earnedPoints });

    // Avanzar automáticamente después de 2 segundos
    setTimeout(() => {
      const currentLevelData = learningLevels[currentLevel];
      const currentCategoryData = currentLevelData.categories[currentCategory];

      if (currentPhrase < currentCategoryData.phrases.length - 1) {
        setCurrentPhrase((prev) => prev + 1);
        setLastResult(null);
        // Forzar reset del grabador
        setRecorderResetTrigger((prev) => prev + 1);
      } else {
        setGameState('game');
      }
    }, 2000);
  };

  const handleResetRecording = () => {
    setLastResult(null);
  };

  const handleGameComplete = (points) => {
    setTotalScore((prev) => prev + points);

    const levelId = learningLevels[currentLevel].id;
    const currentCategories = learningLevels[currentLevel].categories;

    setLevelProgress((prev) => ({
      ...prev,
      [levelId]: {
        ...prev[levelId],
        score: prev[levelId].score + points,
        categoriesCompleted: prev[levelId].categoriesCompleted + 1,
      },
    }));

    if (
      levelProgress[levelId] &&
      levelProgress[levelId].categoriesCompleted + 1 >= currentCategories.length
    ) {
      setLevelProgress((prev) => ({
        ...prev,
        [levelId]: {
          ...prev[levelId],
          completed: true,
        },
      }));
    }

    setGameState('completed');
  };

  const startLevel = (levelIndex) => {
    setCurrentLevel(levelIndex);
    setGameState('categorySelect');
    setLastResult(null);
    setRecorderResetTrigger((prev) => prev + 1);
  };

  const startCategory = (categoryIndex) => {
    setCurrentCategory(categoryIndex);
    setCurrentPhrase(0);
    setGameState('phrase');
    setLastResult(null);
    setRecorderResetTrigger((prev) => prev + 1);
  };

  const restartCategory = () => {
    setCurrentPhrase(0);
    setGameState('phrase');
    setLastResult(null);
    setRecorderResetTrigger((prev) => prev + 1);
  };

  const selectNewLevel = () => {
    setGameState('levelSelect');
  };

  const renderLevelSelect = () => (
    <div className="level-select">
      <h2>Selecciona un Nivel</h2>
      <div className="levels-container">
        {learningLevels.map((level, index) => {
          const progress = levelProgress[level.id] || {
            score: 0,
            completed: false,
          };
          const canPlay = totalScore >= level.requiredScore;

          return (
            <div
              key={level.id}
              className={`level-card ${canPlay ? 'unlocked' : 'locked'}`}
            >
              <div className="level-badge">{level.badge}</div>
              <h3>{level.name}</h3>
              <p className="level-difficulty">Dificultad: {level.difficulty}</p>
              <p className="level-desc">{level.description}</p>
              <div className="categories-count">
                {level.categories.length} categorías
              </div>

              {progress.completed ? (
                <div className="completed-label">✅ Completado</div>
              ) : canPlay ? (
                <button
                  onClick={() => startLevel(index)}
                  className="play-level-btn"
                >
                  Empezar
                </button>
              ) : (
                <div className="required-score">
                  Se necesitan {level.requiredScore} puntos
                </div>
              )}

              <div className="level-progress">
                Progreso: {progress.score} puntos
              </div>
            </div>
          );
        })}
      </div>

      <div className="total-score">
        <h3>Puntuación Total</h3>
        <div className="score-value">{totalScore} puntos</div>
      </div>
    </div>
  );

  const renderCategorySelect = () => {
    const level = learningLevels[currentLevel];

    return (
      <div className="category-select">
        <div className="level-header">
          <button onClick={selectNewLevel} className="back-button">
            ← Volver
          </button>
          <h2>{level.name}</h2>
          <div className="level-score">
            {levelProgress[level.id]?.score || 0} puntos
          </div>
        </div>

        <p className="level-description">{level.description}</p>

        <h3>Selecciona una categoría</h3>

        <div className="categories-container">
          {level.categories.map((category, index) => (
            <div key={category.id} className="category-card">
              <h4>{category.name}</h4>
              <p>{category.phrases.length} frases para practicar</p>
              <button
                onClick={() => startCategory(index)}
                className="play-category-btn"
              >
                Practicar
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderPhrasePractice = () => {
    const level = learningLevels[currentLevel];
    const category = level.categories[currentCategory];
    const phrase = category.phrases[currentPhrase];

    return (
      <div className="quiz-container">
        <div className="navigation-header">
          <button
            onClick={() => setGameState('categorySelect')}
            className="back-button"
          >
            ← Volver
          </button>
          <h2>
            {level.name} - {category.name}
          </h2>
          <div className="level-score">
            {levelProgress[level.id]?.score || 0} puntos
          </div>
        </div>

        <div className="progress">
          Frase {currentPhrase + 1} de {category.phrases.length}
        </div>

        <h3>Practica tu pronunciación</h3>

        <div className="audio-section">
          <p>Escucha y repite:</p>
          <AudioPlayer src={phrase.src} />
          <div className="target-text">{phrase.text}</div>
        </div>

        <div className="recorder-section">
          <MicRecorder
            key={recorderResetTrigger}
            target={phrase.text}
            onResult={handlePhraseResult}
            onReset={handleResetRecording}
            points={phrase.points}
            resetTrigger={recorderResetTrigger}
          />
        </div>

        {lastResult !== null && (
          <div
            className={`result ${
              lastResult.score >= 80
                ? 'good'
                : lastResult.score >= 60
                ? 'average'
                : 'poor'
            }`}
          >
            {lastResult.score >= 80
              ? '✅ ¡Excelente!'
              : lastResult.score >= 60
              ? '⚠️ Bien, pero puedes mejorar'
              : '❌ Sigue practicando'}
            <div className="score">Puntuación: {lastResult.score}/100</div>
            <div className="points-earned">+{lastResult.points} puntos</div>
          </div>
        )}

        <div className="current-score">Puntuación total: {totalScore}</div>
      </div>
    );
  };

  const renderGame = () => {
    const level = learningLevels[currentLevel];

    return (
      <div className="game-screen">
        <div className="navigation-header">
          <button
            onClick={() => setGameState('phrase')}
            className="back-button"
          >
            ← Volver
          </button>
          <h2>{level.name}</h2>
          <div className="level-score">
            {levelProgress[level.id]?.score || 0} puntos
          </div>
        </div>

        <VocabularyGame
          onComplete={handleGameComplete}
          points={20}
          level={level}
        />
      </div>
    );
  };

  const renderLevelCompleted = () => {
    const level = learningLevels[currentLevel];
    const progress = levelProgress[level.id] || { score: 0 };

    return (
      <div className="completed-level">
        <div className="congratulations">
          <h2>🎉 ¡Categoría Completada!</h2>
          <p>
            Has completado {level.categories[currentCategory].name} en{' '}
            {level.name}
          </p>
          <div className="final-score">Puntuación: {progress.score} puntos</div>
        </div>

        <div className="completion-actions">
          <button onClick={restartCategory} className="restart-btn">
            🔄 Repetir categoría
          </button>
          <button
            onClick={() => setGameState('categorySelect')}
            className="next-category-btn"
          >
            ⭐ Otra categoría
          </button>
          <button onClick={selectNewLevel} className="next-level-btn">
            🏆 Seleccionar otro nivel
          </button>
        </div>

        <div className="total-score">
          <h3>Puntuación Total Acumulada</h3>
          <div className="score-value">{totalScore} puntos</div>
        </div>
      </div>
    );
  };

  return (
    <div className="app">
      <header>
        <h1>NextGen English</h1>
        <p>Aprende inglés de forma divertida por niveles</p>
      </header>

      <main>
        {gameState === 'levelSelect' && renderLevelSelect()}
        {gameState === 'categorySelect' && renderCategorySelect()}
        {gameState === 'phrase' && renderPhrasePractice()}
        {gameState === 'game' && renderGame()}
        {gameState === 'completed' && renderLevelCompleted()}
      </main>
    </div>
  );
}
