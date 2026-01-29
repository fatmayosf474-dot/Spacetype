
import React from 'react';
import { GameState } from '../types';

interface StatsOverlayProps {
  stats: GameState;
  timeLeft?: number;
}

const StatsOverlay: React.FC<StatsOverlayProps> = ({ stats, timeLeft }) => {
  return (
    <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start pointer-events-none z-40">
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="bg-slate-900/50 border border-sky-500/30 p-4 rounded-xl backdrop-blur-md">
            <div className="text-[10px] text-sky-400 uppercase tracking-tighter">Health</div>
            <div className="w-32 h-2 bg-slate-800 rounded-full mt-1 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-red-500 to-green-500 transition-all duration-300" 
                style={{ width: `${stats.health}%` }}
              />
            </div>
          </div>
          <div className="bg-slate-900/50 border border-fuchsia-500/30 p-4 rounded-xl backdrop-blur-md">
            <div className="text-[10px] text-fuchsia-400 uppercase tracking-tighter">Score</div>
            <div className="text-2xl font-bold">{stats.score.toLocaleString()}</div>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        {timeLeft !== undefined && (
          <div className="bg-slate-900/50 border border-yellow-500/30 p-4 rounded-xl backdrop-blur-md text-center">
             <div className="text-[10px] text-yellow-400 uppercase tracking-tighter">Time</div>
             <div className="text-2xl font-bold text-yellow-100">{timeLeft}s</div>
          </div>
        )}
        <div className="bg-slate-900/50 border border-sky-500/30 p-4 rounded-xl backdrop-blur-md text-center min-w-[80px]">
          <div className="text-[10px] text-sky-400 uppercase tracking-tighter">WPM</div>
          <div className="text-2xl font-bold">{stats.wpm}</div>
        </div>
        <div className="bg-slate-900/50 border border-sky-500/30 p-4 rounded-xl backdrop-blur-md text-center min-w-[80px]">
          <div className="text-[10px] text-sky-400 uppercase tracking-tighter">Acc</div>
          <div className="text-2xl font-bold">{stats.accuracy}%</div>
        </div>
      </div>
    </div>
  );
};

export default StatsOverlay;
