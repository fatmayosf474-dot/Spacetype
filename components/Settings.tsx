
import React from 'react';
import { Language, GameMode } from '../types';

interface SettingsProps {
  onStart: (lang: Language, mode: GameMode) => void;
}

const Settings: React.FC<SettingsProps> = ({ onStart }) => {
  const [lang, setLang] = React.useState<Language>(Language.ENGLISH);
  const [mode, setMode] = React.useState<GameMode>(GameMode.CHALLENGE);

  return (
    <div className="fixed inset-0 bg-slate-950/90 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-slate-900 p-8 rounded-2xl border border-sky-500/30 shadow-2xl max-w-md w-full text-center space-y-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-sky-400 to-fuchsia-500 bg-clip-text text-transparent">
          SPACETYPE
        </h1>
        
        <div className="space-y-4">
          <p className="text-sky-300 text-sm uppercase tracking-widest font-semibold">Select Language</p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: Language.ENGLISH, label: 'English' },
              { id: Language.ARABIC, label: 'العربية' },
              { id: Language.MIXED, label: 'Mixed' }
            ].map(l => (
              <button
                key={l.id}
                onClick={() => setLang(l.id)}
                className={`py-3 px-1 rounded-lg border transition-all ${
                  lang === l.id 
                    ? 'border-sky-400 bg-sky-400/20 text-sky-100 shadow-[0_0_15px_rgba(56,189,248,0.4)]' 
                    : 'border-slate-700 hover:border-slate-500 text-slate-400'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-sky-300 text-sm uppercase tracking-widest font-semibold">Game Mode</p>
          <div className="flex flex-col gap-2">
            {[
              { id: GameMode.TRAINING, label: 'Training (No Fail)', desc: 'Practice typing without stress' },
              { id: GameMode.CHALLENGE, label: 'Challenge (Timed)', desc: 'Beat the clock and aim high' },
              { id: GameMode.SURVIVAL, label: 'Survival (Waves)', desc: 'Survive endless waves of words' }
            ].map(m => (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                className={`p-4 rounded-lg border text-left transition-all ${
                  mode === m.id 
                    ? 'border-fuchsia-400 bg-fuchsia-400/10 text-fuchsia-100 shadow-[0_0_15px_rgba(192,132,252,0.4)]' 
                    : 'border-slate-700 hover:border-slate-500 text-slate-400'
                }`}
              >
                <div className="font-bold">{m.label}</div>
                <div className="text-xs opacity-60">{m.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => onStart(lang, mode)}
          className="w-full py-4 bg-gradient-to-r from-sky-500 to-fuchsia-600 rounded-xl font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-lg"
        >
          INITIATE MISSION
        </button>
      </div>
    </div>
  );
};

export default Settings;
