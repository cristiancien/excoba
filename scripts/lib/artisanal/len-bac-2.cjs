'use strict';
// Banco 100% artesanal EXCOBA: Lenguaje Bachillerato (Bloque 2: 3.5.1.5, 3.5.1.6, 3.5.1.7, 3.5.2.1).
const { q4, q5, q6, q12 } = require('./helpers.cjs');

module.exports = {
  '3.5.1.5': [
    q4(
      'Una enfermera jubilada publica un libro dedicado exclusivamente a su participación en la brigada sanitaria de 1985, sin relatar su niñez ni el resto de su vida. ¿A qué texto personal histórico corresponde?',
      'Memoria',
      ['Autobiografía', 'Diario personal', 'Cuaderno de viaje'],
      'La memoria se concentra en un periodo, episodio o experiencia significativa del pasado del autor, sin abarcar necesariamente toda su trayectoria vital.'
    ),
    q4(
      'En una libreta fechada el 14 de octubre, un estudiante escribe esa misma noche el desconcierto que sintió al discutir con su entrenador. ¿Qué rasgo distingue este diario personal de una autobiografía?',
      'La inmediatez temporal de un registro cotidiano sin perspectiva global de la vida',
      ['El uso obligado de tercera persona para distanciar al narrador del hecho', 'La inclusión de fuentes documentales externas que validen cada acontecimiento', 'La organización temática por capítulos redactados varias décadas después'],
      'El diario registra vivencias cercanas al instante en que ocurren y se ordena por fechas, a diferencia de la mirada retrospectiva total de la autobiografía.'
    ),
    q4(
      'Una alumna recorre la Sierra Gorda y combina mapas trazados a mano, comentarios sobre el clima, emociones al cruzar un puente y apuntes sobre la flora. ¿Por qué ese texto es un cuaderno de viaje y no un reporte técnico?',
      'Integra observaciones del trayecto con impresiones subjetivas del desplazamiento',
      ['Sustituye las fechas reales por referencias ficticias para entretener al lector', 'Se dirige a una autoridad escolar con el fin de acreditar una práctica oficial', 'Omite cualquier dato geográfico y se limita a diálogos entre acompañantes'],
      'El cuaderno de viaje articula información del lugar recorrido con la mirada personal y experiencial de quien viaja.'
    ),
    q4(
      'Durante una reunión familiar, un tío cuenta en dos minutos cómo confundió la maleta de un músico en la central camionera y terminó abriendo un estuche con trompeta en casa. ¿Qué rasgo define esta anécdota?',
      'Relato breve centrado en un incidente singular con desenlace inmediato',
      ['Crónica extensa de una etapa histórica con análisis de sus consecuencias', 'Registro fechado de actividades pendientes organizado por días y horarios', 'Síntesis académica de las ideas principales expuestas por un conferencista'],
      'La anécdota es una narración corta, de tono cercano, enfocada en un suceso curioso, inesperado o ilustrativo.'
    ),
    q4(
      'Lee el fragmento de una carta: «Querida hermana, desde que mudaron el taller del abuelo siento una nostalgia rara cada vez que paso por esa calle». ¿Qué función del lenguaje predomina?',
      'Emotiva',
      ['Apelativa', 'Referencial', 'Metalingüística'],
      'La función emotiva o expresiva centra el mensaje en el estado de ánimo, los sentimientos y la interioridad del emisor.'
    ),
    q4(
      'En el cierre de una carta familiar se lee: «Avísame mañana temprano si llegarás a comer para apartarte un lugar en la mesa». ¿Qué efecto comunicativo persigue la función apelativa en ese enunciado?',
      'Provocar una respuesta o acción concreta en el destinatario',
      ['Describir con neutralidad una costumbre doméstica sin esperar reacción', 'Explicar el significado contextual de un modismo empleado en la familia', 'Comprobar únicamente si el canal postal funciona sin contratiempos'],
      'La función apelativa o conativa orienta el enunciado hacia el receptor para influir en su conducta u obtener una respuesta.'
    ),
    q4(
      'Durante un semestre de laboratorio, un estudiante anota por fecha cada paso de su experimento, las variaciones de pH observadas y los ajustes realizados tras cada falla. ¿Qué texto personal escolar elabora?',
      'Bitácora',
      ['Agenda', 'Cuaderno de viaje', 'Anécdota'],
      'La bitácora escolar documenta de manera secuencial procesos, hallazgos, incidencias y reflexiones a lo largo de una actividad o proyecto.'
    ),
    q4(
      '¿Qué necesidad escolar resuelve principalmente una agenda a diferencia de una bitácora?',
      'Programar plazos, tareas futuras y compromisos distribuidos en el tiempo',
      ['Reconstruir con detalle las causas de un error ocurrido en un experimento', 'Resumir en diagramas las teorías explicadas por un docente en clase', 'Narrar de forma introspectiva vivencias afectivas al concluir la jornada'],
      'La agenda cumple una función prospectiva de planeación y administración del tiempo, mientras la bitácora registra procesos ya ejecutados.'
    ),
    q4(
      'Al tomar apuntes de una clase de biología, ¿qué práctica vuelve realmente eficaz este texto personal escolar para el estudio posterior?',
      'Jerarquizar conceptos clave mediante abreviaturas y relaciones propias',
      ['Transcribir cada palabra del docente sin distinguir ejemplos de definiciones', 'Redactar el contenido en forma de carta dirigida a un compañero ausente', 'Reemplazar los términos científicos por expresiones coloquiales imprecisas'],
      'Los buenos apuntes seleccionan, sintetizan y estructuran la información relevante para facilitar la comprensión y el repaso.'
    ),
    q4(
      'Un texto personal abunda en verbos en primera persona, diminutivos afectivos y adjetivos valorativos. ¿A qué propiedad interna responde esa configuración lingüística?',
      'A la subjetividad del emisor al construir el discurso desde su experiencia',
      ['A la objetividad verificable propia de los documentos normativos', 'A la impersonalidad sintáctica que oculta la identidad de quien escribe', 'A la precisión terminológica exigida por un informe experimental'],
      'En los textos personales el enunciador se involucra abiertamente, lo que se refleja en marcas de primera persona y valoración subjetiva.'
    ),
    q4(
      'Un joven cierra una carta dirigida a su mejor amigo de la secundaria con la frase: «Sin más por el momento, quedo a sus apreciables órdenes». ¿Qué desacierto comunicativo comete?',
      'Aplica un registro protocolario ajeno a la confianza de una carta familiar',
      ['Transgrede la función poética al omitir metáforas en la despedida', 'Confunde el saludo inicial con la indicación de lugar y fecha', 'Introduce un lenguaje técnico propio de los apuntes de laboratorio'],
      'La carta personal entre cercanos exige adecuación al vínculo de confianza; una fórmula burocrática genera un desajuste de registro.'
    ),
    q4(
      'En su autobiografía, un escritor de sesenta años juzga con ironía la terquedad con que abandonó la universidad a los veinte. ¿Qué relación temporal y enunciativa se manifiesta ahí?',
      'El contraste entre el yo narrador adulto y el yo protagonista del pasado',
      ['La coincidencia exacta entre el momento vivido y el instante de escritura', 'La sustitución de la experiencia propia por testimonios de terceros', 'La ausencia de orden temporal para imitar un mensaje telegráfico'],
      'La autobiografía se construye desde el presente de la escritura, lo que permite reinterpretar al yo pasado con distancia reflexiva.'
    ),
    q4(
      '¿Qué texto personal suele articular de manera natural la función emotiva y la apelativa dentro de un intercambio dirigido a un destinatario específico?',
      'La carta familiar',
      ['Los apuntes de clase', 'La agenda escolar', 'La bitácora de laboratorio'],
      'En la carta familiar el emisor comparte sentimientos o vivencias y, al mismo tiempo, interpela directamente al receptor para mantener el diálogo.'
    ),
    q5(
      'Clasifica cada texto personal según su subtipo: histórico o escolar.',
      [['h', 'Textos personales históricos'], ['e', 'Textos personales escolares']],
      [
        ['Relato retrospectivo de un músico sobre su niñez y carrera en primera persona', 'h'],
        ['Libreta con impresiones y croquis de una travesía por pueblos de Chiapas', 'h'],
        ['Registro fechado de pasos e incidencias en la siembra de un huerto didáctico', 'e'],
        ['Síntesis esquemática de definiciones y ejemplos tomada durante una cátedra', 'e'],
      ],
      'Autobiografía y cuaderno de viaje pertenecen al ámbito histórico personal; bitácora y apuntes corresponden al ámbito escolar.'
    ),
    q5(
      'Clasifica cada enunciado de textos personales según la función del lenguaje predominante.',
      [['em', 'Función emotiva'], ['ap', 'Función apelativa']],
      [
        ['Me llena de alivio saber que al fin recuperaron el patio de la casa vieja', 'em'],
        ['Qué impotencia sentí hoy al comprobar que nadie escuchó nuestra propuesta', 'em'],
        ['Escríbeme en cuanto bajes del autobús para confirmar que llegaste bien', 'ap'],
        ['No olvides llevar las llaves del taller antes de las ocho de la mañana', 'ap'],
      ],
      'Los enunciados emotivos expresan estados internos del hablante; los apelativos buscan inducir una acción en el receptor.'
    ),
    q6(
      'Ordena de inicio a cierre las partes convencionales de una carta personal.',
      [
        'Lugar y fecha en que se redacta el mensaje',
        'Saludo o vocativo acorde con la confianza del vínculo',
        'Cuerpo con desarrollo de vivencias y despedida afectuosa',
        'Firma del remitente y posdata breve en caso necesario',
      ],
      'La estructura epistolar personal comienza situando tiempo y lugar, abre con el vocativo, despliega el cuerpo y cierra con firma y posible posdata.'
    ),
    q6(
      'Ordena las etapas lógicas para redactar una autobiografía coherente.',
      [
        'Recopilar recuerdos, fechas clave y acontecimientos formativos',
        'Elegir un eje narrativo y definir la secuencia de los episodios',
        'Redactar en primera persona integrando hechos y reflexión personal',
        'Revisar la coherencia temporal, la ortografía y el tono expresivo',
      ],
      'Primero se reúne la memoria personal, luego se planifica el hilo conductor, después se redacta y finalmente se corrige.'
    ),
    q12(
      'Relaciona cada situación de escritura con el texto personal que corresponde.',
      [
        ['Narrar un episodio breve y gracioso vivido durante una excursión', 'Anécdota', ['Anécdota', 'Memoria', 'Diario personal', 'Cuaderno de viaje']],
        ['Registrar cada noche conflictos y alegrías sin intención de publicarlos', 'Diario personal', ['Anécdota', 'Memoria', 'Diario personal', 'Cuaderno de viaje']],
        ['Evocar desde la madurez los años vividos durante un exilio político', 'Memoria', ['Anécdota', 'Memoria', 'Diario personal', 'Cuaderno de viaje']],
      ],
      'La anécdota condensa un incidente breve; el diario registra lo cotidiano por fecha; la memoria reconstruye una etapa relevante.'
    ),
    q12(
      'Relaciona cada necesidad estudiantil con el texto personal escolar adecuado.',
      [
        ['Controlar fechas de exámenes, entregas y asesorías del bimestre', 'Agenda', ['Agenda', 'Bitácora', 'Apuntes de clase', 'Autobiografía']],
        ['Documentar semana a semana el progreso y fallas de un prototipo solar', 'Bitácora', ['Agenda', 'Bitácora', 'Apuntes de clase', 'Autobiografía']],
        ['Condensar los argumentos clave expuestos por la profesora de filosofía', 'Apuntes de clase', ['Agenda', 'Bitácora', 'Apuntes de clase', 'Autobiografía']],
      ],
      'La agenda organiza compromisos futuros, la bitácora da seguimiento a un proceso y los apuntes sintetizan contenidos de clase.'
    ),
    q12(
      'Relaciona cada rasgo discursivo con el concepto de los textos personales que ilustra.',
      [
        ['Uso de expresiones afectivas y juicios de valor del enunciador', 'Subjetividad', ['Subjetividad', 'Adecuación de registro', 'Perspectiva retrospectiva', 'Función apelativa']],
        ['Elección de trato cercano y léxico cotidiano al escribir a un primo', 'Adecuación de registro', ['Subjetividad', 'Adecuación de registro', 'Perspectiva retrospectiva', 'Función apelativa']],
        ['Reinterpretación de decisiones juveniles desde la mirada adulta', 'Perspectiva retrospectiva', ['Subjetividad', 'Adecuación de registro', 'Perspectiva retrospectiva', 'Función apelativa']],
      ],
      'Cada rasgo refleja una propiedad interna o comunicativa esencial de los textos personales.'
    ),
  ],

  '3.5.1.6': [
    q4(
      'Un artículo de divulgación detalla cómo el aumento de la temperatura oceánica expulsa las algas simbióticas de los corales y provoca su blanqueamiento. ¿Cuál es su propósito comunicativo central?',
      'Explicar un fenómeno con rigor y claridad para ampliar la comprensión del lector',
      ['Persuadir al lector de afiliarse a una organización política determinada', 'Relatar en primera persona el asombro estético de un viaje submarino', 'Emitir una orden administrativa obligatoria sobre el acceso a las playas'],
      'El texto expositivo busca informar y hacer comprensible un tema de forma ordenada, clara y objetiva.'
    ),
    q4(
      'El primer párrafo de un texto sobre resistencia antimicrobiana presenta la magnitud del problema y anuncia que examinará sus causas biológicas, médicas y agrícolas. ¿Qué función estructural cumple?',
      'Delimitar el objeto de estudio y anticipar el recorrido del desarrollo',
      ['Recapitular los hallazgos finales antes de presentar las referencias', 'Refutar las opiniones personales de autores que discrepan del autor', 'Sustituir la explicación técnica por anécdotas destinadas a entretener'],
      'La introducción sitúa el tema, muestra su relevancia y orienta al lector sobre los ejes que se desplegarán en el desarrollo.'
    ),
    q4(
      'Lee el fragmento: «La membrana plasmática actúa de modo semejante a una aduana selectiva que permite el paso de ciertos nutrientes y bloquea sustancias nocivas». ¿Qué recurso explicativo se emplea?',
      'Analogía',
      ['Definición', 'Reformulación', 'Citación'],
      'La analogía aclara un concepto desconocido o complejo comparándolo estructuralmente con una realidad familiar para el lector.'
    ),
    q4(
      'En un texto de física se afirma: «La sublimación es el cambio de estado mediante el cual una sustancia pasa directamente de sólido a gas sin atravesar la fase líquida». ¿Qué recurso explicativo aparece?',
      'Definición',
      ['Ejemplificación', 'Analogía', 'Citación'],
      'La definición delimita con precisión los rasgos esenciales que caracterizan un concepto dentro de una disciplina.'
    ),
    q4(
      'Observa el enunciado: «Los metales alcalinos son altamente reactivos; en otras palabras, tienden a combinarse con facilidad con otros elementos al perder un electrón». ¿Qué recurso introduce el conector subrayado?',
      'Reformulación',
      ['Ejemplificación', 'Citación', 'Analogía'],
      'La reformulación vuelve a expresar una idea previa en términos más accesibles mediante marcadores como «es decir» o «en otras palabras».'
    ),
    q4(
      'Un ensayo divulgativo sobre glaciares incluye entre comillas una cifra y una sentencia del último informe climatológico internacional acompañada de autor y año. ¿Qué aporta esta citación?',
      'Sustenta la explicación con respaldo verificable y delimita la voz ajena',
      ['Reemplaza la necesidad de organizar el texto en introducción y conclusión', 'Transforma el registro expositivo en un relato de tono confesional', 'Elimina el empleo de tecnicismos para simplificar el vocabulario'],
      'La citación otorga rigor y credibilidad al discurso expositivo al atribuir datos o conceptos a fuentes especializadas.'
    ),
    q4(
      'En una explicación sobre genética se lee: «El vocablo fenotipo proviene del griego phainein, mostrarse, y nombra el conjunto de rasgos observables de un organismo». ¿Qué función del lenguaje se activa al explicar el origen del término?',
      'Metalingüística',
      ['Emotiva', 'Apelativa', 'Fática'],
      'La función metalingüística aparece cuando el lenguaje se utiliza para aclarar el significado, la etimología o el uso de las propias palabras.'
    ),
    q4(
      '¿Por qué en el desarrollo de un texto expositivo sobre tectónica de placas predomina la función referencial?',
      'Porque el mensaje se orienta hacia hechos verificables del entorno sin juicios afectivos',
      ['Porque busca conmover al receptor mediante imágenes sensoriales originales', 'Porque intenta modificar la conducta inmediata del lector con mandatos', 'Porque se concentra en verificar si el canal de comunicación sigue abierto'],
      'La función referencial o informativa prioriza la transmisión objetiva de datos, relaciones y procesos del referente.'
    ),
    q4(
      'En el último párrafo de una exposición sobre energías renovables, el autor introduce estadísticas inéditas sobre pesca industrial que no había mencionado antes. ¿Qué principio de redacción expositiva rompe?',
      'La conclusión debe sintetizar lo expuesto sin abrir asuntos ajenos al desarrollo',
      ['La conclusión debe redactarse siempre en forma de diálogo entre especialistas', 'El cierre exige incorporar al menos tres definiciones técnicas nuevas', 'La conclusión debe sustituir los conectores lógicos por signos de exclamación'],
      'El cierre expositivo condensa las ideas fundamentales y proyecta implicaciones derivadas del desarrollo, sin introducir temas sin sustento previo.'
    ),
    q4(
      'Un texto sobre la contaminación acústica se organiza en tres bloques: fuentes urbanas de ruido, efectos fisiológicos en el oído humano y medidas arquitectónicas de mitigación. ¿Qué propiedad muestra esa secuencia?',
      'Progresión temática articulada en subtemas coherentes',
      ['Alternancia arbitraria de anécdotas personales sin vínculo causal', 'Estructura narrativa basada en conflicto dramático y clímax final', 'Disposición circular que repite la misma definición en cada párrafo'],
      'En el desarrollo expositivo la información avanza de manera ordenada y jerárquica mediante subtemas conectados lógicamente.'
    ),
    q4(
      'Lee el enunciado: «Diversas plantas halófitas toleran suelos con elevada salinidad; tal es el caso del mangle rojo y la salicornia». ¿Qué recurso explicativo se utiliza en la segunda parte?',
      'Ejemplificación',
      ['Analogía', 'Definición', 'Reformulación'],
      'La ejemplificación concreta un concepto general presentando casos particulares reconocibles que ilustran la afirmación.'
    ),
    q4(
      '¿Qué combinación de rasgos lingüísticos refuerza la objetividad de un texto expositivo científico?',
      'Tercera persona, modo indicativo, construcciones impersonales y léxico preciso',
      ['Primera persona del singular, exclamaciones afectivas y diminutivos', 'Imperativos constantes, hipérboles coloquiales y preguntas retóricas', 'Rima consonante, metáforas ambiguas y cambios bruscos de narrador'],
      'El estilo expositivo objetivo evita marcas emocionales y recurre a estructuras impersonales, presente atemporal e indicativo.'
    ),
    q4(
      'Completa el enunciado con el conector expositivo adecuado: «La deforestación reduce la infiltración de agua de lluvia en el subsuelo; ________, disminuye la recarga de los mantos acuíferos».',
      'por consiguiente',
      ['sin embargo', 'a pesar de ello', 'en cambio'],
      'La segunda proposición expresa un efecto directo de la primera, por lo que requiere un conector consecutivo como «por consiguiente».'
    ),
    q5(
      'Clasifica cada fragmento expositivo según la función lingüística que predomina en él.',
      [['ref', 'Función referencial'], ['met', 'Función metalingüística']],
      [
        ['El mercurio permanece en estado líquido a temperatura ambiente y presión estándar', 'ref'],
        ['La cordillera de los Andes se extiende a lo largo del borde occidental de Sudamérica', 'ref'],
        ['El término isotermo se forma con raíces griegas que aluden a igual temperatura', 'met'],
        ['En química, el vocablo mol designa la unidad que cuantifica cantidad de sustancia', 'met'],
      ],
      'La función referencial informa sobre fenómenos del mundo; la metalingüística aclara el significado o estructura de los términos.'
    ),
    q5(
      'Clasifica cada enunciado según el recurso explicativo empleado.',
      [['ana', 'Analogía'], ['refo', 'Reformulación']],
      [
        ['El sistema circulatorio funciona de forma parecida a una red de tuberías presurizadas', 'ana'],
        ['Los algoritmos de compresión actúan como quien dobla ropa para ocupar menos espacio', 'ana'],
        ['El agua es un disolvente polar; es decir, sus moléculas tienen carga eléctrica asimétrica', 'refo'],
        ['La especie es endémica, dicho de otro modo, habita exclusivamente en una región', 'refo'],
      ],
      'La analogía establece semejanza con otro dominio; la reformulación parafrasea un enunciado técnico con mayor claridad.'
    ),
    q5(
      'Clasifica los enunciados según su adecuación al registro expositivo objetivo.',
      [['obj', 'Adecuado al registro expositivo'], ['sub', 'Impropio por sesgo subjetivo']],
      [
        ['Los registros satelitales muestran una reducción gradual del hielo ártico desde 1980', 'obj'],
        ['Se denomina simbiosis a la interacción estrecha y prolongada entre dos especies', 'obj'],
        ['Resulta indignante y absurdo que nadie valore la increíble belleza de los musgos', 'sub'],
        ['A mi parecer, este experimento tan aburrido jamás convencerá a la gente inteligente', 'sub'],
      ],
      'El registro expositivo presenta datos y conceptos con precisión y neutralidad, evitando descalificaciones o emociones personales.'
    ),
    q6(
      'Ordena los párrafos para formar un texto expositivo coherente sobre los humedales urbanos.',
      [
        'Los humedales urbanos son ecosistemas acuáticos rodeados por ciudades que cumplen funciones ecológicas vitales',
        'Su vegetación y suelos esponjosos absorben excedentes de lluvia y filtran contaminantes antes de que lleguen a los ríos',
        'Pese a estos beneficios, el relleno de terrenos y las descargas residuales han reducido drásticamente su superficie',
        'En síntesis, conservar estos espacios resulta clave para mitigar inundaciones y preservar la biodiversidad local',
      ],
      'La progresión expositiva va de la presentación y definición del tema hacia su funcionamiento, sus amenazas y la síntesis final.'
    ),
    q6(
      'Ordena secuencialmente las etapas recomendadas para redactar un texto expositivo riguroso.',
      [
        'Delimitar el tema, el propósito informativo y el perfil del lector',
        'Investigar en fuentes confiables y organizar las ideas en un esquema jerárquico',
        'Redactar introducción, desarrollo con recursos explicativos y conclusión',
        'Revisar la progresión temática, la precisión terminológica y la ortografía',
      ],
      'Una redacción expositiva sólida parte de la planeación e investigación, pasa por la textualización estructurada y culmina en la revisión.'
    ),
    q12(
      'Relaciona cada enunciado sobre la memoria humana con el recurso explicativo que utiliza.',
      [
        ['La consolidación es el proceso que estabiliza un recuerdo recién adquirido', 'Definición', ['Definición', 'Ejemplificación', 'Analogía', 'Citación']],
        ['La memoria de trabajo opera como un escritorio donde solo caben pocos documentos a la vez', 'Analogía', ['Definición', 'Ejemplificación', 'Analogía', 'Citación']],
        ['Recordar una bicicleta o atarse las agujetas ilustra la memoria procedimental', 'Ejemplificación', ['Definición', 'Ejemplificación', 'Analogía', 'Citación']],
      ],
      'Cada enunciado recurre a una estrategia explicativa distinta para facilitar la comprensión del lector.'
    ),
    q12(
      'Relaciona cada apartado del texto expositivo con su función estructural específica.',
      [
        ['Presenta el fenómeno, su importancia y el enfoque que guiará el texto', 'Introducción', ['Introducción', 'Desarrollo', 'Conclusión', 'Bibliografía']],
        ['Despliega subtemas mediante definiciones, ejemplos y relaciones causales', 'Desarrollo', ['Introducción', 'Desarrollo', 'Conclusión', 'Bibliografía']],
        ['Integra las ideas centrales expuestas y formula una síntesis de cierre', 'Conclusión', ['Introducción', 'Desarrollo', 'Conclusión', 'Bibliografía']],
      ],
      'La estructura tripartita organiza el texto expositivo para conducir al lector de lo general a la explicación detallada y al cierre integrador.'
    ),
  ],

  '3.5.1.7': [
    q4(
      'Un volumen académico estudia de forma exhaustiva la producción de grana cochinilla en Oaxaca durante el siglo XVIII, cruzando archivos parroquiales y tratados económicos. ¿Qué texto expositivo es?',
      'Monografía',
      ['Biografía', 'Crónica periodística', 'Reseña descriptiva'],
      'La monografía aborda en profundidad un solo tema delimitado con rigor documental y estructura sistemática.'
    ),
    q4(
      '¿Qué rasgo distingue esencialmente a una biografía histórica de una autobiografía?',
      'Reconstruye en tercera persona la vida de otra persona a partir de fuentes verificables',
      ['Recopila apuntes inmediatos fechados día a día durante un viaje', 'Excluye el contexto social para centrarse solo en emociones íntimas', 'Adopta el formato de preguntas y respuestas transcritas en directo'],
      'La biografía es un texto expositivo histórico en tercera persona sustentado en investigación sobre la trayectoria de un individuo.'
    ),
    q4(
      'Una nota sobre el hallazgo de una fosa paleontológica en Coahuila abre con el descubrimiento, los responsables y el lugar, y deja para el final antecedentes del terreno. ¿Qué estructura emplea?',
      'Pirámide invertida',
      ['Secuencia cronológica inversa', 'Estructura dialógica abierta', 'Organización en llaves jerárquicas'],
      'La noticia tradicional usa la pirámide invertida: coloca los datos más trascendentes al inicio y los detalles secundarios al final.'
    ),
    q4(
      'Un periodista relata hora por hora el operativo vecinal tras el desbordamiento de un río en Tabasco, combinando testimonio directo en el sitio con una narración detallada. ¿A qué género corresponde?',
      'Crónica',
      ['Noticia breve', 'Monografía', 'Reporte de investigación'],
      'La crónica periodística narra un acontecimiento siguiendo un orden temporal y aporta la mirada presencial e interpretativa del cronista.'
    ),
    q4(
      'Tras cuatro meses de indagación, un medio publica un texto extenso sobre fugas de agua potable que reúne mapas, presupuestos, testimonios técnicos e historia de la red hidráulica. ¿Qué género es?',
      'Reportaje',
      ['Noticia', 'Biografía', 'Reseña descriptiva'],
      'El reportaje es un género periodístico de investigación profunda que explora causas, antecedentes y múltiples voces en torno a un tema.'
    ),
    q4(
      'Una revista cultural dialoga con una compositora para explorar su formación infantil, sus manías al escribir partituras y su visión del oficio, sin limitarse a un estreno reciente. ¿Qué texto es?',
      'Entrevista de semblanza',
      ['Noticia informativa', 'Reseña descriptiva', 'Reporte de laboratorio'],
      'La entrevista de semblanza o perfil busca retratar la personalidad, trayectoria y forma de pensar del entrevistado.'
    ),
    q4(
      '¿Cuál es la función primordial de la entrada o lead en una noticia periodística?',
      'Sintetizar el núcleo del suceso respondiendo las interrogantes informativas esenciales',
      ['Ofrecer la valoración moral del periodista sobre los implicados en el hecho', 'Listar las fuentes bibliográficas consultadas a lo largo de varios meses', 'Presentar el índice temático de capítulos en los que se divide el libro'],
      'La entrada condensa en el primer párrafo qué ocurrió, quién participó, cuándo, dónde y, si aplica, cómo o por qué.'
    ),
    q4(
      'Un equipo de bachillerato entrega un documento con planteamiento del problema, hipótesis, marco teórico, metodología de muestreo, resultados en gráficas y conclusiones. ¿Qué texto expositivo escolar redactó?',
      'Reporte de investigación',
      ['Reseña descriptiva', 'Biografía histórica', 'Crónica escolar'],
      'El reporte de investigación comunica formalmente el diseño, la ejecución y los hallazgos de un estudio sistemático.'
    ),
    q4(
      'Un estudiante redacta un texto de una cuartilla donde proporciona la ficha editorial de un libro de astronomía y resume el contenido de cada capítulo sin emitir elogios ni reproches. ¿Qué género produjo?',
      'Reseña descriptiva',
      ['Reseña crítica', 'Reportaje periodístico', 'Monografía histórica'],
      'La reseña descriptiva informa sobre los datos y la estructura general de una obra de manera objetiva, sin evaluarla valorativamente.'
    ),
    q4(
      '¿En qué radica la diferencia principal entre la noticia y el reportaje dentro del periodismo informativo?',
      'La noticia prioriza la actualidad inmediata del hecho; el reportaje profundiza en causas y contexto',
      ['La noticia se escribe en verso narrativo; el reportaje prescinde de declaraciones', 'La noticia admite juicios personales; el reportaje prohíbe mencionar fechas', 'La noticia investiga durante meses; el reportaje resume libros literarios'],
      'Mientras la noticia responde con rapidez a un acontecimiento reciente, el reportaje amplía la investigación con múltiples fuentes y perspectiva.'
    ),
    q4(
      'En un reporte de investigación escolar sobre calidad del agua en bebederos, ¿por qué resulta indispensable el apartado de metodología?',
      'Permite conocer los procedimientos e instrumentos para evaluar la validez y replicabilidad',
      ['Sustituye las conclusiones finales para ahorrar extensión en el documento', 'Permite incluir agradecimientos familiares y anécdotas de los autores', 'Reemplaza la consulta de referencias teóricas previas sobre el tema'],
      'La metodología explica cómo se obtuvieron y analizaron los datos, condición esencial para comprobar el rigor del estudio.'
    ),
    q4(
      'Un docente solicita analizar el impacto de la imprenta en la Nueva España mediante un texto extenso con índice, delimitación precisa y aparato crítico de fuentes. ¿Qué género está pidiendo?',
      'Monografía',
      ['Entrevista', 'Noticia', 'Crónica'],
      'La monografía examina a fondo un tema acotado integrando información documentada en apartados articulados.'
    ),
    q4(
      '¿Qué rasgo formal distingue de inmediato a una entrevista escrita frente a una noticia o una crónica?',
      'La alternancia explícita entre preguntas del entrevistador y respuestas textuales del entrevistado',
      ['La ausencia total de titular o presentación introductoria del personaje', 'El uso exclusivo de tablas estadísticas sin fragmentos declarativos', 'La narración en orden inverso comenzando por el final del diálogo'],
      'La entrevista periodística estructura el texto alrededor del intercambio directo de interrogantes y declaraciones atribuidas a una fuente viva.'
    ),
    q5(
      'Clasifica cada texto expositivo según su clasificación general: periodístico o histórico/escolar.',
      [['per', 'Textos expositivos periodísticos'], ['he', 'Textos expositivos históricos o escolares']],
      [
        ['Nota sobre la apertura de una nueva línea de transporte eléctrico en la ciudad', 'per'],
        ['Investigación multimedia de largo aliento sobre migración de aves en el Pacífico', 'per'],
        ['Estudio documental sobre la arquitectura hidráulica de Teotihuacán', 'he'],
        ['Síntesis objetiva de los apartados de un manual de ecología recién publicado', 'he'],
      ],
      'Noticia y reportaje pertenecen al ámbito periodístico; monografía y reseña descriptiva corresponden al ámbito histórico y escolar.'
    ),
    q5(
      'Clasifica cada rasgo según el género periodístico que mejor lo caracteriza.',
      [['not', 'Noticia'], ['cro', 'Crónica']],
      [
        ['Aplica la pirámide invertida para jerarquizar datos de mayor a menor relevancia', 'not'],
        ['Busca neutralidad estricta y rapidez informativa ante un hecho reciente', 'not'],
        ['Relata los sucesos siguiendo una secuencia temporal detallada del desarrollo', 'cro'],
        ['Incorpora matices descriptivos y la mirada presencial del reportero en el lugar', 'cro'],
      ],
      'La noticia prioriza la condensación jerárquica objetiva; la crónica privilegia la narración secuencial y testimonial.'
    ),
    q6(
      'Ordena los apartados propios de un reporte de investigación escolar.',
      [
        'Introducción con planteamiento del problema, objetivos e hipótesis',
        'Marco teórico basado en antecedentes y conceptos fundamentales',
        'Metodología aplicada, presentación y análisis de resultados',
        'Conclusiones derivadas de los hallazgos y lista de referencias',
      ],
      'El reporte sigue la lógica científica: plantea el problema, lo fundamenta, muestra cómo investigó y qué encontró, y concluye con fuentes.'
    ),
    q6(
      'Ordena de mayor a menor prioridad informativa los componentes de una noticia en pirámide invertida.',
      [
        'Titular conciso que anuncia el hecho más relevante',
        'Entrada o lead que responde los datos esenciales del suceso',
        'Cuerpo con cifras, testimonios y detalles complementarios',
        'Remate con antecedentes o información contextual secundaria',
      ],
      'La pirámide invertida garantiza que el lector obtenga lo esencial desde el titular y la entrada antes de pasar a datos secundarios.'
    ),
    q12(
      'Relaciona cada género periodístico con el elemento que mejor lo define.',
      [
        ['Investigación profunda que explica causas, contexto y diversas perspectivas', 'Reportaje', ['Reportaje', 'Noticia', 'Crónica', 'Entrevista']],
        ['Relato secuencial de un acontecimiento con sello descriptivo del testigo', 'Crónica', ['Reportaje', 'Noticia', 'Crónica', 'Entrevista']],
        ['Diálogo planificado para obtener declaraciones directas de un especialista', 'Entrevista', ['Reportaje', 'Noticia', 'Crónica', 'Entrevista']],
      ],
      'Cada género periodístico expositivo cumple una función informativa y estructural diferenciada.'
    ),
    q12(
      'Relaciona cada tarea académica con el texto expositivo más adecuado.',
      [
        ['Presentar sin juicios de valor la estructura y temas de un libro recién editado', 'Reseña descriptiva', ['Reseña descriptiva', 'Monografía', 'Biografía', 'Reporte de investigación']],
        ['Exponer la trayectoria vital y aportes científicos de Marie Curie en tercera persona', 'Biografía', ['Reseña descriptiva', 'Monografía', 'Biografía', 'Reporte de investigación']],
        ['Comunicar hipótesis, pruebas experimentales y resultados sobre germinación', 'Reporte de investigación', ['Reseña descriptiva', 'Monografía', 'Biografía', 'Reporte de investigación']],
      ],
      'Cada propósito escolar exige el formato expositivo que mejor responde a su naturaleza documental o experimental.'
    ),
    q12(
      'Relaciona cada rasgo formal con el género expositivo donde resulta característico.',
      [
        ['Ficha bibliográfica inicial y resumen objetivo del contenido de una obra', 'Reseña descriptiva', ['Reseña descriptiva', 'Noticia', 'Reporte de investigación', 'Monografía']],
        ['Entrada inicial que concentra qué, quién, cuándo y dónde ocurrió', 'Noticia', ['Reseña descriptiva', 'Noticia', 'Reporte de investigación', 'Monografía']],
        ['Descripción explícita de muestra, instrumentos y análisis de datos', 'Reporte de investigación', ['Reseña descriptiva', 'Noticia', 'Reporte de investigación', 'Monografía']],
      ],
      'Reconocer la arquitectura propia de cada texto expositivo permite distinguir sus propósitos y contextos de uso.'
    ),
  ],
};
