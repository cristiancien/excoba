'use strict';
// Reactivos 100% artesanales: Literatura I (Bachillerato 3.5.3.1 a 3.5.3.5) — 100 reactivos únicos.
const { q4, q5, q6, q12 } = require('./helpers.cjs');

module.exports = {
  '3.5.3.4': [
    q4(
      'En la poética del cuento moderno, ¿por qué se afirma que la brevedad implica economía narrativa y no solo pocas páginas?',
      'Porque cada diálogo, objeto o gesto debe impulsar el conflicto central y preparar el desenlace sin elementos ociosos',
      ['Porque obliga a eliminar toda descripción del ambiente para limitarse a un resumen de hechos', 'Porque impide que existan cambios temporales o giros imprevistos en el tramo final', 'Porque exige reducir el número de palabras empleando exclusivamente oraciones simples'],
      'La economía del cuento concentra la significación: nada sobra y cada detalle trabaja hacia el efecto final.'
    ),
    q4(
      '¿Qué designa el principio de «unidad de efecto» formulado por la teoría clásica del cuento?',
      'La convergencia deliberada de tono, ritmo, escenario y conflicto para provocar una sola impresión intensa en el lector',
      ['La exigencia de que toda la acción ocurra en una sola habitación y dure exactamente un día', 'La obligación de que todos los personajes compartan la misma opinión moral sobre el conflicto', 'La repetición literal de la frase inicial en el último párrafo para cerrar la estructura'],
      'La unidad de efecto asegura que todos los componentes del cuento apunten hacia una experiencia estética concentrada.'
    ),
    q4(
      'Un cuento inicia con la llegada tranquila de un relojero a una estación desierta, pero pequeños detalles —un boleto con fecha futura, el silencio absoluto de los pasajeros— inquietan crecientemente al lector. ¿Qué recurso se construye así?',
      'La tensión narrativa, al dosificar indicios que intensifican la expectativa hacia el clímax',
      ['La digresión ensayística, al suspender la historia para debatir sobre el paso del tiempo', 'La omnisciencia absoluta, al revelar desde el primer párrafo la resolución del misterio', 'La polifonía coral, al multiplicar subtramas independientes sobre cada pasajero'],
      'La tensión sostiene el interés del cuento mediante pistas graduales que cargan de sentido la acción.'
    ),
    q4(
      'Lee el fragmento: «Apreté la llave en mi bolsillo y crucé el patio convencido de que nadie había oído mis pasos; solo al abrir la puerta comprendí que me esperaban». ¿Qué tipo de narrador relata la escena?',
      'Autodiegético, porque el protagonista cuenta en primera persona su propia vivencia',
      ['Homodiegético testigo, porque un observador secundario relata acciones ajenas', 'Heterodiegético omnisciente, porque una voz externa conoce la mente de todos', 'Heterodiegético objetivo, porque registra únicamente conductas visibles sin interioridad'],
      'El narrador autodiegético coincide con el protagonista y narra desde su propia perspectiva en primera persona.'
    ),
    q4(
      'Lee el pasaje: «Yo atendía el mostrador cuando don Anselmo entró pálido, dejó un sobre sellado y salió sin mirar atrás; jamás supe qué mensaje contenía». ¿Qué voz narrativa se emplea?',
      'Narrador homodiegético testigo, pues participa en la escena pero narra el conflicto de otro',
      ['Narrador autodiegético, pues protagoniza el conflicto central y controla su desenlace', 'Narrador heterodiegético omnisciente, pues conoce los pensamientos ocultos de don Anselmo', 'Narrador en segunda persona, pues interpela al protagonista como si dialogara consigo'],
      'El narrador testigo forma parte del mundo narrado en primera persona, pero su conocimiento sobre el protagonista es limitado.'
    ),
    q4(
      'Lee el extracto: «Elena sonrió con cortesía mientras recordaba la traición de hacía diez años; frente a ella, Marcos ignoraba que aquella taza de café sería la última que compartirían». ¿Qué tipo de narrador predomina?',
      'Heterodiegético omnisciente, al situarse fuera de la acción y conocer pensamientos y porvenir',
      ['Heterodiegético equisciente, al limitar su saber estrictamente a lo que percibe Marcos', 'Homodiegético testigo, al relatar solo lo que pudo observar desde una mesa contigua', 'Autodiegético, al confesar en primera persona un recuerdo íntimo de su pasado'],
      'El narrador omnisciente no es personaje y domina la interioridad de varios personajes así como hechos futuros.'
    ),
    q4(
      'Un cuento escrito en tercera persona sigue de cerca a un mensajero perdido en la niebla y solo revela lo que él ve, oye y sospecha, sin informar qué piensan los demás personajes. ¿Qué modalidad narrativa utiliza?',
      'Heterodiegético equisciente o de focalización interna limitada',
      ['Heterodiegético omnisciente con dominio total del pasado y el futuro de la trama', 'Autodiegético en primera persona con acceso directo a sus propias confesiones', 'Homodiegético múltiple con cambio constante de narradores protagonistas'],
      'El narrador equisciente emplea la tercera persona pero restringe su conocimiento al punto de vista de un personaje.'
    ),
    q4(
      '¿Cuál es la diferencia fundamental entre el «tiempo de la historia» y el «tiempo del relato» en un cuento?',
      'El primero sigue la secuencia cronológica real de los sucesos; el segundo, el orden y ritmo con que el narrador los presenta',
      ['El primero mide los minutos que tarda el lector en terminar el texto; el segundo, la época del autor', 'El primero corresponde a los diálogos en presente; el segundo, únicamente a las descripciones del entorno', 'El primero equivale a la extensión en páginas del cuento; el segundo, a la edad biológica del protagonista'],
      'La distinción separa el orden lógico-causal de lo ocurrido frente a su disposición estética en el discurso.'
    ),
    q4(
      'Un cuento abre con la frase: «Cuando el tercer golpe estremeció la cerradura, Lucía ya sostenía la carta sobre la llama». ¿Qué estrategia de apertura narrativa emplea y con qué fin?',
      'Inicio in medias res, para sumergir al lector en pleno conflicto y reconstruir luego los antecedentes',
      ['Exposición cronológica lineal, para detallar la infancia y el entorno familiar antes del problema', 'Elipsis conclusiva, para omitir el clímax y pasar directamente a una reflexión moral', 'Pausa descriptiva, para detener la acción con un retrato minucioso del mobiliario'],
      'Arrancar in medias res elimina preámbulos extensos y activa de inmediato la intriga del cuento.'
    ),
    q4(
      'En un relato se lee: «Aquella tarde juró no volver a tocar el violín. Doce inviernos después, el estuche polvoriento apareció sobre la mesa del concierto». ¿Qué recurso temporal se aplicó entre ambas oraciones?',
      'Elipsis, al suprimir un lapso prolongado para concentrar el relato en los momentos decisivos',
      ['Dilatación, al extender varias páginas un instante que apenas duró unos segundos', 'Analepsis, al retroceder hacia la infancia del músico antes de su juramento', 'Simultaneidad, al narrar dos escenas que ocurren en lugares distintos a la misma hora'],
      'La elipsis omite fragmentos temporales innecesarios, acelerando el ritmo y preservando la intensidad del cuento.'
    ),
    q4(
      '¿Qué caracteriza al clímax dentro de la estructura dramática de un cuento?',
      'Es el instante de máxima tensión en el que el conflicto se torna irreversible y precipita el desenlace',
      ['Es la presentación inicial del espacio y los vínculos cotidianos entre los personajes', 'Es el epílogo reflexivo donde el narrador valora las consecuencias años después', 'Es la primera pausa descriptiva que introduce un objeto simbólico secundario'],
      'El clímax concentra las fuerzas opuestas de la trama en su punto más alto antes de la resolución.'
    ),
    q4(
      'A lo largo de un cuento, un huésped sospecha que el anfitrión oculta un delito, pero en la última línea descubre un detalle que revela que el verdadero perseguido es él mismo. ¿Qué tipo de desenlace construye el texto?',
      'Final sorpresivo, porque un giro imprevisto resignifica las pistas sembradas previamente',
      ['Final circular sin variación, porque repite la situación inicial sin alterar el sentido previo', 'Final didáctico, porque añade una sentencia explícita que resume una norma de conducta', 'Final dilatado, porque prolonga la narración para explicar la vida posterior de cada personaje'],
      'El final sorpresivo produce un vuelco coherente con indicios previos que obliga a reinterpretar toda la historia.'
    ),
    q4(
      'Un cuento concluye justo cuando la protagonista apoya la mano en el picaporte tras oír una voz inesperada al otro lado, sin informar si abre o huye. ¿Qué efecto persigue este final abierto?',
      'Dejar la resolución deliberadamente inconclusa para que el lector participe completando el sentido',
      ['Corregir un fallo de verosimilitud omitiendo la escena más difícil de justificar', 'Transformar el cuento en una crónica histórica basada en hechos todavía en curso', 'Restar tensión al clímax mediante una explicación tranquilizadora de todos los cabos sueltos'],
      'El final abierto prolonga la resonancia del cuento invitando al lector a inferir las consecuencias del conflicto.'
    ),
    q5(
      'Clasifica cada rasgo según corresponda a un narrador participante en la historia o a un narrador externo a ella.',
      [['par', 'Narrador participante (autodiegético o testigo)'], ['ext', 'Narrador externo (heterodiegético)']],
      [
        ['Relata los sucesos desde su experiencia o mirada dentro del mundo ficcional en primera persona.', 'par'],
        ['Se mantiene fuera de la diégesis y refiere los hechos en tercera persona sin intervenir como personaje.', 'ext'],
        ['Su percepción está condicionada por sus recuerdos, emociones o posición parcial en la escena.', 'par'],
        ['Puede abarcar la interioridad de múltiples personajes o focalizarse en uno sin formar parte de la acción.', 'ext'],
      ],
      'Los narradores autodiegético y testigo pertenecen a la historia; los heterodiegéticos narran desde fuera.'
    ),
    q5(
      'Clasifica cada aspecto según pertenezca al tiempo de la historia o al tiempo del relato.',
      [['his', 'Tiempo de la historia'], ['rel', 'Tiempo del relato']],
      [
        ['Ordenamiento estrictamente cronológico en que ocurrieron los hechos desde la causa hasta el efecto.', 'his'],
        ['Decisión artística de comenzar por el final y retroceder hacia el origen del conflicto.', 'rel'],
        ['Duración real de los sucesos vividos por los personajes, por ejemplo tres días consecutivos.', 'his'],
        ['Aceleración del ritmo mediante elipsis o desaceleración mediante pausas descriptivas.', 'rel'],
      ],
      'El tiempo de la historia es cronológico y referencial; el del relato resulta de la manipulación estética del discurso.'
    ),
    q6(
      'Ordena las fases que articulan la curva de tensión clásica en un cuento.',
      [
        'Planteamiento breve que sitúa el entorno y activa el conflicto nuclear.',
        'Desarrollo progresivo en el que se acumulan indicios y obstáculos crecientes.',
        'Clímax donde la tensión alcanza su punto crítico e irreversible.',
        'Desenlace concentrado que resuelve o resignifica el conflicto planteado.',
      ],
      'El cuento dosifica su intensidad desde la apertura hasta el clímax y cierra con economía en el desenlace.'
    ),
    q6(
      'Un cuento inicia in medias res con la captura de un falsificador, luego evoca su pasado y termina en la celda. Ordena los hechos según el tiempo cronológico real de la historia.',
      [
        'El protagonista aprende el oficio de grabador en un taller familiar durante su juventud.',
        'Acepta fabricar billetes falsos para saldar una deuda urgente.',
        'Los agentes irrumpen en su estudio mientras imprime la última plancha.',
        'Ya encarcelado, reflexiona sobre el error que delató su trabajo.',
      ],
      'Reconstruir el tiempo de la historia implica ordenar causal y cronológicamente lo que el relato alteró.'
    ),
    q12(
      'Relaciona cada microfragmento narrativo con el tipo de narrador que lo enuncia.',
      [
        ['«Nunca olvidaré el temblor de mis manos al encender aquel farol en la barranca.»', 'Autodiegético', ['Autodiegético', 'Homodiegético testigo', 'Heterodiegético omnisciente', 'Heterodiegético objetivo']],
        ['«Lo vi alejarse bajo la lluvia sin despedirse, y hasta hoy desconozco qué lo llevó a partir.»', 'Homodiegético testigo', ['Autodiegético', 'Homodiegético testigo', 'Heterodiegético omnisciente', 'Heterodiegético objetivo']],
        ['«Ambos callaban, pero ella ya intuía el engaño mientras él calculaba en secreto su coartada.»', 'Heterodiegético omnisciente', ['Autodiegético', 'Homodiegético testigo', 'Heterodiegético omnisciente', 'Heterodiegético objetivo']],
      ],
      'La persona gramatical y el grado de acceso a la interioridad distinguen con precisión cada voz narrativa.'
    ),
    q12(
      'Relaciona cada recurso temporal del cuento con el efecto narrativo que produce.',
      [
        ['Inicio in medias res', 'Captura de inmediato la atención al abrir la lectura en mitad de la crisis', ['Captura de inmediato la atención al abrir la lectura en mitad de la crisis', 'Omite lapsos irrelevantes para concentrar el ritmo en los núcleos de conflicto', 'Ralentiza la acción para intensificar la atmósfera antes de un giro decisivo', 'Restituye la cronología exacta mediante notas al pie con fechas verificables']],
        ['Elipsis', 'Omite lapsos irrelevantes para concentrar el ritmo en los núcleos de conflicto', ['Captura de inmediato la atención al abrir la lectura en mitad de la crisis', 'Omite lapsos irrelevantes para concentrar el ritmo en los núcleos de conflicto', 'Ralentiza la acción para intensificar la atmósfera antes de un giro decisivo', 'Restituye la cronología exacta mediante notas al pie con fechas verificables']],
        ['Pausa descriptiva', 'Ralentiza la acción para intensificar la atmósfera antes de un giro decisivo', ['Captura de inmediato la atención al abrir la lectura en mitad de la crisis', 'Omite lapsos irrelevantes para concentrar el ritmo en los núcleos de conflicto', 'Ralentiza la acción para intensificar la atmósfera antes de un giro decisivo', 'Restituye la cronología exacta mediante notas al pie con fechas verificables']],
      ],
      'El manejo del tiempo regula la velocidad, la intriga y el impacto emocional del cuento.'
    ),
    q12(
      'Relaciona cada modalidad de desenlace en el cuento con la experiencia de lectura que propicia.',
      [
        ['Final cerrado', 'Resuelve de manera explícita los conflictos centrales sin dejar interrogantes esenciales', ['Resuelve de manera explícita los conflictos centrales sin dejar interrogantes esenciales', 'Suspende la resolución para que el lector proyecte el destino del conflicto', 'Introduce un vuelco inesperado que reinterpreta las pistas previas del texto', 'Resume los sucesos en una moraleja explícita ajena al desarrollo dramático']],
        ['Final abierto', 'Suspende la resolución para que el lector proyecte el destino del conflicto', ['Resuelve de manera explícita los conflictos centrales sin dejar interrogantes esenciales', 'Suspende la resolución para que el lector proyecte el destino del conflicto', 'Introduce un vuelco inesperado que reinterpreta las pistas previas del texto', 'Resume los sucesos en una moraleja explícita ajena al desarrollo dramático']],
        ['Final sorpresivo', 'Introduce un vuelco inesperado que reinterpreta las pistas previas del texto', ['Resuelve de manera explícita los conflictos centrales sin dejar interrogantes esenciales', 'Suspende la resolución para que el lector proyecte el destino del conflicto', 'Introduce un vuelco inesperado que reinterpreta las pistas previas del texto', 'Resume los sucesos en una moraleja explícita ajena al desarrollo dramático']],
      ],
      'La elección del cierre define cómo perdura el sentido del cuento tras la última línea.'
    ),
  ],

  // 3.5.3.5 La novela
  '3.5.3.5': [
    q4(
      'En teoría de la novela, ¿qué significa que una obra presente carácter polifónico?',
      'Que en ella coexisten diversas voces, perspectivas y conciencias autónomas sin subordinarse a una sola visión',
      ['Que alterna capítulos en prosa narrativa con poemas rimados escritos en distintas lenguas', 'Que un narrador único impone constantemente su juicio moral sobre cada acción relatada', 'Que todos los personajes hablan con el mismo registro formal para mantener unidad de estilo'],
      'La polifonía despliega múltiples puntos de vista ideológicos y vitales en diálogo, enriqueciendo la complejidad novelística.'
    ),
    q4(
      '¿Qué aportan las subtramas a la arquitectura narrativa de una novela extensa?',
      'Amplían el universo ficcional y dialogan por contraste o eco con el conflicto principal',
      ['Sustituyen el argumento central para evitar que el protagonista enfrente un desenlace definido', 'Sirven únicamente para prolongar el número de páginas sin conexión con el tema de la obra', 'Reemplazan la evolución psicológica de los personajes por descripciones geográficas aisladas'],
      'Las subtramas tejen relaciones paralelas que profundizan los conflictos y reflejan distintas facetas del mundo narrado.'
    ),
    q4(
      'A lo largo de una novela, un juez rígido atraviesa una pérdida familiar, cuestiona sus certezas y termina actuando con compasión inesperada, mientras el escribano conserva del inicio al fin su misma conducta servil. ¿Cómo se clasifican ambos personajes?',
      'El juez es un personaje redondo y el escribano es un personaje plano',
      ['El juez es un personaje arquetípico y el escribano es un personaje dinámico', 'Ambos son personajes planos porque ocupan oficios reconocibles dentro del relato', 'El juez es un personaje plano por su coherencia final y el escribano es redondo por su constancia'],
      'El personaje redondo muestra complejidad y transformación psicológica; el plano se define por rasgos estables y previsibles.'
    ),
    q4(
      'En una novela, una casona antigua con pasillos húmedos, relojes detenidos y cortinas cerradas envuelve a los protagonistas en una sensación persistente de encierro y culpa. ¿Qué diferencia hay entre espacio y atmósfera en ese caso?',
      'El espacio es el lugar físico concreto; la atmósfera es el clima emocional y simbólico que impregna la escena',
      ['El espacio corresponde al tiempo histórico de la novela; la atmósfera, al lenguaje coloquial de los diálogos', 'El espacio existe solo en las novelas realistas; la atmósfera aparece únicamente en la ciencia ficción', 'El espacio designa la extensión de cada capítulo; la atmósfera, la biografía previa del novelista'],
      'Mientras el espacio sitúa materialmente la acción, la atmósfera articula la tonalidad afectiva que rodea a los personajes.'
    ),
    q4(
      'En el capítulo cinco de una novela, la protagonista escucha una melodía y el relato retrocede veinte años para narrar el incendio que destruyó la casa de su infancia. ¿Qué recurso temporal se emplea?',
      'Analepsis, porque interrumpe el presente narrativo para evocar un acontecimiento anterior relevante',
      ['Prolepsis, porque adelanta un suceso que ocurrirá décadas después del desenlace principal', 'Elipsis, porque suprime veinte años de historia sin ofrecer información sobre ese periodo', 'Silencio escénico, porque suspende la voz narrativa para dejar hablar solo al paisaje'],
      'La analepsis introduce retrospecciones que iluminan el origen de traumas, secretos o motivaciones presentes.'
    ),
    q4(
      'Al comienzo de una novela se lee: «Muchos años después, cuando recordara aquella tarde frente al puerto, comprendería que allí había firmado su ruina». ¿Qué técnica temporal utiliza el narrador?',
      'Prolepsis, al anticipar un hecho futuro respecto del momento en que transcurre la acción narrada',
      ['Analepsis, al recuperar una anécdota de la niñez anterior al conflicto principal', 'In medias res, al omitir toda referencia a las consecuencias posteriores de la escena', 'Pausa narrativa, al detener indefinidamente la trama para describir el puerto'],
      'La prolepsis proyecta la narración hacia adelante, generando expectación o sentido de fatalidad sobre el devenir.'
    ),
    q4(
      'Una novela del Siglo de Oro se presenta como la confesión en primera persona de un joven de origen humilde que sirve a varios amos mezquinos y aprende a sobrevivir con ingenio ante la hipocresía social. ¿A qué subgénero pertenece?',
      'Novela picaresca, centrada en la trayectoria itinerante y crítica de un antihéroe marginal',
      ['Novela de caballerías, articulada en torno a hazañas ideales de un guerrero noble', 'Novela pastoril, dedicada a lamentos amorosos en una naturaleza idealizada', 'Novela histórica, enfocada en reconstruir grandes batallas dinásticas documentadas'],
      'La picaresca contrapuso a los ideales heroicos la visión realista, satírica y autobiográfica del pícaro.'
    ),
    q4(
      '¿Qué rasgo esencial distinguió a la novela de caballerías europea, objeto de parodia en el surgimiento de la novela moderna?',
      'La sucesión de aventuras extraordinarias protagonizadas por un caballero noble regido por el honor y el amor idealizado',
      ['La investigación metódica de un crimen urbano mediante pistas físicas y razonamiento deductivo', 'El análisis minucioso de la pobreza industrial y los conflictos salariales de la clase obrera', 'La especulación sobre sociedades futuras transformadas por el desarrollo científico'],
      'Las novelas de caballerías exaltaron el heroísmo cortesano y lo maravilloso en tierras exóticas, rasgo que Cervantes parodió.'
    ),
    q4(
      'Una novela del siglo XIX examina con detalle la ruina económica de una familia provinciana, las presiones del prestigio social y las contradicciones psicológicas de sus miembros en un entorno contemporáneo. ¿A qué subgénero corresponde?',
      'Novela realista, por su verosimilitud social, observación cotidiana y densidad psicológica',
      ['Novela de ciencia ficción, por su proyección de adelantos tecnológicos sobre la convivencia', 'Novela de caballerías, por su idealización de valores aristocráticos fuera del tiempo histórico', 'Novela policial, por subordinar toda la acción a la identificación de un asesino oculto'],
      'La novela realista analiza la sociedad contemporánea con apego a la causalidad verosímil y crítica de costumbres.'
    ),
    q4(
      'Un autor reconstruye con rigor documental la Ciudad de México de 1847 e inserta a una impresora ficticia cuya imprenta clandestina se cruza con hechos bélicos y figuras reales de la época. ¿Qué subgénero cultiva?',
      'Novela histórica, al entrelazar personajes imaginarios con un periodo pasado documentado',
      ['Novela picaresca, al basarse exclusivamente en las trampas de un sirviente sin trasfondo político', 'Novela fantástica pura, al construir un mundo alternativo sin vínculos con la historia humana', 'Novela policial de cuarto cerrado, al centrarse en un enigma geométrico aislado del contexto'],
      'La novela histórica combina investigación de época y creación ficcional para recrear conflictos humanos del pasado.'
    ),
    q4(
      'En una novela situada en una colonia lunar del siglo XXII, una falla en el sistema que regula los recuerdos implantados obliga a los habitantes a preguntarse qué define la identidad personal. ¿Qué subgénero ejemplifica?',
      'Novela de ciencia ficción, porque extrapola premisas científico-tecnológicas para explorar dilemas humanos',
      ['Novela histórica, porque reconstruye un episodio comprobado de la exploración espacial', 'Novela realista costumbrista, porque documenta tradiciones rurales del entorno inmediato', 'Novela de caballerías, porque narra torneos medievales regidos por códigos feudales'],
      'La ciencia ficción utiliza escenarios especulativos con base científica o tecnológica como espejo de preguntas humanas.'
    ),
    q4(
      '¿Qué elemento estructural resulta indispensable para reconocer una novela policial o detectivesca clásica?',
      'La presencia de un enigma criminal que se esclarece progresivamente mediante indicios, hipótesis y deducción lógica',
      ['La participación de deidades que castigan la soberbia del protagonista mediante un destino inexorable', 'La ausencia total de intriga para concentrarse en la evocación lírica de paisajes rurales', 'La narración en verso alejandrino de campañas militares fundacionales de un imperio'],
      'La novela policial articula su suspenso en torno a la investigación racional de un delito, sus pistas y su móvil.'
    ),
    q4(
      'En comparación con el cuento, ¿qué posibilidad estructural ofrece de modo característico la novela?',
      'Desarrollar conflictos ramificados, múltiples puntos de vista y transformaciones lentas de los personajes',
      ['Concentrar todo el efecto estético en un único incidente breve sin subtramas ni digresiones', 'Prescindir del tiempo del relato para narrar exclusivamente en orden cronológico estricto', 'Eliminar cualquier intervención del espacio y la atmósfera para centrarse en un solo diálogo'],
      'La amplitud novelística permite explorar procesos prolongados, relaciones múltiples y capas temáticas entrelazadas.'
    ),
    q5(
      'Clasifica cada rasgo de caracterización según corresponda a un personaje redondo o a un personaje plano.',
      [['red', 'Personaje redondo'], ['pla', 'Personaje plano']],
      [
        ['Experimenta dilemas contradictorios que modifican sus valores a lo largo de la novela.', 'red'],
        ['Se define por un solo rasgo estable y actúa de manera previsible en cada aparición.', 'pla'],
        ['Sorprende al lector con decisiones complejas pero coherentes con su evolución interna.', 'red'],
        ['Cumple una función auxiliar o tipificada sin mostrar cambios psicológicos profundos.', 'pla'],
      ],
      'Los personajes redondos poseen espesor psicológico y evolución; los planos mantienen un perfil fijo y funcional.'
    ),
    q5(
      'Clasifica cada fragmento según ejemplifique una analepsis o una prolepsis novelística.',
      [['ana', 'Analepsis'], ['pro', 'Prolepsis']],
      [
        ['Al ver la cicatriz en el reloj, recordó con nitidez la noche en que huyó del internado diez años atrás.', 'ana'],
        ['Nadie en aquella mesa sospechaba que tres inviernos más tarde la casa quedaría reducida a cenizas.', 'pro'],
        ['Antes de firmar el contrato, la narración retrocede al verano de 1978 cuando ambos socios se conocieron.', 'ana'],
        ['Aquel apretón de manos selló una alianza que, décadas después, salvaría la vida de su hija.', 'pro'],
      ],
      'La analepsis evoca el pasado; la prolepsis adelanta acontecimientos futuros respecto del presente narrativo.'
    ),
    q6(
      'Ordena las etapas habituales en el arco de transformación de un protagonista redondo dentro de una novela de formación.',
      [
        'Situación inicial marcada por la inexperiencia y las certezas heredadas de su entorno.',
        'Detonante o crisis que fractura su equilibrio y lo obliga a emprender una búsqueda.',
        'Travesía de conflictos, fracasos y encuentros con perspectivas ajenas que lo ponen a prueba.',
        'Maduración psicológica y asunción de una identidad redefinida frente al mundo.',
      ],
      'La novela de formación traza un recorrido gradual desde la ingenuidad inicial hasta la conciencia madura.'
    ),
    q6(
      'Ordena la secuencia investigativa característica de una novela policial clásica.',
      [
        'Descubrimiento del delito y examen inicial de la escena y sus circunstancias.',
        'Recopilación de pistas materiales, testimonios y posibles móviles entre los sospechosos.',
        'Verificación de contradicciones y descarte razonado de coartadas e hipótesis falsas.',
        'Exposición deductiva que identifica al responsable y reconstruye cómo se cometió el crimen.',
      ],
      'El relato detectivesco avanza del enigma inicial a la pesquisa, la depuración de hipótesis y la revelación racional.'
    ),
    q12(
      'Relaciona cada subgénero novelístico con el rasgo que mejor lo identifica.',
      [
        ['Novela picaresca', 'Autobiografía ficcional de un antihéroe astuto que retrata con sátira las carencias sociales', ['Autobiografía ficcional de un antihéroe astuto que retrata con sátira las carencias sociales', 'Hazañas idealizadas de un guerrero errante fiel a un código cortesano y maravilloso', 'Análisis verosímil de las costumbres, intereses y tensiones de la sociedad contemporánea', 'Relato nocturno dominado por castillos en ruinas, maldiciones familiares y terror sombrío']],
        ['Novela de caballerías', 'Hazañas idealizadas de un guerrero errante fiel a un código cortesano y maravilloso', ['Autobiografía ficcional de un antihéroe astuto que retrata con sátira las carencias sociales', 'Hazañas idealizadas de un guerrero errante fiel a un código cortesano y maravilloso', 'Análisis verosímil de las costumbres, intereses y tensiones de la sociedad contemporánea', 'Relato nocturno dominado por castillos en ruinas, maldiciones familiares y terror sombrío']],
        ['Novela realista', 'Análisis verosímil de las costumbres, intereses y tensiones de la sociedad contemporánea', ['Autobiografía ficcional de un antihéroe astuto que retrata con sátira las carencias sociales', 'Hazañas idealizadas de un guerrero errante fiel a un código cortesano y maravilloso', 'Análisis verosímil de las costumbres, intereses y tensiones de la sociedad contemporánea', 'Relato nocturno dominado por castillos en ruinas, maldiciones familiares y terror sombrío']],
      ],
      'Picaresca, caballerías y realismo representan tres etapas y perspectivas distintas de la narrativa extensa.'
    ),
    q12(
      'Relaciona cada premisa argumental con el subgénero novelístico al que corresponde.',
      [
        ['Una médica ficticia asiste a heridos durante el sitio de una ciudad en el siglo XIX documentado en archivos', 'Novela histórica', ['Novela histórica', 'Novela de ciencia ficción', 'Novela policial', 'Novela pastoril']],
        ['Una ciudad submarina regula el oxígeno mediante algoritmos que comienzan a discriminar sectores enteros', 'Novela de ciencia ficción', ['Novela histórica', 'Novela de ciencia ficción', 'Novela policial', 'Novela pastoril']],
        ['Una inspectora reconstruye el robo de un manuscrito comparando horarios de trenes y testimonios contradictorios', 'Novela policial', ['Novela histórica', 'Novela de ciencia ficción', 'Novela policial', 'Novela pastoril']],
      ],
      'El anclaje documental pasado, la especulación científico-social y la pesquisa criminal distinguen cada subgénero.'
    ),
    q12(
      'Relaciona cada recurso constructivo de la novela con su aportación al sentido global de la obra.',
      [
        ['Polifonía', 'Confronta miradas y voces autónomas para evitar una interpretación unilateral del conflicto', ['Confronta miradas y voces autónomas para evitar una interpretación unilateral del conflicto', 'Desarrolla líneas narrativas secundarias que enriquecen y espejean la trama central', 'Configura el clima emotivo y simbólico que envuelve los escenarios y acciones', 'Reduce el conflicto a un único episodio breve con desenlace moralizante']],
        ['Subtrama', 'Desarrolla líneas narrativas secundarias que enriquecen y espejean la trama central', ['Confronta miradas y voces autónomas para evitar una interpretación unilateral del conflicto', 'Desarrolla líneas narrativas secundarias que enriquecen y espejean la trama central', 'Configura el clima emotivo y simbólico que envuelve los escenarios y acciones', 'Reduce el conflicto a un único episodio breve con desenlace moralizante']],
        ['Atmósfera', 'Configura el clima emotivo y simbólico que envuelve los escenarios y acciones', ['Confronta miradas y voces autónomas para evitar una interpretación unilateral del conflicto', 'Desarrolla líneas narrativas secundarias que enriquecen y espejean la trama central', 'Configura el clima emotivo y simbólico que envuelve los escenarios y acciones', 'Reduce el conflicto a un único episodio breve con desenlace moralizante']],
      ],
      'Polifonía, subtramas y atmósfera confieren profundidad, amplitud y resonancia simbólica a la novela.'
    ),
  ],
};
