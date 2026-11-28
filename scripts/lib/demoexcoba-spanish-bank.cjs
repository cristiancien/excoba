'use strict';

// Banco original de Español y Lenguaje con filosofía EXCOBA (comprensión aplicada, razonamiento léxico,
// clasificación conceptual real, ordenamiento textual y correspondencia). CERO calcas y CERO "Respuesta modelo".

const { mkTipo4, mkTipo5, mkTipo6, mkTipo12 } = require('./demoexcoba-distractors.cjs');

// Reactivos originales agrupados por referencia curricular (1.1.x Primaria, 2.1.x Secundaria, 3.5.x Bachillerato).
// Cada entrada es una función (meta, seed) => reactivo completo (tipo 4, 5, 6 o 12) con distractores retadores.

const SPANISH_SPECS = {
  // === 1.1.1 Recuento histórico ===
  '1.1.1': [
    (m, s) => mkTipo6({ ...m, question: 'Ordena cronológicamente los hechos del siguiente episodio sobre el telégrafo en México.' }, [
      'En 1851 se tendió la primera línea telegráfica entre la Ciudad de México y Nopalucan.',
      'Poco después, el enlace se extendió hasta el puerto de Veracruz para agilizar el comercio.',
      'Durante la década de 1870, la red federal superó los ocho mil kilómetros de cableado.',
      'A inicios del siglo XX, la radiotelegrafía empezó a complementar las líneas terrestres.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      stimulus: '«Tras tres semanas de navegación contracorriente, la expedición arribó al estuario el 14 de mayo. Dos días antes habían agotado las provisiones frescas, por lo que primero negociaron víveres con los pescadores y posteriormente levantaron el campamento.»',
      question: 'Según el orden real de los acontecimientos del relato, ¿qué ocurrió primero?',
      explanation: 'La expresión «Dos días antes» sitúa el agotamiento de provisiones previo a la llegada del 14 de mayo.',
    }, 'Se terminaron las provisiones frescas de la tripulación.', [
      'La expedición levantó el campamento junto al estuario.',
      'Los viajeros llegaron al estuario el 14 de mayo.',
      'Se negociaron víveres con los pescadores locales.',
    ], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada enunciado de un recuento histórico según indique causa o consecuencia.' }, [
      ['causa', 'Causa histórica'],
      ['cons', 'Consecuencia histórica'],
    ], [
      ['La escasez prolongada de lluvias redujo las cosechas regionales.', 'causa'],
      ['El encarecimiento del grano motivó la migración hacia las ciudades.', 'cons'],
      ['La apertura del ferrocarril disminuyó los costos de transporte.', 'causa'],
      ['Los talleres locales ampliaron su distribución a otros estados.', 'cons'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En un recuento histórico, ¿qué par de conectores marca con precisión simultaneidad y posterioridad respectivamente?',
      explanation: '«Mientras tanto» indica hechos simultáneos; «tiempo después» marca sucesión posterior.',
    }, 'Mientras tanto / tiempo después', [
      'Sin embargo / por consiguiente',
      'Antes de / al inicio de',
      'En cambio / no obstante',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      stimulus: '«En 1889 se inauguró el puente metálico sobre el río Bravo; en consecuencia, el traslado de mercancías pasó de dos días a menos de tres horas.»',
      question: '¿Qué función cumple la expresión «en consecuencia» dentro del fragmento?',
      explanation: 'Introduce el efecto directo que produjo la inauguración del puente.',
    }, 'Señalar el efecto que se derivó del hecho anterior.', [
      'Introducir una objeción frente a la obra construida.',
      'Aclarar una fecha anterior al año mencionado.',
      'Establecer una comparación entre dos puentes distintos.',
    ], s),
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada marcador temporal con la relación cronológica que expresa en una narración histórica.' }, [
      ['Simultáneamente', 'Dos hechos ocurren al mismo tiempo', ['Dos hechos ocurren al mismo tiempo', 'Un hecho precede a otro', 'Un hecho ocurre después', 'Un hecho causa otro']],
      ['Previamente', 'Un hecho precede a otro', ['Dos hechos ocurren al mismo tiempo', 'Un hecho precede a otro', 'Un hecho ocurre después', 'Un hecho causa otro']],
      ['Años más tarde', 'Un hecho ocurre después', ['Dos hechos ocurren al mismo tiempo', 'Un hecho precede a otro', 'Un hecho ocurre después', 'Un hecho causa otro']],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué tiempo verbal se emplea preferentemente en el recuento histórico para describir costumbres o contextos prolongados del pasado?',
      explanation: 'El copretérito (terminaciones -aba / -ía) describe situaciones habituales o en desarrollo en el pasado.',
    }, 'Copretérito (ej. «comerciaban», «recorrían»).', [
      'Pretérito perfecto simple (ej. «fundó», «firmó»).',
      'Futuro simple (ej. «construirán», «viajarán»).',
      'Imperativo (ej. «registren», «observen»).',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      stimulus: '«Primero se fundó el observatorio astronómico en 1878; luego se trasladó a Tacubaya en 1883, donde permaneció varias décadas.»',
      question: '¿Cuál es el propósito comunicativo principal de este tipo de texto?',
      explanation: 'El recuento histórico expone hechos reales pasados siguiendo un hilo cronológico.',
    }, 'Narrar sucesos reales del pasado en orden temporal.', [
      'Convencer al lector de financiar un nuevo observatorio.',
      'Explicar paso a paso cómo calibrar un telescopio.',
      'Expresar las emociones personales de un astrónomo.',
    ], s),
  ],

  // === 1.1.2 Reportaje ===
  '1.1.2': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada fragmento de un reportaje comunitario en Hecho verificable u Opinión del entrevistado.' }, [
      ['hecho', 'Hecho verificable'],
      ['op', 'Opinión / valoración'],
    ], [
      ['El taller municipal reparó 140 bicicletas durante el trimestre.', 'hecho'],
      ['La ciclovía norte mide 6.4 kilómetros y cuenta con alumbrado solar.', 'hecho'],
      ['Considero que el nuevo trazo hará el barrio mucho más agradable.', 'op'],
      ['A mi juicio, deberían pintar los cruces con colores más llamativos.', 'op'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      stimulus: '«En el mercado artesanal de Teotitlán, la tintorería natural emplea grana cochinilla, añil y cáscara de nuez. "Cada madeja tarda hasta tres días en fijar el tono", explicó la maestra tejedora Sofía Mendoza.»',
      question: '¿Qué recurso periodístico utiliza el autor al incluir la frase entre comillas?',
      explanation: 'Las comillas reproducen textualmente la voz de una fuente en estilo directo.',
    }, 'Cita textual en estilo directo para respaldar la información.', [
      'Paráfrasis en estilo indirecto para resumir una estadística.',
      'Nota al pie para corregir un dato geográfico.',
      'Hipérbole literaria para exagerar el esfuerzo del oficio.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué diferencia fundamental distingue a un reportaje de una nota informativa breve?',
      explanation: 'El reportaje profundiza causas, antecedentes y testimonios; la nota solo resume el hecho inmediato.',
    }, 'Investiga antecedentes, contexto y múltiples fuentes con mayor extensión.', [
      'Se publica únicamente en libros de historia y nunca en prensa.',
      'Prescinde de datos verificables para centrarse en la ficción.',
      'Responde solo una pregunta y evita entrevistas con testigos.',
    ], s),
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada elemento del reportaje con la función que desempeña.' }, [
      ['Entrada o lead', 'Atrapa la atención y presenta el enfoque del tema', ['Atrapa la atención y presenta el enfoque del tema', 'Divide el texto en ejes temáticos claros', 'Aporta la procedencia documental de los datos', 'Resume la postura personal del editor']],
      ['Subtítulos', 'Divide el texto en ejes temáticos claros', ['Atrapa la atención y presenta el enfoque del tema', 'Divide el texto en ejes temáticos claros', 'Aporta la procedencia documental de los datos', 'Resume la postura personal del editor']],
      ['Fuentes consultadas', 'Aporta la procedencia documental de los datos', ['Atrapa la atención y presenta el enfoque del tema', 'Divide el texto en ejes temáticos claros', 'Aporta la procedencia documental de los datos', 'Resume la postura personal del editor']],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'Al transformar «El biólogo señaló: "El humedal recuperó doce especies de aves"» a estilo indirecto, ¿qué versión es correcta?',
      explanation: 'El estilo indirecto elimina comillas, introduce «que» y ajusta el tiempo verbal al pasado.',
    }, 'El biólogo señaló que el humedal había recuperado doce especies de aves.', [
      'El biólogo señaló: que el humedal «recuperó doce especies de aves».',
      'El biólogo preguntó si el humedal recuperará doce especies de aves.',
      'El biólogo señaló, el humedal recupera doce especies de aves.',
    ], s),
    (m, s) => mkTipo6({ ...m, question: 'Ordena las etapas lógicas para elaborar un reportaje riguroso sobre un oficio tradicional.' }, [
      'Delimitar el tema y formular las preguntas guía de investigación.',
      'Consultar fuentes documentales y entrevistar a personas conocedoras.',
      'Organizar los hallazgos en entrada, subtítulos temáticos y cierre.',
      'Revisar precisión de datos, citas textuales y fuentes antes de publicar.',
    ], s),
  ],

  // === 1.1.3 Textos científicos y populares ===
  '1.1.3': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada enunciado según corresponda a conocimiento científico o a saber popular.' }, [
      ['cien', 'Conocimiento científico'],
      ['pop', 'Saber popular'],
    ], [
      ['La fiebre es una respuesta regulada por el hipotálamo ante una infección.', 'cien'],
      ['Si te mojas con la primera lluvia de mayo, seguro te dará gripe al instante.', 'pop'],
      ['El arcoíris se forma por refracción y reflexión de la luz solar en gotas de agua.', 'cien'],
      ['Barrer de noche ahuyenta la buena fortuna del hogar.', 'pop'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      stimulus: '«Un artículo de divulgación explica que el hipo se debe a contracciones involuntarias del diafragma, mientras que un dicho familiar asegura que aparece cuando alguien habla de ti.»',
      question: '¿Qué criterio permite distinguir la explicación científica de la creencia popular?',
      explanation: 'La ciencia se apoya en mecanismos observables, contrastables y reproducibles.',
    }, 'Se sustenta en evidencia empírica y mecanismos verificables.', [
      'Emplea frases más cortas y fáciles de memorizar.',
      'Se transmite exclusivamente de forma oral entre generaciones.',
      'Se basa en la popularidad de quien la repite en la comunidad.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué conector expresa con mayor precisión contraste al comparar un texto científico y uno popular en un mismo párrafo?',
      explanation: '«En cambio» o «por el contrario» introducen oposición directa entre dos posturas.',
    }, 'Por el contrario', [
      'Asimismo',
      'Es decir',
      'Por ejemplo',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué rasgo lingüístico es propio de un texto de divulgación científica?',
      explanation: 'La divulgación usa terminología precisa acompañada de aclaraciones accesibles y tono objetivo.',
    }, 'Uso de léxico técnico explicado con objetividad y ejemplos verificables.', [
      'Abundancia de metáforas ambiguas y exageraciones emotivas.',
      'Uso predominante de imperativos para dar órdenes directas.',
      'Narración en primera persona centrada en anécdotas ficticias.',
    ], s),
  ],

  // === 1.1.4 Cuestionarios ===
  '1.1.4': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada reactivo de cuestionario según sea pregunta cerrada o pregunta abierta.' }, [
      ['cerr', 'Pregunta cerrada'],
      ['ab', 'Pregunta abierta'],
    ], [
      ['¿En qué año se promulgó la Constitución vigente? a) 1824  b) 1857  c) 1917', 'cerr'],
      ['Explica con tus palabras por qué la erosión afecta la fertilidad del suelo.', 'ab'],
      ['Marca Verdadero o Falso: el mercurio es líquido a temperatura ambiente.', 'cerr'],
      ['¿Qué estrategia propondrías para reducir el desperdicio de agua en tu escuela?', 'ab'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En una guía de estudio, ¿qué interrogativo requiere tilde diacrítica por introducir una pregunta indirecta?',
      explanation: 'En interrogativas indirectas («explica cómo funciona»), el adverbio interrogativo lleva tilde.',
    }, 'Explica cómo influye la altitud en la presión atmosférica.', [
      'Explica como si fueras un reportero lo sucedido ayer.',
      'Los datos muestran que el proceso es tal como se predijo.',
      'Actúa como indican las instrucciones del laboratorio.',
    ], s),
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada tipo de pregunta de un examen con la habilidad principal que evalúa.' }, [
      ['Relación de columnas', 'Asociar conceptos con sus definiciones o ejemplos', ['Asociar conceptos con sus definiciones o ejemplos', 'Argumentar y redactar una explicación propia', 'Verificar exactitud de un enunciado puntual', 'Establecer una secuencia lógica de pasos']],
      ['Respuesta abierta argumentada', 'Argumentar y redactar una explicación propia', ['Asociar conceptos con sus definiciones o ejemplos', 'Argumentar y redactar una explicación propia', 'Verificar exactitud de un enunciado puntual', 'Establecer una secuencia lógica de pasos']],
      ['Ordenamiento', 'Establecer una secuencia lógica de pasos', ['Asociar conceptos con sus definiciones o ejemplos', 'Argumentar y redactar una explicación propia', 'Verificar exactitud de un enunciado puntual', 'Establecer una secuencia lógica de pasos']],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'Al redactar una pregunta de opción múltiple clara y justa, ¿qué defecto debe evitarse?',
      explanation: 'Las opciones ambiguas o con pistas gramaticales distorsionan la medición del aprendizaje.',
    }, 'Incluir distractores absurdos o enunciados con doble negación confusa.', [
      'Alinear las opciones con el tema evaluado en el programa.',
      'Mantener una longitud y estructura gramatical semejantes entre opciones.',
      'Formular el enunciado con vocabulario preciso y sin ambigüedades.',
    ], s),
  ],

  // === 1.1.5 Ortografía y puntuación ===
  '1.1.5': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada palabra según su acentuación ortográfica correcta.' }, [
      ['ag', 'Palabra aguda'],
      ['gr', 'Palabra grave'],
    ], [
      ['compás', 'ag'],
      ['árbol', 'gr'],
      ['reloj', 'ag'],
      ['césped', 'gr'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿En qué oración se emplea correctamente la tilde diacrítica?',
      explanation: '«Sé» (verbo saber) y «más» (cantidad) llevan tilde; «mas» (pero) y «se» (pronombre) no.',
    }, 'Sé que estudiaste mucho, mas aún falta revisar el último capítulo.', [
      'Se que estudiaste mucho, más aún falta revisar el último capítulo.',
      'Sé que estudiaste mucho, más aún falta revisar él último capítulo.',
      'Se qué estudiaste mucho, mas aun falta revisar el ultimo capitulo.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'Elige la opción en la que TODAS las palabras cumplen las reglas de uso de b, v, s, c y z.',
      explanation: '«Benevolencia», «escasez», «decisión» y «absorber» están correctamente escritas.',
    }, 'benevolencia, escasez, decisión, absorber', [
      'venebolencia, escases, desición, absorver',
      'benevolensia, escasez, decisión, absorver',
      'benevolencia, escacez, decición, absorber',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué oración utiliza correctamente la coma vocativa y la coma enumerativa?',
      explanation: 'El vocativo («Elena») debe ir aislado entre comas; la enumeración separa elementos antes de «y».',
    }, 'Trae, Elena, las escuadras, el compás y la libreta cuadriculada.', [
      'Trae Elena las escuadras, el compás, y la libreta cuadriculada.',
      'Trae, Elena las escuadras el compás, y la libreta cuadriculada.',
      'Trae Elena, las escuadras el compás y, la libreta cuadriculada.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'Identifica la oración donde los homófonos «haber / a ver» y «hecho / echo» están usados correctamente.',
      explanation: '«A ver» = mirar/comprobar; «haber» = verbo auxiliar; «hecho» = participio de hacer; «echo» = verbo echar.',
    }, 'Voy a ver si ya está hecho el informe; si no, te echo una mano.', [
      'Voy haber si ya está echo el informe; si no, te hecho una mano.',
      'Voy a ver si ya está echo el informe; si no, te echo una mano.',
      'Voy haber si ya está hecho el informe; si no, te hecho una mano.',
    ], s),
  ],

  // === 1.1.6 Sintaxis ===
  '1.1.6': [
    (m, s) => mkTipo4({
      ...m,
      question: 'En la oración «Los estudiantes de sexto entregaron sus proyectos al jurado ayer», ¿cuál es el objeto directo?',
      explanation: 'El objeto directo responde a «¿qué entregaron?» y se sustituye por «los» (Los entregaron).',
    }, 'sus proyectos', [
      'Los estudiantes de sexto',
      'al jurado',
      'ayer',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En «A mis vecinos les sorprendió la rapidez del concierto», ¿cuál es el sujeto gramatical?',
      explanation: 'El verbo «sorprendió» (singular) concuerda con «la rapidez del concierto», que es el sujeto.',
    }, 'la rapidez del concierto', [
      'A mis vecinos',
      'les',
      'del concierto',
    ], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada oración según tenga sujeto explícito o sujeto tácito (implícito).' }, [
      ['exp', 'Sujeto explícito'],
      ['tac', 'Sujeto tácito'],
    ], [
      ['La brigada escolar clasificó los libros nuevos.', 'exp'],
      ['Revisaremos los resultados antes de la reunión.', 'tac'],
      ['El reloj de la plaza marcó las doce en punto.', 'exp'],
      ['Llegaste justo antes de que cerraran el museo.', 'tac'],
    ], s),
    (m, s) => mkTipo12({ ...m, question: 'En «El bibliotecario prestó un atlas a la alumna el lunes», relaciona cada fragmento con su función sintáctica.' }, [
      ['un atlas', 'Objeto directo', ['Objeto directo', 'Objeto indirecto', 'Complemento circunstancial de tiempo', 'Sujeto']],
      ['a la alumna', 'Objeto indirecto', ['Objeto directo', 'Objeto indirecto', 'Complemento circunstancial de tiempo', 'Sujeto']],
      ['el lunes', 'Complemento circunstancial de tiempo', ['Objeto directo', 'Objeto indirecto', 'Complemento circunstancial de tiempo', 'Sujeto']],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué oración presenta concordancia correcta entre sujeto colectivo y verbo?',
      explanation: '«La mayoría de los asistentes» admite singular o plural, pero «el grupo de alumnos» exige concordancia coherente sin discordancia de número en adjetivos.',
    }, 'El conjunto de instrumentos afinados sonó con gran claridad.', [
      'El conjunto de instrumentos afinados sonaron con gran claridades.',
      'Hubieron muchos voluntarios dispuestos a colaborar.',
      'La parvada de aves cruzaron el valle silenciosa.',
    ], s),
  ],

  // === 1.1.7 Léxico ===
  '1.1.7': [
    (m, s) => mkTipo4({
      ...m,
      stimulus: '«Pese a los contratiempos del viaje, la guía mantuvo una actitud ecuánime que evitó el pánico entre los excursionistas.»',
      question: 'Por el contexto, ¿qué significa la palabra «ecuánime»?',
      explanation: 'Mantener la calma ante contratiempos corresponde a sereno, equilibrado e imparcial.',
    }, 'Serena y equilibrada ante la presión.', [
      'Impaciente y apresurada por concluir.',
      'Indiferente ante las necesidades ajenas.',
      'Severa y estricta con el reglamento.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      stimulus: '«El manuscrito resultó apócrifo: la tinta pertenecía al siglo XIX, aunque pretendía datar del XVII.»',
      question: '¿Qué significado tiene «apócrifo» en el enunciado?',
      explanation: 'Un documento que finge una fecha o autoría distinta de la real es falso o no auténtico.',
    }, 'Falso o de autenticidad fraudulenta.', [
      'Deteriorado por el paso de la humedad.',
      'Escrito en una lengua extinta difícil de traducir.',
      'Incompleto por la pérdida de sus últimas páginas.',
    ], s),
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada prefijo de origen griego o latino con su significado.' }, [
      ['bio- (biología)', 'Vida', ['Vida', 'Contra u oposición', 'Antes de', 'Debajo de']],
      ['anti- (antídoto)', 'Contra u oposición', ['Vida', 'Contra u oposición', 'Antes de', 'Debajo de']],
      ['sub- (subterráneo)', 'Debajo de', ['Vida', 'Contra u oposición', 'Antes de', 'Debajo de']],
    ], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada par de palabras según mantengan relación de sinonimia o de antonimia.' }, [
      ['sin', 'Sinónimos'],
      ['ant', 'Antónimos'],
    ], [
      ['efímero — fugaz', 'sin'],
      ['altruista — egoísta', 'ant'],
      ['tenaz — perseverante', 'sin'],
      ['prolijo — escueto', 'ant'],
    ], s),
  ],

  // === 1.1.8 Cuento ===
  '1.1.8': [
    (m, s) => mkTipo6({ ...m, question: 'Ordena los momentos narrativos del microcuento «El relojero de la estación» desde el planteamiento hasta el desenlace.' }, [
      'Cada mañana, don Aurelio ajustaba el péndulo del reloj central antes de que llegara el primer tren.',
      'Una noche de tormenta, un rayo detuvo el engranaje principal y dejó sin referencia a toda la terminal.',
      'Con apenas una linterna y una pieza de bronce improvisada, logró sincronizar las manecillas minutos antes del alba.',
      'Cuando el expreso entró en el andén, la campanada exacta confirmó que el pueblo volvía a marchar a tiempo.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      stimulus: '«Caminé despacio por el pasillo sabiendo que detrás de aquella puerta no hallaría una respuesta fácil, aunque mis compañeros creían lo contrario.»',
      question: '¿Qué tipo de narrador relata el fragmento?',
      explanation: 'El relato en primera persona desde la experiencia del personaje central es narrador protagonista.',
    }, 'Narrador protagonista (primera persona).', [
      'Narrador omnisciente (tercera persona).',
      'Narrador testigo externo (tercera persona).',
      'Narrador en segunda persona epistolar.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué recurso genera mayor tensión narrativa justo antes del clímax de un cuento de misterio?',
      explanation: 'Los indicios sutiles y la descripción atmosférica construyen suspenso sin revelar el desenlace.',
    }, 'Dosificar pistas ambiguas y describir detalles sensoriales del ambiente.', [
      'Anticipar en el primer párrafo la identidad del culpable.',
      'Insertar una lista alfabética de todos los personajes secundarios.',
      'Resumir el conflicto en una sola oración sin acciones intermedias.',
    ], s),
  ],

  // === 1.1.9 Textos instructivos ===
  '1.1.9': [
    (m, s) => mkTipo6({ ...m, question: 'Ordena los pasos del instructivo para construir un pluviómetro casero.' }, [
      'Reunir una botella plástica transparente, tijeras, regla milimetrada y cinta impermeable.',
      'Cortar el tercio superior de la botella e invertirlo a manera de embudo sobre la base.',
      'Fijar una escala graduada en milímetros a lo largo de la pared exterior.',
      'Colocar el recipiente en un espacio despejado y registrar la lectura tras cada lluvia.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué formas verbales caracterizan la redacción precisa de un texto instructivo?',
      explanation: 'Los instructivos emplean infinitivo («recortar») o imperativo («recorta / recorte») para indicar acciones directas.',
    }, 'Verbos en infinitivo o en modo imperativo.', [
      'Verbos en copretérito y futuro compuesto.',
      'Verbos en subjuntivo con tono dubitativo.',
      'Adjetivos calificativos sin verbos conjugados.',
    ], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada elemento de un instructivo según pertenezca a la sección de Materiales o a la de Procedimiento.' }, [
      ['mat', 'Materiales / ingredientes'],
      ['proc', 'Procedimiento'],
    ], [
      ['Dos metros de hilo resistente y cuatro varillas ligeras de madera.', 'mat'],
      ['Unir las varillas en cruz y asegurar el centro con un nudo firme.', 'proc'],
      ['Papel de china, pegamento blanco y tijeras de punta roma.', 'mat'],
      ['Recortar los bordes sobrantes dejando dos centímetros para el doblez.', 'proc'],
    ], s),
  ],

  // === 1.1.10 Categorías de información ===
  '1.1.10': [
    (m, s) => mkTipo5({ ...m, question: 'Al resumir un texto expositivo, clasifica cada idea como Idea principal o Detalle secundario.' }, [
      ['prin', 'Idea principal'],
      ['sec', 'Detalle secundario'],
    ], [
      ['Los polinizadores sostienen la reproducción de la mayoría de las plantas con flor.', 'prin'],
      ['Algunas abejas visitan más de cincuenta flores en un solo recorrido matutino.', 'sec'],
      ['La pérdida de hábitat y los plaguicidas amenazan sus poblaciones globales.', 'prin'],
      ['El color amarillo del polen varía ligeramente según la especie vegetal.', 'sec'],
    ], s),
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada organizador gráfico con el propósito informativo más adecuado.' }, [
      ['Cuadro sinóptico', 'Jerarquizar tema, subtemas y conceptos con llaves', ['Jerarquizar tema, subtemas y conceptos con llaves', 'Representar acontecimientos en una secuencia de fechas', 'Comparar semejanzas y diferencias entre dos elementos', 'Mostrar porcentajes de un total']],
      ['Línea del tiempo', 'Representar acontecimientos en una secuencia de fechas', ['Jerarquizar tema, subtemas y conceptos con llaves', 'Representar acontecimientos en una secuencia de fechas', 'Comparar semejanzas y diferencias entre dos elementos', 'Mostrar porcentajes de un total']],
      ['Diagrama de Venn', 'Comparar semejanzas y diferencias entre dos elementos', ['Jerarquizar tema, subtemas y conceptos con llaves', 'Representar acontecimientos en una secuencia de fechas', 'Comparar semejanzas y diferencias entre dos elementos', 'Mostrar porcentajes de un total']],
    ], s),
  ],

  // === 2.1.1 Medios masivos de comunicación ===
  '2.1.1': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada mensaje mediático según su intención sea informar o persuadir comercialmente.' }, [
      ['inf', 'Informativo'],
      ['pers', 'Persuasivo / publicitario'],
    ], [
      ['El boletín meteorológico prevé rachas de viento de 45 km/h en la costa.', 'inf'],
      ['¡Renueva tu energía hoy con la fórmula que todos prefieren!', 'pers'],
      ['El censo registró un incremento del 4 % en el uso de transporte ferroviario.', 'inf'],
      ['No te quedes atrás: solo esta semana llévate el segundo par sin costo.', 'pers'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      stimulus: '«Un anuncio afirma: "Nueve de cada diez personas que probaron este colchón duermen mejor", sin indicar cuántas fueron encuestadas ni cómo se midió el descanso.»',
      question: '¿Qué habilidad de lectura crítica permite evaluar adecuadamente este mensaje?',
      explanation: 'La verificación crítica exige revisar muestra, metodología y posible conflicto de interés del emisor.',
    }, 'Cuestionar la evidencia estadística y la fuente comercial del anuncio.', [
      'Aceptar la cifra porque emplea una proporción numérica exacta.',
      'Asumir que todo producto anunciado fue avalado por un laboratorio independiente.',
      'Sustituir los datos por la opinión de amigos en redes sociales.',
    ], s),
  ],

  // === 2.1.2 Textos informativos ===
  '2.1.2': [
    (m, s) => mkTipo4({
      ...m,
      question: '¿Cuál es la característica central de una paráfrasis constructiva bien elaborada?',
      explanation: 'Parafrasear implica reelaborar las ideas con palabras propias conservando fielmente el sentido original.',
    }, 'Reexpresar las ideas del autor con léxico propio sin alterar el sentido original.', [
      'Copiar oraciones completas cambiando solo los signos de puntuación.',
      'Agregar opiniones personales que contradigan las conclusiones del texto.',
      'Eliminar todos los conceptos técnicos aunque se pierda la explicación.',
    ], s),
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada tipo de texto informativo con su característica distintiva.' }, [
      ['Artículo de divulgación', 'Explica avances científicos en lenguaje accesible', ['Explica avances científicos en lenguaje accesible', 'Resume un hecho reciente con qué, quién, cuándo y dónde', 'Evalúa y comenta la calidad de una obra o libro', 'Presenta argumentos para defender una postura editorial']],
      ['Noticia', 'Resume un hecho reciente con qué, quién, cuándo y dónde', ['Explica avances científicos en lenguaje accesible', 'Resume un hecho reciente con qué, quién, cuándo y dónde', 'Evalúa y comenta la calidad de una obra o libro', 'Presenta argumentos para defender una postura editorial']],
      ['Reseña crítica', 'Evalúa y comenta la calidad de una obra o libro', ['Explica avances científicos en lenguaje accesible', 'Resume un hecho reciente con qué, quién, cuándo y dónde', 'Evalúa y comenta la calidad de una obra o libro', 'Presenta argumentos para defender una postura editorial']],
    ], s),
  ],

  // === 2.1.3 Entrevista ===
  '2.1.3': [
    (m, s) => mkTipo6({ ...m, question: 'Ordena las fases de preparación y publicación de una entrevista periodística.' }, [
      'Investigar la trayectoria del entrevistado y redactar un guion de preguntas pertinentes.',
      'Realizar la conversación registrando con fidelidad respuestas y gestos relevantes.',
      'Transcribir y seleccionar los pasajes centrales respetando el sentido de lo dicho.',
      'Redactar presentación, cuerpo (pregunta-respuesta o relato) y cierre editorial.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En el informe escrito de una entrevista, ¿cuándo conviene usar guion largo (—) en lugar de comillas?',
      explanation: 'La raya o guion largo marca los turnos directos de diálogo entre entrevistador y entrevistado.',
    }, 'Cuando se transcribe el intercambio directo turno por turno entre ambos interlocutores.', [
      'Cuando se resumen las respuestas en tercera persona sin citas textuales.',
      'Cuando se enlistan las fuentes bibliográficas al final del documento.',
      'Cuando se aclara el año de nacimiento del personaje entre paréntesis.',
    ], s),
  ],

  // === 2.1.4 Textos descriptivos ===
  '2.1.4': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada fragmento según corresponda a descripción técnica (objetiva) o descripción literaria (subjetiva).' }, [
      ['tec', 'Descripción técnica'],
      ['lit', 'Descripción literaria'],
    ], [
      ['La muestra presentó una masa de 12.4 g y un punto de fusión de 62 °C.', 'tec'],
      ['La niebla abrazaba los tejados como un manto silencioso de ceniza.', 'lit'],
      ['El filtro cilíndrico retuvo partículas mayores a 5 micrómetros.', 'tec'],
      ['Aquel jardín guardaba el perfume melancólico de los veranos perdidos.', 'lit'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En un informe de experimento científico, ¿qué sección presenta las variables medidas sin adelantar interpretaciones teóricas?',
      explanation: 'Los resultados registran los datos observados; la discusión o conclusiones los interpretan.',
    }, 'Resultados', [
      'Hipótesis inicial',
      'Marco teórico',
      'Bibliografía',
    ], s),
  ],

  // === 2.1.5 Textos literarios ===
  '2.1.5': [
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada género literario con su rasgo estructural predominante.' }, [
      ['Lírico', 'Expresión de subjetividad con ritmo, imagen y musicalidad', ['Expresión de subjetividad con ritmo, imagen y musicalidad', 'Relato de acciones desarrolladas por personajes en un tiempo y espacio', 'Conflicto escenificado mediante diálogos y acotaciones sin narrador', 'Exposición argumentada de tesis personales sobre un tema']],
      ['Narrativo', 'Relato de acciones desarrolladas por personajes en un tiempo y espacio', ['Expresión de subjetividad con ritmo, imagen y musicalidad', 'Relato de acciones desarrolladas por personajes en un tiempo y espacio', 'Conflicto escenificado mediante diálogos y acotaciones sin narrador', 'Exposición argumentada de tesis personales sobre un tema']],
      ['Dramático', 'Conflicto escenificado mediante diálogos y acotaciones sin narrador', ['Expresión de subjetividad con ritmo, imagen y musicalidad', 'Relato de acciones desarrolladas por personajes en un tiempo y espacio', 'Conflicto escenificado mediante diálogos y acotaciones sin narrador', 'Exposición argumentada de tesis personales sobre un tema']],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      stimulus: '«El viento afilaba sus cuchillos contra los ventanales de la vieja estación.»',
      question: '¿Qué figura retórica predomina en el enunciado?',
      explanation: 'Se atribuye al viento una acción humana («afilar cuchillos») combinada con imagen metafórica; predomina la personificación.',
    }, 'Personificación', [
      'Anáfora',
      'Hipérbaton',
      'Onomatopeya',
    ], s),
  ],

  // === 2.1.6 Documentos administrativos, legales y técnicos ===
  '2.1.6': [
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada documento administrativo o legal con su función específica.' }, [
      ['Pagaré', 'Compromiso escrito de saldar una suma en una fecha fijada', ['Compromiso escrito de saldar una suma en una fecha fijada', 'Acuerdo bilateral que fija derechos y obligaciones entre partes', 'Constancia fiscal o comercial de una compraventa', 'Autorización para que otra persona actúe en tu nombre']],
      ['Contrato de arrendamiento', 'Acuerdo bilateral que fija derechos y obligaciones entre partes', ['Compromiso escrito de saldar una suma en una fecha fijada', 'Acuerdo bilateral que fija derechos y obligaciones entre partes', 'Constancia fiscal o comercial de una compraventa', 'Autorización para que otra persona actúe en tu nombre']],
      ['Carta poder', 'Autorización para que otra persona actúe en tu nombre', ['Compromiso escrito de saldar una suma en una fecha fijada', 'Acuerdo bilateral que fija derechos y obligaciones entre partes', 'Constancia fiscal o comercial de una compraventa', 'Autorización para que otra persona actúe en tu nombre']],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Por qué los reglamentos y contratos suelen redactar obligaciones en futuro de indicativo («El arrendatario cubrirá…»)?',
      explanation: 'El futuro de mandato confiere valor normativo obligatorio e impersonal a las cláusulas.',
    }, 'Porque expresa mandato obligatorio con tono formal e impersonal.', [
      'Porque indica que la regla es opcional y depende de la cortesía.',
      'Porque relata un hecho que ocurrió antes de firmar el acuerdo.',
      'Porque busca generar suspenso literario en el lector.',
    ], s),
  ],
};

function getSpanishOriginals(topicRef) {
  return SPANISH_SPECS[topicRef] || [];
}

module.exports = { getSpanishOriginals };
