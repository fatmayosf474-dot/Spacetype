
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Language, GameMode, GameState, WordInstance } from './types';
import { WORD_BANKS, INITIAL_HEALTH, DAMAGE_PER_WORD } from './constants';
import Settings from './components/Settings';
import StatsOverlay from './components/StatsOverlay';
import ParticleEffect from './components/ParticleEffect';
import GameOver from './components/GameOver';
import { getAIDynamicWords } from './services/geminiService';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    wpm: 0,
    accuracy: 100,
    level: 1,
    health: INITIAL_HEALTH,
    wordsDestroyed: 0,
    totalKeystrokes: 0,
    correctKeystrokes: 0,
    isPlaying: false,
    isGameOver: false
  });

  const [settings, setSettings] = useState<{ lang: Language; mode: GameMode } | null>(null);
  const [words, setWords] = useState<WordInstance[]>([]);
  const [input, setInput] = useState('');
  const [explosions, setExplosions] = useState<{ id: string; x: number; y: number }[]>([]);
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [activeWordId, setActiveWordId] = useState<string | null>(null);
  const [cannonRotation, setCannonRotation] = useState(0);
  const [isFiring, setIsFiring] = useState(false);

  const requestRef = useRef<number>();
  const sentenceBankRef = useRef<string[]>([]);
  const sentenceQueueRef = useRef<string[]>([]);
  const startTimeRef = useRef<number>(0);
  
  const activeWordIdRef = useRef<string | null>(null);

  useEffect(() => {
    activeWordIdRef.current = activeWordId;
  }, [activeWordId]);

  // Update cannon rotation based on active word position
  useEffect(() => {
    if (activeWordId) {
      const targetWord = words.find(w => w.id === activeWordId);
      if (targetWord) {
        const cannonX = window.innerWidth / 2;
        const cannonY = window.innerHeight - 50;
        const wordX = targetWord.x + 50; 
        const wordY = targetWord.y + 20;

        const angleRad = Math.atan2(wordY - cannonY, wordX - cannonX);
        const angleDeg = (angleRad * 180) / Math.PI + 90; 
        setCannonRotation(angleDeg);
      }
    } else {
      setCannonRotation(0);
    }
  }, [activeWordId, words]);

  // Initialize Word Bank
  useEffect(() => {
    if (settings) {
      if (settings.lang === Language.MIXED) {
        sentenceBankRef.current = [...WORD_BANKS[Language.ENGLISH], ...WORD_BANKS[Language.ARABIC]];
      } else {
        sentenceBankRef.current = WORD_BANKS[settings.lang];
      }
      
      getAIDynamicWords(settings.lang, 0).then(aiSentences => {
        if (aiSentences.length > 0) {
          sentenceBankRef.current = [...sentenceBankRef.current, ...aiSentences];
        }
      });
    }
  }, [settings]);

  const spawnWord = useCallback(() => {
    if (!settings) return;

    // If queue is empty, get a new sentence
    if (sentenceQueueRef.current.length === 0) {
      const randomSentence = sentenceBankRef.current[Math.floor(Math.random() * sentenceBankRef.current.length)];
      sentenceQueueRef.current = randomSentence.split(' ');
    }

    const nextText = sentenceQueueRef.current.shift();
    if (!nextText) return;

    const id = Math.random().toString(36).substr(2, 9);
    const x = Math.random() * (window.innerWidth - 300) + 150;
    const speed = 0.4 + (gameState.level * 0.15);

    setWords(prev => [...prev, {
      id,
      text: nextText,
      x,
      y: -50,
      speed,
      isDead: false,
      isCorrecting: false
    }]);
  }, [gameState.level, settings]);

  const gameLoop = useCallback(() => {
    if (!gameState.isPlaying || gameState.isGameOver) return;

    setWords(prev => {
      const nextWords = prev.map(w => ({
        ...w,
        y: w.y + w.speed
      }));

      const missed = nextWords.find(w => w.y > window.innerHeight - 150);
      if (missed) {
        setGameState(s => ({
          ...s,
          health: Math.max(0, s.health - DAMAGE_PER_WORD),
          isGameOver: s.health - DAMAGE_PER_WORD <= 0 && settings?.mode !== GameMode.TRAINING
        }));
        
        if (missed.id === activeWordIdRef.current) {
          setInput('');
          setActiveWordId(null);
        }

        return nextWords.filter(w => w.id !== missed.id);
      }

      return nextWords;
    });

    // Adjust spawning speed - sentences flow word by word
    if (Math.random() < 0.008 * gameState.level) {
      spawnWord();
    }

    requestRef.current = requestAnimationFrame(gameLoop);
  }, [gameState.isPlaying, gameState.isGameOver, gameState.level, settings?.mode, spawnWord]);

  useEffect(() => {
    if (gameState.isPlaying) {
      requestRef.current = requestAnimationFrame(gameLoop);
    }
    return () => cancelAnimationFrame(requestRef.current!);
  }, [gameState.isPlaying, gameLoop]);

  useEffect(() => {
    let interval: any;
    if (gameState.isPlaying && settings?.mode === GameMode.CHALLENGE) {
      interval = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            setGameState(s => ({ ...s, isGameOver: true }));
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameState.isPlaying, settings?.mode]);

  useEffect(() => {
    let interval: any;
    if (gameState.isPlaying) {
      interval = setInterval(() => {
        const timeElapsed = (Date.now() - startTimeRef.current) / 60000;
        const currentWpm = Math.round((gameState.correctKeystrokes / 5) / timeElapsed) || 0;
        setGameState(s => ({ ...s, wpm: currentWpm }));
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [gameState.isPlaying, gameState.correctKeystrokes]);

  const handleStart = (lang: Language, mode: GameMode) => {
    setSettings({ lang, mode });
    setGameState({
      score: 0,
      wpm: 0,
      accuracy: 100,
      level: 1,
      health: INITIAL_HEALTH,
      wordsDestroyed: 0,
      totalKeystrokes: 0,
      correctKeystrokes: 0,
      isPlaying: true,
      isGameOver: false
    });
    setWords([]);
    setInput('');
    sentenceQueueRef.current = [];
    setTimeLeft(mode === GameMode.CHALLENGE ? 60 : 0);
    startTimeRef.current = Date.now();
    setActiveWordId(null);
    activeWordIdRef.current = null;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === '') {
      setInput('');
      setActiveWordId(null);
      return;
    }

    setGameState(s => ({ 
      ...s, 
      totalKeystrokes: s.totalKeystrokes + 1,
      accuracy: Math.round((s.correctKeystrokes / (s.totalKeystrokes + 1)) * 100)
    }));

    const matchingWord = words.find(w => w.text.startsWith(val));
    
    if (matchingWord) {
      setActiveWordId(matchingWord.id);
      setGameState(s => ({ ...s, correctKeystrokes: s.correctKeystrokes + 1 }));
      
      if (val === matchingWord.text) {
        setIsFiring(true);
        setTimeout(() => setIsFiring(false), 150);

        setExplosions(prev => [...prev, { id: matchingWord.id, x: matchingWord.x, y: matchingWord.y }]);
        setWords(prev => prev.filter(w => w.id !== matchingWord.id));
        setGameState(s => ({
          ...s,
          score: s.score + val.length * 10,
          wordsDestroyed: s.wordsDestroyed + 1,
          level: Math.floor((s.wordsDestroyed + 1) / 10) + 1
        }));
        setInput('');
        setActiveWordId(null);
        return;
      }
      setInput(val);
    } else {
      setInput('');
      setActiveWordId(null);
    }
  };

  return (
    <div className="relative w-full h-screen bg-[#020617] overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="stars absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />
        <div className="nebula absolute inset-0 bg-gradient-to-tr from-sky-900/20 via-slate-900 to-fuchsia-900/20 animate-pulse" />
      </div>

      {!gameState.isPlaying && !gameState.isGameOver && <Settings onStart={handleStart} />}
      {gameState.isGameOver && <GameOver stats={gameState} onRestart={() => handleStart(settings!.lang, settings!.mode)} />}

      <StatsOverlay stats={gameState} timeLeft={settings?.mode === GameMode.CHALLENGE ? timeLeft : undefined} />

      <div className="relative z-10 w-full h-full">
        {words.map(w => (
          <div
            key={w.id}
            className={`absolute px-4 py-2 rounded-lg transition-all duration-75 border ${
              activeWordId === w.id 
                ? 'border-sky-400 bg-sky-500/20 shadow-[0_0_20px_rgba(56,189,248,0.5)] scale-110 z-20' 
                : 'border-slate-700 bg-slate-800/40 text-slate-400'
            }`}
            style={{ 
              left: w.x, 
              top: w.y,
              fontFamily: /[\u0600-\u06FF]/.test(w.text) ? 'Cairo' : 'Orbitron',
              direction: /[\u0600-\u06FF]/.test(w.text) ? 'rtl' : 'ltr'
            }}
          >
            <span className="text-xl font-bold tracking-wider">
              {activeWordId === w.id ? (
                <>
                  <span className="text-sky-300">{input}</span>
                  <span className="opacity-50">{w.text.slice(input.length)}</span>
                </>
              ) : w.text}
            </span>
          </div>
        ))}

        {explosions.map(exp => (
          <ParticleEffect 
            key={exp.id} 
            x={exp.x} 
            y={exp.y} 
            onComplete={() => setExplosions(prev => prev.filter(e => e.id !== exp.id))} 
          />
        ))}

        <div 
          className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none transition-transform duration-300 ease-out"
          style={{ 
            transform: `translateX(-50%) rotate(${cannonRotation}deg)`,
            transformOrigin: 'bottom center'
          }}
        >
          {activeWordId && (
            <div className="absolute bottom-24 w-1 bg-gradient-to-t from-sky-400 to-transparent shadow-[0_0_20px_#38bdf8] animate-pulse" 
                 style={{ height: '200vh' }} />
          )}
          
          <div className={`relative w-24 h-32 flex flex-col items-center transition-all duration-150 ${isFiring ? 'translate-y-4 scale-95' : ''}`}>
            <div className="w-12 h-20 bg-gradient-to-b from-slate-600 to-slate-800 border-2 border-sky-400/50 rounded-t-lg shadow-2xl relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-2 bg-sky-400/80 rounded-full blur-[2px] animate-pulse" />
            </div>
            <div className="w-20 h-16 bg-slate-900 border-x-4 border-t-4 border-slate-700 rounded-t-3xl shadow-inner -mt-2" />
          </div>
        </div>
      </div>

      {gameState.isPlaying && !gameState.isGameOver && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg px-4">
          <input
            autoFocus
            type="text"
            value={input}
            onChange={handleInputChange}
            className="w-full bg-slate-900/80 border-2 border-sky-500/50 rounded-2xl py-4 px-6 text-2xl text-center focus:outline-none focus:border-sky-400 shadow-[0_0_30px_rgba(56,189,248,0.2)] placeholder-slate-600 transition-all text-sky-100"
            placeholder="Type sentence words..."
          />
          <div className="mt-2 text-center text-xs text-sky-500/50 uppercase tracking-[0.5em] font-bold">Scientific Context Matrix Active</div>
        </div>
      )}
    </div>
  );
};

export default App;
