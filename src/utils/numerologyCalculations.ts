// ============================================================
// MOTOR DE CÁLCULOS NUMEROLÓGICOS
// ============================================================

// Tabla Pitagórica de letras a números
const pythagoreanTable: Record<string, number> = {
  a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7, h: 8, i: 9,
  j: 1, k: 2, l: 3, m: 4, n: 5, o: 6, p: 7, q: 8, r: 9,
  s: 1, t: 2, u: 3, v: 4, w: 5, x: 6, y: 7, z: 8,
  // Soporte de caracteres especiales del español
  á: 1, é: 5, í: 9, ó: 6, ú: 3, ü: 3, ñ: 5,
};

const vowels = new Set(['a', 'e', 'i', 'o', 'u', 'á', 'é', 'í', 'ó', 'ú', 'ü']);

// Reducir a un solo dígito, preservando números maestros
export function reduceToSingleDigit(num: number, keepMasters = true): number {
  if (keepMasters && (num === 11 || num === 22 || num === 33)) return num;
  while (num > 9) {
    if (keepMasters && (num === 11 || num === 22 || num === 33)) return num;
    num = String(num)
      .split('')
      .reduce((sum, d) => sum + parseInt(d, 10), 0);
  }
  return num;
}

// Sumar dígitos de una cadena numérica
function sumDigits(str: string): number {
  return str.split('').reduce((sum, d) => sum + (parseInt(d, 10) || 0), 0);
}

// Obtener valor numérico de una letra
function letterValue(char: string): number {
  return pythagoreanTable[char.toLowerCase()] || 0;
}

// ============================================================
// 1. NÚMERO DE CAMINO DE VIDA (Life Path)
// ============================================================
export function calculateLifePath(birthDate: string): number {
  // birthDate formato: YYYY-MM-DD
  const [year, month, day] = birthDate.split('-');
  const monthReduced = reduceToSingleDigit(sumDigits(month), true);
  const dayReduced = reduceToSingleDigit(sumDigits(day), true);
  const yearReduced = reduceToSingleDigit(sumDigits(year), true);
  const total = monthReduced + dayReduced + yearReduced;
  return reduceToSingleDigit(total, true);
}

// ============================================================
// 2. NÚMERO DE EXPRESIÓN / DESTINO (del nombre completo)
// ============================================================
export function calculateExpression(fullName: string): number {
  const total = fullName
    .toLowerCase()
    .split('')
    .reduce((sum, char) => sum + letterValue(char), 0);
  return reduceToSingleDigit(total, true);
}

// ============================================================
// 3. NÚMERO DEL ALMA (Vocales del nombre)
// ============================================================
export function calculateSoulUrge(fullName: string): number {
  const total = fullName
    .toLowerCase()
    .split('')
    .filter((char) => vowels.has(char))
    .reduce((sum, char) => sum + letterValue(char), 0);
  return reduceToSingleDigit(total, true);
}

// ============================================================
// 4. NÚMERO DE PERSONALIDAD (Consonantes del nombre)
// ============================================================
export function calculatePersonality(fullName: string): number {
  const total = fullName
    .toLowerCase()
    .split('')
    .filter((char) => !vowels.has(char) && pythagoreanTable[char] !== undefined)
    .reduce((sum, char) => sum + letterValue(char), 0);
  return reduceToSingleDigit(total, true);
}

// ============================================================
// 5. NÚMERO DE MADUREZ
// ============================================================
export function calculateMaturity(lifePath: number, expression: number): number {
  return reduceToSingleDigit(lifePath + expression, true);
}

// ============================================================
// 6. NÚMERO DE DÍA DE NACIMIENTO
// ============================================================
export function calculateBirthdayNumber(birthDate: string): number {
  const day = parseInt(birthDate.split('-')[2], 10);
  return day;
}

// ============================================================
// 7. PINNACLES (Cumbres)
// ============================================================
export interface PinnacleResult {
  number: number;
  ages: string;
}

export function calculatePinnacles(birthDate: string): PinnacleResult[] {
  const [year, month, day] = birthDate.split('-');
  const m = reduceToSingleDigit(sumDigits(month), false);
  const d = reduceToSingleDigit(sumDigits(day), false);
  const y = reduceToSingleDigit(sumDigits(year), false);
  const lifePath = reduceToSingleDigit(m + d + y, false);

  const firstEnd = 36 - lifePath;

  const p1 = reduceToSingleDigit(m + d, true);
  const p2 = reduceToSingleDigit(d + y, true);
  const p3 = reduceToSingleDigit(p1 + p2, true);
  const p4 = reduceToSingleDigit(m + y, true);

  return [
    { number: p1, ages: `Desde nacimiento hasta los ${firstEnd} años` },
    { number: p2, ages: `De los ${firstEnd + 1} a los ${firstEnd + 9} años` },
    { number: p3, ages: `De los ${firstEnd + 10} a los ${firstEnd + 18} años` },
    { number: p4, ages: `Desde los ${firstEnd + 19} años en adelante` },
  ];
}

// ============================================================
// 8. DESAFÍOS
// ============================================================
export interface ChallengeResult {
  number: number;
  period: string;
}

export function calculateChallenges(birthDate: string): ChallengeResult[] {
  const [year, month, day] = birthDate.split('-');
  const m = reduceToSingleDigit(sumDigits(month), false);
  const d = reduceToSingleDigit(sumDigits(day), false);
  const y = reduceToSingleDigit(sumDigits(year), false);

  const c1 = Math.abs(m - d);
  const c2 = Math.abs(d - y);
  const c3 = Math.abs(c1 - c2);
  const c4 = Math.abs(m - y);

  return [
    { number: c1, period: "Primer Desafío (juventud)" },
    { number: c2, period: "Segundo Desafío (madurez temprana)" },
    { number: c3, period: "Tercer Desafío (madurez)" },
    { number: c4, period: "Cuarto Desafío (sabiduría)" },
  ];
}

// ============================================================
// 9. CICLOS DE VIDA
// ============================================================
export interface LifeCycleResult {
  number: number;
  name: string;
  ages: string;
  description: string;
}

export function calculateLifeCycles(birthDate: string): LifeCycleResult[] {
  const [year, month, day] = birthDate.split('-');
  const lifePath = calculateLifePath(birthDate);
  const firstEnd = 36 - reduceToSingleDigit(lifePath, false);

  const cycle1 = reduceToSingleDigit(sumDigits(month), true);
  const cycle2 = reduceToSingleDigit(sumDigits(day), true);
  const cycle3 = reduceToSingleDigit(sumDigits(year), true);

  const cycleDescriptions: Record<number, Record<number, string>> = {
    1: {
      1: "Período de autoafirmación. Desarrollarás independencia y aprenderás a confiar en ti mismo.",
      2: "Período de producción e iniciativa. Tu liderazgo alcanzará su máximo potencial.",
      3: "Período de cosecha personal. Cosecharás los frutos de tu independencia y originalidad.",
    },
    2: {
      1: "Período de sensibilización. Aprenderás la importancia de la cooperación y la diplomacia.",
      2: "Período de asociaciones significativas. Las relaciones serán tu mayor fuente de crecimiento.",
      3: "Período de armonía. Encontrarás la paz interior a través de las relaciones.",
    },
    3: {
      1: "Período de despertar creativo. Tu expresión artística comenzará a florecer.",
      2: "Período de producción creativa. Tu creatividad alcanzará su máxima expresión.",
      3: "Período de legado creativo. Tu arte y expresión dejarán una huella duradera.",
    },
    4: {
      1: "Período de construcción de bases. Aprenderás el valor del trabajo duro y la disciplina.",
      2: "Período de consolidación. Tu trabajo constante dará frutos tangibles.",
      3: "Período de estabilidad. Disfrutarás de las bases sólidas que has construido.",
    },
    5: {
      1: "Período de exploración y cambio. La aventura será tu maestra más importante.",
      2: "Período de libertad productiva. Tu versatilidad abrirá puertas inesperadas.",
      3: "Período de sabiduría aventurera. Las experiencias acumuladas te darán una perspectiva única.",
    },
    6: {
      1: "Período de aprendizaje sobre el amor y la responsabilidad familiar.",
      2: "Período de servicio y cuidado. Tu capacidad de nutrir alcanzará su plenitud.",
      3: "Período de armonía hogareña. Tu hogar será tu mayor fuente de satisfacción.",
    },
    7: {
      1: "Período de búsqueda interior. La espiritualidad comenzará a llamarte.",
      2: "Período de profundización espiritual. Tu sabiduría interior se expandirá.",
      3: "Período de iluminación. Alcanzarás comprensiones profundas sobre la vida.",
    },
    8: {
      1: "Período de desarrollo de poder personal y capacidad ejecutiva.",
      2: "Período de abundancia y logro material. Tu autoridad será reconocida.",
      3: "Período de legado de poder. Tu influencia dejará una marca duradera.",
    },
    9: {
      1: "Período de despertar humanitario. Aprenderás la importancia de la compasión.",
      2: "Período de servicio activo. Tu contribución al mundo será significativa.",
      3: "Período de trascendencia. Tu sabiduría y compasión serán tu legado.",
    },
  };

  const getDesc = (num: number, period: number) => {
    const reduced = reduceToSingleDigit(num, false);
    return cycleDescriptions[reduced]?.[period] || "Período de transformación y crecimiento personal.";
  };

  return [
    {
      number: cycle1,
      name: "Ciclo Formativo",
      ages: `Desde nacimiento hasta los ${firstEnd} años`,
      description: getDesc(cycle1, 1),
    },
    {
      number: cycle2,
      name: "Ciclo Productivo",
      ages: `De los ${firstEnd + 1} a los ${firstEnd + 27} años`,
      description: getDesc(cycle2, 2),
    },
    {
      number: cycle3,
      name: "Ciclo de Cosecha",
      ages: `Desde los ${firstEnd + 28} años en adelante`,
      description: getDesc(cycle3, 3),
    },
  ];
}

// ============================================================
// 10. DEUDAS KÁRMICAS
// ============================================================
export function detectKarmicDebts(fullName: string, birthDate: string): number[] {
  const debts: number[] = [];
  const karmicNumbers = [13, 14, 16, 19];

  // Verificar en el nombre
  const nameTotal = fullName
    .toLowerCase()
    .split('')
    .reduce((sum, char) => sum + letterValue(char), 0);

  // Verificar en la fecha
  const [year, month, day] = birthDate.split('-');
  const dayNum = parseInt(day, 10);

  // Verificar si el día de nacimiento es un número kármico
  if (karmicNumbers.includes(dayNum)) debts.push(dayNum);

  // Verificar si la suma total del nombre antes de reducir contiene un número kármico
  for (const kn of karmicNumbers) {
    if (nameTotal === kn) debts.push(kn);
  }

  // Verificar en el camino de vida antes de la última reducción
  const mSum = sumDigits(month);
  const dSum = sumDigits(day);
  const ySum = sumDigits(year);
  const total = reduceToSingleDigit(mSum, true) + reduceToSingleDigit(dSum, true) + reduceToSingleDigit(ySum, true);
  if (karmicNumbers.includes(total)) debts.push(total);

  return [...new Set(debts)];
}

// ============================================================
// 11. NÚMERO DE HORA DE NACIMIENTO
// ============================================================
export function calculateBirthHourNumber(birthTime: string): number {
  // birthTime formato: HH:MM
  const hour = parseInt(birthTime.split(':')[0], 10);
  return hour;
}

export function calculateBirthTimeVibration(birthTime: string): number {
  const [hours, minutes] = birthTime.split(':').map(Number);
  const total = hours + minutes;
  return reduceToSingleDigit(total, true);
}

// ============================================================
// 12. LETRAS DE TRÁNSITO (simplificado)
// ============================================================
export function calculatePersonalYear(birthDate: string, currentYear: number): number {
  const [, month, day] = birthDate.split('-');
  const m = sumDigits(month);
  const d = sumDigits(day);
  const y = sumDigits(String(currentYear));
  return reduceToSingleDigit(m + d + y, true);
}

export function calculatePersonalMonth(personalYear: number, currentMonth: number): number {
  return reduceToSingleDigit(personalYear + currentMonth, true);
}

export function calculatePersonalDay(personalMonth: number, currentDay: number): number {
  return reduceToSingleDigit(personalMonth + currentDay, true);
}

// ============================================================
// 13. NÚMERO DE BALANCE
// ============================================================
export function calculateBalance(fullName: string): number {
  const names = fullName.trim().split(/\s+/);
  const initials = names.map((name) => name[0]).join('');
  const total = initials
    .toLowerCase()
    .split('')
    .reduce((sum, char) => sum + letterValue(char), 0);
  return reduceToSingleDigit(total, true);
}

// ============================================================
// 14. PLANOS DE EXPRESIÓN
// ============================================================
export interface ExpressionPlanes {
  physical: number;
  emotional: number;
  mental: number;
  intuitive: number;
}

export function calculateExpressionPlanes(fullName: string): ExpressionPlanes {
  const physical = new Set(['d', 'e', 'm', 'w', '4', '5']);
  const emotional = new Set(['b', 'i', 'o', 'r', 's', 't', 'x', 'z', '2', '6']);
  const mental = new Set(['a', 'g', 'h', 'j', 'l', 'n', 'p', '1', '8']);
  const intuitive = new Set(['c', 'f', 'k', 'q', 'u', 'v', 'y', '3', '7', '9']);

  let pCount = 0, eCount = 0, mCount = 0, iCount = 0;

  fullName.toLowerCase().split('').forEach((char) => {
    if (physical.has(char)) pCount++;
    else if (emotional.has(char)) eCount++;
    else if (mental.has(char)) mCount++;
    else if (intuitive.has(char)) iCount++;
  });

  return {
    physical: pCount,
    emotional: eCount,
    mental: mCount,
    intuitive: iCount,
  };
}

// ============================================================
// 15. COMPATIBILIDAD
// ============================================================
export function getCompatibilityKey(num1: number, num2: number): string {
  // Reducir números maestros para compatibilidad
  const a = num1 > 9 ? reduceToSingleDigit(num1, false) : num1;
  const b = num2 > 9 ? reduceToSingleDigit(num2, false) : num2;
  const min = Math.min(a, b);
  const max = Math.max(a, b);
  return `${min}-${max}`;
}

// ============================================================
// 16. TABLA PITAGÓRICA DEL NOMBRE (para mostrar)
// ============================================================
export interface LetterBreakdown {
  letter: string;
  value: number;
  isVowel: boolean;
}

export function getNameBreakdown(fullName: string): LetterBreakdown[] {
  return fullName
    .toLowerCase()
    .split('')
    .filter((char) => pythagoreanTable[char] !== undefined)
    .map((char) => ({
      letter: char,
      value: letterValue(char),
      isVowel: vowels.has(char),
    }));
}

// ============================================================
// CÁLCULO COMPLETO
// ============================================================
export interface NumerologyProfile {
  fullName: string;
  birthDate: string;
  birthTime: string;
  lifePath: number;
  expression: number;
  soulUrge: number;
  personality: number;
  maturity: number;
  birthdayNumber: number;
  birthHour: number;
  birthTimeVibration: number;
  pinnacles: PinnacleResult[];
  challenges: ChallengeResult[];
  lifeCycles: LifeCycleResult[];
  karmicDebts: number[];
  personalYear: number;
  personalMonth: number;
  personalDay: number;
  balance: number;
  expressionPlanes: ExpressionPlanes;
  nameBreakdown: LetterBreakdown[];
}

export function calculateFullProfile(
  fullName: string,
  birthDate: string,
  birthTime: string
): NumerologyProfile {
  const now = new Date();
  const lifePath = calculateLifePath(birthDate);
  const expression = calculateExpression(fullName);
  const soulUrge = calculateSoulUrge(fullName);
  const personality = calculatePersonality(fullName);
  const maturity = calculateMaturity(lifePath, expression);
  const birthdayNumber = calculateBirthdayNumber(birthDate);
  const birthHour = calculateBirthHourNumber(birthTime);
  const birthTimeVibration = calculateBirthTimeVibration(birthTime);
  const pinnacles = calculatePinnacles(birthDate);
  const challenges = calculateChallenges(birthDate);
  const lifeCycles = calculateLifeCycles(birthDate);
  const karmicDebts = detectKarmicDebts(fullName, birthDate);
  const personalYear = calculatePersonalYear(birthDate, now.getFullYear());
  const personalMonth = calculatePersonalMonth(personalYear, now.getMonth() + 1);
  const personalDay = calculatePersonalDay(personalMonth, now.getDate());
  const balance = calculateBalance(fullName);
  const expressionPlanes = calculateExpressionPlanes(fullName);
  const nameBreakdown = getNameBreakdown(fullName);

  return {
    fullName,
    birthDate,
    birthTime,
    lifePath,
    expression,
    soulUrge,
    personality,
    maturity,
    birthdayNumber,
    birthHour,
    birthTimeVibration,
    pinnacles,
    challenges,
    lifeCycles,
    karmicDebts,
    personalYear,
    personalMonth,
    personalDay,
    balance,
    expressionPlanes,
    nameBreakdown,
  };
}

// Descripciones de Año Personal
export const personalYearMeanings: Record<number, { title: string; description: string }> = {
  1: { title: "Año de Nuevos Comienzos", description: "Este es un año para iniciar proyectos, plantar semillas y comenzar nuevos ciclos. La energía del universo te apoya para dar pasos audaces hacia tus sueños. Es momento de actuar con decisión y valentía." },
  2: { title: "Año de Paciencia y Cooperación", description: "Este año las cosas se mueven lentamente. Es tiempo de cultivar relaciones, ser paciente y prestar atención a los detalles. Las asociaciones y colaboraciones son favorecidas." },
  3: { title: "Año de Expresión Creativa", description: "La creatividad fluye este año. Es momento de expresarte, socializar y disfrutar de la vida. Tu comunicación será especialmente poderosa y las oportunidades sociales abundan." },
  4: { title: "Año de Trabajo y Construcción", description: "Este año requiere esfuerzo, disciplina y dedicación. Es tiempo de construir bases sólidas para el futuro. El trabajo duro será recompensado con estabilidad duradera." },
  5: { title: "Año de Cambios y Libertad", description: "Los cambios serán frecuentes y emocionantes este año. Es tiempo de aventurarte, explorar nuevas posibilidades y liberarte de lo que te limita. La adaptabilidad será tu mayor fortaleza." },
  6: { title: "Año de Amor y Responsabilidad", description: "Este año se centra en el hogar, la familia y las relaciones amorosas. Es tiempo de nutrir tus vínculos, embellecer tu entorno y asumir responsabilidades con gracia." },
  7: { title: "Año de Introspección y Espiritualidad", description: "Este año invita a la reflexión profunda y la búsqueda espiritual. Es tiempo de estudiar, meditar y conectar con tu mundo interior. La soledad será productiva y sanadora." },
  8: { title: "Año de Poder y Abundancia", description: "Las oportunidades financieras y de poder abundan este año. Es tiempo de tomar las riendas, negociar y manifestar abundancia. Tu capacidad ejecutiva estará en su apogeo." },
  9: { title: "Año de Cierre y Liberación", description: "Este año cierra un ciclo de 9 años. Es tiempo de soltar lo que ya no sirve, perdonar, completar proyectos y prepararte para un nuevo ciclo. La generosidad será tu guía." },
  11: { title: "Año Maestro de Iluminación", description: "Un año de despertar espiritual intenso. Tu intuición estará amplificada y recibirás inspiraciones poderosas. Es tiempo de confiar en tu guía interior y compartir tu luz." },
  22: { title: "Año Maestro de Manifestación", description: "Un año de potencial extraordinario para materializar grandes visiones. Tu capacidad de construir algo significativo está amplificada. Piensa en grande y actúa con determinación." },
};

// Descripciones del Número de Balance
export const balanceMeanings: Record<number, string> = {
  1: "En momentos de crisis, tu mejor estrategia es tomar la iniciativa y confiar en tu capacidad de liderazgo. Actúa con decisión y no esperes a que otros resuelvan tus problemas.",
  2: "En momentos de crisis, busca apoyo en personas de confianza. La cooperación y el diálogo serán tus mejores herramientas. No intentes resolver todo solo.",
  3: "En momentos de crisis, expresa tus emociones. Habla, escribe, crea arte. La comunicación es tu válvula de escape y tu herramienta de sanación más poderosa.",
  4: "En momentos de crisis, organízate. Haz listas, planifica y aborda los problemas de manera metódica. La estructura te dará la calma que necesitas.",
  5: "En momentos de crisis, busca un cambio de perspectiva. Viaja, conoce gente nueva, haz algo diferente. La novedad te ayudará a ver las soluciones con claridad.",
  6: "En momentos de crisis, refugiate en tu hogar y tu familia. El amor de tus seres queridos es tu mayor fuente de fortaleza. Cuida y déjate cuidar.",
  7: "En momentos de crisis, busca la soledad productiva. La meditación, la lectura y la introspección te darán las respuestas que necesitas. Confía en tu sabiduría interior.",
  8: "En momentos de crisis, toma el control. Tu capacidad ejecutiva te permite gestionar situaciones difíciles con eficiencia. No te dejes paralizar por el miedo.",
  9: "En momentos de crisis, amplía tu perspectiva. Mira el cuadro completo y recuerda que todo es temporal. Tu compasión y sabiduría te guiarán hacia la solución.",
};
