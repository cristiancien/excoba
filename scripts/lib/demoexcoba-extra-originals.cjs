'use strict';
// Banco complementario original de alta claridad estilo EXCOBA (Español 1.1/2.1, Formación Cívica 2.4.3,
// y reactivos con apoyo visual Canvas 2D en Matemáticas, Física, Geografía e Historia).
// CERO calcas, CERO redacción telegráfica, CERO "Respuesta modelo", CERO pistas léxicas obvias.

const { mkTipo4, mkTipo5, mkTipo6, mkTipo7, mkTipo12 } = require('./demoexcoba-distractors.cjs');

const EXTRA_SPECS = {
  // === 1.1.1 Recuento histórico (completa 20 ítems originales sin depender de E01 robótico) ===
  '1.1.1': [
    (m, s) => mkTipo4({
      ...m,
      stimulus: '«En 1877 se instaló el primer enlace telefónico experimental en México; sin embargo, durante los primeros años su uso se limitó a oficinas gubernamentales y comercios del centro.»',
      question: '¿Qué relación lógica introduce la locución «sin embargo» en el pasaje anterior?',
      explanation: '«Sin embargo» introduce una limitación o contraste respecto al avance mencionado.',
    }, 'Oposición o restricción respecto a la idea previa.', [
      'Secuencia temporal de un hecho ocurrido décadas antes.',
      'Enumeración de causas que provocaron el invento.',
      'Ejemplo que confirma la expansión inmediata del servicio.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      stimulus: '«Primero se imprimieron folletos en talleres locales; posteriormente los periódicos incluyeron grabados ilustrados; finalmente, el linotipo permitió tirajes diarios de miles de ejemplares.»',
      question: '¿Qué estructura organizativa emplea el fragmento para presentar la evolución de la prensa?',
      explanation: 'Los marcadores «primero», «posteriormente» y «finalmente» marcan una secuencia cronológica.',
    }, 'Orden cronológico progresivo mediante conectores temporales.', [
      'Contraste entre dos posturas editoriales opuestas.',
      'Clasificación temática por género periodístico.',
      'Descripción espacial de un taller de imprenta.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'Al redactar un recuento histórico sobre la fundación de un puerto, ¿qué verbo en pretérito perfecto simple expresa una acción puntual ya concluida?',
      explanation: '«Inauguró» es pretérito perfecto simple (acción acabada); «navegaban» y «comerciaban» son copretérito.',
    }, 'Inauguró el muelle principal en octubre de 1892.', [
      'Navegaban barcazas de vapor cada madrugada.',
      'Comerciaban algodón y café con puertos del Golfo.',
      'Construirán una escollera para proteger la bahía.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      stimulus: '«Aunque la vía férrea acortó el viaje entre Puebla y el puerto, los caminos vecinales permanecieron sin pavimentar durante varios lustros.»',
      question: 'De acuerdo con el texto, ¿qué situación persistió pese a la llegada del ferrocarril?',
      explanation: 'La oración principal indica que los caminos vecinales siguieron sin pavimentar.',
    }, 'Las rutas locales secundarias siguieron careciendo de pavimento.', [
      'El trayecto entre Puebla y la costa tardaba más que antes.',
      'Se suspendió por completo el tránsito ferroviario de carga.',
      'Todos los pueblos vecinos construyeron estaciones propias.',
    ], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada conector según indique Orden cronológico o Relación causal.' }, [
      ['cron', 'Orden cronológico'], ['cau', 'Relación causal'],
    ], [
      ['Al cabo de dos décadas', 'cron'],
      ['Debido a la falta de financiamiento', 'cau'],
      ['Simultáneamente en el norte', 'cron'],
      ['Como resultado de la reforma fiscal', 'cau'],
    ], s),
    (m, s) => mkTipo6({ ...m, question: 'Ordena cronológicamente los pasos de la evolución del alumbrado urbano en el siglo XIX.' }, [
      'Inicialmente las calles principales se iluminaban con faroles de aceite encendidos a mano.',
      'A mediados del siglo se instalaron redes de gas que ofrecían una llama más estable.',
      'Hacia la década de 1880 se ensayaron las primeras lámparas eléctricas de arco en plazas públicas.',
      'Al comenzar el siglo XX la energía hidroeléctrica permitió extender el alumbrado a barrios enteros.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En un recuento histórico, ¿qué información aporta principalmente la introducción o inicio del texto?',
      explanation: 'El inicio sitúa el suceso, la época y el contexto general antes de detallar su desarrollo.',
    }, 'Ubica el acontecimiento central, el periodo y el escenario histórico.', [
      'Resume las consecuencias ocurridas un siglo después del cierre.',
      'Enumera exclusivamente las fuentes bibliográficas en orden alfabético.',
      'Incluye diálogos ficticios inventados para entretener al lector.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Cuál de los siguientes enunciados emplea el adverbio temporal adecuado para indicar un suceso anterior a otro del pasado?',
      explanation: '«Previamente» señala anterioridad respecto al hecho principal.',
    }, 'Previamente a la firma del tratado, ambas delegaciones revisaron los mapas fronterizos.', [
      'Posteriormente a la firma del tratado, todavía no habían revisado los mapas.',
      'Entretanto a la firma del tratado, ocurrió cincuenta años antes.',
      'Finalmente a la firma del tratado, empezaron las conversaciones iniciales.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      stimulus: '«Tras la apertura de la escuela normal en 1887, aumentó el número de maestras tituladas y se unificaron los programas de lectura elemental.»',
      question: '¿Cuál fue el detonante de los cambios descritos en el enunciado?',
      explanation: 'La preposición «tras» señala el hecho que desencadenó el aumento de docentes y la unificación curricular.',
    }, 'La puesta en marcha de la escuela normal en 1887.', [
      'La reducción de los programas de lectura elemental.',
      'El cierre definitivo de las escuelas rurales.',
      'La escasez de maestras tituladas en la capital.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En un texto histórico, ¿por qué conviene incluir fechas precisas y referencias de lugar junto con las acciones narradas?',
      explanation: 'Ubicar tiempo y espacio permite verificar la sucesión real y relacionar hechos coetáneos.',
    }, 'Para situar con exactitud los hechos y comprobar su secuencia y contexto.', [
      'Para sustituir completamente los verbos conjugados por cifras.',
      'Para convertir un documento informativo en un relato de ficción.',
      'Para evitar explicar las causas y consecuencias de los acontecimientos.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué diferencia al pretérito («construyó») del copretérito («construía») dentro de una narración histórica?',
      explanation: 'El pretérito expresa una acción puntual terminada; el copretérito indica duración, repetición o trasfondo.',
    }, 'El pretérito marca un hecho concluido; el copretérito describe procesos habituales o en curso.', [
      'El copretérito se reserva únicamente para acciones futuras sin fecha.',
      'El pretérito expresa deseos hipotéticos y el copretérito órdenes directas.',
      'Ambos tiempos indican exactamente el mismo aspecto puntual sin matices.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué título resulta más adecuado y objetivo para un recuento histórico escolar sobre el desarrollo del correo postal?',
      explanation: 'Un título informativo delimita tema y periodo con claridad y tono objetivo.',
    }, 'Evolución del servicio postal en México durante el siglo XIX', [
      '¡Increíble! Nunca imaginarás cómo llegaban las cartas antes',
      'Por qué deberíamos prohibir el correo electrónico hoy mismo',
      'Instrucciones paso a paso para doblar un sobre de papel',
    ], s),
  ],

  // === 1.1.4 Cuestionarios (16 reactivos originales claros y variados) ===
  '1.1.4': [
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué diferencia esencial existe entre un reactivo de opción múltiple y uno de respuesta abierta?',
      explanation: 'La opción múltiple restringe la elección a alternativas dadas; la abierta permite elaborar la respuesta libremente.',
    }, 'El de opción múltiple delimita alternativas dadas; el abierto exige redactar la respuesta propia.', [
      'El de opción múltiple evalúa memoria literal; el abierto evalúa únicamente cálculo numérico.',
      'El de opción múltiple se reserva para encuestas; el abierto solo se aplica en ciencias exactas.',
      'El de opción múltiple admite varias respuestas libres; el abierto exige elegir un solo inciso.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿En qué oración el pronombre interrogativo lleva tilde correctamente en una pregunta directa?',
      explanation: 'Los interrogativos directos («¿Cuál...?») siempre llevan signos de apertura y cierre y tilde diacrítica.',
    }, '¿Cuál de los tres ecosistemas presenta menor precipitación anual?', [
      '¿Cual de los tres ecosistemas presenta menor precipitación anual?',
      'Cuál de los tres ecosistemas presenta menor precipitación anual.',
      '¿Qué cual de los tres ecosistemas presenta menor precipitación anual?',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Cuál es la forma correcta de redactar una pregunta indirecta dentro de una guía de repaso?',
      explanation: 'Las preguntas indirectas no llevan signos «¿?» pero conservan la tilde en «cuándo / dónde / qué / cómo».',
    }, 'Investiga cuándo se promulgó la ley y qué instituciones participaron.', [
      'Investiga cuando se promulgó la ley y que instituciones participaron.',
      'Investiga ¿cuándo se promulgó la ley? y ¿qué instituciones participaron?',
      'Investiga cuándo se promulgó la ley? y qué instituciones participaron.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'Al preparar un examen diagnóstico, ¿qué verbo de consigna solicita explicar causas con argumentos propios?',
      explanation: '«Justifica» o «argumenta» pide fundamentar con razones; «enumera» y «subraya» solo piden identificar.',
    }, 'Argumenta por qué el reciclaje reduce el consumo energético industrial.', [
      'Subraya los sustantivos propios del segundo párrafo.',
      'Marca con una equis el inciso correspondiente.',
      'Copia la fecha exacta que aparece en el título.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En una encuesta escolar sobre hábitos de lectura, ¿qué pregunta está formulada de manera neutral sin sesgar la respuesta?',
      explanation: 'Una pregunta neutral evita inducir una opinión previa mediante adjetivos cargados.',
    }, '¿Cuántos libros completos leíste por gusto durante el último semestre?', [
      '¿Verdad que leer novelas aburridas quita tiempo para descansar?',
      '¿No crees que todo estudiante responsable debería leer diez libros al mes?',
      '¿Por qué prefieres la televisión en lugar de la maravillosa lectura?',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué tipo de reactivo de evaluación es más útil para comprobar si el estudiante domina la secuencia de un experimento?',
      explanation: 'El ordenamiento exige reconstruir la progresión lógica de etapas.',
    }, 'Ordenamiento cronológico o procedimental de pasos.', [
      'Pregunta de respuesta dicotómica (Sí / No).',
      'Localización de una palabra en el diccionario.',
      'Copia literal de una definición del glosario.',
    ], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada expresión según funcione como Pregunta directa o como Pregunta indirecta.' }, [
      ['dir', 'Pregunta directa'], ['ind', 'Pregunta indirecta'],
    ], [
      ['¿Dónde desemboca el río Lerma?', 'dir'],
      ['Explica dónde se origina la energía geotérmica.', 'ind'],
      ['¿Qué factores aceleran la corrosión del hierro?', 'dir'],
      ['Indica qué instrumentos miden la humedad ambiental.', 'ind'],
    ], s),
    (m, s) => mkTipo6({ ...m, question: 'Ordena los pasos recomendados para elaborar una guía de estudio efectiva a partir de un capítulo.' }, [
      'Leer el texto completo e identificar los subtemas y conceptos clave.',
      'Formular preguntas claras que combinen comprensión, relación y aplicación.',
      'Redactar respuestas verificadas apoyadas en el contenido del tema.',
      'Revisar ortografía, acentuación de interrogativos y claridad antes de estudiar.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué diferencia existe entre «por qué», «porque» y «porqué» al redactar un cuestionario?',
      explanation: '«Por qué» pregunta la causa; «porque» introduce la explicación; «el porqué» es un sustantivo (= motivo).',
    }, '«Por qué» interroga, «porque» introduce causa y «porqué» funciona como sustantivo.', [
      '«Porque» introduce preguntas directas, «por qué» responde y «porqué» es adjetivo.',
      '«Por qué» y «porqué» son equivalentes en preguntas, mientras «porque» es sustantivo.',
      '«Porqué» introduce oraciones causales, «por qué» es sustantivo y «porque» interroga.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'Si una pregunta de cuestionario dice «Enlista tres características de los mamíferos», ¿qué se espera del estudiante?',
      explanation: '«Enlista» pide enumerar de forma puntual y concreta el número solicitado de rasgos.',
    }, 'Mencionar de manera concreta y ordenada tres rasgos propios del grupo.', [
      'Escribir un cuento de dos páginas protagonizado por un mamífero.',
      'Elegir únicamente una palabra entre cuatro opciones cerradas.',
      'Responder «Verdadero» o «Falso» sin añadir información.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Por qué es importante leer las instrucciones completas de un examen antes de empezar a contestar?',
      explanation: 'Las instrucciones indican formato de respuesta, criterios de calificación y manejo del tiempo.',
    }, 'Para conocer el tipo de respuesta esperado, las reglas y la distribución del tiempo.', [
      'Porque las respuestas correctas siempre aparecen escritas en las instrucciones.',
      'Para memorizar el número de palabras de cada reactivo.',
      'Porque permite omitir la lectura de los textos de referencia.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En un reactivo de completar espacios en blanco (cloze), ¿qué criterio garantiza que la pregunta sea clara?',
      explanation: 'El contexto alrededor del hueco debe permitir deducir una única respuesta precisa sin ambigüedad.',
    }, 'Ofrecer contexto suficiente para que exista una única respuesta inequívoca.', [
      'Omitir casi todas las palabras de la oración para dificultar la lectura.',
      'Dejar el espacio al inicio sin verbo ni pista gramatical.',
      'Aceptar cualquier término sin relación con el tema estudiado.',
    ], s),
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada interrogativo con el tipo de información que solicita.' }, [
      ['¿Cuándo?', 'Tiempo o fecha', ['Tiempo o fecha', 'Lugar o ubicación', 'Causa o motivo', 'Modo o procedimiento']],
      ['¿Dónde?', 'Lugar o ubicación', ['Tiempo o fecha', 'Lugar o ubicación', 'Causa o motivo', 'Modo o procedimiento']],
      ['¿Cómo?', 'Modo o procedimiento', ['Tiempo o fecha', 'Lugar o ubicación', 'Causa o motivo', 'Modo o procedimiento']],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'Al analizar una afirmación en un reactivo de falso o verdadero, ¿qué rasgo suele delatar una generalización falsa?',
      explanation: 'Los cuantificadores absolutos sin matices suelen admitir contraejemplos claros.',
    }, 'Cuantificadores absolutos sin matices que admiten contraejemplos.', [
      'Uso de conectores condicionales que acotan el alcance del enunciado.',
      'Inclusión de términos técnicos definidos dentro de la asignatura.',
      'Referencia a un periodo histórico o a una magnitud medible concreta.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué estrategia resulta más eficaz al encontrarse con un reactivo difícil en una prueba cronometrada?',
      explanation: 'Marcarla para revisión y avanzar evita quedarse sin tiempo para reactivos que sí se dominan.',
    }, 'Anotarla para volver después, continuar con los demás y retomar al final.', [
      'Dedicar la mitad del tiempo total a ese único reactivo.',
      'Responder al azar todos los reactivos restantes para terminar antes.',
      'Reiniciar la prueba desde la primera pregunta borrando lo contestado.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En una encuesta con escala de frecuencia («Nunca / A veces / Casi siempre / Siempre»), ¿qué tipo de datos se recopilan?',
      explanation: 'Son categorías cerradas con un orden progresivo de intensidad o frecuencia (escala ordinal).',
    }, 'Datos cerrados ordenados por grados de frecuencia.', [
      'Relatos biográficos extensos sin categorización.',
      'Mediciones continuas de longitud en milímetros.',
      'Citas literarias en verso sin relación numérica.',
    ], s),
  ],

  // === 2.4.3.6 Respeto y valoración de la diversidad ===
  '2.4.3.6': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada acción comunitaria según promueva la Inclusión o reproduzca la Discriminación.' }, [
      ['inc', 'Práctica inclusiva'], ['dis', 'Práctica discriminatoria'],
    ], [
      ['Adaptar rampas y señalización táctil en espacios escolares públicos.', 'inc'],
      ['Impedir la participación en un club por origen étnico o lengua materna.', 'dis'],
      ['Ofrecer materiales bilingües en comunidades con lenguas originarias.', 'inc'],
      ['Asignar menos oportunidades laborales únicamente por motivos de edad o género.', 'dis'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué diferencia a un prejuicio de un análisis basado en hechos al convivir con personas de culturas distintas?',
      explanation: 'El prejuicio juzga anticipadamente sin fundamento ni conocimiento real de la persona.',
    }, 'El prejuicio emite un juicio previo infundado; el análisis valora conductas y evidencias reales.', [
      'El prejuicio se construye exclusivamente con datos estadísticos verificados.',
      'El análisis basado en hechos exige evitar cualquier diálogo intercultural.',
      'Ambos términos designan exactamente la misma actitud empática.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En México, ¿qué reconoce el artículo 2.º constitucional respecto a la composición de la Nación?',
      explanation: 'Reconoce que la Nación tiene una composición pluricultural sustentada originalmente en sus pueblos indígenas.',
    }, 'Su composición pluricultural y los derechos de los pueblos indígenas y afromexicanos.', [
      'La existencia de una única lengua oficial prohibiendo las lenguas originarias.',
      'La homogeneidad cultural absoluta de todas las entidades federativas.',
      'La separación administrativa de las regiones por creencias religiosas.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Por qué los estereotipos afectan negativamente la convivencia escolar y social?',
      explanation: 'Reducen a las personas a etiquetas rígidas que limitan sus derechos y fomentan la exclusión.',
    }, 'Porque encasillan a las personas en etiquetas rígidas y alimentan la exclusión.', [
      'Porque permiten conocer con exactitud las habilidades individuales de cada persona.',
      'Porque fortalecen la participación democrática en condiciones de igualdad.',
      'Porque eliminan por completo las diferencias culturales en la comunidad.',
    ], s),
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada concepto de convivencia democrática con su significado.' }, [
      ['Tolerancia activa', 'Respetar ideas, costumbres y creencias distintas dentro del marco de derechos', ['Respetar ideas, costumbres y creencias distintas dentro del marco de derechos', 'Asegurar que todas las personas participen sin barreras ni exclusión', 'Comprender la perspectiva y emociones de otra persona', 'Trato desfavorable injustificado basado en origen, género o condición']],
      ['Inclusión', 'Asegurar que todas las personas participen sin barreras ni exclusión', ['Respetar ideas, costumbres y creencias distintas dentro del marco de derechos', 'Asegurar que todas las personas participen sin barreras ni exclusión', 'Comprender la perspectiva y emociones de otra persona', 'Trato desfavorable injustificado basado en origen, género o condición']],
      ['Empatía', 'Comprender la perspectiva y emociones de otra persona', ['Respetar ideas, costumbres y creencias distintas dentro del marco de derechos', 'Asegurar que todas las personas participen sin barreras ni exclusión', 'Comprender la perspectiva y emociones de otra persona', 'Trato desfavorable injustificado basado en origen, género o condición']],
    ], s),
  ],

  // === 1.2.9 Estadística (reactivos visuales con gráficas reales reemplazando los "Gráfica B" rotos) ===
  '1.2.9': [
    (m) => mkTipo7({
      ...m,
      question: 'Observa la gráfica de barras de asistencia semanal al taller de robótica. ¿Cuál es la diferencia entre el día con mayor asistencia y el día con menor asistencia?',
      explanation: 'Máximo = 34 (jueves), mínimo = 16 (lunes); 34 − 16 = 18 estudiantes.',
      canvasSpec: {
        kind: 'bar-chart', title: 'Asistencia semanal al taller de robótica',
        bars: [{ label: 'Lun', value: 16 }, { label: 'Mar', value: 24 }, { label: 'Mié', value: 28 }, { label: 'Jue', value: 34 }, { label: 'Vie', value: 22 }],
      },
    }, '18', 18, 0.01),
    (m) => mkTipo7({
      ...m,
      question: 'Observa la gráfica de barras de préstamos de libros por área. ¿Cuántos libros se prestaron en total durante la semana?',
      explanation: '18 + 26 + 14 + 22 = 80 libros.',
      canvasSpec: {
        kind: 'bar-chart', title: 'Préstamos semanales por sección',
        bars: [{ label: 'Ciencia', value: 18 }, { label: 'Literatura', value: 26 }, { label: 'Historia', value: 14 }, { label: 'Arte', value: 22 }],
      },
    }, '80', 80, 0.01),
    (m) => mkTipo7({
      ...m,
      calculator: true,
      question: 'Con base en la gráfica circular de preferencias deportivas (120 estudiantes encuestados en total), ¿qué porcentaje eligió natación?',
      explanation: '30 / 120 × 100 = 25 %.',
      canvasSpec: {
        kind: 'pie-chart', title: 'Preferencia deportiva (n = 120)',
        slices: [{ label: 'Fútbol', value: 48 }, { label: 'Natación', value: 30 }, { label: 'Básquetbol', value: 24 }, { label: 'Atletismo', value: 18 }],
      },
    }, '25', 25, 0.01, '%'),
    (m) => mkTipo7({
      ...m,
      question: 'Observa la gráfica de temperatura registrada a lo largo del día. ¿Cuántos grados aumentó la temperatura entre las 6 h y las 14 h?',
      explanation: 'De 12 °C a las 6 h subió a 27 °C a las 14 h: 27 − 12 = 15 °C.',
      canvasSpec: {
        kind: 'line-graph', title: 'Temperatura ambiental durante el día',
        xLabel: 'Hora del día', yLabel: 'Temperatura (°C)', xRange: [6, 18], yRange: [0, 32],
        points: [[6, 12], [10, 19], [14, 27], [18, 21]],
        highlight: [[6, 12, '12 °C'], [14, 27, '27 °C']],
      },
    }, '15', 15, 0.01, '°C'),
  ],

  // === 2.2.15 Diagramas, gráficas y tablas (reactivos con gráficas reales Canvas) ===
  '2.2.15': [
    (m) => mkTipo7({
      ...m,
      calculator: true,
      question: 'Observa la gráfica de barras sobre producción mensual de paneles solares. ¿Cuál fue el promedio mensual de producción en el cuatrimestre?',
      explanation: '(40 + 55 + 45 + 60) / 4 = 200 / 4 = 50 paneles.',
      canvasSpec: {
        kind: 'bar-chart', title: 'Paneles solares ensamblados por mes',
        bars: [{ label: 'Ene', value: 40 }, { label: 'Feb', value: 55 }, { label: 'Mar', value: 45 }, { label: 'Abr', value: 60 }],
      },
    }, '50', 50, 0.01),
    (m) => mkTipo7({
      ...m,
      calculator: true,
      question: 'Observa la gráfica circular de gastos mensuales de un proyecto ($2,000 en total). ¿Cuántos grados mide el sector correspondiente a Materiales?',
      explanation: '700 / 2000 × 360° = 126°.',
      canvasSpec: {
        kind: 'pie-chart', title: 'Distribución del presupuesto ($2,000)',
        slices: [{ label: 'Materiales', value: 700 }, { label: 'Equipo', value: 500 }, { label: 'Logística', value: 400 }, { label: 'Difusión', value: 400 }],
      },
    }, '126', 126, 0.1, '°'),
  ],

  // === 3.3.1.2 Física — Cinemática con gráfica v(t) real ===
  '3.3.1.2': [
    (m) => mkTipo7({
      ...m,
      calculator: true,
      question: 'Observa la gráfica velocidad-tiempo $v(t)$ de un vehículo en línea recta. ¿Cuál es la distancia total recorrida (en metros) durante los primeros $6\\text{ s}$? (área bajo la curva)',
      explanation: 'Triángulo de 0 a 2 s: $(2\\times 10)/2 = 10\\text{ m}$; rectángulo de 2 a 6 s: $4\\times 10 = 40\\text{ m}$; total = $50\\text{ m}$.',
      canvasSpec: {
        kind: 'line-graph', title: 'Velocidad v(t) de un vehículo',
        xLabel: 'Tiempo t (s)', yLabel: 'Velocidad v (m/s)', xRange: [0, 6], yRange: [0, 14],
        points: [[0, 0], [2, 10], [6, 10]],
        highlight: [[2, 10, '(2, 10)'], [6, 10, '(6, 10)']],
      },
    }, '50', 50, 0.05, 'm'),
  ],

  // === 2.4.1.1 Geografía — Coordenadas y escala con apoyo visual directo ===
  '2.4.1.1': [
    (m, s) => mkTipo4({
      ...m,
      question: 'Observa la red de paralelos y meridianos. El punto marcado en $30^\\circ\\text{ S}, 60^\\circ\\text{ O}$ se ubica en los hemisferios:',
      explanation: 'Latitud Sur (debajo del Ecuador) y longitud Oeste (a la izquierda de Greenwich): Sur y occidental.',
      canvasSpec: { kind: 'geo-grid', title: 'Ubicación de coordenadas en la red geográfica', lat: -30, lon: -60, pointLabel: 'P(30°S, 60°O)' },
    }, 'Sur y occidental.', ['Norte y occidental.', 'Sur y oriental.', 'Norte y oriental.'], s),
  ],
};

function getExtraOriginals(topicRef) {
  return EXTRA_SPECS[topicRef] || [];
}

module.exports = { getExtraOriginals };
