import { useState } from 'react';
import StarField from './components/StarField';
import InputForm from './components/InputForm';
import Results from './components/Results';
import { calculateFullProfile } from './utils/numerologyCalculations';
import type { NumerologyProfile } from './utils/numerologyCalculations';

export default function App() {
  const [profile, setProfile] = useState<NumerologyProfile | null>(null);

  const handleCalculate = (fullName: string, birthDate: string, birthTime: string) => {
    const result = calculateFullProfile(fullName, birthDate, birthTime);
    setProfile(result);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setProfile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-cosmic-900 text-white relative overflow-x-hidden">
      {/* Background image overlay */}
      <div
        className="fixed inset-0 z-0 opacity-20"
        style={{
          backgroundImage: 'url(/images/hero-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      {/* Gradient overlay */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-cosmic-900/80 via-cosmic-900/60 to-cosmic-900/90" />

      {/* Animated stars */}
      <StarField />

      {/* Content */}
      {profile ? (
        <Results profile={profile} onBack={handleBack} />
      ) : (
        <InputForm onCalculate={handleCalculate} />
      )}

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 border-t border-mystic-900/50 no-print">
        <p className="text-mystic-700 text-xs font-inter">
          ✨ Numerología Cósmica — La sabiduría de los números al servicio de tu evolución
        </p>
        <p className="text-mystic-800 text-[10px] font-inter mt-1">
          Los resultados son orientativos y basados en la tradición numerológica pitagórica.
        </p>
      </footer>
    </div>
  );
}
