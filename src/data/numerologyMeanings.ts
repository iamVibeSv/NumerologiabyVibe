// ============================================================
// SIGNIFICADOS COMPLETOS DE NUMEROLOGÍA
// ============================================================

export interface NumerologyMeaning {
  number: number;
  title: string;
  keywords: string[];
  description: string;
  strengths: string[];
  challenges: string[];
  advice: string;
}

// ---- NÚMERO DE VIDA (Life Path) ----
export const lifePathMeanings: Record<number, NumerologyMeaning> = {
  1: {
    number: 1,
    title: "El Líder",
    keywords: ["Independencia", "Originalidad", "Ambición", "Determinación"],
    description:
      "Naciste para liderar. Tu camino de vida te impulsa a ser pionero, innovador y a forjar tu propio destino. Tienes una voluntad inquebrantable y la capacidad de iniciar proyectos desde cero. Eres una persona con gran confianza en sí misma, con una energía que inspira a otros a seguirte.",
    strengths: [
      "Liderazgo natural y carisma",
      "Creatividad e innovación",
      "Valentía para tomar decisiones",
      "Autosuficiencia y determinación",
    ],
    challenges: [
      "Tendencia al egoísmo o la arrogancia",
      "Dificultad para delegar tareas",
      "Impaciencia con los demás",
      "Miedo a pedir ayuda",
    ],
    advice:
      "Aprende a equilibrar tu independencia con la colaboración. Tu mayor poder está en inspirar a otros, no en controlarlos. La humildad será tu mejor aliada.",
  },
  2: {
    number: 2,
    title: "El Diplomático",
    keywords: ["Cooperación", "Sensibilidad", "Armonía", "Equilibrio"],
    description:
      "Tu misión de vida es ser el puente entre las personas. Posees una sensibilidad extraordinaria que te permite percibir las emociones y necesidades de los demás. Eres el mediador natural, el que trae paz donde hay conflicto. Tu fuerza reside en la unión y la colaboración.",
    strengths: [
      "Empatía y comprensión profunda",
      "Habilidad diplomática excepcional",
      "Paciencia y tacto",
      "Capacidad de trabajo en equipo",
    ],
    challenges: [
      "Excesiva dependencia emocional",
      "Dificultad para decir 'no'",
      "Tendencia a la indecisión",
      "Sensibilidad extrema a las críticas",
    ],
    advice:
      "No te pierdas en las necesidades de los demás. Tu sensibilidad es un don, pero necesitas establecer límites saludables. Confía en tu intuición, es más poderosa de lo que crees.",
  },
  3: {
    number: 3,
    title: "El Comunicador",
    keywords: ["Expresión", "Creatividad", "Alegría", "Sociabilidad"],
    description:
      "Viniste al mundo para expresarte y brillar. Tu energía es contagiosa, tu creatividad es ilimitada y tu capacidad de comunicación puede mover montañas. Eres el artista del zodíaco numerológico, capaz de transformar ideas en obras que inspiran y emocionan.",
    strengths: [
      "Talento artístico y creativo natural",
      "Comunicación carismática",
      "Optimismo y entusiasmo",
      "Capacidad de inspirar a otros",
    ],
    challenges: [
      "Dispersión de energía en muchos proyectos",
      "Superficialidad en las relaciones",
      "Tendencia al dramatismo",
      "Dificultad para enfocarse a largo plazo",
    ],
    advice:
      "Canaliza tu creatividad en proyectos concretos. Tu voz es tu herramienta más poderosa; úsala con responsabilidad. La disciplina no mata la creatividad, la potencia.",
  },
  4: {
    number: 4,
    title: "El Constructor",
    keywords: ["Estabilidad", "Disciplina", "Trabajo", "Orden"],
    description:
      "Eres el arquitecto de la realidad. Tu propósito es construir bases sólidas sobre las cuales otros puedan crecer. Tienes una ética de trabajo impresionante, una mente metódica y la capacidad de materializar sueños en estructuras tangibles. Eres la roca sobre la cual se edifica el futuro.",
    strengths: [
      "Disciplina y perseverancia excepcional",
      "Pensamiento lógico y organizado",
      "Confiabilidad absoluta",
      "Capacidad de planificación detallada",
    ],
    challenges: [
      "Rigidez y resistencia al cambio",
      "Tendencia al perfeccionismo extremo",
      "Dificultad para expresar emociones",
      "Exceso de trabajo (workaholic)",
    ],
    advice:
      "Aprende a ser flexible. La vida no siempre sigue un plan perfecto. Permítete momentos de espontaneidad y no olvides que las relaciones humanas no se construyen con planos arquitectónicos.",
  },
  5: {
    number: 5,
    title: "El Aventurero",
    keywords: ["Libertad", "Cambio", "Aventura", "Versatilidad"],
    description:
      "La vida te llama a explorar, experimentar y evolucionar. Eres el espíritu libre de la numerología, siempre en busca de nuevas experiencias y horizontes. Tu adaptabilidad es asombrosa y tu sed de conocimiento es insaciable. Donde otros ven caos, tú ves oportunidad.",
    strengths: [
      "Adaptabilidad extraordinaria",
      "Valentía para el cambio",
      "Curiosidad intelectual",
      "Magnetismo personal",
    ],
    challenges: [
      "Inquietud e inconstancia",
      "Tendencia a los excesos",
      "Dificultad para comprometerse",
      "Impaciencia con la rutina",
    ],
    advice:
      "La verdadera libertad incluye la responsabilidad. Aprende a distinguir entre la libertad genuina y la huida del compromiso. Tus experiencias tienen más valor cuando las compartes.",
  },
  6: {
    number: 6,
    title: "El Protector",
    keywords: ["Amor", "Responsabilidad", "Familia", "Servicio"],
    description:
      "Tu alma vibra con el amor incondicional. Naciste para nutrir, proteger y sanar. Eres el corazón de tu comunidad, el refugio seguro al que todos acuden. Tu sentido de la responsabilidad y tu compasión te convierten en un pilar fundamental para quienes te rodean.",
    strengths: [
      "Amor incondicional y generosidad",
      "Sentido innato de justicia",
      "Capacidad de crear hogares armoniosos",
      "Instinto protector y sanador",
    ],
    challenges: [
      "Tendencia al sacrificio excesivo",
      "Control disfrazado de cuidado",
      "Dificultad para cuidar de sí mismo",
      "Perfeccionismo en las relaciones",
    ],
    advice:
      "No puedes servir de una taza vacía. Amarte a ti mismo no es egoísmo, es necesidad. Aprende a soltar el control y confía en que los demás pueden cuidarse solos.",
  },
  7: {
    number: 7,
    title: "El Místico",
    keywords: ["Sabiduría", "Introspección", "Espiritualidad", "Análisis"],
    description:
      "Eres el buscador de verdades ocultas. Tu mente penetra más allá de la superficie y busca el significado profundo de la existencia. Tienes una conexión especial con lo espiritual y lo intelectual. Tu camino es el del conocimiento interior y la comprensión universal.",
    strengths: [
      "Intuición poderosa y profunda",
      "Mente analítica brillante",
      "Capacidad de investigación",
      "Conexión espiritual elevada",
    ],
    challenges: [
      "Tendencia al aislamiento",
      "Exceso de análisis (parálisis por análisis)",
      "Desconfianza hacia los demás",
      "Dificultad para expresar sentimientos",
    ],
    advice:
      "El conocimiento más profundo se encuentra en el corazón, no solo en la mente. Sal de tu torre de marfil de vez en cuando. La sabiduría compartida multiplica su poder.",
  },
  8: {
    number: 8,
    title: "El Poderoso",
    keywords: ["Poder", "Abundancia", "Autoridad", "Logro"],
    description:
      "Naciste para manifestar abundancia y éxito material y espiritual. Tienes una conexión especial con la energía del dinero y el poder. Tu capacidad ejecutiva es formidable y tu visión estratégica te permite ver oportunidades donde otros ven obstáculos. Eres el alquimista que transforma esfuerzo en oro.",
    strengths: [
      "Visión estratégica excepcional",
      "Capacidad ejecutiva y de gestión",
      "Determinación inquebrantable",
      "Magnetismo para atraer abundancia",
    ],
    challenges: [
      "Obsesión por el poder o el dinero",
      "Tendencia a la dominación",
      "Dificultad para mostrar vulnerabilidad",
      "Materialismo excesivo",
    ],
    advice:
      "El verdadero poder reside en el servicio a los demás. La abundancia que no se comparte se convierte en carga. Usa tu influencia para elevar a quienes te rodean.",
  },
  9: {
    number: 9,
    title: "El Humanitario",
    keywords: ["Compasión", "Sabiduría", "Humanidad", "Trascendencia"],
    description:
      "Eres el alma vieja de la numerología. Has venido a cerrar ciclos y a servir a la humanidad con tu sabiduría acumulada. Tu compasión no tiene fronteras y tu visión del mundo es universal. Eres el maestro que enseña con el ejemplo y cuya vida es un testimonio de amor desinteresado.",
    strengths: [
      "Compasión universal",
      "Sabiduría profunda y madura",
      "Capacidad de perdonar y soltar",
      "Visión global y altruista",
    ],
    challenges: [
      "Dificultad para soltar el pasado",
      "Tendencia al martirio",
      "Idealismo excesivo",
      "Frustración con la imperfección del mundo",
    ],
    advice:
      "No puedes salvar al mundo entero, pero puedes iluminar tu rincón. Aprende a recibir con la misma gracia con la que das. Tu mayor lección es aprender a soltar.",
  },
  11: {
    number: 11,
    title: "El Iluminado (Número Maestro)",
    keywords: ["Iluminación", "Inspiración", "Intuición", "Visión"],
    description:
      "Portas la energía del número maestro 11. Eres un canal entre lo divino y lo terrenal. Tu intuición es sobrenatural y tu capacidad de inspirar a otros es extraordinaria. Viniste a iluminar el camino de la humanidad con tu visión y tu sensibilidad elevada. Eres el mensajero espiritual.",
    strengths: [
      "Intuición casi psíquica",
      "Capacidad de inspiración masiva",
      "Sensibilidad espiritual elevada",
      "Visión profética y clarividente",
    ],
    challenges: [
      "Ansiedad y tensión nerviosa",
      "Sentirse abrumado por la sensibilidad",
      "Dificultad para aterrizar las visiones",
      "Tendencia a la autodestrucción",
    ],
    advice:
      "Tu misión es grande, pero no tienes que cargarla solo. Aprende técnicas de manejo del estrés y la ansiedad. Tu luz brilla más cuando estás en equilibrio.",
  },
  22: {
    number: 22,
    title: "El Maestro Constructor (Número Maestro)",
    keywords: ["Visión", "Manifestación", "Maestría", "Legado"],
    description:
      "Eres portador del número maestro más poderoso: el 22. Combinas la visión espiritual del 11 con la capacidad práctica del 4 para construir obras que trascienden generaciones. Tu potencial es literalmente ilimitado. Has venido a dejar un legado que transforme el mundo.",
    strengths: [
      "Capacidad de manifestar grandes visiones",
      "Combinación única de espiritualidad y pragmatismo",
      "Liderazgo transformacional",
      "Potencial para impactar a la humanidad",
    ],
    challenges: [
      "Presión abrumadora por el potencial",
      "Tendencia a la autosabotaje",
      "Dificultad para manejar tanta energía",
      "Frustración cuando la realidad no alcanza la visión",
    ],
    advice:
      "No dejes que el peso de tu potencial te paralice. Cada gran obra comienza con un pequeño paso. Confía en el proceso y permite que tu legado se construya ladrillo a ladrillo.",
  },
  33: {
    number: 33,
    title: "El Maestro Sanador (Número Maestro)",
    keywords: ["Sanación", "Amor Universal", "Servicio", "Iluminación"],
    description:
      "El 33 es el más elevado de los números maestros. Eres un maestro espiritual encarnado, cuya misión es elevar la consciencia de la humanidad a través del amor puro y la compasión infinita. Tu presencia sana, tu palabra transforma y tu vida es un ejemplo de devoción al servicio.",
    strengths: [
      "Amor incondicional extraordinario",
      "Capacidad de sanación espiritual",
      "Sabiduría espiritual profunda",
      "Influencia transformadora en la humanidad",
    ],
    challenges: [
      "Carga emocional inmensa",
      "Sacrificio excesivo por los demás",
      "Dificultad para vivir en el mundo material",
      "Sensación de aislamiento espiritual",
    ],
    advice:
      "Eres raro y especial. No todos comprenderán tu camino. Busca comunidad espiritual que te sostenga. Tu misión de sanación comienza contigo mismo.",
  },
};

// ---- NÚMERO DE EXPRESIÓN / DESTINO ----
export const expressionMeanings: Record<number, NumerologyMeaning> = {
  1: {
    number: 1,
    title: "Expresión del Pionero",
    keywords: ["Liderazgo", "Innovación", "Iniciativa", "Independencia"],
    description:
      "Tu nombre revela que naciste con la energía del pionero. Tu destino es liderar e innovar. Tu personalidad irradia confianza y originalidad. Las personas te perciben como alguien decidido y capaz.",
    strengths: ["Iniciativa natural", "Originalidad en ideas", "Determinación fuerte", "Espíritu emprendedor"],
    challenges: ["Terquedad", "Impaciencia", "Autoritarismo", "Aislamiento por exceso de independencia"],
    advice: "Usa tu energía de liderazgo para abrir caminos, no para imponer. Tu destino se cumple cuando inspiras desde la autenticidad.",
  },
  2: {
    number: 2,
    title: "Expresión del Mediador",
    keywords: ["Diplomacia", "Colaboración", "Intuición", "Paz"],
    description:
      "Tu nombre vibra con la energía de la cooperación y la armonía. Tu destino es unir personas y crear puentes de entendimiento. Tienes un don natural para percibir sutilezas que otros ignoran.",
    strengths: ["Tacto y diplomacia", "Sensibilidad emocional", "Cooperación efectiva", "Percepción aguda"],
    challenges: ["Pasividad excesiva", "Dependencia emocional", "Indecisión crónica", "Evitar confrontaciones necesarias"],
    advice: "Tu fuerza está en la gentileza, pero no confundas amabilidad con debilidad. Puedes ser asertivo sin dejar de ser diplomático.",
  },
  3: {
    number: 3,
    title: "Expresión del Artista",
    keywords: ["Creatividad", "Expresión", "Alegría", "Comunicación"],
    description:
      "Tu nombre canta con creatividad. Tu destino es expresar belleza, alegría y verdad a través de cualquier forma artística. Tu palabra tiene poder transformador y tu presencia ilumina cualquier espacio.",
    strengths: ["Talento artístico", "Elocuencia natural", "Carisma social", "Imaginación vibrante"],
    challenges: ["Dispersión creativa", "Superficialidad", "Necesidad constante de atención", "Exageración"],
    advice: "Enfoca tu creatividad. Un río canalizado genera más energía que uno disperso. Tu arte tiene el poder de sanar.",
  },
  4: {
    number: 4,
    title: "Expresión del Arquitecto",
    keywords: ["Estructura", "Confiabilidad", "Método", "Construcción"],
    description:
      "Tu nombre vibra con solidez y confiabilidad. Tu destino es crear estructuras duraderas. Tienes la capacidad de tomar ideas abstractas y convertirlas en realidades tangibles y funcionales.",
    strengths: ["Organización impecable", "Ética de trabajo sólida", "Lealtad inquebrantable", "Atención al detalle"],
    challenges: ["Inflexibilidad", "Exceso de trabajo", "Falta de espontaneidad", "Resistencia al cambio"],
    advice: "Las mejores estructuras tienen flexibilidad incorporada. Permite que la vida te sorprenda de vez en cuando.",
  },
  5: {
    number: 5,
    title: "Expresión del Explorador",
    keywords: ["Versatilidad", "Libertad", "Dinamismo", "Experiencia"],
    description:
      "Tu nombre pulsa con energía de movimiento y cambio. Tu destino es explorar todas las facetas de la vida. Eres el comunicador versátil que conecta mundos diferentes con facilidad.",
    strengths: ["Adaptabilidad", "Versatilidad", "Encanto natural", "Mente rápida"],
    challenges: ["Inconsistencia", "Tendencia a los excesos", "Compromiso difícil", "Nerviosismo"],
    advice: "La verdadera aventura es encontrar profundidad en cada experiencia, no solo acumular experiencias superficiales.",
  },
  6: {
    number: 6,
    title: "Expresión del Cuidador",
    keywords: ["Responsabilidad", "Armonía", "Hogar", "Servicio"],
    description:
      "Tu nombre emana amor y protección. Tu destino es crear belleza, armonía y cuidar a quienes amas. Tienes un sentido estético refinado y un corazón generoso que atrae a quienes necesitan apoyo.",
    strengths: ["Generosidad infinita", "Sentido estético", "Responsabilidad", "Capacidad de nutrir"],
    challenges: ["Sobreprotección", "Sacrificio excesivo", "Tendencia a controlar", "Autoexigencia"],
    advice: "El amor más sabio es aquel que permite crecer. Cuídate con la misma devoción que cuidas a los demás.",
  },
  7: {
    number: 7,
    title: "Expresión del Sabio",
    keywords: ["Análisis", "Espiritualidad", "Perfección", "Misterio"],
    description:
      "Tu nombre vibra con búsqueda de verdad. Tu destino es investigar, analizar y descubrir los misterios de la vida. Posees una mente brillante y una conexión especial con lo invisible.",
    strengths: ["Mente analítica", "Intuición profunda", "Búsqueda espiritual", "Perfeccionismo positivo"],
    challenges: ["Aislamiento social", "Escepticismo excesivo", "Frialdad emocional", "Secretismo"],
    advice: "La sabiduría que no se comparte se marchita. Abre tu corazón tanto como abres tu mente.",
  },
  8: {
    number: 8,
    title: "Expresión del Ejecutivo",
    keywords: ["Poder", "Logro", "Abundancia", "Autoridad"],
    description:
      "Tu nombre resuena con poder y autoridad. Tu destino es alcanzar el éxito material y espiritual en gran escala. Tienes una capacidad innata para los negocios y la gestión de recursos.",
    strengths: ["Visión empresarial", "Capacidad de gestión", "Determinación", "Pragmatismo"],
    challenges: ["Materialismo", "Dominación", "Exceso de ambición", "Descuido de relaciones personales"],
    advice: "El verdadero éxito incluye relaciones profundas y satisfacción interior. El poder es una herramienta, no un fin.",
  },
  9: {
    number: 9,
    title: "Expresión del Filántropo",
    keywords: ["Humanismo", "Compasión", "Universalidad", "Trascendencia"],
    description:
      "Tu nombre vibra con amor universal. Tu destino es servir a la humanidad y dejar un legado de compasión. Eres un alma vieja con sabiduría acumulada de muchas experiencias.",
    strengths: ["Compasión genuina", "Talento artístico", "Visión universal", "Generosidad"],
    challenges: ["Idealismo excesivo", "Dificultad para soltar", "Tendencia al martirio", "Frustración con la humanidad"],
    advice: "No necesitas salvar el mundo entero. Tu impacto comienza en tu círculo cercano y se expande naturalmente.",
  },
  11: {
    number: 11,
    title: "Expresión del Visionario (Maestro)",
    keywords: ["Iluminación", "Inspiración", "Canalización", "Visión"],
    description: "Tu nombre porta la vibración maestra del 11. Tu destino es ser un canal de inspiración divina. Tu sensibilidad elevada te permite percibir realidades que otros no pueden ver.",
    strengths: ["Inspiración elevada", "Intuición sobrenatural", "Capacidad de liderazgo espiritual", "Carisma magnético"],
    challenges: ["Tensión nerviosa extrema", "Hipersensibilidad", "Dificultad para aterrizar", "Autodestructividad"],
    advice: "Mantén los pies en la tierra mientras tu espíritu vuela. La meditación y el autocuidado son tu ancla.",
  },
  22: {
    number: 22,
    title: "Expresión del Gran Constructor (Maestro)",
    keywords: ["Manifestación", "Legado", "Poder creativo", "Impacto global"],
    description: "Tu nombre vibra con el poder del 22 maestro. Tu destino es construir obras que trasciendan tu vida. Tienes la rara combinación de visión espiritual y capacidad práctica.",
    strengths: ["Manifestación poderosa", "Visión a gran escala", "Pragmatismo espiritual", "Capacidad transformadora"],
    challenges: ["Presión del potencial", "Frustración por ideales elevados", "Agotamiento", "Perfeccionismo extremo"],
    advice: "Cada templo se construye piedra a piedra. No dejes que la magnitud de tu visión te impida dar el primer paso.",
  },
  33: {
    number: 33,
    title: "Expresión del Maestro Espiritual",
    keywords: ["Amor supremo", "Sanación", "Enseñanza", "Devoción"],
    description: "Tu nombre porta la vibración más elevada. Tu destino es ser un maestro de amor y compasión. Tu presencia tiene el poder de elevar la consciencia de quienes te rodean.",
    strengths: ["Amor trascendente", "Capacidad de sanación", "Sabiduría espiritual", "Influencia positiva"],
    challenges: ["Carga emocional inmensa", "Sacrificio total", "Incomprensión del mundo", "Agotamiento espiritual"],
    advice: "Antes de sanar al mundo, sánate a ti mismo. Tu luz brilla más cuando proviene de un centro equilibrado.",
  },
};

// ---- NÚMERO DEL ALMA (Deseo del Corazón) ----
export const soulUrgeMeanings: Record<number, NumerologyMeaning> = {
  1: { number: 1, title: "Alma del Líder", keywords: ["Independencia", "Logro", "Originalidad"], description: "En lo más profundo, tu alma anhela destacar y ser reconocida por su originalidad. Deseas ser el primero, el mejor, el pionero. Tu motivación interna es la autonomía y la capacidad de forjar tu propio camino sin depender de nadie.", strengths: ["Motivación interna fuerte", "Deseo de excelencia", "Espíritu independiente"], challenges: ["Soledad autoimpuesta", "Competitividad excesiva", "Necesidad de validación"], advice: "Tu alma busca brillar con luz propia. Permítete ese brillo sin apagar la luz de los demás." },
  2: { number: 2, title: "Alma del Amante", keywords: ["Amor", "Compañía", "Armonía"], description: "Tu alma anhela profundamente el amor y la conexión. Deseas paz, armonía y relaciones significativas. Tu mayor felicidad se encuentra en la compañía de seres queridos y en crear ambientes de tranquilidad.", strengths: ["Capacidad de amor profundo", "Búsqueda de armonía", "Sensibilidad emocional"], challenges: ["Dependencia emocional", "Miedo a la soledad", "Sacrificio por amor"], advice: "El amor que buscas afuera primero debe nacer dentro de ti. La paz interior es la base de todas las relaciones armoniosas." },
  3: { number: 3, title: "Alma Creativa", keywords: ["Expresión", "Alegría", "Belleza"], description: "Tu alma está hambrienta de expresión creativa y alegría. Deseas comunicar belleza al mundo y vivir una vida llena de color, música y arte. La inspiración es el oxígeno de tu alma.", strengths: ["Creatividad inagotable", "Alegría contagiosa", "Visión artística"], challenges: ["Frivolidad", "Miedo al juicio", "Bloqueo creativo"], advice: "Nunca dejes de crear. Tu alma se marchita sin expresión artística. Encuentra formas de crear cada día, sin importar cuán pequeñas sean." },
  4: { number: 4, title: "Alma del Estable", keywords: ["Seguridad", "Orden", "Fundamento"], description: "Tu alma busca estabilidad y seguridad. Deseas un mundo ordenado donde todo tenga su lugar. La predictibilidad te da paz y la estructura te hace sentir protegido.", strengths: ["Necesidad de bases sólidas", "Valor por la tradición", "Lealtad profunda"], challenges: ["Rigidez emocional", "Miedo al caos", "Resistencia al cambio"], advice: "La seguridad más profunda no viene de las circunstancias externas, sino de la confianza interior. Aprende a encontrar estabilidad en el flujo de la vida." },
  5: { number: 5, title: "Alma Libre", keywords: ["Libertad", "Aventura", "Experiencia"], description: "Tu alma clama por libertad total. Deseas experimentar todo lo que la vida tiene para ofrecer. La rutina te asfixia y la aventura te da vida. Tu espíritu es el del nómada eterno.", strengths: ["Sed de vida", "Valentía", "Apertura mental"], challenges: ["Inquietud constante", "Miedo al compromiso", "Insatisfacción crónica"], advice: "La libertad más grande es la libertad interior. Puedes ser libre incluso en medio de compromisos cuando tu espíritu permanece abierto." },
  6: { number: 6, title: "Alma Amorosa", keywords: ["Familia", "Hogar", "Belleza", "Cuidado"], description: "Tu alma vibra con amor puro y deseo de cuidar. Anhelas un hogar lleno de amor, belleza y armonía. Tu mayor satisfacción viene de saber que tus seres queridos están felices y protegidos.", strengths: ["Amor incondicional", "Sentido de belleza", "Devoción familiar"], challenges: ["Sobreprotección", "Sacrificio total", "Necesidad de ser necesitado"], advice: "Ama sin condiciones pero también sin perderte. Tu hogar interior es el primer espacio que debes embellecer." },
  7: { number: 7, title: "Alma Buscadora", keywords: ["Verdad", "Conocimiento", "Misterio"], description: "Tu alma busca la verdad última. Deseas comprender los misterios de la existencia y conectar con algo más grande que tú. La superficialidad te agota; necesitas profundidad en todo.", strengths: ["Búsqueda espiritual genuina", "Profundidad mental", "Intuición aguda"], challenges: ["Aislamiento espiritual", "Escepticismo", "Desconexión emocional"], advice: "La verdad que buscas está tanto en los libros como en el latido de tu corazón. No olvides vivir mientras buscas el sentido de la vida." },
  8: { number: 8, title: "Alma Poderosa", keywords: ["Éxito", "Reconocimiento", "Abundancia"], description: "Tu alma desea poder, reconocimiento y abundancia material. Quieres dejar una marca en el mundo y ser reconocido por tus logros. La excelencia es tu estándar y el éxito tu motivación.", strengths: ["Ambición noble", "Deseo de excelencia", "Capacidad de manifestación"], challenges: ["Obsesión con el estatus", "Materialismo", "Miedo al fracaso"], advice: "El poder más grande es el que se usa para elevar a otros. La abundancia verdadera incluye riqueza emocional y espiritual." },
  9: { number: 9, title: "Alma Universal", keywords: ["Servicio", "Compasión", "Humanidad"], description: "Tu alma vibra con amor universal. Deseas hacer del mundo un lugar mejor y servir a la humanidad. La injusticia te duele profundamente y la compasión es tu motor principal.", strengths: ["Altruismo genuino", "Compasión universal", "Visión de servicio"], challenges: ["Desgaste emocional", "Idealismo", "Dificultad para recibir"], advice: "Recibi es parte de dar. No puedes sostener al mundo si tú mismo te estás cayendo. El servicio más poderoso nace del equilibrio interior." },
  11: { number: 11, title: "Alma Iluminada", keywords: ["Inspiración divina", "Misión espiritual", "Intuición"], description: "Tu alma porta una misión espiritual elevada. Deseas ser un canal de luz divina y transformar la consciencia humana. Tu sensibilidad es tu mayor don y tu mayor reto.", strengths: ["Conexión divina", "Capacidad inspiradora", "Sensibilidad elevada"], challenges: ["Tensión espiritual", "Ansiedad existencial", "Hipersensibilidad"], advice: "Tu misión se cumple cuando vives desde el corazón, no desde el miedo. La iluminación es un viaje, no un destino." },
  22: { number: 22, title: "Alma del Gran Arquitecto", keywords: ["Visión global", "Construcción trascendente", "Legado"], description: "Tu alma desea construir algo que trascienda tu existencia individual. Anhelas dejar un legado tangible que beneficie a generaciones futuras.", strengths: ["Visión a largo plazo", "Capacidad de manifestar lo imposible", "Combinación de espíritu y materia"], challenges: ["Presión del propósito", "Frustración por la lentitud del progreso", "Agotamiento"], advice: "Roma no se construyó en un día. Tu legado se construye paso a paso, decisión a decisión." },
  33: { number: 33, title: "Alma del Sanador Divino", keywords: ["Amor cósmico", "Sanación universal", "Compasión infinita"], description: "Tu alma porta la vibración más alta del amor universal. Deseas sanar el sufrimiento del mundo con tu presencia y tu amor.", strengths: ["Amor sin límites", "Capacidad de sanación", "Compasión infinita"], challenges: ["Carga kármica pesada", "Sensación de ser incomprendido", "Sacrificio total"], advice: "Sana tus propias heridas para poder sanar las del mundo. Tu compasión es infinita, pero tu cuerpo es finito." },
};

// ---- NÚMERO DE PERSONALIDAD ----
export const personalityMeanings: Record<number, NumerologyMeaning> = {
  1: { number: 1, title: "Personalidad del Líder", keywords: ["Fuerte", "Decidido", "Original"], description: "Los demás te perciben como una persona fuerte, decidida e independiente. Tu presencia irradia autoridad natural y confianza. La gente te ve como alguien capaz de tomar el control de cualquier situación.", strengths: ["Presencia imponente", "Imagen de confianza", "Apariencia de control"], challenges: ["Parecer intimidante", "Parecer distante", "Proyectar frialdad"], advice: "Tu presencia es poderosa. Suavízala con calidez para que las personas se acerquen sin miedo." },
  2: { number: 2, title: "Personalidad del Gentil", keywords: ["Amable", "Accesible", "Refinado"], description: "Los demás te perciben como una persona amable, gentil y accesible. Tu presencia genera confianza y comodidad. Las personas se sienten seguras a tu lado.", strengths: ["Accesibilidad", "Calidez natural", "Presencia reconfortante"], challenges: ["Parecer débil", "Ser subestimado", "Parecer sumiso"], advice: "Tu gentileza es tu fuerza. No permitas que otros la confundan con debilidad." },
  3: { number: 3, title: "Personalidad del Encantador", keywords: ["Carismático", "Alegre", "Magnético"], description: "Los demás te perciben como alguien encantador, alegre y lleno de vida. Tu carisma es natural y tu presencia ilumina cualquier espacio. Eres el alma de la fiesta.", strengths: ["Carisma natural", "Alegría contagiosa", "Magnetismo social"], challenges: ["Parecer superficial", "Ser visto como poco serio", "Generar envidia"], advice: "Tu encanto es un regalo. Úsalo para conectar genuinamente, no solo para entretener." },
  4: { number: 4, title: "Personalidad del Confiable", keywords: ["Sólido", "Responsable", "Práctico"], description: "Los demás te perciben como alguien extremadamente confiable y responsable. Tu imagen es la de una persona seria, trabajadora y de fiar. Eres la roca a la que todos acuden.", strengths: ["Imagen de confiabilidad", "Apariencia de solidez", "Presencia estabilizadora"], challenges: ["Parecer aburrido", "Ser visto como inflexible", "Proyectar rigidez"], advice: "Tu confiabilidad es invaluable. Añade un toque de espontaneidad para mostrar tu lado más humano." },
  5: { number: 5, title: "Personalidad del Dinámico", keywords: ["Energético", "Atractivo", "Vivaz"], description: "Los demás te perciben como alguien dinámico, atractivo y lleno de energía. Tu presencia es electrizante y tu estilo de vida parece emocionante y aventurero.", strengths: ["Energía atractiva", "Imagen de libertad", "Apariencia juvenil"], challenges: ["Parecer irresponsable", "Ser visto como inestable", "Proyectar superficialidad"], advice: "Tu energía dinámica atrae, pero la profundidad retiene. Muestra tu lado serio cuando sea necesario." },
  6: { number: 6, title: "Personalidad del Protector", keywords: ["Cálido", "Responsable", "Elegante"], description: "Los demás te perciben como alguien cálido, responsable y con buen gusto. Tu presencia genera sensación de hogar y seguridad. Te ven como el padre/madre del grupo.", strengths: ["Calidez genuina", "Elegancia natural", "Imagen protectora"], challenges: ["Parecer sobreprotector", "Ser visto como controlador", "Atraer personas dependientes"], advice: "Tu calidez es magnética. Asegúrate de que tu protección no se convierta en control." },
  7: { number: 7, title: "Personalidad del Misterioso", keywords: ["Enigmático", "Intelectual", "Reservado"], description: "Los demás te perciben como alguien misterioso, intelectual y profundo. Tu aura enigmática genera curiosidad e intriga. Pareces saber más de lo que dices.", strengths: ["Aura de misterio", "Imagen de inteligencia", "Presencia profunda"], challenges: ["Parecer frío", "Ser visto como arrogante", "Generar desconfianza por secretismo"], advice: "Tu misterio atrae, pero la conexión humana requiere cierta apertura. Déjate conocer por quienes merecen tu confianza." },
  8: { number: 8, title: "Personalidad del Poderoso", keywords: ["Exitoso", "Autoritario", "Elegante"], description: "Los demás te perciben como alguien poderoso, exitoso y con autoridad natural. Tu presencia impone respeto y tu imagen proyecta éxito y competencia.", strengths: ["Imagen de éxito", "Presencia de autoridad", "Apariencia de competencia"], challenges: ["Parecer intimidante", "Ser visto como materialista", "Generar miedo más que respeto"], advice: "Tu poder es evidente. Suavízalo con humildad y accesibilidad para generar admiración genuina." },
  9: { number: 9, title: "Personalidad del Sabio", keywords: ["Compasivo", "Refinado", "Universal"], description: "Los demás te perciben como alguien sabio, compasivo y refinado. Tu presencia tiene un aire de madurez y universalidad que trasciende lo cotidiano.", strengths: ["Imagen de sabiduría", "Presencia compasiva", "Aura de madurez"], challenges: ["Parecer distante", "Ser visto como inalcanzable", "Generar expectativas elevadas"], advice: "Tu sabiduría inspira. Mantente accesible y humano para que tu influencia tenga el mayor impacto." },
  11: { number: 11, title: "Personalidad del Iluminado", keywords: ["Inspirador", "Magnético", "Especial"], description: "Los demás sienten algo especial en tu presencia. Proyectas una energía magnética e inspiradora que es difícil de explicar pero imposible de ignorar.", strengths: ["Magnetismo inexplicable", "Aura inspiradora", "Presencia especial"], challenges: ["Generar expectativas desmedidas", "Atraer dependencia", "Parecer fuera de este mundo"], advice: "Tu presencia es un regalo. Mantén los pies en la tierra para que tu luz sea accesible a todos." },
  22: { number: 22, title: "Personalidad del Visionario", keywords: ["Poderoso", "Visionario", "Competente"], description: "Los demás te perciben como alguien extraordinariamente capaz y visionario. Tu presencia sugiere que eres capaz de lograr cosas que otros ni siquiera sueñan.", strengths: ["Imagen de gran capacidad", "Presencia visionaria", "Aura de poder constructivo"], challenges: ["Presión por expectativas", "Parecer inalcanzable", "Generar intimidación"], advice: "Tu presencia visionaria inspira grandes esperanzas. Sé humano y accesible para mantener la conexión." },
  33: { number: 33, title: "Personalidad del Maestro", keywords: ["Sagrado", "Amoroso", "Trascendente"], description: "Los demás perciben en ti algo sagrado y trascendente. Tu presencia tiene un efecto sanador que va más allá de las palabras.", strengths: ["Presencia sanadora", "Aura de amor puro", "Imagen trascendente"], challenges: ["Ser puesto en un pedestal", "Carga de expectativas espirituales", "Aislamiento"], advice: "Tu luz es extraordinaria. No dejes que te coloquen en un pedestal que te aleje de la humanidad." },
};

// ---- NÚMEROS DE DESAFÍO Y PINNACLES ----
export const challengeMeanings: Record<number, string> = {
  0: "Tu desafío es la libertad total. No tienes un desafío específico, lo que significa que puedes elegir en qué enfocarte. Esto puede ser tanto una bendición como una maldición, ya que la falta de dirección clara requiere mayor autodisciplina.",
  1: "Tu desafío es desarrollar independencia y confianza en ti mismo. Debes aprender a defender tus ideas sin agredir y a liderar sin dominar. Superar la inseguridad y atreverte a ser original.",
  2: "Tu desafío es encontrar el equilibrio entre dar y recibir. Debes aprender a establecer límites saludables, a no sacrificarte excesivamente y a valorar tu propia opinión tanto como la de los demás.",
  3: "Tu desafío es canalizar tu creatividad de manera productiva. Debes aprender a expresarte sin miedo al juicio, a no dispersarte y a encontrar profundidad en tu comunicación.",
  4: "Tu desafío es encontrar orden sin rigidez. Debes aprender a construir bases sólidas sin convertirte en esclavo de la estructura. La flexibilidad dentro del orden es tu lección.",
  5: "Tu desafío es encontrar libertad con responsabilidad. Debes aprender a comprometerte sin sentirte atrapado y a encontrar aventura en la profundidad, no solo en la novedad.",
  6: "Tu desafío es amar sin controlar. Debes aprender a cuidar sin sobreproteger, a ser responsable sin cargar con todo, y a encontrar armonía sin sacrificio excesivo.",
  7: "Tu desafío es conectar mente y corazón. Debes aprender a confiar en los demás, a abrirte emocionalmente y a encontrar la espiritualidad sin aislarte del mundo.",
  8: "Tu desafío es usar el poder con sabiduría. Debes aprender que la verdadera abundancia no es solo material, que la autoridad se gana con servicio y que el éxito incluye las relaciones.",
  9: "Tu desafío es soltar el pasado y perdonar. Debes aprender a dejar ir lo que ya no sirve, a dar sin esperar reciprocidad y a encontrar paz con las imperfecciones del mundo.",
};

export const pinnacleMeanings: Record<number, string> = {
  1: "Este período te traerá oportunidades de liderazgo e independencia. Es tiempo de confiar en ti mismo, tomar la iniciativa y desarrollar tu identidad única. Los nuevos comienzos serán frecuentes.",
  2: "Este período favorece las asociaciones, las relaciones y la cooperación. Es tiempo de aprender paciencia, diplomacia y de desarrollar tu sensibilidad emocional. Las relaciones serán tu mayor maestro.",
  3: "Este período potencia tu creatividad y expresión personal. Es tiempo de explorar tus talentos artísticos, comunicarte con más libertad y disfrutar de la vida social. La alegría será tu guía.",
  4: "Este período demanda trabajo duro, disciplina y construcción de bases sólidas. Es tiempo de organizar tu vida, establecer cimientos y desarrollar paciencia. El esfuerzo constante dará frutos.",
  5: "Este período trae cambios, aventura y nuevas experiencias. Es tiempo de adaptarte, explorar y abrirte a lo inesperado. La libertad y la versatilidad serán tus aliadas.",
  6: "Este período se centra en el hogar, la familia y las responsabilidades. Es tiempo de nutrir tus relaciones, crear belleza en tu entorno y servir a quienes amas. El amor será tu propósito.",
  7: "Este período invita a la introspección, el estudio y la búsqueda espiritual. Es tiempo de retirarte un poco del mundo exterior y explorar tu mundo interior. La sabiduría llegará en el silencio.",
  8: "Este período trae oportunidades de éxito material y reconocimiento. Es tiempo de demostrar tu capacidad ejecutiva, gestionar recursos y alcanzar metas ambiciosas. La abundancia te espera.",
  9: "Este período cierra ciclos importantes. Es tiempo de soltar, perdonar y servir a la humanidad. Tu compasión será puesta a prueba y tu capacidad de trascendencia será desarrollada.",
  11: "Este período porta la vibración maestra de la iluminación. Es tiempo de desarrollar tu intuición, inspirar a otros y conectar con tu propósito espiritual. Serás un canal de luz.",
  22: "Este período porta la vibración maestra del gran constructor. Es tiempo de manifestar grandes visiones en la realidad. Tu capacidad de impactar al mundo será amplificada.",
  33: "Este período porta la vibración maestra más elevada. Es tiempo de sanación, amor universal y servicio desinteresado. Serás un instrumento de transformación espiritual.",
};

// ---- NÚMERO DE MADUREZ ----
export const maturityMeanings: Record<number, string> = {
  1: "En tu madurez, te convertirás en un líder reconocido. La segunda mitad de tu vida estará marcada por la independencia y el reconocimiento personal. Encontrarás tu verdadera voz y la usarás con autoridad.",
  2: "En tu madurez, encontrarás la paz y la armonía que siempre buscaste. Las relaciones se profundizarán y tu capacidad diplomática alcanzará su máximo potencial. La colaboración traerá tus mayores logros.",
  3: "En tu madurez, tu creatividad florecerá plenamente. La expresión artística será tu mayor fuente de satisfacción. Tu comunicación se volverá más refinada y tu influencia social crecerá.",
  4: "En tu madurez, cosecharás los frutos de tu trabajo constante. La estabilidad financiera y emocional será tu recompensa. Tu legado estará en las estructuras duraderas que has construido.",
  5: "En tu madurez, encontrarás la libertad que siempre deseaste. Los viajes, las experiencias y la versatilidad marcarán esta etapa. Tu adaptabilidad será tu mayor activo.",
  6: "En tu madurez, tu hogar y familia serán tu mayor tesoro. Encontrarás profunda satisfacción en el cuidado de los demás. La belleza y la armonía gobernarán tu vida.",
  7: "En tu madurez, alcanzarás una sabiduría profunda. La búsqueda espiritual dará sus frutos y encontrarás las respuestas que siempre buscaste. La paz interior será tu mayor logro.",
  8: "En tu madurez, alcanzarás el éxito y la abundancia que siempre buscaste. Tu capacidad ejecutiva estará en su apogeo y tu influencia será considerable. Serás reconocido por tus logros.",
  9: "En tu madurez, tu compasión será tu legado. Encontrarás satisfacción profunda en el servicio a los demás. Tu sabiduría acumulada iluminará a quienes te rodean.",
  11: "En tu madurez, tu misión espiritual se clarificará. Serás un faro de inspiración y tu intuición alcanzará niveles extraordinarios. Tu impacto espiritual será significativo.",
  22: "En tu madurez, tus grandes visiones se materializarán. El legado que construyas trascenderá tu vida. Tu impacto en el mundo será tangible e innegable.",
  33: "En tu madurez, te convertirás en un maestro espiritual reconocido. Tu capacidad de sanación y tu amor universal dejarán una huella profunda en quienes te rodean.",
};

// ---- NÚMERO DE DÍA DE NACIMIENTO ----
export const birthdayMeanings: Record<number, string> = {
  1: "Naciste un día 1: Eres original, independiente y pionero. Tienes una voluntad de hierro y la capacidad de iniciar proyectos desde cero.",
  2: "Naciste un día 2: Eres diplomático, sensible y cooperativo. Tu fuerza reside en las alianzas y tu intuición es tu brújula.",
  3: "Naciste un día 3: Eres creativo, expresivo y social. Tu comunicación es tu superpoder y tu alegría contagia a todos.",
  4: "Naciste un día 4: Eres trabajador, disciplinado y confiable. Tu ética de trabajo es excepcional y tus bases son sólidas.",
  5: "Naciste un día 5: Eres aventurero, versátil y dinámico. La vida para ti es una experiencia constante de aprendizaje.",
  6: "Naciste un día 6: Eres amoroso, responsable y protector. Tu hogar es tu santuario y tu familia es tu prioridad.",
  7: "Naciste un día 7: Eres analítico, espiritual e intuitivo. Tu mente busca la verdad y tu alma busca lo trascendente.",
  8: "Naciste un día 8: Eres ambicioso, poderoso y eficiente. Tienes una conexión natural con la abundancia y el éxito.",
  9: "Naciste un día 9: Eres compasivo, sabio y humanitario. Tu visión es universal y tu corazón no tiene fronteras.",
  10: "Naciste un día 10: Combinas la independencia del 1 con el potencial infinito del 0. Eres un líder con visión ilimitada.",
  11: "Naciste un día 11: Portas la vibración maestra de la iluminación. Tu intuición es sobrenatural y tu sensibilidad, extraordinaria.",
  12: "Naciste un día 12: Combinas creatividad (3) con pragmatismo. Eres expresivo pero también práctico y organizado.",
  13: "Naciste un día 13: Eres un constructor con creatividad. Transformas ideas en realidades tangibles con disciplina y originalidad.",
  14: "Naciste un día 14: Combinas aventura (5) con estructura. Eres versátil pero con los pies en la tierra.",
  15: "Naciste un día 15: Eres magnético, creativo y amoroso. Tu carisma natural atrae abundancia y relaciones significativas.",
  16: "Naciste un día 16: Portas una vibración espiritual profunda. Tu camino incluye transformaciones internas que te llevan a la sabiduría.",
  17: "Naciste un día 17: Combinas análisis con ambición. Eres un estratega nato con intuición poderosa para los negocios.",
  18: "Naciste un día 18: Eres un humanitario con poder ejecutivo. Tu compasión y tu capacidad de gestión se complementan.",
  19: "Naciste un día 19: Combinas liderazgo con humanismo. Eres independiente pero con una visión universal que te impulsa a servir.",
  20: "Naciste un día 20: Tu sensibilidad es refinada y tu cooperación es excepcional. Trabajas mejor en equipo y tu intuición es aguda.",
  21: "Naciste un día 21: Eres socialmente magnético y creativamente dotado. Tu comunicación abre puertas y crea oportunidades.",
  22: "Naciste un día 22: Portas la vibración del Maestro Constructor. Tu capacidad de manifestación es extraordinaria.",
  23: "Naciste un día 23: Eres versátil, comunicativo y aventurero. Tu adaptabilidad te permite brillar en múltiples campos.",
  24: "Naciste un día 24: Eres el pilar de tu familia. Tu amor, responsabilidad y creatividad crean hogares armoniosos.",
  25: "Naciste un día 25: Combinas intuición con análisis. Tu mente es brillante y tu capacidad de investigación, excepcional.",
  26: "Naciste un día 26: Combinas amor familiar con ambición. Eres un líder que prioriza el bienestar de su comunidad.",
  27: "Naciste un día 27: Eres un humanitario con sabiduría profunda. Tu compasión y tu intelecto crean un puente entre mundos.",
  28: "Naciste un día 28: Combinas liderazgo con cooperación. Eres independiente pero valoras profundamente las relaciones.",
  29: "Naciste un día 29: Portas la vibración 11/2. Tu intuición es extraordinaria y tu sensibilidad, un don que debes cultivar.",
  30: "Naciste un día 30: Tu creatividad y expresión son excepcionales. Tienes un don natural para la comunicación y el arte.",
  31: "Naciste un día 31: Combinas creatividad con disciplina. Eres un artista práctico que construye obras duraderas.",
};

// ---- COMPATIBILIDAD ----
export const compatibilityData: Record<string, { level: number; description: string }> = {
  "1-1": { level: 60, description: "Dos líderes pueden chocar por el control, pero si aprenden a respetar el espacio del otro, crean una alianza poderosa." },
  "1-2": { level: 80, description: "Complemento excelente: uno lidera y el otro apoya. El 2 suaviza al 1 y el 1 da dirección al 2." },
  "1-3": { level: 85, description: "Combinación dinámica y creativa. El 1 da dirección y el 3 aporta creatividad y alegría." },
  "1-4": { level: 65, description: "El 4 da estabilidad al 1 impulsivo. Pueden chocar por rigidez vs. innovación, pero se complementan." },
  "1-5": { level: 75, description: "Ambos valoran la libertad. Relación emocionante pero necesitan estructura para durar." },
  "1-6": { level: 70, description: "El 6 da amor y el 1 da dirección. Funciona si el 1 aprecia el hogar y el 6 respeta la independencia." },
  "1-7": { level: 65, description: "Ambos son independientes. Se respetan mutuamente pero pueden ser demasiado distantes emocionalmente." },
  "1-8": { level: 80, description: "Pareja poderosa. Ambos son ambiciosos y pueden construir un imperio juntos si no compiten entre sí." },
  "1-9": { level: 75, description: "El 9 inspira al 1 con visión universal. Pueden lograr grandes cosas si respetan sus diferencias." },
  "2-2": { level: 85, description: "Profunda conexión emocional. Mucha armonía pero necesitan evitar la codependencia." },
  "2-3": { level: 90, description: "Una de las mejores combinaciones. El 2 da profundidad y el 3 da alegría. Se nutren mutuamente." },
  "2-4": { level: 80, description: "Relación estable y segura. El 4 da estructura y el 2 da calidez emocional." },
  "2-5": { level: 55, description: "Desafiante: el 2 busca estabilidad y el 5 busca libertad. Requiere mucho compromiso." },
  "2-6": { level: 95, description: "Combinación casi perfecta. Ambos valoran el hogar, el amor y la armonía." },
  "2-7": { level: 70, description: "Conexión espiritual profunda pero el 7 puede ser demasiado distante para el emotivo 2." },
  "2-8": { level: 75, description: "El 8 provee seguridad material y el 2 provee apoyo emocional. Buenos socios." },
  "2-9": { level: 80, description: "Ambos son compasivos y serviciales. Relación armoniosa con propósito compartido." },
  "3-3": { level: 75, description: "Mucha creatividad y diversión, pero pueden carecer de profundidad y estructura." },
  "3-4": { level: 60, description: "Opuestos que pueden complementarse: el 4 da estructura a la creatividad del 3." },
  "3-5": { level: 85, description: "Relación emocionante y dinámica. Ambos aman la libertad y la aventura." },
  "3-6": { level: 85, description: "Combinación armoniosa. Ambos aman la belleza, la creatividad y la expresión." },
  "3-7": { level: 55, description: "Diferentes mundos: el 3 es social y el 7 es introvertido. Requiere mucho esfuerzo." },
  "3-8": { level: 70, description: "El 8 puede financiar los sueños del 3. Buenos socios si se respetan." },
  "3-9": { level: 90, description: "Conexión mágica. Ambos son creativos, generosos y apasionados." },
  "4-4": { level: 70, description: "Relación muy estable pero puede carecer de espontaneidad y emoción." },
  "4-5": { level: 50, description: "La combinación más desafiante. El 4 busca estabilidad y el 5 busca cambio constante." },
  "4-6": { level: 90, description: "Excelente combinación. Ambos valoran el hogar, la familia y la responsabilidad." },
  "4-7": { level: 75, description: "Conexión intelectual fuerte. Ambos son pensadores profundos y metódicos." },
  "4-8": { level: 85, description: "Pareja poderosa en los negocios y la vida. Ambos son trabajadores y ambiciosos." },
  "4-9": { level: 60, description: "El 4 es práctico y el 9 es idealista. Pueden complementarse si hay respeto mutuo." },
  "5-5": { level: 70, description: "Relación emocionante pero potencialmente caótica. Necesitan anclarse." },
  "5-6": { level: 55, description: "El 5 valora libertad y el 6 valora hogar. Requiere mucho compromiso de ambas partes." },
  "5-7": { level: 75, description: "Ambos son independientes e intelectuales. Relación estimulante mentalmente." },
  "5-8": { level: 70, description: "Ambos son dinámicos y ambiciosos. Pueden lograr mucho juntos si no compiten." },
  "5-9": { level: 80, description: "Ambos son aventureros y humanitarios. Relación con propósito y emoción." },
  "6-6": { level: 80, description: "Mucho amor pero pueden volverse controladores entre sí. Necesitan espacio." },
  "6-7": { level: 60, description: "El 6 es emocional y el 7 es intelectual. Pueden aprender mucho uno del otro." },
  "6-8": { level: 80, description: "Combinación de amor y abundancia. El 6 crea hogar y el 8 provee seguridad." },
  "6-9": { level: 85, description: "Ambos son serviciales y amorosos. Relación con profundo propósito de servicio." },
  "7-7": { level: 75, description: "Conexión intelectual y espiritual profunda pero pueden ser demasiado aislados." },
  "7-8": { level: 60, description: "El 7 busca lo espiritual y el 8 lo material. Pueden equilibrarse o chocar." },
  "7-9": { level: 80, description: "Conexión espiritual profunda. Ambos buscan la verdad y la trascendencia." },
  "8-8": { level: 65, description: "Dos poderes juntos. Pueden construir un imperio o destruirse mutuamente." },
  "8-9": { level: 70, description: "El 8 aporta poder y el 9 aporta visión humanitaria. Pueden cambiar el mundo juntos." },
  "9-9": { level: 85, description: "Amor universal compartido. Relación altruista pero deben cuidar lo personal." },
};

// ---- SIGNIFICADO DE LAS HORAS (Numerología de la hora de nacimiento) ----
export const birthHourMeanings: Record<number, { period: string; energy: string; description: string }> = {
  0: { period: "Medianoche (00:00 - 00:59)", energy: "Transformación", description: "Naciste en el umbral entre dos días. Eres un ser de transición con la capacidad de transformar lo viejo en nuevo. Tu energía espiritual es muy fuerte en las horas nocturnas y tienes una conexión natural con los misterios de la vida." },
  1: { period: "Madrugada (01:00 - 01:59)", energy: "Intuición Profunda", description: "Naciste en la hora más silenciosa. Tu intuición es extraordinariamente aguda y tienes acceso a conocimiento sutil que otros no perciben. Eres un pensador profundo con gran capacidad de introspección." },
  2: { period: "Madrugada (02:00 - 02:59)", energy: "Sensibilidad Mística", description: "La hora más mística de la noche. Tienes una conexión especial con el mundo espiritual y los sueños. Tu sensibilidad te permite percibir energías sutiles y tu creatividad florece en la noche." },
  3: { period: "Madrugada (03:00 - 03:59)", energy: "Comunicación Espiritual", description: "La hora de la comunicación entre mundos. Tienes dones creativos y expresivos que pueden manifestarse a través del arte, la escritura o la música. Tu expresión tiene un toque mágico." },
  4: { period: "Pre-amanecer (04:00 - 04:59)", energy: "Disciplina del Alma", description: "Naciste en la hora de la preparación. Tienes una disciplina innata y una ética de trabajo que te hace incansable. Eres el constructor que trabaja antes de que el mundo despierte." },
  5: { period: "Amanecer (05:00 - 05:59)", energy: "Nuevo Comienzo", description: "Naciste con el primer respiro del día. Tu energía es renovadora y aventurera. Eres un pionero natural que abraza el cambio y las nuevas experiencias con entusiasmo." },
  6: { period: "Mañana temprana (06:00 - 06:59)", energy: "Armonía y Hogar", description: "La hora del despertar amoroso. Tienes un sentido innato del hogar y la familia. Tu energía es cálida, protectora y tu presencia crea espacios de seguridad y amor." },
  7: { period: "Mañana (07:00 - 07:59)", energy: "Sabiduría Interior", description: "La hora de la claridad mental. Tienes una mente analítica brillante y una capacidad natural para el estudio y la investigación. Tu pensamiento es profundo y metódico." },
  8: { period: "Mañana (08:00 - 08:59)", energy: "Poder y Abundancia", description: "La hora de la actividad. Tienes una energía ejecutiva natural y una capacidad innata para los negocios y la gestión. El éxito material está en tu ADN energético." },
  9: { period: "Mañana (09:00 - 09:59)", energy: "Compasión Activa", description: "La hora del servicio. Tu energía es humanitaria y tu corazón es grande. Naciste para servir y tu compasión se activa con la luz del día." },
  10: { period: "Media mañana (10:00 - 10:59)", energy: "Liderazgo Luminoso", description: "La hora del sol creciente. Tu energía de liderazgo es luminosa y positiva. Inspiras con tu ejemplo y tu presencia tiene un efecto motivador en los demás." },
  11: { period: "Media mañana (11:00 - 11:59)", energy: "Inspiración Maestra", description: "La hora maestra. Portas una energía de iluminación especial. Tu intuición es poderosa y tu capacidad de inspirar a otros es casi magnética. Tienes un don para la enseñanza." },
  12: { period: "Mediodía (12:00 - 12:59)", energy: "Plenitud Solar", description: "Naciste en el punto más alto del sol. Tu energía es plena, radiante y poderosa. Tienes una vitalidad excepcional y una presencia que irradia confianza y calidez." },
  13: { period: "Primeras horas de la tarde (13:00 - 13:59)", energy: "Transformación Creativa", description: "La hora de la transformación. Tu creatividad se activa después del mediodía y tienes la capacidad de regenerar energía rápidamente. Eres resiliente y adaptable." },
  14: { period: "Tarde (14:00 - 14:59)", energy: "Versatilidad Práctica", description: "La hora de la acción versátil. Combinas creatividad con pragmatismo de manera natural. Eres capaz de manejar múltiples proyectos simultáneamente." },
  15: { period: "Tarde (15:00 - 15:59)", energy: "Armonía Creativa", description: "La hora de la belleza. Tu sensibilidad artística es elevada y tu capacidad de crear ambientes armoniosos es natural. La estética es importante para tu bienestar." },
  16: { period: "Tarde (16:00 - 16:59)", energy: "Transformación Espiritual", description: "La hora de la introspección vespertina. Tienes una profundidad espiritual que se activa especialmente en las horas de transición. Tu camino espiritual es importante." },
  17: { period: "Atardecer (17:00 - 17:59)", energy: "Sabiduría del Crepúsculo", description: "La hora de la reflexión. Tu sabiduría se manifiesta especialmente al final del día. Tienes la capacidad de evaluar, analizar y extraer lecciones de cada experiencia." },
  18: { period: "Atardecer (18:00 - 18:59)", energy: "Compasión Vespertina", description: "La hora del regreso al hogar. Tu energía se centra en la conexión emocional y la compasión. Valoras profundamente los momentos de intimidad y conexión." },
  19: { period: "Noche temprana (19:00 - 19:59)", energy: "Liderazgo Intuitivo", description: "La hora del líder reflexivo. Combinas intuición con determinación. Tu liderazgo es más efectivo cuando proviene de la reflexión que de la impulsividad." },
  20: { period: "Noche (20:00 - 20:59)", energy: "Sensibilidad Nocturna", description: "La hora de la profundización emocional. Tu sensibilidad se potencia con la noche y tu capacidad empática alcanza su punto más alto. Las relaciones profundas son esenciales para ti." },
  21: { period: "Noche (21:00 - 21:59)", energy: "Expresión Nocturna", description: "La hora de la expresión libre. Tu creatividad florece por la noche y tu capacidad de comunicación se libera de las restricciones del día. Eres más auténtico después del ocaso." },
  22: { period: "Noche tardía (22:00 - 22:59)", energy: "Visión Maestra", description: "La hora del visionario. Portas la energía maestra 22 en tu nacimiento. Tu capacidad de visualizar el futuro y planificar a gran escala es excepcional." },
  23: { period: "Noche tardía (23:00 - 23:59)", energy: "Aventura Interior", description: "La hora del explorador interno. Tu aventura más importante es la que ocurre dentro de ti. Tienes una capacidad natural para los viajes interiores y la meditación profunda." },
};

// ---- NÚMEROS KÁRMICOS ----
export const karmicDebtMeanings: Record<number, { title: string; description: string; lesson: string }> = {
  13: {
    title: "Deuda Kármica 13/4 — La Lección del Trabajo",
    description: "En vidas pasadas, evitaste el trabajo duro y buscaste atajos. En esta vida, la lección es aprender el valor del esfuerzo constante, la disciplina y la perseverancia. Los obstáculos que encuentras no son castigos, sino oportunidades de crecimiento.",
    lesson: "Aprende a trabajar con dedicación y paciencia. Los atajos te alejarán de tu camino. La recompensa llega después del esfuerzo honesto."
  },
  14: {
    title: "Deuda Kármica 14/5 — La Lección del Control",
    description: "En vidas pasadas, abusaste de tu libertad y te excediste en los placeres sensoriales. En esta vida, debes aprender a usar la libertad con responsabilidad y a encontrar moderación en los placeres.",
    lesson: "La verdadera libertad viene con autodisciplina. Aprende a disfrutar sin excesos y a comprometerte sin sentirte atrapado."
  },
  16: {
    title: "Deuda Kármica 16/7 — La Lección del Ego",
    description: "En vidas pasadas, tu ego te llevó a la caída. En esta vida, experimentarás situaciones que desmantelarán tu ego para permitir el renacimiento espiritual. Las crisis son purificaciones necesarias.",
    lesson: "La humildad es tu mayor lección. Cada caída es una oportunidad de renacer más sabio y más conectado con tu esencia espiritual."
  },
  19: {
    title: "Deuda Kármica 19/1 — La Lección de la Independencia",
    description: "En vidas pasadas, abusaste del poder sobre los demás. En esta vida, debes aprender a ser independiente sin dominar, a liderar sin oprimir y a valerte por ti mismo sin aislarte.",
    lesson: "Usa tu poder para servir, no para dominar. La verdadera independencia incluye la capacidad de interdependencia saludable."
  },
};
