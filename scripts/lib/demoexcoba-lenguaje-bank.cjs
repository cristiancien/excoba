'use strict';
// Banco original de Lenguaje y Literatura de Bachillerato (3.5.1.1 a 3.5.4.4) con filosofía EXCOBA.
// Combina clasificación conceptual (tipo 5), ordenamiento (tipo 6), relación de columnas (tipo 12)
// y selección con distractores homogéneos (tipo 4). CERO calcas y CERO "Respuesta modelo".

const { mkTipo4, mkTipo5, mkTipo6, mkTipo12 } = require('./demoexcoba-distractors.cjs');

const LENGUAJE_SPECS = {
  '3.5.1.1': [
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada enunciado con la función de la lengua que predomina en él.' }, [
      ['«¿Me escuchas bien desde el fondo del auditorio?»', 'Fática', ['Fática', 'Metalingüística', 'Apelativa', 'Referencial']],
      ['«El verbo "caber" es irregular en su conjugación en presente.»', 'Metalingüística', ['Fática', 'Metalingüística', 'Apelativa', 'Referencial']],
      ['«Entrega tu credencial en ventanilla antes de las catorce horas.»', 'Apelativa', ['Fática', 'Metalingüística', 'Apelativa', 'Referencial']],
    ], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada enunciado según predomine la función referencial o la función emotiva.' }, [
      ['ref', 'Función referencial'], ['emo', 'Función emotiva'],
    ], [
      ['El mercurio hierve a 356.7 °C bajo presión atmosférica estándar.', 'ref'],
      ['¡Qué alivio sentí al comprobar que todos llegaron a salvo!', 'emo'],
      ['La cuenca abarca tres municipios y dos reservas estatales.', 'ref'],
      ['Me entristece ver abandonado el teatro donde crecimos.', 'emo'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En el circuito de la comunicación, si una interferencia de audio impide oír la conferencia por videollamada, ¿qué elemento se ve afectado directamente?',
      explanation: 'El canal es el medio físico o tecnológico por el que viaja el mensaje; la falla es ruido en el canal.',
    }, 'El canal (por presencia de ruido técnico).', [
      'El referente temático de la conferencia.',
      'El código sintáctico del idioma español.',
      'La intención comunicativa del emisor.',
    ], s),
  ],

  '3.5.1.2': [
    (m, s) => mkTipo6({ ...m, question: 'Ordena las etapas del proceso de producción textual académica.' }, [
      'Planeación: definir propósito, destinatario y esquema de ideas.',
      'Redacción: desarrollar párrafos articulados con conectores lógicos.',
      'Revisión: evaluar coherencia, cohesión, rigor y adecuación del registro.',
      'Reescritura y corrección final de estilo, ortografía y formato.',
    ], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada propiedad textual según corresponda a Coherencia o a Cohesión.' }, [
      ['coh', 'Coherencia'], ['coes', 'Cohesión'],
    ], [
      ['Todas las ideas del ensayo se articulan en torno a una tesis central sin contradicciones.', 'coh'],
      ['Uso de pronombres y sinónimos para evitar repeticiones innecesarias.', 'coes'],
      ['Progresión lógica desde los antecedentes hasta la conclusión.', 'coh'],
      ['Empleo adecuado de conectores causales y adversativos entre oraciones.', 'coes'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'Al adaptar un informe científico para un público infantil de primaria, ¿qué propiedad textual se ajusta primordialmente?',
      explanation: 'La adecuación adapta el registro, vocabulario y tono al destinatario y situación comunicativa.',
    }, 'Adecuación', ['Cohesión léxica', 'Intertextualidad', 'Rima interna'], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'Durante la lectura analítica de un ensayo, ¿qué acción corresponde específicamente a la fase de poslectura?',
      explanation: 'La poslectura sintetiza, evalúa críticamente y relaciona lo leído con conocimientos previos.',
    }, 'Elaborar una síntesis crítica contrastando la tesis del autor con otras fuentes.', [
      'Revisar portada, índice y subtítulos antes de leer el primer párrafo.',
      'Subrayar términos desconocidos mientras se avanza en la primera lectura.',
      'Contar el número de páginas antes de abrir el capítulo inicial.',
    ], s),
  ],

  '3.5.1.3': [
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada prototipo textual con su propósito estructural.' }, [
      ['Argumentación', 'Sustentar una tesis mediante razones y contraargumentos', ['Sustentar una tesis mediante razones y contraargumentos', 'Presentar rasgos físicos o abstractos de un objeto o escenario', 'Explicar un tema de forma ordenada y objetiva', 'Intercambiar turnos verbales entre dos o más interlocutores']],
      ['Exposición', 'Explicar un tema de forma ordenada y objetiva', ['Sustentar una tesis mediante razones y contraargumentos', 'Presentar rasgos físicos o abstractos de un objeto o escenario', 'Explicar un tema de forma ordenada y objetiva', 'Intercambiar turnos verbales entre dos o más interlocutores']],
      ['Descripción', 'Presentar rasgos físicos o abstractos de un objeto o escenario', ['Sustentar una tesis mediante razones y contraargumentos', 'Presentar rasgos físicos o abstractos de un objeto o escenario', 'Explicar un tema de forma ordenada y objetiva', 'Intercambiar turnos verbales entre dos o más interlocutores']],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      stimulus: '«Si bien el transporte eléctrico reduce emisiones locales, su impacto ambiental real depende también de cómo se genera la electricidad que lo alimenta; por ello, la transición requiere energías limpias.»',
      question: '¿Qué prototipo textual predomina en el fragmento?',
      explanation: 'Plantea una concesión («Si bien...»), introduce una razón y deriva una conclusión o tesis.',
    }, 'Argumentación', ['Narración', 'Descripción', 'Diálogo'], s),
  ],

  '3.5.1.4': [
    (m, s) => mkTipo4({ ...m, question: 'En «El proyecto fue aprobado; _____, su presupuesto quedó sujeto a auditoría», ¿qué conector mantiene la coherencia?' }, 'no obstante', ['por lo tanto', 'asimismo', 'es decir'], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada conector según introduzca causa o consecuencia.' }, [['cau', 'Conector causal'], ['con', 'Conector consecutivo']], [
      ['debido a que', 'cau'], ['por consiguiente', 'con'], ['puesto que', 'cau'], ['en consecuencia', 'con'],
    ], s),
  ],

  '3.5.1.5': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada texto personal según pertenezca al ámbito histórico-intimista o al ámbito familiar-cotidiano.' }, [['hist', 'Histórico / reflexivo'], ['fam', 'Familiar / cotidiano']], [
      ['Autobiografía', 'hist'], ['Carta familiar', 'fam'], ['Diario de memorias', 'hist'], ['Mensaje de felicitación', 'fam'],
    ], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué diferencia a una autobiografía de una biografía?' }, 'En la autobiografía coinciden autor, narrador y protagonista en primera persona.', ['La autobiografía prescinde de fechas y lugares reales.', 'La biografía siempre se redacta en verso rimado.', 'La autobiografía solo puede escribirse después de fallecer el personaje.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué rasgo distingue a una bitácora escolar de un diario íntimo personal?' }, 'La bitácora registra sistemáticamente avances, observaciones y fechas de un proyecto.', ['La bitácora evita fechas y prioriza metáforas líricas.', 'El diario íntimo debe firmarse ante una autoridad administrativa.', 'La bitácora solo recoge diálogos teatrales en tercera persona.'], s),
  ],

  '3.5.1.6': [
    (m, s) => mkTipo4({ ...m, question: 'En un texto expositivo académico, ¿qué orden asegura máxima claridad informativa?' }, 'Introducción del tema, desarrollo jerarquizado con ejemplos y síntesis conclusiva.', ['Conclusión inicial sin evidencias seguida de opiniones aisladas.', 'Diálogos informales alternados con rimas y exclamaciones.', 'Enumeración aleatoria de citas sin conectores lógicos.'], s),
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada recurso expositivo con su función explicativa.' }, [
      ['Definición', 'Delimitar con precisión el significado de un concepto', ['Delimitar con precisión el significado de un concepto', 'Ilustrar una idea abstracta mediante un caso concreto', 'Volver a explicar con otras palabras más sencillas', 'Respaldar un dato con una investigación publicada']],
      ['Ejemplificación', 'Ilustrar una idea abstracta mediante un caso concreto', ['Delimitar con precisión el significado de un concepto', 'Ilustrar una idea abstracta mediante un caso concreto', 'Volver a explicar con otras palabras más sencillas', 'Respaldar un dato con una investigación publicada']],
      ['Reformulación', 'Volver a explicar con otras palabras más sencillas', ['Delimitar con precisión el significado de un concepto', 'Ilustrar una idea abstracta mediante un caso concreto', 'Volver a explicar con otras palabras más sencillas', 'Respaldar un dato con una investigación publicada']],
    ], s),
    (m, s) => mkTipo4({ ...m, question: '¿Por qué los artículos expositivos prefieren la tercera persona o formas impersonales («se observó», «los datos indican»)?' }, 'Para mantener un tono objetivo centrado en los hechos y no en opiniones personales.', ['Porque prohíben mencionar resultados experimentales.', 'Para imitar la voz íntima de un diario personal.', 'Porque buscan persuadir mediante emociones intensas.'], s),
  ],

  '3.5.1.7': [
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada tipo de texto expositivo con su ámbito característico.' }, [
      ['Monografía', 'Estudio exhaustivo y documentado sobre un solo tema', ['Estudio exhaustivo y documentado sobre un solo tema', 'Texto periodístico breve que reporta un acontecimiento actual', 'Documento institucional que registra acuerdos de una sesión', 'Relato biográfico de un personaje histórico']],
      ['Noticia', 'Texto periodístico breve que reporta un acontecimiento actual', ['Estudio exhaustivo y documentado sobre un solo tema', 'Texto periodístico breve que reporta un acontecimiento actual', 'Documento institucional que registra acuerdos de una sesión', 'Relato biográfico de un personaje histórico']],
      ['Acta de sesión', 'Documento institucional que registra acuerdos de una sesión', ['Estudio exhaustivo y documentado sobre un solo tema', 'Texto periodístico breve que reporta un acontecimiento actual', 'Documento institucional que registra acuerdos de una sesión', 'Relato biográfico de un personaje histórico']],
    ], s),
  ],

  '3.5.2.1': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada texto funcional según pertenezca al ámbito escolar o al ámbito laboral.' }, [['esc', 'Funcional escolar'], ['lab', 'Funcional laboral']], [
      ['Mapa conceptual', 'esc'], ['Currículum vitae', 'lab'], ['Cuadro sinóptico', 'esc'], ['Carta de petición formal', 'lab'],
    ], s),
  ],

  '3.5.2.2': [
    (m, s) => mkTipo4({ ...m, question: '¿Cuál par ejemplifica palabras parónimas (escritura y sonido parecidos, significado distinto)?' }, 'aptitud / actitud', ['banco (asiento) / banco (institución)', 'bello / vello', 'rápido / veloz'], s),
    (m, s) => mkTipo4({ ...m, question: 'En «El fallo del tribunal fue inapelable», ¿por qué «fallo» es una palabra polisémica?' }, 'Porque una misma palabra reúne varios significados relacionados según el contexto.', ['Porque suena igual que otra de distinta ortografía.', 'Porque proviene de dos prefijos griegos opuestos.', 'Porque solo puede utilizarse como adjetivo calificativo.'], s),
  ],

  '3.5.2.3': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada ejemplo según corresponda a un argumento sólido o a una falacia argumentativa.' }, [
      ['sol', 'Argumento sustentado'], ['fal', 'Falacia'],
    ], [
      ['Estudios clínicos controlados mostraron reducción de síntomas en el 78 % de los casos.', 'sol'],
      ['Esa propuesta ambiental carece de valor porque su autora llegó tarde al foro.', 'fal'],
      ['Al comparar diez años de presupuestos, el gasto en mantenimiento disminuyó 18 %.', 'sol'],
      ['Si todos en internet repiten esa dieta, es imposible que sea perjudicial.', 'fal'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      stimulus: '«No escuches el informe económico del doctor Paredes: nunca ha vivido en esta colonia.»',
      question: '¿Qué tipo de falacia comete el enunciado?',
      explanation: 'Descalifica a la persona en lugar de refutar la validez de sus datos (falacia ad hominem).',
    }, 'Ad hominem (ataque personal en lugar de refutar el argumento).', [
      'Falsa analogía (comparación entre fenómenos disímiles).',
      'Ad populum (apelación a la mayoría).',
      'Petición de principio (razonamiento circular).',
    ], s),
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada género persuasivo con su rasgo principal.' }, [
      ['Artículo de opinión', 'Presenta la postura argumentada y firmada de un columnista', ['Presenta la postura argumentada y firmada de un columnista', 'Combina imagen y eslogan para incentivar una compra o acción', 'Expresa la línea institucional de un periódico sin firma individual', 'Critica costumbres o figuras públicas mediante humor gráfico']],
      ['Anuncio publicitario', 'Combina imagen y eslogan para incentivar una compra o acción', ['Presenta la postura argumentada y firmada de un columnista', 'Combina imagen y eslogan para incentivar una compra o acción', 'Expresa la línea institucional de un periódico sin firma individual', 'Critica costumbres o figuras públicas mediante humor gráfico']],
      ['Caricatura política', 'Critica costumbres o figuras públicas mediante humor gráfico', ['Presenta la postura argumentada y firmada de un columnista', 'Combina imagen y eslogan para incentivar una compra o acción', 'Expresa la línea institucional de un periódico sin firma individual', 'Critica costumbres o figuras públicas mediante humor gráfico']],
    ], s),
    (m, s) => mkTipo4({ ...m, question: 'En un ensayo argumentativo, ¿para qué se incorpora un contraargumento seguido de su refutación?' }, 'Para anticipar objeciones razonables y fortalecer la solidez de la tesis propia.', ['Para contradecir la propia tesis y dejar el ensayo sin conclusión.', 'Para rellenar extensión repitiendo los mismos datos iniciales.', 'Para desviar la discusión hacia ataques personales contra otros autores.'], s),
  ],

  '3.5.2.4': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada texto recreativo según su origen sea literario o popular.' }, [['lit', 'Recreativo literario'], ['pop', 'Recreativo popular']], [
      ['Soneto', 'lit'], ['Refrán', 'pop'], ['Cuento breve', 'lit'], ['Adivinanza', 'pop'],
    ], s),
  ],

  '3.5.2.5': [
    (m, s) => mkTipo4({ ...m, question: '¿Qué recurso lingüístico sostiene el humor y el doble sentido en muchos chistes y refranes populares?' }, 'La polisemia, la ironía y el juego de palabras.', ['La citación bibliográfica rigurosa.', 'El lenguaje técnico normativo.', 'La estructura deductiva de un teorema.'], s),
  ],

  '3.5.3.1': [
    (m, s) => mkTipo4({ ...m, question: '¿Qué caracteriza al lenguaje connotativo propio de la literatura como arte?' }, 'Sugiere sentidos simbólicos, emocionales y figurados más allá del diccionario.', ['Restringe cada término a un único significado literal e inequívoco.', 'Evita cualquier recurso rítmico o metafórico para priorizar cifras.', 'Se emplea exclusivamente en manuales técnicos y actas notariales.'], s),
  ],

  '3.5.3.2': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada rasgo según corresponda a la Fábula o a la Epopeya.' }, [['fab', 'Fábula'], ['epo', 'Epopeya']], [
      ['Relato breve con animales personificados y moraleja explícita.', 'fab'],
      ['Poema extenso que canta hazañas heroicas fundacionales de un pueblo.', 'epo'],
      ['Tiene finalidad didáctica centrada en vicios y virtudes cotidianas.', 'fab'],
      ['Intervienen héroes legendarios y fuerzas míticas o divinas.', 'epo'],
    ], s),
    (m, s) => mkTipo4({ ...m, question: '¿Cuál de las siguientes obras pertenece al subgénero de la epopeya clásica?' }, 'La Odisea (atribuida a Homero).', ['El cuervo y el zorro (Esopo).', 'Pedro Páramo (Juan Rulfo).', 'La casa de Bernarda Alba (Federico García Lorca).'], s),
  ],

  '3.5.3.3': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada característica según corresponda al Mito o a la Leyenda.' }, [['mit', 'Mito'], ['ley', 'Leyenda']], [
      ['Explica el origen del universo, los astros o la humanidad en un tiempo primordial.', 'mit'],
      ['Parte de un lugar o suceso histórico reconocible transformado por la tradición oral.', 'ley'],
      ['Sus protagonistas suelen ser dioses y seres sobrenaturales creadores.', 'mit'],
      ['Se ubica en una época y comunidad concretas de la memoria local.', 'ley'],
    ], s),
  ],

  '3.5.3.4': [
    (m, s) => mkTipo4({ ...m, question: '¿Qué rasgo distingue estructuralmente al cuento moderno respecto de la novela?' }, 'Concentración en un solo conflicto central, pocos personajes y alta intensidad narrativa.', ['Múltiples subtramas paralelas desarrolladas a lo largo de décadas.', 'Ausencia total de narrador y uso exclusivo de acotaciones escénicas.', 'Obligatoriedad de estar escrito en versos octosílabos con rima asonante.'], s),
  ],

  '3.5.3.5': [
    (m, s) => mkTipo4({ ...m, question: 'Cuando una novela interrumpe el presente narrativo para relatar un episodio del pasado que explica el conflicto actual, emplea:' }, 'Analepsis (flashback).', ['Prolepsis (anticipación).', 'Elipsis temporal.', 'Monólogo dramático.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué caracteriza al narrador omnisciente en la novela tradicional?' }, 'Relata en tercera persona y conoce pensamientos, motivos y pasado de todos los personajes.', ['Solo puede describir lo que observa un personaje secundario desde afuera.', 'Narra únicamente su propia biografía en primera persona del singular.', 'Interviene exclusivamente en las acotaciones entre paréntesis de un guion.'], s),
  ],

  '3.5.4.1': [
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada elemento de análisis del género lírico con su definición.' }, [
      ['Sinalefa', 'Unión métrica de la vocal final de una palabra con la inicial de la siguiente', ['Unión métrica de la vocal final de una palabra con la inicial de la siguiente', 'Coincidencia de vocales y consonantes desde la última vocal acentuada', 'Voz ficticia que expresa sentimientos en el poema', 'Coincidencia únicamente de las vocales a partir de la sílaba tónica']],
      ['Rima consonante', 'Coincidencia de vocales y consonantes desde la última vocal acentuada', ['Unión métrica de la vocal final de una palabra con la inicial de la siguiente', 'Coincidencia de vocales y consonantes desde la última vocal acentuada', 'Voz ficticia que expresa sentimientos en el poema', 'Coincidencia únicamente de las vocales a partir de la sílaba tónica']],
      ['Sujeto lírico', 'Voz ficticia que expresa sentimientos en el poema', ['Unión métrica de la vocal final de una palabra con la inicial de la siguiente', 'Coincidencia de vocales y consonantes desde la última vocal acentuada', 'Voz ficticia que expresa sentimientos en el poema', 'Coincidencia únicamente de las vocales a partir de la sílaba tónica']],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En métrica española, si un verso termina en palabra aguda (como «amor»), ¿qué ajuste se aplica al conteo silábico?',
      explanation: 'La ley del acento final suma una sílaba métrica si el verso termina en palabra aguda y resta una si termina en esdrújula.',
    }, 'Se suma una sílaba métrica adicional.', [
      'Se resta una sílaba métrica al total.',
      'Se duplica la última sílaba del verso.',
      'No se modifica el conteo silábico.',
    ], s),
  ],

  '3.5.4.2': [
    (m, s) => mkTipo4({ ...m, stimulus: '«Volverán las oscuras golondrinas / en tu balcón sus nidos a colgar...»', question: '¿Qué figura sintáctica altera el orden habitual de la oración en estos versos?' }, 'Hipérbaton', ['Anáfora', 'Sinestesia', 'Oxímoron'], s),
    (m, s) => mkTipo4({ ...m, stimulus: '«Era un silencio sonoro que helaba la memoria.»', question: '¿Qué figura retórica combina dos términos de significado opuesto en «silencio sonoro»?' }, 'Oxímoron', ['Símil', 'Metonimia', 'Epanadiplosis'], s),
  ],

  '3.5.4.3': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada rasgo teatral según pertenezca al texto dramático (escrito) o a la representación escénica.' }, [
      ['txt', 'Texto dramático'], ['esc', 'Representación escénica'],
    ], [
      ['Parlamentos y acotaciones redactados por el dramaturgo.', 'txt'],
      ['Iluminación, vestuario y ritmo actoral sobre el escenario.', 'esc'],
      ['División estructural en actos, cuadros y escenas.', 'txt'],
      ['Entonación de la voz y desplazamiento físico frente al público.', 'esc'],
    ], s),
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada recurso del género dramático con su función.' }, [
      ['Acotación', 'Indica gestos, escenografía, entradas o tono sin ser dicha en voz alta', ['Indica gestos, escenografía, entradas o tono sin ser dicha en voz alta', 'Comentario breve dirigido al público que otros personajes no oyen', 'Discurso extenso de un personaje solo en escena', 'Cambio de lugar o ambientación dentro de un acto']],
      ['Aparte', 'Comentario breve dirigido al público que otros personajes no oyen', ['Indica gestos, escenografía, entradas o tono sin ser dicha en voz alta', 'Comentario breve dirigido al público que otros personajes no oyen', 'Discurso extenso de un personaje solo en escena', 'Cambio de lugar o ambientación dentro de un acto']],
      ['Soliloquio', 'Discurso extenso de un personaje solo en escena', ['Indica gestos, escenografía, entradas o tono sin ser dicha en voz alta', 'Comentario breve dirigido al público que otros personajes no oyen', 'Discurso extenso de un personaje solo en escena', 'Cambio de lugar o ambientación dentro de un acto']],
    ], s),
    (m, s) => mkTipo4({ ...m, question: 'En la estructura externa de una obra teatral, ¿qué marca habitualmente el cambio de una escena a otra dentro del mismo acto?' }, 'La entrada o salida de uno o más personajes en el escenario.', ['El cambio completo de autor o de género literario.', 'La sustitución del diálogo por un narrador omnisciente.', 'El cierre definitivo de la obra y la salida del público.'], s),
    (m, s) => mkTipo6({ ...m, question: 'Ordena los momentos clásicos del desarrollo dramático en una obra teatral.' }, [
      'Exposición inicial: se presentan personajes, ambiente y situación de partida.',
      'Conflicto y nudo: las fuerzas opuestas aumentan la tensión dramática.',
      'Clímax: instante decisivo de máxima confrontación sin retorno.',
      'Desenlace: resolución del conflicto y nuevo equilibrio o caída final.',
    ], s),
  ],

  '3.5.4.4': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada rasgo clásico según corresponda a la Tragedia o a la Comedia.' }, [
      ['trag', 'Tragedia'], ['com', 'Comedia'],
    ], [
      ['Conflicto grave donde el protagonista enfrenta un destino ineludible.', 'trag'],
      ['Enredos cotidianos y sátira de costumbres con desenlace festivo.', 'com'],
      ['Busca provocar compasión, temor y catarsis en el espectador.', 'trag'],
      ['Ridiculiza vicios humanos mediante humor e ironía.', 'com'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En la tragedia griega clásica, ¿qué concepto designa la purificación emocional que experimenta el público ante el sufrimiento del héroe?',
      explanation: 'Aristóteles definió la catarsis como el efecto purificador de compasión y temor en la tragedia.',
    }, 'Catarsis', ['Anagnórisis', 'Hibris', 'Peripecia'], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En la estructura de la tragedia clásica, ¿qué significa «hibris»?',
      explanation: 'La hibris es la desmesura o soberbia que conduce al protagonista trágico hacia su caída.',
    }, 'Desmesura o soberbia del héroe que desencadena su ruina.', [
      'Reconocimiento repentino de la identidad oculta de un personaje.',
      'Intervención del coro para comentar los hechos al final del acto.',
      'Resolución feliz gracias a un giro fortuito de última hora.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En la Poética de Aristóteles, ¿qué nombre recibe el momento en que el protagonista trágico descubre una verdad oculta decisiva (como Edipo al conocer su origen)?',
      explanation: 'La anagnórisis es el tránsito de la ignorancia al reconocimiento que precipita el giro trágico.',
    }, 'Anagnórisis', ['Catarsis', 'Prólogo', 'Entremés'], s),
  ],
};

function getLenguajeOriginals(topicRef) {
  return LENGUAJE_SPECS[topicRef] || [];
}

module.exports = { getLenguajeOriginals };
