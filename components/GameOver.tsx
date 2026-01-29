
import React from 'react';
import { GameState } from '../types';

interface GameOverProps {
  stats: GameState;
  onRestart: () => void;
}

const GameOver: React.FC<GameOverProps> = ({ stats, onRestart }) => {
  return (
    <div className="fixed inset-0 bg-slate-950/95 flex items-center justify-center z-50 backdrop-blur-md">
      <div className="bg-slate-900 p-10 rounded-3xl border-2 border-fuchsia-500/50 shadow-[0_0_50px_rgba(192,132,252,0.3)] max-w-lg w-full text-center space-y-8">
        <h2 className="text-5xl font-black text-fuchsia-400 uppercase tracking-tighter">Mission Failed</h2>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800/50 p-4 rounded-2xl">
            <div className="text-slate-400 text-xs uppercase">Total Score</div>
            <div className="text-3xl font-bold text-white">{stats.score}</div>
          </div>
          <div className="bg-slate-800/50 p-4 rounded-2xl">
            <div className="text-slate-400 text-xs uppercase">Avg Speed</div>
            <div className="text-3xl font-bold text-sky-400">{stats.wpm} <span className="text-sm">WPM</span></div>
          </div>
          <div className="bg-slate-800/50 p-4 rounded-2xl">
            <div className="text-slate-400 text-xs uppercase">Accuracy</div>
            <div className="text-3xl font-bold text-fuchsia-400">{stats.accuracy}%</div>
          </div>
          <div className="bg-slate-800/50 p-4 rounded-2xl">
            <div className="text-slate-400 text-xs uppercase">Destroyed</div>
            <div className="text-3xl font-bold text-green-400">{stats.wordsDestroyed}</div>
          </div>
        </div>

        <button
          onClick={onRestart}
          className="w-full py-5 bg-fuchsia-600 hover:bg-fuchsia-500 rounded-2xl font-bold text-xl transition-all shadow-lg uppercase tracking-widest"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

export default GameOver;
