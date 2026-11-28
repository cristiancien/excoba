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
    }, 'El canal', [
      'El referente',
      'El código',
      'El contexto',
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
    (m, s) => mkTipo4({ ...m, question: '¿Qué diferencia a una autobiografía de una biografía?' }, 'En la autobiografía coinciden autor, narrador y protagonista en primera persona.', ['La autobiografía prescinde de fechas y sucesos cronológicos verificables.', 'La biografía exige obligarse a un narrador en primera persona del plural.', 'La autobiografía relata hechos históricos sin incluir la perspectiva personal.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué rasgo distingue a una bitácora escolar de un diario íntimo personal?' }, 'La bitácora registra sistemáticamente avances, observaciones y fechas de un proyecto.', ['La bitácora evita fechas y prioriza metáforas líricas.', 'El diario íntimo debe firmarse ante una autoridad administrativa.', 'La bitácora solo recoge diálogos teatrales en tercera persona.'], s),
  ],

  '3.5.1.6': [
    (m, s) => mkTipo4({ ...m, question: 'En un texto expositivo académico, ¿qué orden asegura máxima claridad informativa?' }, 'Introducción del tema, desarrollo jerarquizado con ejemplos y síntesis conclusiva.', ['Conclusión inicial sin evidencias seguida de opiniones aisladas.', 'Diálogos informales alternados con rimas y exclamaciones.', 'Enumeración aleatoria de citas sin conectores lógicos.'], s),
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada recurso expositivo con su función explicativa.' }, [
      ['Definición', 'Delimitar con precisión el significado de un concepto', ['Delimitar con precisión el significado de un concepto', 'Ilustrar una idea abstracta mediante un caso concreto', 'Volver a explicar con otras palabras más sencillas', 'Respaldar un dato con una investigación publicada']],
      ['Ejemplificación', 'Ilustrar una idea abstracta mediante un caso concreto', ['Delimitar con precisión el significado de un concepto', 'Ilustrar una idea abstracta mediante un caso concreto', 'Volver a explicar con otras palabras más sencillas', 'Respaldar un dato con una investigación publicada']],
      ['Reformulación', 'Volver a explicar con otras palabras más sencillas', ['Delimitar con precisión el significado de un concepto', 'Ilustrar una idea abstracta mediante un caso concreto', 'Volver a explicar con otras palabras más sencillas', 'Respaldar un dato con una investigación publicada']],
    ], s),
    (m, s) => mkTipo4({ ...m, question: '¿Por qué los artículos expositivos prefieren la tercera persona o formas impersonales («se observó», «los datos indican»)?' }, 'Para mantener un tono objetivo centrado en los hechos y no en opiniones personales.', ['Para omitir las fuentes bibliográficas y resumir la metodología.', 'Para reforzar el estilo intimista propio de un diario o carta personal.', 'Para apelar directamente a las emociones del lector con tono persuasivo.'], s),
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
    (m, s) => mkTipo4({ ...m, question: '¿Cuál par ejemplifica palabras parónimas (escritura y sonido parecidos, significado distinto)?' }, 'aptitud / actitud', ['banco / banco', 'bello / vello', 'rápido / veloz'], s),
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
    }, 'Ad hominem', [
      'Falsa analogía',
      'Ad populum',
      'Petición de principio',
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
    (m, s) => mkTipo4({ ...m, question: '¿Cuál de las siguientes obras pertenece al subgénero de la epopeya clásica?' }, 'La Odisea', ['El cuervo y el zorro', 'Pedro Páramo', 'La casa de Bernarda Alba'], s),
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
    (m, s) => mkTipo4({ ...m, question: 'Cuando una novela interrumpe el presente narrativo para relatar un episodio del pasado que explica el conflicto actual, emplea:' }, 'Analepsis', ['Prolepsis', 'Elipsis temporal', 'Digresión'], s),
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
    (m, s) => mkTipo4({ ...m, question: 'En el género lírico, ¿qué distingue al «objeto lírico» del «hablante lírico»?' }, 'El objeto lírico es el ser o motivo que inspira el poema; el hablante es la voz ficticia que lo expresa.', ['El objeto lírico es el destinatario del poema; el hablante es el autor biográfico.', 'El hablante lírico es el tema central del poema; el objeto es el ritmo de cada estrofa.', 'Ambos términos nombran la misma instancia narrativa con distinto punto de vista.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Cuándo se clasifica un verso español como de «arte mayor»?' }, 'Cuando posee nueve o más sílabas métricas.', ['Cuando posee ocho sílabas métricas o menos.', 'Cuando supera las doce sílabas métricas exactas.', 'Cuando consta de exactamente catorce sílabas métricas.'], s),
    (m, s) => mkTipo4({ ...m, question: 'Si un verso termina en palabra esdrújula (como «música»), ¿cómo se ajusta su cómputo métrico?' }, 'Se resta una sílaba métrica al conteo total.', ['Se suma una sílaba métrica al conteo total.', 'Se suman dos sílabas métricas al conteo total.', 'No se realiza ningún ajuste al conteo.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué caracteriza a la rima asonante frente a la rima consonante?' }, 'Solo coinciden los sonidos vocálicos a partir de la última vocal acentuada de cada verso.', ['Coinciden exactamente tanto vocales como consonantes al final del verso.', 'Coinciden únicamente las consonantes a partir de la sílaba tónica.', 'Se alterna un verso rimado con otro sin ninguna coincidencia fónica.'], s),
    (m, s) => mkTipo4({ ...m, question: 'En el análisis comunicativo de un poema, ¿qué representa el «temple de ánimo»?' }, 'El estado emocional o tono afectivo predominante que transmite la voz lírica.', ['La persona, paisaje o realidad concreta que origina el poema.', 'El destinatario ficticio al que interpela el hablante poético.', 'La disposición métrica y la rima que ordenan las estrofas.'], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada elemento poético según pertenezca al Nivel morfosintáctico/métrico o al Nivel comunicativo del poema.' }, [
      ['met', 'Nivel métrico / formal'], ['com', 'Nivel comunicativo lírico'],
    ], [
      ['Sinalefa y versos endecasílabos', 'met'],
      ['Hablante lírico y destinatario poético', 'com'],
      ['Rima consonante y estructura en tercetos', 'met'],
      ['Temple de ánimo y objeto lírico', 'com'],
    ], s),
    (m, s) => mkTipo4({ ...m, question: 'En un poema lírico, ¿qué función cumple el «destinatario poético» o «tú lírico»?' }, 'Es la figura ficticia a la que se dirige la voz poética dentro del texto.', ['Es siempre el lector real que sostiene el libro impreso.', 'Es el editor encargado de clasificar la estrofa y la métrica.', 'Es el narrador externo que relata los hechos en tercera persona.'], s),
    (m, s) => mkTipo4({ ...m, question: 'Cuando el hablante lírico expresa un sentimiento usando verbos en primera persona y exclamaciones, adopta una actitud:' }, 'Carmínica o de la canción', ['Enunciativa', 'Apostrófica', 'Épica'], s),
    (m, s) => mkTipo4({ ...m, question: 'Si la voz poética interpela directamente a un «tú» dentro del poema («Dime, mar, qué guardan tus orillas»), la actitud lírica predominante es:' }, 'Apostrófica', ['Enunciativa', 'Carmínica', 'Descriptiva'], s),
    (m, s) => mkTipo4({ ...m, question: 'Cuando el hablante lírico describe un paisaje o suceso con cierta distancia en tercera persona, predomina la actitud:' }, 'Enunciativa', ['Apostrófica', 'Carmínica', 'Dramática'], s),
    (m, s) => mkTipo4({ ...m, question: 'En métrica española, ¿qué licencia poética separa dos vocales que normalmente formarían diptongo para aumentar en uno el número de sílabas?' }, 'Diéresis', ['Sinalefa', 'Sinéresis', 'Cesura'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué licencia métrica une en una sola sílaba dos vocales fuertes dentro de una misma palabra que habitualmente forman hiato?' }, 'Sinéresis', ['Diéresis', 'Sinalefa', 'Encabalgamiento'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué nombre recibe la pausa interna que divide un verso compuesto (como el alejandrino de 14 sílabas) en dos hemistiquios iguales?' }, 'Cesura', ['Sinalefa', 'Anáfora', 'Estribillo'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué distingue a la «oda» frente a la «elegía» dentro de los subgéneros líricos clásicos?' }, 'La oda exalta o celebra con tono elevado; la elegía expresa duelo o lamento por una pérdida.', ['La oda se escribe en prosa histórica y la elegía en diálogo escénico.', 'La oda narra hazañas bélicas y la elegía critica vicios mediante sátira.', 'Ambas expresan exclusivamente burla humorística en estrofas breves.'], s),
  ],

  '3.5.4.2': [
    (m, s) => mkTipo4({ ...m, stimulus: '«Volverán las oscuras golondrinas / en tu balcón sus nidos a colgar...»', question: '¿Qué figura sintáctica altera el orden habitual de la oración en estos versos?' }, 'Hipérbaton', ['Anáfora', 'Sinestesia', 'Oxímoron'], s),
    (m, s) => mkTipo4({ ...m, stimulus: '«Era un silencio sonoro que helaba la memoria.»', question: '¿Qué figura retórica combina dos términos de significado opuesto en «silencio sonoro»?' }, 'Oxímoron', ['Símil', 'Metonimia', 'Epanadiplosis'], s),
    (m, s) => mkTipo4({ ...m, stimulus: '«Temprano levantó la muerte el vuelo, / temprano madrugó la madrugada, / temprano estás rodando por el suelo.»', question: '¿Qué figura retórica destaca por la repetición deliberada de «temprano» al inicio de cada verso?' }, 'Anáfora', ['Hipérbaton', 'Metonimia', 'Sinécdoque'], s),
    (m, s) => mkTipo4({ ...m, stimulus: '«Escucho con los ojos a los muertos» (Francisco de Quevedo).', question: '¿Qué figura retórica mezcla percepciones de sentidos distintos (oído y vista) en el verso?' }, 'Sinestesia', ['Aliteración', 'Prosopopeya', 'Elipsis'], s),
    (m, s) => mkTipo4({ ...m, stimulus: '«Érase un hombre a una nariz pegado, / érase una nariz superlativa.»', question: '¿Qué recurso expresivo domina en esta exageración satírica de Quevedo?' }, 'Hipérbole', ['Litote', 'Eufemismo', 'Paradoja'], s),
    (m, s) => mkTipo4({ ...m, stimulus: '«En el silencio sólo se escuchaba / un susurro de abejas que sonaba.»', question: '¿Qué figura fónica imita el zumbido mediante la repetición del sonido /s/?' }, 'Aliteración', ['Antítesis', 'Ironía', 'Metáfora'], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada recurso lírico según pertenezca al plano Fónico (sonido) o al plano Semántico (significado figurado).' }, [
      ['fon', 'Plano fónico'], ['sem', 'Plano semántico'],
    ], [
      ['Aliteración y rima consonante', 'fon'],
      ['Metáfora y metonimia', 'sem'],
      ['Ritmo acentual y sinalefa', 'fon'],
      ['Símil e hipérbole', 'sem'],
    ], s),
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada tipo de estrofa clásica con su rasgo estructural.' }, [
      ['Soneto', 'Catorce versos endecasílabos distribuidos en dos cuartetos y dos tercetos', ['Catorce versos endecasílabos distribuidos en dos cuartetos y dos tercetos', 'Serie indefinida de versos octosílabos con rima asonante en los pares', 'Estrofa japonesa breve de tres versos (5-7-5 sílabas)', 'Estrofa de cuatro versos de arte mayor con rima abrazada ABBA']],
      ['Romance', 'Serie indefinida de versos octosílabos con rima asonante en los pares', ['Catorce versos endecasílabos distribuidos en dos cuartetos y dos tercetos', 'Serie indefinida de versos octosílabos con rima asonante en los pares', 'Estrofa japonesa breve de tres versos (5-7-5 sílabas)', 'Estrofa de cuatro versos de arte mayor con rima abrazada ABBA']],
      ['Haiku', 'Estrofa japonesa breve de tres versos (5-7-5 sílabas)', ['Catorce versos endecasílabos distribuidos en dos cuartetos y dos tercetos', 'Serie indefinida de versos octosílabos con rima asonante en los pares', 'Estrofa japonesa breve de tres versos (5-7-5 sílabas)', 'Estrofa de cuatro versos de arte mayor con rima abrazada ABBA']],
    ], s),
    (m, s) => mkTipo4({ ...m, stimulus: '«Es tan corto el amor, y es tan largo el olvido» (Pablo Neruda).', question: '¿Qué figura retórica contrapone dos ideas opuestas («corto/largo», «amor/olvido») en el mismo verso?' }, 'Antítesis', ['Metonimia', 'Aliteración', 'Onomatopeya'], s),
    (m, s) => mkTipo4({ ...m, stimulus: '«Leímos a Cervantes durante todo el semestre.»', question: 'Al nombrar al autor en lugar de su obra, ¿qué figura retórica se emplea?' }, 'Metonimia', ['Hipérbaton', 'Prosopopeya', 'Anáfora'], s),
    (m, s) => mkTipo4({ ...m, stimulus: '«Cien velas surcaban el horizonte al amanecer» (para referirse a cien barcos).', question: 'Al designar el todo mediante una de sus partes («velas» por «barcos»), se utiliza:' }, 'Sinécdoque', ['Oxímoron', 'Hipérbole', 'Paradoja'], s),
    (m, s) => mkTipo4({ ...m, stimulus: '«Vivo sin vivir en mí, / y tan alta vida espero, / que muero porque no muero.»', question: '¿Qué figura presenta una contradicción aparente que encierra un sentido profundo?' }, 'Paradoja', ['Símil', 'Elipsis', 'Aliteración'], s),
    (m, s) => mkTipo4({ ...m, question: 'En métrica poética, ¿qué ocurre cuando una frase sintáctica no concluye al final del verso sino que continúa en el verso siguiente sin pausa?' }, 'Encabalgamiento', ['Sinalefa', 'Diéresis', 'Cesura'], s),
    (m, s) => mkTipo4({ ...m, stimulus: '«Tus cabellos son de oro» frente a «Tus cabellos brillan como el oro».', question: '¿Qué distingue a la primera expresión respecto de la segunda?' }, 'La primera es una metáfora y la segunda un símil.', ['La primera es un símil y la segunda una metáfora.', 'La primera es una metonimia y la segunda una hipérbole.', 'La primera es una sinécdoque y la segunda una paradoja.'], s),
    (m, s) => mkTipo4({ ...m, stimulus: '«La tarde duerme cansada sobre las colinas grises.»', question: '¿Qué figura retórica atribuye cualidades humanas a un fenómeno temporal?' }, 'Personificación', ['Hipérbaton', 'Anáfora', 'Polisíndeton'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué caracteriza al «verso libre» propio de gran parte de la poesía moderna?' }, 'Prescinde de rima fija y medida silábica uniforme, apoyándose en ritmo interior e imágenes.', ['Mantiene rima consonante regular pero alterna versos de arte menor y mayor.', 'Conserva medida silábica idéntica en cada estrofa pero evita la puntuación.', 'Se limita a estrofas breves con métrica fija de cinco, siete y cinco sílabas.'], s),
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
    (m, s) => mkTipo4({ ...m, question: '¿Qué diferencia al «cuadro» del «acto» en la organización de una obra teatral?' }, 'El cuadro marca un cambio de escenografía o lugar; el acto agrupa una unidad mayor de acción.', ['El cuadro indica la entrada de un personaje; el acto señala el final del diálogo.', 'El acto marca un cambio de escenografía; el cuadro agrupa varios actos completos.', 'Ambos dividen exclusivamente la intervención del coro sin relación con el espacio.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué distingue al drama (como subgénero mayor) frente a la tragedia pura y la comedia pura?' }, 'Combina tensión seria con matices cotidianos y admite desenlaces realistas, felices o adversos.', ['Exige siempre un destino sobrenatural ineludible para el protagonista.', 'Se concentra únicamente en la sátira festiva de costumbres y enredos.', 'Prescinde de conflictos morales para centrarse en monólogos líricos.'], s),
    (m, s) => mkTipo4({ ...m, question: 'En un guion teatral, ¿por qué las acotaciones suelen imprimirse en cursiva y entre paréntesis?' }, 'Para distinguir visualmente las indicaciones escénicas de los parlamentos que dicen los actores.', ['Para señalar versos que deben cantarse en coro al final de la obra.', 'Para indicar palabras en idioma extranjero que no tienen traducción.', 'Para destacar las opiniones personales del crítico teatral.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Cuál es el papel del antagonista en el conflicto dramático de una obra teatral?' }, 'Encarnar la fuerza u obstáculo que se opone directamente al objetivo del protagonista.', ['Narrar en tercera persona los pensamientos ocultos del protagonista.', 'Aportar únicamente comentarios humorísticos ajenos a la trama principal.', 'Diseñar el vestuario y la iluminación antes del estreno escénico.'], s),
    (m, s) => mkTipo4({ ...m, question: 'Cuando un personaje habla solo en el escenario expresando sus dudas íntimas sin dirigirse a otro interlocutor, realiza un:' }, 'Monólogo o soliloquio.', ['Diálogo coloquial.', 'Prólogo editorial.', 'Epílogo coral.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué función desempeña la «tensión dramática» durante el nudo de una pieza teatral?' }, 'Mantener el interés del público al intensificar el enfrentamiento entre fuerzas opuestas.', ['Resolver de inmediato todos los conflictos desde la primera escena.', 'Interrumpir la representación para explicar la biografía del dramaturgo.', 'Reducir el número de personajes hasta dejar el escenario vacío.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué rasgo caracteriza al subgénero dramático breve conocido como «entremés» en el teatro clásico español?' }, 'Pieza cómica de un solo acto que se representaba entre los actos de una comedia mayor.', ['Tragedia extensa de cinco actos escrita en verso alejandrino.', 'Tratado filosófico leído en voz alta sin escenografía.', 'Novela epistolar adaptada únicamente para lectura silenciosa.'], s),
    (m, s) => mkTipo4({ ...m, question: 'En la puesta en escena, ¿qué conjunto de signos NO verbales complementa el significado del texto dramático?' }, 'Iluminación, vestuario, utilería, música, gestualidad y desplazamiento escénico.', ['Las notas al pie de página y el índice bibliográfico del libro.', 'La tipografía de la portada y el número de ISBN de la edición.', 'La dedicatoria impresa del autor en la primera hoja.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué diferencia a la «farsa» de la comedia realista de costumbres?' }, 'La farsa exagera deliberadamente situaciones y personajes hasta lo grotesco o inverosímil.', ['La farsa adopta un tono solemne y un desenlace fatal para el héroe.', 'La comedia realista evita el humor verbal y se basa solo en acotaciones.', 'La farsa sigue fielmente situaciones cotidianas sin recurrir a la caricatura.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué elemento de la estructura teatral clásica prepara el desenlace al llevar el conflicto a su punto máximo?' }, 'El clímax.', ['La acotación inicial.', 'El prólogo.', 'La peripecia inicial.'], s),
    (m, s) => mkTipo4({ ...m, question: 'En el teatro del Siglo de Oro español (Lope de Vega), ¿qué innovación propuso la «comedia nueva»?' }, 'Mezclar elementos trágicos y cómicos en tres jornadas, rompiendo las tres unidades clásicas.', ['Conservar cinco actos estrictos en un solo lugar y dentro de veinticuatro horas.', 'Separar rígidamente lo trágico de lo cómico evitando personajes populares.', 'Sustituir la polimetría en verso por prosa histórica documental.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué papel cumple el director de escena en el montaje de una obra dramática?' }, 'Coordinar la interpretación actoral, el ritmo y los recursos técnicos para dar unidad estética al montaje.', ['Redactar originalmente los diálogos y acotaciones del texto dramático.', 'Evaluar críticamente la obra publicada en reseñas periodísticas posteriores.', 'Gestionar únicamente los derechos de impresión y distribución editorial.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Por qué se afirma que el género dramático posee una doble naturaleza (literaria y espectacular)?' }, 'Porque existe como texto escrito para leerse y como obra concebida para representarse en escena.', ['Porque siempre combina capítulos de novela con poemas líricos.', 'Porque debe traducirse simultáneamente a dos idiomas distintos.', 'Porque exige dos autores diferentes: uno para el prólogo y otro para el final.'], s),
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
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué función cumplía el coro en la tragedia griega antigua (Esquilo, Sófocles y Eurípides)?',
      explanation: 'El coro comentaba la acción, expresaba la voz moral de la comunidad y dialogaba con los protagonistas.',
    }, 'Comentar los acontecimientos, representar la conciencia colectiva y enlazar episodios.', [
      'Sustituir a todos los actores para narrar la obra sin diálogos.',
      'Interrumpir la función con chistes breves al estilo de la farsa moderna.',
      'Redactar las acotaciones técnicas mientras el público salía del teatro.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Cuál de las siguientes obras constituye un ejemplo emblemático de tragedia clásica griega?',
      explanation: '«Edipo Rey» de Sófocles encarna el conflicto trágico del destino, la anagnórisis y la catarsis.',
    }, 'Edipo Rey', ['El avaro', 'La verdad sospechosa', 'El sí de las niñas'], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En el análisis dramático, ¿qué designa la «peripecia» dentro de una tragedia?',
      explanation: 'La peripecia es el cambio súbito de fortuna del protagonista hacia el sentido contrario al esperado.',
    }, 'Un giro repentino de la fortuna que cambia el rumbo de la acción hacia lo contrario.', [
      'La lista inicial de personajes que aparece antes del primer acto.',
      'El vestuario ceremonial que usaban los actores griegos en escena.',
      'La división métrica de los versos recitados en el epílogo.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué rasgo caracteriza al protagonista de la tragedia clásica frente al personaje típico de la comedia?',
      explanation: 'El héroe trágico suele poseer estatura moral o nobleza y comete un error fatal (hamartia), mientras la comedia retrata defectos cotidianos.',
    }, 'Encarna valores elevados pero sufre una caída inevitable por un error fatal o destino adverso.', [
      'Carece de conflictos serios y resuelve siempre sus enredos mediante el humor.',
      'Se limita a leer noticias actuales sin involucrarse en la trama.',
      'Nunca toma decisiones que influyan en el desenlace de la obra.',
    ], s),
    (m, s) => mkTipo4({ ...m, question: 'En la tragedia de Shakespeare «Hamlet», ¿qué tipo de conflicto impulsa la tensión central de la obra?' }, 'Un dilema moral y existencial entre la venganza, la justicia y la duda interior.', ['Un malentendido festivo sobre dos hermanos gemelos confundidos en una posada.', 'Una competencia deportiva entre dos escuelas rivales de Londres.', 'Un instructivo histórico sobre técnicas medievales de agricultura.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué concepto griego nombra el error de juicio o falla trágica que precipita la desgracia del héroe?' }, 'Hamartia.', ['Sinalefa.', 'Paronomasia.', 'Metonimia.'], s),
    (m, s) => mkTipo4({ ...m, question: 'En la tragedia «Antígona» de Sófocles, ¿qué dos leyes entran en choque irreconciliable?' }, 'El decreto político del gobernante frente a la ley moral y familiar de honrar a los muertos.', ['Una disputa comercial por impuestos frente a un tratado marítimo.', 'La gramática latina frente a la ortografía moderna.', 'El horario escolar frente al calendario agrícola de la región.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Cuál era el origen religioso y cívico de las representaciones trágicas en la Atenas del siglo V a. C.?' }, 'Las fiestas dionisíacas celebradas en honor al dios Dioniso con certámenes teatrales públicos.', ['Los torneos privados celebrados exclusivamente dentro de bibliotecas romanas.', 'Las ferias comerciales medievales organizadas en plazas europeas.', 'Los debates parlamentarios de la Revolución Industrial británica.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Por qué en el teatro griego antiguo los actores utilizaban máscaras y coturnos (calzado alto)?' }, 'Para proyectar la voz, hacer visibles las expresiones a distancia y realzar la estatura del personaje.', ['Para ocultar que las obras carecían de diálogo hablado.', 'Para impedir que el público distinguiera entre comedia y tragedia.', 'Porque el escenario se iluminaba únicamente con reflectores eléctricos.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué dramaturgo griego es autor de la trilogía trágica «La Orestíada»?' }, 'Esquilo.', ['Molière.', 'Lope de Vega.', 'Federico García Lorca.'], s),
    (m, s) => mkTipo4({ ...m, question: 'En la tragedia moderna (como «Bodas de sangre» de Federico García Lorca), ¿cómo se transforma el protagonista respecto al modelo griego?' }, 'Ya no es un rey o semidiós mítico, sino personas comunes atrapadas en pasiones y normas sociales.', ['Desaparece por completo cualquier desenlace doloroso o fatal.', 'Se reemplazan los personajes humanos exclusivamente por animales que hablan.', 'Se eliminan todos los conflictos familiares y sociales de la historia.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué parte de la tragedia griega antigua corresponde al canto de entrada del coro en la orquesta?' }, 'Párodos.', ['Éxodo.', 'Catarsis.', 'Entremés.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué nombre recibía la parte final de la tragedia griega tras la última intervención coral, cuando se consuma el desenlace?' }, 'Éxodo.', ['Prólogo.', 'Párodos.', 'Acotación.'], s),
    (m, s) => mkTipo4({ ...m, question: '¿Qué diferencia a la regla clásica de las tres unidades (acción, tiempo y lugar) del teatro trágico moderno?' }, 'El modelo clásico concentraba una sola acción en un mismo lugar y un solo día; el moderno flexibiliza tiempos y escenarios.', ['El modelo clásico exigía múltiples tramas paralelas y el moderno las reduce a una sola.', 'El teatro moderno conserva estrictamente un único escenario y una duración de veinticuatro horas.', 'El modelo clásico aplicaba las tres unidades únicamente al epílogo coral y no a los episodios.'], s),
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada concepto de la tragedia clásica con su definición precisa.' }, [
      ['Catarsis', 'Purificación emocional del espectador ante compasión y temor', ['Purificación emocional del espectador ante compasión y temor', 'Reconocimiento súbito de una verdad decisiva por el héroe', 'Soberbia o desmesura que desafía el orden establecido', 'Error de juicio que desencadena la caída trágica']],
      ['Anagnórisis', 'Reconocimiento súbito de una verdad decisiva por el héroe', ['Purificación emocional del espectador ante compasión y temor', 'Reconocimiento súbito de una verdad decisiva por el héroe', 'Soberbia o desmesura que desafía el orden establecido', 'Error de juicio que desencadena la caída trágica']],
      ['Hibris', 'Soberbia o desmesura que desafía el orden establecido', ['Purificación emocional del espectador ante compasión y temor', 'Reconocimiento súbito de una verdad decisiva por el héroe', 'Soberbia o desmesura que desafía el orden establecido', 'Error de juicio que desencadena la caída trágica']],
    ], s),
    (m, s) => mkTipo6({ ...m, question: 'Ordena las secciones clásicas en las que se articulaba una tragedia griega antigua.' }, [
      'Prólogo: escena inicial previa a la entrada del coro que expone el antecedente del conflicto.',
      'Párodos: entrada solemne y canto inicial del coro en la orquesta.',
      'Episodios y estásimos alternados: desarrollo dialogado de la acción y comentarios corales.',
      'Éxodo: escena final que consuma el desenlace y marca la retirada del coro.',
    ], s),
  ],
};

function getLenguajeOriginals(topicRef) {
  return LENGUAJE_SPECS[topicRef] || [];
}

module.exports = { getLenguajeOriginals };
