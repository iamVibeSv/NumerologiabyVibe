import { useState } from 'react';
import { ChevronDown, ChevronUp, Star, AlertTriangle, Lightbulb } from 'lucide-react';
import type { NumerologyMeaning } from '../data/numerologyMeanings';

interface NumberCardProps {
  label: string;
  number: number;
  meaning: NumerologyMeaning | undefined;
  icon?: React.ReactNode;
  delay?: string;
  color?: 'purple' | 'gold' | 'blue' | 'green';
}

const colorMap = {
  purple: {
    circle: 'from-mystic-700 to-mystic-500',
    glow: 'shadow-mystic-500/30',
    badge: 'bg-mystic-900/50 text-mystic-300',
  },
  gold: {
    circle: 'from-gold-700 to-gold-500',
    glow: 'shadow-gold-500/30',
    badge: 'bg-gold-900/50 text-gold-300',
  },
  blue: {
    circle: 'from-blue-700 to-blue-500',
    glow: 'shadow-blue-500/30',
    badge: 'bg-blue-900/50 text-blue-300',
  },
  green: {
    circle: 'from-emerald-700 to-emerald-500',
    glow: 'shadow-emerald-500/30',
    badge: 'bg-emerald-900/50 text-emerald-300',
  },
};

export default function NumberCard({
  label,
  number,
  meaning,
  icon,
  delay = '',
  color = 'purple',
}: NumberCardProps) {
  const [expanded, setExpanded] = useState(false);
  const colors = colorMap[color];

  if (!meaning) return null;

  return (
    <div
      className={`glass rounded-2xl overflow-hidden card-hover animate-fade-in-up ${delay}`}
    >
      {/* Header */}
      <div
        className="p-6 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start gap-4">
          {/* Number Circle */}
          <div
            className={`flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br ${colors.circle} flex items-center justify-center shadow-lg ${colors.glow}`}
          >
            <span className="font-cinzel text-2xl font-bold text-white">
              {number}
            </span>
          </div>

          {/* Text */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              {icon}
              <span className="text-mystic-400 text-xs font-inter uppercase tracking-wider">
                {label}
              </span>
            </div>
            <h3 className="font-cinzel text-lg font-bold text-white truncate">
              {meaning.title}
            </h3>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {meaning.keywords.map((kw) => (
                <span
                  key={kw}
                  className={`text-xs px-2 py-0.5 rounded-full ${colors.badge} font-inter`}
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>

          {/* Expand toggle */}
          <button className="flex-shrink-0 text-mystic-400 hover:text-white transition-colors mt-1">
            {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expanded Content */}
      {expanded && (
        <div className="px-6 pb-6 space-y-5 border-t border-mystic-800/50 pt-5 animate-fade-in-up">
          {/* Description */}
          <p className="font-lora text-mystic-200 leading-relaxed text-sm">
            {meaning.description}
          </p>

          {/* Strengths */}
          <div>
            <h4 className="flex items-center gap-2 font-cinzel text-sm font-semibold text-gold-400 mb-2">
              <Star className="w-4 h-4" /> Fortalezas
            </h4>
            <ul className="space-y-1.5">
              {meaning.strengths.map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm text-mystic-300 font-inter">
                  <span className="text-gold-500 mt-0.5">✦</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Challenges */}
          <div>
            <h4 className="flex items-center gap-2 font-cinzel text-sm font-semibold text-red-400 mb-2">
              <AlertTriangle className="w-4 h-4" /> Desafíos
            </h4>
            <ul className="space-y-1.5">
              {meaning.challenges.map((c) => (
                <li key={c} className="flex items-start gap-2 text-sm text-mystic-300 font-inter">
                  <span className="text-red-400 mt-0.5">⚡</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* Advice */}
          <div className="glass-light rounded-xl p-4">
            <h4 className="flex items-center gap-2 font-cinzel text-sm font-semibold text-mystic-300 mb-2">
              <Lightbulb className="w-4 h-4 text-gold-400" /> Consejo Cósmico
            </h4>
            <p className="font-lora text-sm text-mystic-200 italic leading-relaxed">
              "{meaning.advice}"
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
