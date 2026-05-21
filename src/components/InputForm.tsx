import { useState } from 'react';
import { Sparkles, User, Calendar, Clock, ChevronRight, Info } from 'lucide-react';

interface InputFormProps {
  onCalculate: (fullName: string, birthDate: string, birthTime: string) => void;
}

export default function InputForm({ onCalculate }: InputFormProps) {
  const [fullName, setFullName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 3) {
      newErrors.fullName = 'Ingresa tu nombre completo (mínimo 3 caracteres)';
    }
    if (!birthDate) {
      newErrors.birthDate = 'Selecciona tu fecha de nacimiento';
    }
    if (!birthTime) {
      newErrors.birthTime = 'Ingresa tu hora de nacimiento';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onCalculate(fullName.trim(), birthDate, birthTime);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative z-10">
      <div className="w-full max-w-lg">
        {/* Logo / Header */}
        <div className="text-center mb-10 animate-fade-in-up">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full number-circle animate-glow mb-6">
            <Sparkles className="w-10 h-10 text-gold-400" />
          </div>
          <h1 className="font-cinzel text-4xl md:text-5xl font-bold gold-text mb-3">
            Numerología Cósmica
          </h1>
          <p className="font-lora text-mystic-300 text-lg italic">
            Descubre los secretos que los números guardan sobre tu destino
          </p>
        </div>

        {/* Form Card */}
        <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-6 animate-fade-in-up delay-200">
          <div className="text-center mb-4">
            <h2 className="font-cinzel text-xl text-white mb-2">Ingresa tus datos</h2>
            <p className="text-mystic-400 text-sm font-inter">
              Todos los campos son necesarios para un análisis completo
            </p>
          </div>

          {/* Full Name */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-mystic-200 font-inter text-sm font-medium">
              <User className="w-4 h-4" />
              Nombre Completo
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Ej: María Elena García López"
              className="w-full px-4 py-3 bg-cosmic-800/80 border border-mystic-800 rounded-xl text-white placeholder-mystic-700 focus:outline-none focus:border-mystic-500 focus:ring-2 focus:ring-mystic-500/20 transition-all font-inter"
            />
            {errors.fullName && (
              <p className="text-red-400 text-xs flex items-center gap-1">
                <Info className="w-3 h-3" />
                {errors.fullName}
              </p>
            )}
            <p className="text-mystic-600 text-xs font-inter">
              Usa tu nombre tal como aparece en tu acta de nacimiento
            </p>
          </div>

          {/* Birth Date */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-mystic-200 font-inter text-sm font-medium">
              <Calendar className="w-4 h-4" />
              Fecha de Nacimiento
            </label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 bg-cosmic-800/80 border border-mystic-800 rounded-xl text-white focus:outline-none focus:border-mystic-500 focus:ring-2 focus:ring-mystic-500/20 transition-all font-inter [color-scheme:dark]"
            />
            {errors.birthDate && (
              <p className="text-red-400 text-xs flex items-center gap-1">
                <Info className="w-3 h-3" />
                {errors.birthDate}
              </p>
            )}
          </div>

          {/* Birth Time */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-mystic-200 font-inter text-sm font-medium">
              <Clock className="w-4 h-4" />
              Hora de Nacimiento
            </label>
            <input
              type="time"
              value={birthTime}
              onChange={(e) => setBirthTime(e.target.value)}
              className="w-full px-4 py-3 bg-cosmic-800/80 border border-mystic-800 rounded-xl text-white focus:outline-none focus:border-mystic-500 focus:ring-2 focus:ring-mystic-500/20 transition-all font-inter [color-scheme:dark]"
            />
            {errors.birthTime && (
              <p className="text-red-400 text-xs flex items-center gap-1">
                <Info className="w-3 h-3" />
                {errors.birthTime}
              </p>
            )}
            <p className="text-mystic-600 text-xs font-inter">
              Si no conoces tu hora exacta, usa las 12:00
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-mystic-700 via-mystic-600 to-mystic-700 hover:from-mystic-600 hover:via-mystic-500 hover:to-mystic-600 text-white font-cinzel font-semibold text-lg rounded-xl transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-mystic-900/50 hover:shadow-mystic-700/50 active:scale-[0.98]"
          >
            <Sparkles className="w-5 h-5 text-gold-400" />
            Revelar Mi Destino
            <ChevronRight className="w-5 h-5" />
          </button>
        </form>

        {/* Info text */}
        <div className="mt-6 text-center animate-fade-in-up delay-400">
          <p className="text-mystic-600 text-xs font-inter leading-relaxed max-w-md mx-auto">
            ✨ Este análisis incluye: Camino de Vida, Expresión, Alma, Personalidad, 
            Madurez, Pinnacles, Desafíos, Ciclos de Vida, Deudas Kármicas, 
            Año Personal, Compatibilidad y más de 15 aspectos numerológicos.
          </p>
        </div>
      </div>
    </div>
  );
}
