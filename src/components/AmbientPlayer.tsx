import React, { useState } from 'react';
import { AmbientSoundType } from '../types';
import { playAmbientSound, stopAmbientSound } from '../utils/ambientAudio';
import { CloudRain, Waves, Brain, Music, X } from 'lucide-react';

interface AmbientPlayerProps {
  isVisible: boolean;
}

export const AmbientPlayer: React.FC<AmbientPlayerProps> = ({ isVisible }) => {
  const [activeSound, setActiveSound] = useState<AmbientSoundType>('off');

  if (!isVisible) return null;

  const sounds: { id: AmbientSoundType; label: string; icon: React.ReactNode; accent: string }[] = [
    { id: 'rain', label: 'Cozy Rain', icon: <CloudRain className="w-3.5 h-3.5" />, accent: 'bg-sky-50 border-sky-200 text-sky-800' },
    { id: 'waves', label: 'Ocean', icon: <Waves className="w-3.5 h-3.5" />, accent: 'bg-emerald-50 border-emerald-200 text-emerald-800' },
    { id: 'brown', label: 'ADHD Brown', icon: <Brain className="w-3.5 h-3.5" />, accent: 'bg-amber-50 border-amber-200 text-amber-800' },
    { id: 'zen', label: 'Zen Bowl', icon: <Music className="w-3.5 h-3.5" />, accent: 'bg-purple-50 border-purple-200 text-purple-800' },
  ];

  const toggle = (id: AmbientSoundType) => {
    if (activeSound === id) {
      stopAmbientSound();
      setActiveSound('off');
    } else {
      playAmbientSound(id);
      setActiveSound(id);
    }
  };

  return (
    <div className="flex items-center gap-1.5 p-1 bg-white rounded-2xl border border-slate-200/90 shadow-2xs text-[10px]">
      <span className="text-[10px] font-bold text-slate-400 pl-2 hidden sm:inline">Focus Audio</span>
      {sounds.map((s) => (
        <button
          key={s.id}
          onClick={() => toggle(s.id)}
          className={`flex items-center gap-1 px-2 py-1.5 rounded-xl border font-semibold transition ${
            activeSound === s.id
              ? `${s.accent} shadow-2xs`
              : 'border-transparent text-slate-500 hover:bg-slate-50'
          }`}
          title={s.label}
        >
          {s.icon}
          <span className="hidden sm:inline">{s.label}</span>
        </button>
      ))}
      {activeSound !== 'off' && (
        <button
          onClick={() => { stopAmbientSound(); setActiveSound('off'); }}
          className="p-1 rounded-lg text-slate-400 hover:text-red-500 transition"
          title="Stop audio"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};
