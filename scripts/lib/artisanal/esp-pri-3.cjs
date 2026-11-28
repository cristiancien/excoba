'use strict';
// Reactivos 100% artesanales EXCOBA — Español Primaria (bloque 3):
// 1.1.6 Sintaxis | 1.1.7 Léxico | 1.1.8 Cuento
const { q4, q5, q6, q12 } = require('./helpers.cjs');

module.exports = {
  '1.1.6': [
    q4(
      'En la oración «Ayer, tras la tormenta de granizo, revisamos las tuberías del patio», ¿cómo se clasifica el sujeto?',
      'Sujeto tácito en primera persona del plural',
      [
        'Sujeto explícito expresado en «las tuberías del patio»',
        'Sujeto explícito expresado en «la tormenta de granizo»',
        'Oración impersonal carente de sujeto gramatical',
      ],
      'La desinencia verbal «-amos» de «revisamos» remite al pronombre omitido «nosotros», por lo que el sujeto es tácito.'
    ),
    q4(
      'En la oración «La colección de monedas antiguas del museo regional atrajo a varios investigadores», ¿qué palabra funciona como núcleo del sujeto?',
      'colección',
      ['monedas', 'museo', 'investigadores'],
      'El sujeto es «La colección de monedas antiguas del museo regional»; el sustantivo «colección» rige la concordancia en singular con «atrajo».'
    ),
    q4(
      'En la oración «El entrenador felicitó a la capitana por su desempeño», ¿qué función sintáctica desempeña el segmento «a la capitana»?',
      'Objeto directo',
      ['Objeto indirecto', 'Complemento circunstancial de causa', 'Complemento agente'],
      '«A la capitana» recibe directamente la acción de felicitar y puede sustituirse por el pronombre «la»: «El entrenador la felicitó».'
    ),
    q4(
      'En la oración «La bibliotecaria les entregó los boletos de acceso a los visitantes», ¿qué función cumple «a los visitantes»?',
      'Objeto indirecto',
      ['Objeto directo', 'Complemento circunstancial de lugar', 'Núcleo del sujeto'],
      '«A los visitantes» designa al destinatario de la entrega y se duplica con el pronombre átono «les».'
    ),
    q4(
      'En la oración «El carpintero ajustó la bisagra con una llave inglesa oxidada», ¿qué tipo de complemento circunstancial es «con una llave inglesa oxidada»?',
      'De instrumento',
      ['De modo', 'De compañía', 'De causa'],
      'El segmento indica la herramienta empleada para realizar la acción de ajustar, por lo que es un complemento circunstancial de instrumento.'
    ),
    q4(
      'En «Ni la falta de presupuesto ni los retrasos climáticos detuvieron la expedición», ¿por qué el verbo «detuvieron» aparece en plural?',
      'Concuerda con un sujeto compuesto cuyos núcleos se coordinan antes del verbo',
      [
        'Concuerda con el sustantivo plural «expedición» situado al final de la oración',
        'Adopta la forma impersonal propia de los verbos que expresan hechos climáticos',
        'Exige número plural por la presencia de un complemento directo antepuesto',
      ],
      'Cuando dos núcleos del sujeto aparecen coordinados antepuestos al verbo, la concordancia gramatical se establece en plural.'
    ),
    q4(
      '¿Cuál de las siguientes oraciones respeta la norma de concordancia verbal del español?',
      'Hubo demasiados asistentes en la inauguración del auditorio.',
      [
        'Habían demasiados asistentes en la inauguración del auditorio.',
        'Hubieron varios contratiempos técnicos durante la presentación.',
        'Hicieron diez años desde la última restauración del teatro.',
      ],
      'En uso impersonal, los verbos «haber» y «hacer» permanecen en tercera persona del singular porque el sustantivo que los sigue es objeto directo, no sujeto.'
    ),
    q4(
      '¿Cuál opción transforma correctamente a voz pasiva la oración «Un equipo de restauradores limpió el mural del vestíbulo» conservando el tiempo verbal?',
      'El mural del vestíbulo fue limpiado por un equipo de restauradores.',
      [
        'El mural del vestíbulo era limpiado por un equipo de restauradores.',
        'El mural del vestíbulo ha sido limpiado por un equipo de restauradores.',
        'El vestíbulo del mural fue limpiado por un equipo de restauradores.',
      ],
      'El objeto directo «el mural del vestíbulo» pasa a sujeto paciente y el pretérito perfecto simple «limpió» corresponde a «fue limpiado».'
    ),
    q4(
      'En la oración «Las semillas de maíz criollo fueron resguardadas por las familias de la sierra», ¿qué función cumple «por las familias de la sierra»?',
      'Complemento agente',
      ['Complemento circunstancial de lugar', 'Objeto indirecto', 'Sujeto paciente'],
      'En una oración pasiva perifrástica, el sintagma encabezado por «por» que indica quién ejecuta la acción es el complemento agente.'
    ),
    q4(
      'En «El sendero estaba cubierto de neblina, pero los excursionistas alcanzaron el mirador», ¿cómo se clasifica esta oración compuesta?',
      'Coordinada adversativa',
      ['Coordinada copulativa', 'Subordinada causal', 'Subordinada consecutiva'],
      'Ambas proposiciones tienen independencia sintáctica y se enlazan mediante el nexo «pero», que introduce una oposición parcial.'
    ),
    q4(
      'En «Si la muestra supera la prueba de acidez, el lote saldrá a distribución», ¿qué relación establece la proposición encabezada por «Si»?',
      'Subordinada condicional',
      ['Subordinada concesiva', 'Subordinada causal', 'Coordinada disyuntiva'],
      'La cláusula con «si» expresa el requisito necesario para que se cumpla la acción de la oración principal.'
    ),
    q4(
      '¿Qué tipo de oración compuesta es «Se apagaron las luces del foro; el cuarteto inició el primer movimiento»?',
      'Yuxtapuesta',
      ['Coordinada copulativa', 'Subordinada temporal', 'Coordinada explicativa'],
      'Dos proposiciones sintácticamente independientes unidas sin nexo mediante un signo de puntuación conforman una oración compuesta yuxtapuesta.'
    ),
    q4(
      'En «Tras la restauración, los vitrales de la capilla parecían recién elaborados», ¿qué función sintáctica desempeña «recién elaborados»?',
      'Atributo del predicado nominal',
      ['Objeto directo del verbo', 'Complemento circunstancial de modo', 'Modificador directo del sujeto'],
      'El verbo copulativo «parecer» enlaza al sujeto «los vitrales de la capilla» con la cualidad expresada por el atributo «recién elaborados».'
    ),
    q5(
      'Clasifica cada oración según cuente con sujeto explícito o sujeto tácito.',
      [['ex', 'Sujeto explícito'], ['ta', 'Sujeto tácito']],
      [
        ['Llegaron esta mañana las cajas con libros nuevos.', 'ex'],
        ['Desde la azotea observamos el paso del cometa.', 'ta'],
        ['En la plaza central resonó el toque de la campana.', 'ex'],
        ['Guardaste el comprobante en la carpeta equivocada.', 'ta'],
      ],
      'En las oraciones con sujeto explícito este aparece expreso aunque vaya pospuesto; en las de sujeto tácito se recupera mediante la desinencia verbal.'
    ),
    q5(
      'Clasifica cada enunciado según esté redactado en voz activa o en voz pasiva.',
      [['act', 'Voz activa'], ['pas', 'Voz pasiva']],
      [
        ['El jurado evaluó los treinta carteles del concurso.', 'act'],
        ['El dictamen fue firmado por todos los consejeros.', 'pas'],
        ['Se inauguraron dos salas de lectura en el plantel.', 'pas'],
        ['La exposición resultó clara y bien documentada.', 'act'],
      ],
      'En voz activa el sujeto ejecuta o experimenta el estado del verbo; en voz pasiva perifrástica o refleja el sujeto recibe la acción.'
    ),
    q5(
      'Clasifica cada oración compuesta según corresponda a coordinación o subordinación.',
      [['coord', 'Oración coordinada'], ['sub', 'Oración subordinada']],
      [
        ['Terminamos el plano a tiempo o solicitaremos una prórroga.', 'coord'],
        ['El tren redujo su marcha porque había neblina en la curva.', 'sub'],
        ['Revisaron la tubería, sin embargo persistió la filtración.', 'coord'],
        ['Aunque el salón estaba lleno, escuchamos con nitidez.', 'sub'],
      ],
      'Los nexos disyuntivos y adversativos enlazan proposiciones coordinadas; los causales y concesivos introducen proposiciones subordinadas.'
    ),
    q6(
      'Ordena los pasos recomendados para analizar sintácticamente una oración simple.',
      [
        'Localizar el verbo conjugado que funciona como núcleo del predicado.',
        'Identificar el sujeto comprobando la concordancia de número y persona con el verbo.',
        'Reconocer los objetos directo e indirecto exigidos por el significado verbal.',
        'Clasificar los complementos circunstanciales que precisan tiempo, lugar, modo o instrumento.',
      ],
      'El análisis sintáctico parte del verbo conjugado para establecer el sujeto por concordancia y luego distinguir los complementos argumentales de los circunstanciales.'
    ),
    q12(
      'En la oración «En el invernadero, la botánica preparó un sustrato nuevo para las orquídeas», relaciona cada segmento con su función sintáctica.',
      [
        ['«un sustrato nuevo»', 'Objeto directo', ['Objeto directo', 'Objeto indirecto', 'Complemento circunstancial de lugar', 'Complemento agente']],
        ['«para las orquídeas»', 'Objeto indirecto', ['Objeto directo', 'Objeto indirecto', 'Complemento circunstancial de lugar', 'Complemento agente']],
        ['«En el invernadero»', 'Complemento circunstancial de lugar', ['Objeto directo', 'Objeto indirecto', 'Complemento circunstancial de lugar', 'Complemento agente']],
      ],
      '«Un sustrato nuevo» es lo preparado, «para las orquídeas» indica el destinatario y «En el invernadero» ubica espacialmente la acción.'
    ),
    q12(
      'Relaciona cada oración compuesta con el tipo de relación que establece su nexo.',
      [
        ['Ahorró durante meses, así que compró el telescopio.', 'Consecutiva', ['Consecutiva', 'Concesiva', 'Causal', 'Condicional']],
        ['Aunque llovió toda la tarde, el torneo continuó bajo techo.', 'Concesiva', ['Consecutiva', 'Concesiva', 'Causal', 'Condicional']],
        ['El autobús se detuvo porque cayó una rama sobre la avenida.', 'Causal', ['Consecutiva', 'Concesiva', 'Causal', 'Condicional']],
      ],
      '«Así que» introduce un efecto, «aunque» expresa un obstáculo superado y «porque» presenta el motivo de la acción.'
    ),
    q12(
      'Relaciona el complemento circunstancial entre comillas con la circunstancia que expresa.',
      [
        ['Recorrieron la galería «en silencio absoluto».', 'De modo', ['De modo', 'De tiempo', 'De causa', 'De finalidad']],
        ['El observatorio abre «cada viernes por la noche».', 'De tiempo', ['De modo', 'De tiempo', 'De causa', 'De finalidad']],
        ['Cancelaron el vuelo «por la ceniza volcánica».', 'De causa', ['De modo', 'De tiempo', 'De causa', 'De finalidad']],
      ],
      'Los complementos circunstanciales responden respectivamente a cómo, cuándo y por qué ocurrió la acción verbal.'
    ),
  ],

  '1.1.7': [
    q4(
      'En el enunciado «Aunque el conferencista prometió brevedad, su intervención resultó tan prolija que el público perdió el hilo antes de las conclusiones», ¿qué significa «prolija»?',
      'Demasiado extensa y minuciosa',
      ['Breve y contundente', 'Desordenada y contradictoria', 'Agradable y emotiva'],
      'El contraste con «prometió brevedad» y el efecto de hacer perder el hilo indican que «prolija» significa larga y recargada de detalles.'
    ),
    q4(
      'En «La sequía dejó los embalses casi vacíos, pero las lluvias de agosto lograron paliar la escasez de agua en la cuenca», ¿qué sentido tiene el verbo «paliar»?',
      'Atenuar temporalmente un efecto negativo',
      ['Erradicar un problema de forma definitiva', 'Agravar una situación de manera repentina', 'Cuantificar un fenómeno con rigor técnico'],
      '«Paliar» significa mitigar o suavizar la intensidad de un daño sin resolver necesariamente su causa de raíz.'
    ),
    q4(
      'En geología, una falla «asísmica» se desplaza lentamente sin producir temblores perceptibles. ¿Qué aporte semántico tiene el prefijo «a-» en ese vocablo?',
      'Negación o carencia de la cualidad señalada',
      ['Repetición constante de un mismo proceso', 'Proximidad respecto de un punto central', 'Intensidad superior al promedio registrado'],
      'El prefijo griego «a-» expresa privación o ausencia, como en «asísmico», «atípico» o «anónimo».'
    ),
    q4(
      'Un archivo histórico instaló un «higrómetro» para resguardar documentos antiguos. De acuerdo con sus raíces griegas, ¿qué variable mide este instrumento?',
      'La humedad del ambiente',
      ['La presión atmosférica', 'La intensidad luminosa', 'La temperatura del aire'],
      'El término se forma con las raíces griegas «hygrós» referente a humedad y «métron» referente a medida.'
    ),
    q4(
      'Si un montañista presenta «hipotermia» tras una tormenta invernal, ¿qué indica el prefijo «hipo-» en esta palabra?',
      'Descenso por debajo del nivel normal',
      ['Aumento por encima del rango habitual', 'Variación rápida entre dos extremos', 'Conservación estable durante horas'],
      'El prefijo griego «hipo-» significa debajo o inferioridad de grado, en oposición directa a «hiper-».'
    ),
    q4(
      '¿Cuál término queda fuera del campo semántico de los instrumentos dedicados a medir fenómenos atmosféricos?',
      'Sismógrafo',
      ['Anemómetro', 'Barómetro', 'Pluviómetro'],
      'Anemómetro, barómetro y pluviómetro miden viento, presión atmosférica y lluvia; el sismógrafo registra vibraciones de la corteza terrestre.'
    ),
    q4(
      'En «El consejo decidió derogar el reglamento anterior para actualizar los criterios de ingreso», ¿qué sinónimo sustituye a «derogar» con mayor precisión?',
      'Abolir',
      ['Postergar', 'Moderar', 'Difundir'],
      '«Derogar» equivale a dejar sin vigencia una norma o disposición legal, sentido afín a «abolir».'
    ),
    q4(
      'En el enunciado «El informe presentó argumentos sólidos que resistieron cada objeción», ¿cuál es el antónimo más adecuado para «sólidos» según el contexto?',
      'Endebles',
      ['Líquidos', 'Extensos', 'Recientes'],
      'Aunque «líquido» se opone a «sólido» en sentido físico, en el plano argumentativo el antónimo preciso es «endebles», es decir, débiles o inconsistentes.'
    ),
    q4(
      'Las expresiones «el pie de la lámpara», «el pie de página» y «al pie de la montaña» comparten la idea de base o parte inferior. ¿Qué fenómeno léxico ilustra este uso de «pie»?',
      'Polisemia',
      ['Homonimia', 'Paronimia', 'Antonimia'],
      'Hay polisemia cuando una misma palabra reúne varias acepciones que conservan un vínculo semántico común.'
    ),
    q4(
      '¿En cuál oración se emplea correctamente el parónimo en contexto?',
      'El medicamento provocó un efecto adverso poco frecuente.',
      [
        'El corredor infligió el reglamento al cruzar el carril vecino.',
        'El tribunal decidió absorber al acusado por falta de pruebas.',
        'La tela de algodón tardó segundos en absolver el agua derramada.',
      ],
      '«Efecto» designa resultado; en las otras opciones se confunden «infringir» con «infligir» y «absorber» con «absolver».'
    ),
    q4(
      'En «El municipio planea hacer un puente peatonal sobre el bulevar», ¿qué verbo sustituye a «hacer» con mayor precisión léxica?',
      'Construir',
      ['Confeccionar', 'Elaborar', 'Forjar'],
      'En obras de infraestructura, «construir» aporta la precisión léxica que evita el verbo genérico «hacer».'
    ),
    q4(
      '¿Qué pareja de homófonos completa correctamente la oración «El cronista logró ______ los secretos de un territorio ______ y poco explorado»?',
      'revelar / vasto',
      ['rebelar / vasto', 'revelar / basto', 'rebelar / basto'],
      '«Revelar» significa descubrir o dar a conocer, mientras que «vasto» significa amplio o extenso.'
    ),
    q4(
      'En palabras como «arboleda», «alameda» y «rosaleda», ¿qué significado aporta el sufijo «-eda»?',
      'Conjunto o sitio poblado por la especie vegetal nombrada',
      ['Técnica agrícola destinada al riego de cultivos', 'Cualidad física propia de un tallo leñoso', 'Oficio de quien poda y cuida jardines'],
      'El sufijo colectivo «-eda» forma sustantivos que designan un lugar abundante en determinada planta.'
    ),
    q5(
      'Clasifica cada palabra según el valor que aporta su prefijo.',
      [['neg', 'Negación o privación'], ['pos', 'Posición o tiempo']],
      [
        ['incierto', 'neg'],
        ['subterráneo', 'pos'],
        ['atípico', 'neg'],
        ['prehistoria', 'pos'],
      ],
      '«In-» y «a-» niegan la base léxica; «sub-» indica debajo y «pre-» señala anterioridad temporal.'
    ),
    q5(
      'Clasifica cada enunciado según predomine el sentido literal o el sentido figurado de la palabra destacada.',
      [['lit', 'Sentido literal'], ['fig', 'Sentido figurado']],
      [
        ['La «raíz» del ahuehuete levantó varias losas de la banqueta.', 'lit'],
        ['La «raíz» del desacuerdo se remonta a un contrato mal redactado.', 'fig'],
        ['El «frío» de enero escarchó los parabrisas antes del alba.', 'lit'],
        ['Su recibimiento «frío» sorprendió a los invitados extranjeros.', 'fig'],
      ],
      'El sentido literal remite al significado físico directo; el figurado traslada esa noción a relaciones abstractas o actitudes.'
    ),
    q6(
      'Ordena los siguientes términos del campo semántico de la lluvia de menor a mayor intensidad.',
      ['Llovizna', 'Chubasco', 'Aguacero', 'Diluvio'],
      'La gradación léxica avanza desde gotas muy finas hasta una precipitación torrencial y extraordinaria.'
    ),
    q6(
      'Ordena los pasos recomendados para inferir el significado de una palabra desconocida durante la lectura sin recurrir de inmediato al diccionario.',
      [
        'Determinar la categoría gramatical de la palabra según su posición en la oración.',
        'Examinar si contiene prefijos, raíces o sufijos familiares.',
        'Rastrear pistas de contraste, causa o ejemplo en las oraciones cercanas.',
        'Probar mentalmente un sinónimo provisional y verificar que el párrafo conserve coherencia.',
      ],
      'Combinar análisis morfológico con claves contextuales permite deducir acepciones con precisión.'
    ),
    q12(
      'Relaciona cada raíz griega destacada con el significado que aporta al vocablo.',
      [
        ['«bio-» en biósfera', 'Vida', ['Vida', 'Tierra', 'Tiempo', 'Agua']],
        ['«geo-» en geología', 'Tierra', ['Vida', 'Tierra', 'Tiempo', 'Agua']],
        ['«crono-» en cronología', 'Tiempo', ['Vida', 'Tierra', 'Tiempo', 'Agua']],
      ],
      'Las raíces griegas «bíos», «gê» y «chrónos» remiten respectivamente a vida, tierra y tiempo.'
    ),
    q12(
      'Relaciona cada pareja de palabras o expresiones con el fenómeno léxico que ejemplifica.',
      [
        ['actitud / aptitud', 'Paronimia', ['Paronimia', 'Homonimia', 'Antonimia', 'Sinonimia']],
        ['vela de barco / vela de cera', 'Homonimia', ['Paronimia', 'Homonimia', 'Antonimia', 'Sinonimia']],
        ['efímero / duradero', 'Antonimia', ['Paronimia', 'Homonimia', 'Antonimia', 'Sinonimia']],
      ],
      'Los parónimos se parecen en forma o sonido; los homónimos coinciden en escritura sin compartir origen semántico; los antónimos oponen significados.'
    ),
    q12(
      'Relaciona cada expresión con verbo genérico con el verbo preciso que mejor la sustituye.',
      [
        ['«poner» una denuncia ante el juzgado', 'Interponer', ['Interponer', 'Pronunciar', 'Padecer', 'Instaurar']],
        ['«hacer» un discurso en la clausura', 'Pronunciar', ['Interponer', 'Pronunciar', 'Padecer', 'Instaurar']],
        ['«tener» una afección respiratoria', 'Padecer', ['Interponer', 'Pronunciar', 'Padecer', 'Instaurar']],
      ],
      'Sustituir verbos baúl por verbos específicos eleva la claridad y propiedad del léxico formal.'
    ),
  ],

  '1.1.8': [
    q4(
      'Lee el inicio de un cuento: «En el faro de San Blas, Mateo llevaba doce inviernos anotando la hora exacta de cada embarcación. Una noche de noviembre, una silueta sin luces cruzó la bahía sin responder la señal». ¿Qué función cumple la primera oración?',
      'Establecer el planteamiento mediante el personaje, el espacio y su rutina',
      [
        'Desarrollar el clímax de mayor tensión dramática del relato',
        'Resolver el conflicto central mediante un giro sorpresivo',
        'Presentar un desenlace abierto que exige interpretación',
      ],
      'La oración inicial ubica al protagonista en su entorno habitual antes de que irrumpa el hecho detonante del conflicto.'
    ),
    q4(
      'Lee el pasaje: «Clara bajó al sótano por las llaves perdidas. Al pisar el último escalón, la puerta superior se cerró de golpe y la linterna empezó a parpadear. Sin dudar, forzó la rejilla de ventilación justo cuando la luz se apagó; minutos después respiraba el aire frío del jardín». ¿Cuál momento corresponde al clímax?',
      'Cuando la puerta se cierra, la linterna falla y Clara fuerza la rejilla en la oscuridad',
      [
        'Cuando Clara decide descender al sótano para buscar las llaves',
        'Cuando recorre con calma los primeros escalones iluminados',
        'Cuando ya se encuentra a salvo respirando el aire del jardín',
      ],
      'El clímax concentra el instante de máxima tensión en que el destino del personaje se define.'
    ),
    q4(
      'En el fragmento «Sofía sonrió para disimular su nerviosismo, sin imaginar que Ernesto también temía fracasar en la audición», ¿qué tipo de narrador relata los hechos?',
      'Narrador omnisciente',
      ['Narrador protagonista', 'Narrador testigo', 'Narrador en segunda persona'],
      'El narrador relata en tercera persona y accede al mundo interior de ambos personajes simultáneamente.'
    ),
    q4(
      'Lee el pasaje: «Desde la ventanilla del taller vi a don Julián cerrar su relojería por última vez. Guardó la llave en el bolsillo, contempló el letrero descolorido y se alejó por la calle empedrada». ¿Por qué el narrador es testigo y no protagonista?',
      'Relata en primera persona acciones que observa de otro personaje central',
      [
        'Conoce los recuerdos secretos de todos los vecinos de la calle',
        'Se dirige de forma directa al lector empleando la segunda persona',
        'Describe la escena en tercera persona sin formar parte del entorno',
      ],
      'El narrador testigo participa como observador en primera persona, pero el foco dramático recae en don Julián.'
    ),
    q4(
      'En «Apreté el sobre contra el pecho mientras subía las escaleras; sabía que abrirlo cambiaría el rumbo de mi familia», ¿qué rasgo confirma que el narrador es protagonista?',
      'Relata en primera persona un conflicto decisivo del cual es figura central',
      [
        'Enumera gestos externos de un personaje ajeno sin revelar emociones',
        'Anticipa simultáneamente los pensamientos ocultos de toda la familia',
        'Reproduce un diálogo teatral sin comentarios sobre la situación',
      ],
      'La primera persona ligada a la experiencia interior y a las consecuencias directas sobre sí mismo define al narrador protagonista.'
    ),
    q4(
      'Lee el fragmento: «Antes de sentarse, Tomás alineó los lápices por tamaño, limpió una mota casi invisible del escritorio y comprobó tres veces que la agenda estuviera en la fecha correcta». ¿Qué rasgo de carácter se infiere de sus acciones?',
      'Meticulosidad extrema',
      ['Impulsividad temeraria', 'Desinterés por el orden', 'Desconfianza hacia los colegas'],
      'A través de la caracterización indirecta, las conductas repetidas de orden y verificación revelan una personalidad meticulosa.'
    ),
    q4(
      'En «Las persianas cerradas, el goteo constante en el fregadero y el reloj detenido a las tres generaban una pesadez que volvía interminable cada minuto de espera», ¿qué elemento narrativo construyen estos detalles?',
      'Un ambiente opresivo que refuerza la angustia de la escena',
      [
        'La trayectoria biográfica previa del personaje antagonista',
        'El desenlace inesperado que resuelve el problema principal',
        'La fecha histórica precisa en que se sitúa el acontecimiento',
      ],
      'Los estímulos espaciales y sensoriales se combinan para crear una atmósfera física y psicológica de encierro e inquietud.'
    ),
    q4(
      'Lee el pasaje: «El mensajero dejó una caja sellada con cera roja y una nota: "No la abras antes de la medianoche". Faltaban dos horas, pero desde el interior comenzó a escucharse un tic-tac irregular». ¿Qué recurso genera suspenso en este fragmento?',
      'La postergación de una revelación combinada con un indicio inquietante',
      [
        'La explicación anticipada del contenido desde la primera oración',
        'La sucesión de malentendidos cómicos entre vecinos del edificio',
        'La descripción minuciosa del paisaje urbano al caer la tarde',
      ],
      'Retrasar la apertura mientras surge un sonido anómalo mantiene la expectativa y la tensión en el lector.'
    ),
    q4(
      'Lee el microcuento: «Durante treinta años, el relojero reparó todos los relojes del pueblo salvo el de su propia sala, detenido a las cuatro y cuarto. Cuando su hija volvió del extranjero y cruzó el umbral, él tomó por fin la llave y le dio cuerda». ¿Qué se infiere sobre el reloj detenido?',
      'Simbolizaba la espera desde el instante en que la hija partió',
      [
        'Carecía de piezas de repuesto disponibles en la localidad',
        'Pertenecía a un cliente que olvidó recogerlo años atrás',
        'Conmemoraba la fecha de inauguración del pequeño taller',
      ],
      'El hecho de reactivar el reloj en el momento exacto del regreso revela que mantenerlo detenido marcaba la ausencia de su hija.'
    ),
    q4(
      'Lee el microcuento: «Cada mañana, la anciana servía dos tazas humeantes en la mesa del patio. El vecino nuevo le preguntó a qué hora llegaba su invitado; ella respondió que nunca faltaba, mientras un gorrión descendía a beber del platillo». ¿Qué recurso sostiene el cierre de este texto?',
      'Un giro inesperado que resignifica la escena planteada al comienzo',
      [
        'Una exposición técnica sobre la alimentación de aves urbanas',
        'Un enfrentamiento verbal entre dos antagonistas declarados',
        'Un salto retrospectivo hacia la infancia del vecino recién llegado',
      ],
      'El remate transforma la expectativa inicial sobre un visitante humano en una imagen tierna e inesperada.'
    ),
    q4(
      'En un cuento donde una arqueóloga busca resguardar una cueva con pinturas rupestres mientras un contratista pretende dinamitar el cerro para abrir una cantera, ¿qué papel desempeña el contratista?',
      'Antagonista, porque representa la fuerza opuesta a la meta principal',
      [
        'Narrador testigo, porque observa la excavación sin intervenir',
        'Personaje incidental, porque aparece sin modificar la trama',
        'Coprotagonista, porque colabora en la preservación del hallazgo',
      ],
      'El antagonista encarna el obstáculo principal que entra en conflicto directo con el objetivo del protagonista.'
    ),
    q4(
      '¿Qué rasgo estructural distingue con mayor claridad al cuento frente a la novela?',
      'Concentra la tensión en un conflicto acotado con brevedad e intensidad',
      [
        'Entrelaza varias tramas paralelas con numerosos personajes secundarios',
        'Sustituye la figura del narrador por acotaciones dirigidas a actores',
        'Se limita a documentar hechos verificables de la prensa diaria',
      ],
      'La economía narrativa y la unidad de efecto alrededor de un núcleo conflictivo son sellos propios del cuento.'
    ),
    q4(
      'Lee el final de un relato: «El bote se perdió entre la bruma del lago; desde el muelle, nadie supo si el pescador halló la isla o prefirió no volver». ¿Qué tipo de desenlace presenta?',
      'Desenlace abierto, porque deja el destino del personaje a la interpretación',
      [
        'Desenlace cerrado, porque aclara de modo definitivo cada incógnita',
        'Planteamiento inicial, porque apenas presenta al personaje y el escenario',
        'Nudo secundario, porque introduce un conflicto paralelo en el muelle',
      ],
      'Un final abierto omite la resolución explícita e invita al lector a imaginar las posibles salidas.'
    ),
    q5(
      'Clasifica cada pasaje según utilice caracterización directa o caracterización indirecta del personaje.',
      [['dir', 'Caracterización directa'], ['ind', 'Caracterización indirecta']],
      [
        ['El juez era un hombre severo, impaciente y de palabra cortante.', 'dir'],
        ['Nadia cedió su abrigo a la niña y siguió caminando bajo la llovizna.', 'ind'],
        ['Lucas tenía fama de ser el vecino más generoso del callejón.', 'dir'],
        ['Al oír su nombre, Esteban escondió las manos y evitó toda mirada.', 'ind'],
      ],
      'La caracterización directa nombra explícitamente las cualidades; la indirecta permite deducirlas a partir de actos y gestos.'
    ),
    q5(
      'Clasifica cada fragmento según construya principalmente el ambiente físico o el ambiente psicológico del cuento.',
      [['fis', 'Ambiente físico'], ['psi', 'Ambiente psicológico']],
      [
        ['El mercado bullía bajo lonas azules con olor a canela y tierra mojada.', 'fis'],
        ['Una desconfianza silenciosa envolvía a los herederos alrededor de la mesa.', 'psi'],
        ['La estación conservaba andenes agrietados y faroles cubiertos de óxido.', 'fis'],
        ['La nostalgia y el alivio se mezclaban en el pecho de la viajera al ver la costa.', 'psi'],
      ],
      'El ambiente físico describe el entorno material y sensorial; el psicológico alude al clima emocional que domina la escena.'
    ),
    q6(
      'Ordena los fragmentos de este cuento desde el planteamiento hasta el desenlace.',
      [
        'Cada tarde, el bibliotecario guardaba en la vitrina un cuaderno sin firma que nadie había consultado jamás.',
        'Una lluvia intensa llevó a una desconocida a refugiarse en la sala y a preguntar por ese volumen exacto.',
        'Al abrirlo frente a él, reconoció la letra de su padre desaparecido y un mapa doblado en la última hoja.',
        'Antes de marcharse, la visitante dejó en la vitrina la llave del cofre marcado en el plano.',
      ],
      'La secuencia avanza de la situación habitual al detonante, alcanza el descubrimiento decisivo y cierra con una nueva resolución.'
    ),
    q6(
      'Ordena cronológicamente los acontecimientos de este relato breve según los marcadores temporales.',
      [
        'Dos semanas antes del estreno, el teatro recibió un baúl de vestuario antiguo procedente de Guadalajara.',
        'Durante el ensayo general, la actriz principal halló una carta cosida en el forro de un abrigo.',
        'Esa misma noche, el director acudió al archivo municipal para rastrear el nombre de la remitente.',
        'Al concluir la función inaugural, la carta quedó exhibida en la vitrina principal del vestíbulo.',
      ],
      'Las referencias temporales guían el orden: dos semanas antes, ensayo general, esa misma noche y fin de la función inaugural.'
    ),
    q12(
      'Relaciona cada fragmento narrativo con el tipo de narrador que emplea.',
      [
        ['Caminé sin rumbo hasta que el amanecer tiñó de cobre los tejados.', 'Protagonista', ['Protagonista', 'Omnisciente', 'En segunda persona', 'Testigo']],
        ['Nadie en el vagón sospechaba que el pasajero del fondo planeaba bajar antes de la frontera.', 'Omnisciente', ['Protagonista', 'Omnisciente', 'En segunda persona', 'Testigo']],
        ['Te detienes frente al portón y dudas antes de tocar el timbre oxidado.', 'En segunda persona', ['Protagonista', 'Omnisciente', 'En segunda persona', 'Testigo']],
      ],
      'La persona gramatical y el grado de acceso a la mente de los personajes determinan la voz narrativa.'
    ),
    q12(
      'Relaciona cada pasaje de un cuento con la parte de la estructura narrativa a la que corresponde.',
      [
        ['En un valle rodeado de pinos, dos hermanos reparaban cometas cada otoño.', 'Planteamiento', ['Planteamiento', 'Nudo', 'Clímax', 'Desenlace']],
        ['Un vendaval arrastró el cometa hacia el barranco y el menor resbaló al sujetarlo.', 'Clímax', ['Planteamiento', 'Nudo', 'Clímax', 'Desenlace']],
        ['De vuelta en el taller, colgaron el armazón roto como recuerdo de su pacto.', 'Desenlace', ['Planteamiento', 'Nudo', 'Clímax', 'Desenlace']],
      ],
      'El planteamiento introduce el marco inicial, el clímax concentra el riesgo máximo y el desenlace muestra la situación final.'
    ),
    q12(
      'Relaciona cada personaje de un relato con su función dentro de la trama.',
      [
        ['La inventora que intenta encender el faro antes de que llegue la tormenta.', 'Protagonista', ['Protagonista', 'Antagonista', 'Incidental', 'Aliado']],
        ['El capataz que bloquea el acceso al generador para exigir un pago ilegal.', 'Antagonista', ['Protagonista', 'Antagonista', 'Incidental', 'Aliado']],
        ['El panadero que saluda desde la esquina sin intervenir en los hechos.', 'Incidental', ['Protagonista', 'Antagonista', 'Incidental', 'Aliado']],
      ],
      'Cada personaje se clasifica según impulse la acción central, la obstaculice o aporte solo ambiente de fondo.'
    ),
  ],
};
