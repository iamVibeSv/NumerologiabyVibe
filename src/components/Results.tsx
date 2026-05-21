import { useState } from 'react';
import {
  Compass, Heart, Crown, Clock, Target,
  Mountain, Shield, Flame, Calendar, Scale, BarChart3,
  ArrowLeft, Printer, ChevronDown, ChevronUp, Sparkles,
  Sun, Moon, TrendingUp, Layers
} from 'lucide-react';
import type { NumerologyProfile } from '../utils/numerologyCalculations';
import {
  lifePathMeanings,
  expressionMeanings,
  soulUrgeMeanings,
  personalityMeanings,
  challengeMeanings,
  pinnacleMeanings,
  maturityMeanings,
  birthdayMeanings,
  birthHourMeanings,
  karmicDebtMeanings,
  compatibilityData,
} from '../data/numerologyMeanings';
import {
  personalYearMeanings,
  balanceMeanings,
} from '../utils/numerologyCalculations';
import NumberCard from './NumberCard';
import { getCompatibilityKey } from '../utils/numerologyCalculations';

interface ResultsProps {
  profile: NumerologyProfile;
  onBack: () => void;
}

type TabId = 'core' | 'cycles' | 'karmic' | 'personal' | 'compatibility' | 'name';

const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'core', label: 'Números Principales', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'cycles', label: 'Ciclos y Pinnacles', icon: <Mountain className="w-4 h-4" /> },
  { id: 'karmic', label: 'Karma y Desafíos', icon: <Flame className="w-4 h-4" /> },
  { id: 'personal', label: 'Año Personal', icon: <Calendar className="w-4 h-4" /> },
  { id: 'compatibility', label: 'Compatibilidad', icon: <Heart className="w-4 h-4" /> },
  { id: 'name', label: 'Análisis del Nombre', icon: <BarChart3 className="w-4 h-4" /> },
];

export default function Results({ profile, onBack }: ResultsProps) {
  const [activeTab, setActiveTab] = useState<TabId>('core');
  const [compatNumber, setCompatNumber] = useState<number>(1);

  const formatDate = (d: string) => {
    const [y, m, day] = d.split('-');
    return `${day}/${m}/${y}`;
  };

  return (
    <div className="min-h-screen relative z-10 pb-20">
      {/* Header */}
      <div className="sticky top-0 z-50 glass border-b border-mystic-800/50 no-print">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-mystic-400 hover:text-white transition-colors font-inter text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Nueva Consulta
          </button>
          <h1 className="font-cinzel text-lg gold-text font-bold hidden sm:block">
            ✨ Numerología Cósmica
          </h1>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 text-mystic-400 hover:text-white transition-colors font-inter text-sm"
          >
            <Printer className="w-4 h-4" />
            Imprimir
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 pt-8">
        {/* Profile Summary */}
        <div className="glass rounded-2xl p-6 md:p-8 mb-8 animate-fade-in-up">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 rounded-full number-circle flex items-center justify-center animate-glow">
              <span className="font-cinzel text-4xl font-bold text-white animate-pulse-glow">
                {profile.lifePath}
              </span>
            </div>
            <div className="text-center md:text-left">
              <h2 className="font-cinzel text-2xl md:text-3xl font-bold text-white mb-1">
                {profile.fullName}
              </h2>
              <p className="text-mystic-400 font-inter text-sm mb-3">
                {formatDate(profile.birthDate)} • {profile.birthTime} hrs
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                <span className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-mystic-900/50 text-mystic-300 font-inter">
                  <Compass className="w-3 h-3" /> Camino: {profile.lifePath}
                </span>
                <span className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-gold-900/50 text-gold-300 font-inter">
                  <Target className="w-3 h-3" /> Expresión: {profile.expression}
                </span>
                <span className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-pink-900/50 text-pink-300 font-inter">
                  <Heart className="w-3 h-3" /> Alma: {profile.soulUrge}
                </span>
                <span className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-blue-900/50 text-blue-300 font-inter">
                  <Shield className="w-3 h-3" /> Personalidad: {profile.personality}
                </span>
                <span className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-emerald-900/50 text-emerald-300 font-inter">
                  <Crown className="w-3 h-3" /> Madurez: {profile.maturity}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8 no-print">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-inter text-sm whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-mystic-600 text-white shadow-lg shadow-mystic-600/30'
                    : 'glass-light text-mystic-400 hover:text-white hover:bg-mystic-800/50'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* TAB: Core Numbers */}
        {activeTab === 'core' && (
          <div className="space-y-4">
            <NumberCard
              label="Número de Camino de Vida"
              number={profile.lifePath}
              meaning={lifePathMeanings[profile.lifePath]}
              icon={<Compass className="w-4 h-4 text-mystic-400" />}
              color="purple"
            />
            <NumberCard
              label="Número de Expresión / Destino"
              number={profile.expression}
              meaning={expressionMeanings[profile.expression]}
              icon={<Target className="w-4 h-4 text-gold-400" />}
              color="gold"
              delay="delay-100"
            />
            <NumberCard
              label="Número del Alma (Deseo del Corazón)"
              number={profile.soulUrge}
              meaning={soulUrgeMeanings[profile.soulUrge]}
              icon={<Heart className="w-4 h-4 text-pink-400" />}
              color="purple"
              delay="delay-200"
            />
            <NumberCard
              label="Número de Personalidad"
              number={profile.personality}
              meaning={personalityMeanings[profile.personality]}
              icon={<Shield className="w-4 h-4 text-blue-400" />}
              color="blue"
              delay="delay-300"
            />

            {/* Maturity */}
            <div className="glass rounded-2xl p-6 card-hover animate-fade-in-up delay-400">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-emerald-700 to-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                  <span className="font-cinzel text-2xl font-bold text-white">{profile.maturity}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Crown className="w-4 h-4 text-emerald-400" />
                    <span className="text-mystic-400 text-xs font-inter uppercase tracking-wider">Número de Madurez</span>
                  </div>
                  <p className="font-lora text-mystic-200 text-sm leading-relaxed mt-2">
                    {maturityMeanings[profile.maturity] || maturityMeanings[profile.maturity > 9 ? profile.maturity : profile.maturity]}
                  </p>
                </div>
              </div>
            </div>

            {/* Birthday Number */}
            <div className="glass rounded-2xl p-6 card-hover animate-fade-in-up delay-500">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-amber-700 to-amber-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
                  <span className="font-cinzel text-2xl font-bold text-white">{profile.birthdayNumber}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Sun className="w-4 h-4 text-amber-400" />
                    <span className="text-mystic-400 text-xs font-inter uppercase tracking-wider">Día de Nacimiento</span>
                  </div>
                  <p className="font-lora text-mystic-200 text-sm leading-relaxed mt-2">
                    {birthdayMeanings[profile.birthdayNumber]}
                  </p>
                </div>
              </div>
            </div>

            {/* Birth Hour */}
            <div className="glass rounded-2xl p-6 card-hover animate-fade-in-up delay-600">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-indigo-700 to-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Moon className="w-4 h-4 text-indigo-400" />
                    <span className="text-mystic-400 text-xs font-inter uppercase tracking-wider">Energía de la Hora de Nacimiento</span>
                  </div>
                  {birthHourMeanings[profile.birthHour] && (
                    <>
                      <p className="text-indigo-300 font-cinzel text-sm font-semibold mt-1">
                        {birthHourMeanings[profile.birthHour].period} — {birthHourMeanings[profile.birthHour].energy}
                      </p>
                      <p className="font-lora text-mystic-200 text-sm leading-relaxed mt-2">
                        {birthHourMeanings[profile.birthHour].description}
                      </p>
                    </>
                  )}
                  <p className="text-mystic-500 text-xs font-inter mt-2">
                    Vibración temporal: <span className="text-mystic-300 font-semibold">{profile.birthTimeVibration}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Balance Number */}
            <div className="glass rounded-2xl p-6 card-hover animate-fade-in-up delay-700">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-cyan-700 to-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                  <span className="font-cinzel text-2xl font-bold text-white">{profile.balance}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Scale className="w-4 h-4 text-cyan-400" />
                    <span className="text-mystic-400 text-xs font-inter uppercase tracking-wider">Número de Balance</span>
                  </div>
                  <p className="text-mystic-500 text-xs font-inter mb-2">
                    Cómo enfrentas las crisis y los momentos difíciles
                  </p>
                  <p className="font-lora text-mystic-200 text-sm leading-relaxed">
                    {balanceMeanings[profile.balance] || "Tu número de balance te guía en momentos de crisis hacia el equilibrio interior."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: Cycles & Pinnacles */}
        {activeTab === 'cycles' && (
          <div className="space-y-6">
            {/* Pinnacles */}
            <div className="glass rounded-2xl p-6 md:p-8 animate-fade-in-up">
              <h3 className="flex items-center gap-2 font-cinzel text-xl font-bold text-white mb-2">
                <Mountain className="w-5 h-5 text-gold-400" />
                Las 4 Cumbres (Pinnacles)
              </h3>
              <p className="text-mystic-400 text-sm font-inter mb-6">
                Las cumbres representan los grandes períodos de tu vida y las energías predominantes en cada uno.
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                {profile.pinnacles.map((p, i) => (
                  <PinnacleCard key={i} pinnacle={p} index={i} />
                ))}
              </div>
            </div>

            {/* Life Cycles */}
            <div className="glass rounded-2xl p-6 md:p-8 animate-fade-in-up delay-200">
              <h3 className="flex items-center gap-2 font-cinzel text-xl font-bold text-white mb-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                Ciclos de Vida
              </h3>
              <p className="text-mystic-400 text-sm font-inter mb-6">
                Tu vida se divide en tres grandes ciclos que influyen en tu desarrollo personal.
              </p>
              <div className="space-y-4">
                {profile.lifeCycles.map((cycle, i) => (
                  <div key={i} className="glass-light rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-700 to-emerald-500 flex items-center justify-center">
                        <span className="font-cinzel text-sm font-bold text-white">{cycle.number}</span>
                      </div>
                      <div>
                        <h4 className="font-cinzel text-sm font-bold text-white">{cycle.name}</h4>
                        <p className="text-emerald-400 text-xs font-inter">{cycle.ages}</p>
                      </div>
                    </div>
                    <p className="font-lora text-mystic-300 text-sm leading-relaxed">
                      {cycle.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB: Karmic & Challenges */}
        {activeTab === 'karmic' && (
          <div className="space-y-6">
            {/* Karmic Debts */}
            <div className="glass rounded-2xl p-6 md:p-8 animate-fade-in-up">
              <h3 className="flex items-center gap-2 font-cinzel text-xl font-bold text-white mb-2">
                <Flame className="w-5 h-5 text-orange-400" />
                Deudas Kármicas
              </h3>
              <p className="text-mystic-400 text-sm font-inter mb-6">
                Las deudas kármicas son lecciones pendientes de vidas pasadas que tu alma eligió aprender en esta encarnación.
              </p>
              {profile.karmicDebts.length > 0 ? (
                <div className="space-y-4">
                  {profile.karmicDebts.map((debt) => (
                    <div key={debt} className="glass-light rounded-xl p-5 border-l-4 border-orange-500">
                      <h4 className="font-cinzel text-sm font-bold text-orange-400 mb-2">
                        {karmicDebtMeanings[debt]?.title}
                      </h4>
                      <p className="font-lora text-mystic-200 text-sm leading-relaxed mb-3">
                        {karmicDebtMeanings[debt]?.description}
                      </p>
                      <div className="bg-orange-900/20 rounded-lg p-3 border border-orange-800/30">
                        <p className="text-orange-300 text-xs font-inter font-medium mb-1">
                          🔮 Lección a aprender:
                        </p>
                        <p className="font-lora text-mystic-300 text-sm italic">
                          {karmicDebtMeanings[debt]?.lesson}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="glass-light rounded-xl p-6 text-center">
                  <div className="text-4xl mb-3">🌟</div>
                  <p className="font-cinzel text-white font-semibold mb-2">
                    ¡Sin Deudas Kármicas Detectadas!
                  </p>
                  <p className="font-lora text-mystic-300 text-sm">
                    Tu perfil numerológico no muestra deudas kármicas específicas. 
                    Esto sugiere que tu alma ha resuelto muchas lecciones pendientes 
                    y en esta vida puedes enfocarte en nuevas experiencias de crecimiento.
                  </p>
                </div>
              )}
            </div>

            {/* Challenges */}
            <div className="glass rounded-2xl p-6 md:p-8 animate-fade-in-up delay-200">
              <h3 className="flex items-center gap-2 font-cinzel text-xl font-bold text-white mb-2">
                <Shield className="w-5 h-5 text-red-400" />
                Los 4 Desafíos de Vida
              </h3>
              <p className="text-mystic-400 text-sm font-inter mb-6">
                Los desafíos representan las lecciones que debes superar en cada etapa de tu vida para alcanzar tu máximo potencial.
              </p>
              <div className="space-y-4">
                {profile.challenges.map((ch, i) => (
                  <div key={i} className="glass-light rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-700 to-red-500 flex items-center justify-center">
                        <span className="font-cinzel text-sm font-bold text-white">{ch.number}</span>
                      </div>
                      <div>
                        <h4 className="font-cinzel text-sm font-bold text-white">{ch.period}</h4>
                        <p className="text-red-400 text-xs font-inter">Desafío número {ch.number}</p>
                      </div>
                    </div>
                    <p className="font-lora text-mystic-300 text-sm leading-relaxed">
                      {challengeMeanings[ch.number]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB: Personal Year */}
        {activeTab === 'personal' && (
          <div className="space-y-6">
            <div className="glass rounded-2xl p-6 md:p-8 animate-fade-in-up">
              <h3 className="flex items-center gap-2 font-cinzel text-xl font-bold text-white mb-2">
                <Calendar className="w-5 h-5 text-gold-400" />
                Tu Momento Actual
              </h3>
              <p className="text-mystic-400 text-sm font-inter mb-6">
                Estos números revelan las energías que te acompañan en este momento específico de tu vida.
              </p>

              {/* Personal Year */}
              <div className="glass-light rounded-xl p-6 mb-4">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold-600 to-gold-400 flex items-center justify-center shadow-lg">
                    <span className="font-cinzel text-xl font-bold text-cosmic-900">{profile.personalYear}</span>
                  </div>
                  <div>
                    <h4 className="font-cinzel text-lg font-bold text-white">
                      {personalYearMeanings[profile.personalYear]?.title || `Año Personal ${profile.personalYear}`}
                    </h4>
                    <p className="text-gold-400 text-xs font-inter">Año Personal {new Date().getFullYear()}</p>
                  </div>
                </div>
                <p className="font-lora text-mystic-200 text-sm leading-relaxed">
                  {personalYearMeanings[profile.personalYear]?.description || "Un año de transformación y crecimiento personal."}
                </p>
              </div>

              {/* Personal Month & Day */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="glass-light rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-mystic-600 to-mystic-400 flex items-center justify-center">
                      <span className="font-cinzel text-sm font-bold text-white">{profile.personalMonth}</span>
                    </div>
                    <div>
                      <h4 className="font-cinzel text-sm font-bold text-white">Mes Personal</h4>
                      <p className="text-mystic-400 text-xs font-inter">
                        {new Date().toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <p className="font-lora text-mystic-300 text-xs leading-relaxed">
                    La energía del {profile.personalMonth} influye en tus decisiones y oportunidades este mes.
                  </p>
                </div>

                <div className="glass-light rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-600 to-cyan-400 flex items-center justify-center">
                      <span className="font-cinzel text-sm font-bold text-white">{profile.personalDay}</span>
                    </div>
                    <div>
                      <h4 className="font-cinzel text-sm font-bold text-white">Día Personal</h4>
                      <p className="text-cyan-400 text-xs font-inter">
                        {new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
                      </p>
                    </div>
                  </div>
                  <p className="font-lora text-mystic-300 text-xs leading-relaxed">
                    Hoy la energía del {profile.personalDay} guía tu jornada. Aprovéchala conscientemente.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: Compatibility */}
        {activeTab === 'compatibility' && (
          <div className="space-y-6">
            <div className="glass rounded-2xl p-6 md:p-8 animate-fade-in-up">
              <h3 className="flex items-center gap-2 font-cinzel text-xl font-bold text-white mb-2">
                <Heart className="w-5 h-5 text-pink-400" />
                Compatibilidad Numerológica
              </h3>
              <p className="text-mystic-400 text-sm font-inter mb-6">
                Tu número de Camino de Vida es <span className="text-white font-bold">{profile.lifePath}</span>. 
                Selecciona el número de la otra persona para ver la compatibilidad.
              </p>

              {/* Number selector */}
              <div className="flex flex-wrap gap-2 mb-6">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                  <button
                    key={num}
                    onClick={() => setCompatNumber(num)}
                    className={`w-12 h-12 rounded-xl font-cinzel font-bold text-lg transition-all ${
                      compatNumber === num
                        ? 'bg-pink-600 text-white shadow-lg shadow-pink-600/30'
                        : 'glass-light text-mystic-400 hover:text-white hover:bg-mystic-800/50'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>

              {/* Compatibility Result */}
              {(() => {
                const myNum = profile.lifePath > 9 ? (profile.lifePath === 11 ? 2 : profile.lifePath === 22 ? 4 : 6) : profile.lifePath;
                const key = getCompatibilityKey(myNum, compatNumber);
                const compat = compatibilityData[key];
                if (!compat) return null;

                return (
                  <div className="glass-light rounded-xl p-6">
                    <div className="flex items-center justify-center gap-4 mb-4">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-mystic-600 to-mystic-400 flex items-center justify-center">
                        <span className="font-cinzel text-xl font-bold text-white">{profile.lifePath}</span>
                      </div>
                      <Heart className="w-6 h-6 text-pink-400" />
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-600 to-pink-400 flex items-center justify-center">
                        <span className="font-cinzel text-xl font-bold text-white">{compatNumber}</span>
                      </div>
                    </div>

                    {/* Compatibility bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-xs font-inter text-mystic-400 mb-1">
                        <span>Compatibilidad</span>
                        <span className={`font-bold ${compat.level >= 80 ? 'text-emerald-400' : compat.level >= 60 ? 'text-gold-400' : 'text-red-400'}`}>
                          {compat.level}%
                        </span>
                      </div>
                      <div className="w-full h-3 bg-cosmic-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000 ease-out"
                          style={{
                            width: `${compat.level}%`,
                            background: compat.level >= 80
                              ? 'linear-gradient(90deg, #059669, #34d399)'
                              : compat.level >= 60
                              ? 'linear-gradient(90deg, #d97706, #fbbf24)'
                              : 'linear-gradient(90deg, #dc2626, #f87171)',
                          }}
                        />
                      </div>
                    </div>

                    <p className="font-lora text-mystic-200 text-sm leading-relaxed text-center">
                      {compat.description}
                    </p>

                    <div className="mt-4 text-center">
                      <span className={`inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-full font-inter font-medium ${
                        compat.level >= 80
                          ? 'bg-emerald-900/30 text-emerald-300'
                          : compat.level >= 60
                          ? 'bg-gold-900/30 text-gold-300'
                          : 'bg-red-900/30 text-red-300'
                      }`}>
                        {compat.level >= 80 ? '💚 Compatibilidad Alta' : compat.level >= 60 ? '💛 Compatibilidad Media' : '❤️‍🩹 Requiere Esfuerzo'}
                      </span>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* TAB: Name Analysis */}
        {activeTab === 'name' && (
          <div className="space-y-6">
            {/* Pythagorean Table */}
            <div className="glass rounded-2xl p-6 md:p-8 animate-fade-in-up">
              <h3 className="flex items-center gap-2 font-cinzel text-xl font-bold text-white mb-2">
                <BarChart3 className="w-5 h-5 text-mystic-400" />
                Desglose Pitagórico del Nombre
              </h3>
              <p className="text-mystic-400 text-sm font-inter mb-6">
                Cada letra de tu nombre tiene un valor numérico según la tabla Pitagórica.
                Las <span className="text-pink-400 font-semibold">vocales</span> forman tu número del Alma y
                las <span className="text-blue-400 font-semibold">consonantes</span> tu número de Personalidad.
              </p>

              <div className="overflow-x-auto">
                <div className="flex flex-wrap gap-1 justify-center mb-6">
                  {profile.nameBreakdown.map((item, i) => (
                    <div
                      key={i}
                      className={`flex flex-col items-center w-9 rounded-lg p-1.5 ${
                        item.isVowel ? 'bg-pink-900/30 border border-pink-800/30' : 'bg-blue-900/30 border border-blue-800/30'
                      }`}
                    >
                      <span className={`text-xs font-bold uppercase ${item.isVowel ? 'text-pink-400' : 'text-blue-400'}`}>
                        {item.letter}
                      </span>
                      <span className="text-white text-xs font-cinzel font-bold">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Totals */}
              <div className="grid gap-3 md:grid-cols-3">
                <div className="glass-light rounded-xl p-4 text-center">
                  <p className="text-mystic-500 text-xs font-inter mb-1">Vocales (Alma)</p>
                  <p className="font-cinzel text-2xl font-bold text-pink-400">{profile.soulUrge}</p>
                </div>
                <div className="glass-light rounded-xl p-4 text-center">
                  <p className="text-mystic-500 text-xs font-inter mb-1">Consonantes (Personalidad)</p>
                  <p className="font-cinzel text-2xl font-bold text-blue-400">{profile.personality}</p>
                </div>
                <div className="glass-light rounded-xl p-4 text-center">
                  <p className="text-mystic-500 text-xs font-inter mb-1">Total (Expresión)</p>
                  <p className="font-cinzel text-2xl font-bold text-gold-400">{profile.expression}</p>
                </div>
              </div>
            </div>

            {/* Expression Planes */}
            <div className="glass rounded-2xl p-6 md:p-8 animate-fade-in-up delay-200">
              <h3 className="flex items-center gap-2 font-cinzel text-xl font-bold text-white mb-2">
                <Layers className="w-5 h-5 text-mystic-400" />
                Planos de Expresión
              </h3>
              <p className="text-mystic-400 text-sm font-inter mb-6">
                Tu nombre revela cómo se distribuye tu energía en los cuatro planos de la existencia.
              </p>

              <div className="space-y-4">
                {[
                  { name: 'Plano Físico', value: profile.expressionPlanes.physical, color: 'from-red-600 to-red-400', desc: 'Tu conexión con el mundo material, el cuerpo y la acción.' },
                  { name: 'Plano Emocional', value: profile.expressionPlanes.emotional, color: 'from-pink-600 to-pink-400', desc: 'Tu capacidad emocional, sensibilidad y relaciones.' },
                  { name: 'Plano Mental', value: profile.expressionPlanes.mental, color: 'from-blue-600 to-blue-400', desc: 'Tu capacidad intelectual, análisis y comunicación.' },
                  { name: 'Plano Intuitivo', value: profile.expressionPlanes.intuitive, color: 'from-purple-600 to-purple-400', desc: 'Tu conexión espiritual, intuición y creatividad.' },
                ].map((plane) => {
                  const total = profile.expressionPlanes.physical + profile.expressionPlanes.emotional + profile.expressionPlanes.mental + profile.expressionPlanes.intuitive;
                  const pct = total > 0 ? Math.round((plane.value / total) * 100) : 0;
                  return (
                    <div key={plane.name} className="glass-light rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-cinzel text-sm font-bold text-white">{plane.name}</h4>
                        <span className="text-mystic-300 text-xs font-inter">{plane.value} letras ({pct}%)</span>
                      </div>
                      <div className="w-full h-2 bg-cosmic-800 rounded-full overflow-hidden mb-2">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${plane.color} transition-all duration-1000`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <p className="text-mystic-400 text-xs font-inter">{plane.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Sub-component for Pinnacle cards
function PinnacleCard({ pinnacle, index }: { pinnacle: { number: number; ages: string }; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const colors = [
    'from-gold-600 to-gold-400',
    'from-mystic-600 to-mystic-400',
    'from-emerald-600 to-emerald-400',
    'from-cyan-600 to-cyan-400',
  ];
  const labels = ['Primera Cumbre', 'Segunda Cumbre', 'Tercera Cumbre', 'Cuarta Cumbre'];

  return (
    <div className="glass-light rounded-xl p-5 cursor-pointer" onClick={() => setExpanded(!expanded)}>
      <div className="flex items-center gap-3 mb-2">
        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${colors[index]} flex items-center justify-center`}>
          <span className="font-cinzel text-sm font-bold text-white">{pinnacle.number}</span>
        </div>
        <div className="flex-1">
          <h4 className="font-cinzel text-sm font-bold text-white">{labels[index]}</h4>
          <p className="text-mystic-400 text-xs font-inter">{pinnacle.ages}</p>
        </div>
        {expanded ? <ChevronUp className="w-4 h-4 text-mystic-500" /> : <ChevronDown className="w-4 h-4 text-mystic-500" />}
      </div>
      {expanded && (
        <p className="font-lora text-mystic-300 text-sm leading-relaxed mt-2 animate-fade-in-up">
          {pinnacleMeanings[pinnacle.number] || `La energía del número ${pinnacle.number} guía este período de tu vida.`}
        </p>
      )}
    </div>
  );
}
