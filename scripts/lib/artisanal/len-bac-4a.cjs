'use strict';
// Reactivos 100% artesanales: Literatura I (Bachillerato 3.5.3.1 a 3.5.3.5) — 100 reactivos únicos.
const { q4, q5, q6, q12 } = require('./helpers.cjs');

module.exports = {
  // 3.5.3.1 La literatura como arte
  '3.5.3.1': [
    q4(
      'Un reporte meteorológico indica: «Se registraron 42 mm de lluvia en dos horas». En cambio, un relato señala: «El cielo desató su llanto sobre los tejados cansados». ¿Qué rasgo define al segundo enunciado como literario?',
      'La intención estética que elabora el lenguaje para generar evocación y belleza',
      ['La exactitud cuantitativa que permite comprobar el fenómeno en laboratorio', 'La brevedad informativa orientada a emitir una alerta inmediata a la población', 'La neutralidad léxica que restringe cada palabra a un único significado literal'],
      'La literatura emplea el lenguaje con finalidad estética y evocadora, más allá de la mera transmisión utilitaria de datos.'
    ),
    q4(
      'Una novela narra la infancia imaginada de un personaje histórico real, incorporando diálogos y escenas nunca documentados. ¿Por qué sigue perteneciendo al ámbito literario y no al historiográfico?',
      'Porque se rige por la ficcionalidad y el pacto estético, no por la verificación documental',
      ['Porque sustituye cualquier referencia temporal por escenarios completamente fantásticos', 'Porque carece de coherencia causal entre las motivaciones y los actos de los personajes', 'Porque rechaza toda relación con sucesos, costumbres o conflictos de épocas pasadas'],
      'La ficcionalidad literaria construye un mundo autónomo válido por su coherencia estética, aun cuando tome referentes históricos.'
    ),
    q4(
      'En un relato fantástico donde las personas guardan sus recuerdos en frascos de vidrio, un personaje rompe accidentalmente uno y olvida su infancia. ¿Qué principio literario respalda que el lector acepte ese suceso?',
      'La verosimilitud interna, pues el hecho obedece a las reglas establecidas dentro del relato',
      ['La objetividad empírica, pues el fenómeno replica leyes comprobables de la memoria humana', 'El rigor documental, pues el narrador respalda la escena con testimonios verificables', 'La transparencia denotativa, pues cada objeto conserva solo su función material cotidiana'],
      'La verosimilitud no exige que un hecho sea real fuera del texto, sino creíble y coherente según las leyes propias de la ficción.'
    ),
    q4(
      'Lee el enunciado: «En la mesa de la cocina se enfrió toda la tarde un silencio de ceniza». ¿Cómo opera el lenguaje connotativo en esa expresión?',
      'Asocia la ausencia de diálogo con la frialdad y el desgaste emocional tras un conflicto',
      ['Describe las propiedades térmicas y químicas de un residuo sólido sobre la madera', 'Sustituye la estructura sintáctica del español por neologismos sin referente reconocible', 'Aporta un dato cronológico exacto sobre la duración de la conversación familiar'],
      'La connotación añade valores afectivos y simbólicos al sentido base de las palabras, multiplicando su capacidad sugerente.'
    ),
    q4(
      'Cuando un lector relee un pasaje no para obtener información práctica, sino por el ritmo de sus cláusulas y la sugerencia de sus imágenes, ¿qué función del lenguaje se manifiesta de modo predominante?',
      'La función poética, centrada en la configuración formal y expresiva del propio mensaje',
      ['La función fática, destinada a verificar que el canal comunicativo permanezca abierto', 'La función metalingüística, enfocada en definir las normas gramaticales del código', 'La función referencial, orientada a exponer hechos comprobables sin matices valorativos'],
      'En la literatura predomina la función poética porque la atención recae sobre el modo en que está construido el mensaje.'
    ),
    q4(
      '¿Qué ideal estético guio de manera predominante a los escritores del Clasicismo grecolatino?',
      'La búsqueda de armonía, proporción formal, claridad expositiva e imitación equilibrada de la naturaleza',
      ['La fragmentación deliberada de la sintaxis para reflejar el flujo irracional del inconsciente', 'La exaltación de pasiones desbordadas y paisajes sombríos por encima de toda norma preceptiva', 'La acumulación de contrastes violentos y enigmas verbales para deslumbrar al ingenio erudito'],
      'El Clasicismo concibió el arte bajo los principios de medida, orden, serenidad formal y mímesis armónica.'
    ),
    q4(
      'Un texto antiguo escrito en verso relata hazañas ejemplificadoras y recuerda la fugacidad de la vida terrenal frente al juicio divino. ¿A qué época literaria corresponde esa cosmovisión?',
      'Edad Media, marcada por el teocentrismo, la intención moralizadora y la difusión oral',
      ['Neoclasicismo, centrado en el racionalismo ilustrado y la reforma cívica laica', 'Modernismo, caracterizado por el escapismo sensorial y el refinamiento cosmopolita', 'Realismo, dedicado al retrato crítico de la sociedad burguesa industrializada'],
      'La literatura medieval integró una visión teocéntrica, sentido didáctico-moral y fuerte arraigo en la transmisión oral.'
    ),
    q4(
      'Un poema invita a disfrutar la juventud antes de que el tiempo marchite la belleza, con tono sereno, referencias mitológicas y confianza en la dignidad humana. ¿Qué movimiento refleja?',
      'Renacimiento, impulsado por el humanismo antropocéntrico y la recuperación de modelos clásicos',
      ['Barroco, dominado por el desengaño existencial y la tensión entre opuestos irreconciliables', 'Romanticismo, inclinado hacia la melancolía nocturna y la ruptura de la simetría clásica', 'Vanguardismo, enfocado en abolir la tradición heredada mediante la experimentación radical'],
      'El Renacimiento recuperó el equilibrio grecolatino, el tópico del carpe diem y una visión antropocéntrica armónica.'
    ),
    q4(
      'Al contrastar un soneto sereno del siglo XVI con otro del siglo XVII repleto de hipérbatos, paradojas sobre la muerte y contrastes violentos entre esplendor y ruina, ¿qué rasgo identifica al segundo como barroco?',
      'La estética del desengaño expresada mediante complejidad verbal y tensión de opuestos',
      ['La sencillez coloquial orientada a instruir al lector con normas de conducta claras', 'La observación imparcial de ambientes cotidianos mediante un léxico casi periodístico', 'La idealización bucólica de una naturaleza apacible libre de conflictos internos'],
      'El Barroco combinó el sentimiento de crisis y fugacidad con una retórica artificiosa, densa y contrastada.'
    ),
    q4(
      'Frente a los excesos ornamentales del siglo anterior, ciertos autores del siglo XVIII defendieron la claridad expositiva, el apego a preceptivas clásicas y la utilidad formativa de las obras. ¿Qué movimiento encarnaron?',
      'Neoclasicismo, guiado por la primacía de la razón y una finalidad didáctica',
      ['Romanticismo, inspirado en la supremacía del sentimiento sobre los criterios racionales', 'Modernismo, volcado hacia la musicalidad exótica y la autonomía pura del arte', 'Boom latinoamericano, distinguido por el cruce entre memoria mítica y experimentación narrativa'],
      'El Neoclasicismo trasladó los principios ilustrados a la literatura mediante orden normativo, verosimilitud y afán educativo.'
    ),
    q4(
      'En una obra decimonónica, el protagonista desafía las convenciones sociales, escucha en la tormenta un eco de su propia angustia y reivindica la libertad creadora por encima de las reglas académicas. ¿A qué movimiento pertenece?',
      'Romanticismo, centrado en el subjetivismo apasionado y la autonomía del genio creador',
      ['Realismo, enfocado en el análisis objetivo de los condicionamientos económicos del entorno', 'Clasicismo, regido por la contención emocional y el respeto estricto a los géneros puros', 'Neoclasicismo, interesado en corregir vicios sociales mediante la sátira mesurada'],
      'El Romanticismo privilegió el yo individual, la proyección emotiva sobre la naturaleza y la rebeldía estética.'
    ),
    q4(
      'Lee el pasaje: «El capataz anotó el retraso en el libro de jornales mientras el humo del taller ennegrecía las paredes húmedas y los obreros acomodaban sus herramientas en silencio». ¿Qué movimiento literario evidencia este fragmento?',
      'Realismo, por su observación minuciosa y verosímil de las condiciones sociales cotidianas',
      ['Modernismo, por la estilización aristocrática y la evocación de ambientes legendarios', 'Barroco, por la sobrecarga metafórica y el retorcimiento de la sintaxis oracional', 'Vanguardismo, por la disolución de la lógica narrativa y el automatismo verbal'],
      'El Realismo retrató con precisión descriptiva y espíritu crítico la vida cotidiana, el trabajo y las tensiones de clase.'
    ),
    q4(
      '¿Qué rasgo compartido distingue a la narrativa del Boom latinoamericano de mediados del siglo XX frente a la novela decimonónica tradicional?',
      'La ruptura del tiempo lineal, la multiplicidad de voces y la integración de lo mítico o insólito en lo cotidiano',
      ['La subordinación del relato a moralejas explícitas redactadas al cierre de cada capítulo', 'El uso exclusivo de versos alejandrinos y escenarios palaciegos alejados de América', 'La renuncia a cualquier trasfondo histórico o político para limitarse a ejercicios lingüísticos'],
      'El Boom renovó la narrativa hispanoamericana con técnicas experimentales, polifonía y fusiones de realidad e imaginación.'
    ),
    q5(
      'Clasifica cada enunciado según corresponda al lenguaje literario connotativo o al lenguaje científico denotativo.',
      [['con', 'Lenguaje literario connotativo'], ['den', 'Lenguaje científico denotativo']],
      [
        ['Admite interpretaciones plurales que se enriquecen con la experiencia de cada lector.', 'con'],
        ['Prioriza la precisión unívoca para evitar ambigüedades en la descripción de fenómenos.', 'den'],
        ['Aprovecha resonancias rítmicas y asociaciones figuradas para intensificar el sentido.', 'con'],
        ['Selecciona términos técnicos cuyo significado permanece estable en toda la comunidad disciplinar.', 'den'],
      ],
      'El lenguaje literario explota la plurisignificación y la connotación; el científico busca univocidad y referencia objetiva.'
    ),
    q5(
      'Clasifica cada rasgo estético según pertenezca al Renacimiento o al Barroco.',
      [['ren', 'Estética renacentista'], ['bar', 'Estética barroca']],
      [
        ['Equilibrio sereno entre forma y contenido inspirado en la proporción clásica.', 'ren'],
        ['Contraste agudo entre luz y sombra, esplendor terrenal y conciencia de decadencia.', 'bar'],
        ['Confianza humanista en la armonía del universo y la dignidad de la razón humana.', 'ren'],
        ['Estilo deliberadamente complejo que intensifica paradojas, elipsis e hipérbatos.', 'bar'],
      ],
      'El Renacimiento privilegia armonía y mesura humanista; el Barroco acentúa la tensión, el desengaño y el artificio.'
    ),
    q5(
      'Clasifica cada planteamiento según corresponda al Romanticismo o al Realismo.',
      [['rom', 'Romanticismo'], ['rea', 'Realismo']],
      [
        ['El paisaje natural actúa como espejo simbólico de las pasiones íntimas del protagonista.', 'rom'],
        ['La narración documenta hábitos urbanos, intereses económicos y conflictos de clase contemporáneos.', 'rea'],
        ['La originalidad individual y la libertad formal prevalecen sobre los preceptos clásicos.', 'rom'],
        ['El narrador adopta una mirada analítica que evita idealizaciones sentimentales excesivas.', 'rea'],
      ],
      'El Romanticismo exalta el yo subjetivo y lo pasional; el Realismo busca objetividad analítica y arraigo social.'
    ),
    q6(
      'Ordena cronológicamente los siguientes movimientos literarios occidentales, del más antiguo al más reciente, atendiendo a su principio estético.',
      [
        'Renacimiento: recuperación humanista del equilibrio clásico y la belleza armónica.',
        'Barroco: desengaño existencial expresado con artificio verbal y fuertes contrastes.',
        'Neoclasicismo: retorno a la razón, la claridad preceptiva y el propósito didáctico.',
        'Romanticismo: supremacía del sentimiento individual, la rebeldía y la libertad creadora.',
      ],
      'La sucesión histórica va del siglo XVI (Renacimiento) al XVII (Barroco), XVIII (Neoclasicismo) y primera mitad del XIX (Romanticismo).'
    ),
    q12(
      'Relaciona cada principio de la literatura como arte con la explicación que lo define con precisión.',
      [
        ['Ficcionalidad', 'Construcción de un universo imaginario autónomo sin obligación de veracidad empírica', ['Construcción de un universo imaginario autónomo sin obligación de veracidad empírica', 'Coherencia interna que hace creíbles los hechos dentro de las leyes del texto', 'Capacidad de una obra para generar múltiples capas de sentido según la lectura', 'Adecuación estricta de un relato a las fuentes documentales de un archivo histórico']],
        ['Verosimilitud', 'Coherencia interna que hace creíbles los hechos dentro de las leyes del texto', ['Construcción de un universo imaginario autónomo sin obligación de veracidad empírica', 'Coherencia interna que hace creíbles los hechos dentro de las leyes del texto', 'Capacidad de una obra para generar múltiples capas de sentido según la lectura', 'Adecuación estricta de un relato a las fuentes documentales de un archivo histórico']],
        ['Plurisignificación', 'Capacidad de una obra para generar múltiples capas de sentido según la lectura', ['Construcción de un universo imaginario autónomo sin obligación de veracidad empírica', 'Coherencia interna que hace creíbles los hechos dentro de las leyes del texto', 'Capacidad de una obra para generar múltiples capas de sentido según la lectura', 'Adecuación estricta de un relato a las fuentes documentales de un archivo histórico']],
      ],
      'Ficcionalidad alude al estatuto imaginario; verosimilitud, a su coherencia interna; plurisignificación, a su apertura interpretativa.'
    ),
    q12(
      'Relaciona cada propuesta estética de los siglos XIX y XX con el movimiento literario correspondiente.',
      [
        ['Musicalidad refinada, imágenes sensoriales exóticas y búsqueda de belleza aristocrática', 'Modernismo', ['Modernismo', 'Vanguardias', 'Boom latinoamericano', 'Realismo']],
        ['Ruptura radical con la tradición mediante caligramas, escritura automática y juegos tipográficos', 'Vanguardias', ['Modernismo', 'Vanguardias', 'Boom latinoamericano', 'Realismo']],
        ['Fusión de narración experimental, historia continental y sucesos prodigiosos vividos con naturalidad', 'Boom latinoamericano', ['Modernismo', 'Vanguardias', 'Boom latinoamericano', 'Realismo']],
      ],
      'El Modernismo renovó la musicalidad hispánica; las Vanguardias rompieron el canon formal; el Boom renovó la novela continental.'
    ),
    q12(
      'Relaciona cada época literaria con el eje cultural que orientó predominantemente sus obras.',
      [
        ['Antigüedad grecolatina', 'Ideal de medida, armonía y perfección formal basada en modelos míticos', ['Ideal de medida, armonía y perfección formal basada en modelos míticos', 'Cosmovisión teocéntrica ligada a la fe, la caballería y la enseñanza moral', 'Espíritu ilustrado que subordina el arte a la razón y la utilidad social', 'Experimentación irracional enfocada en abolir toda lógica discursiva']],
        ['Edad Media', 'Cosmovisión teocéntrica ligada a la fe, la caballería y la enseñanza moral', ['Ideal de medida, armonía y perfección formal basada en modelos míticos', 'Cosmovisión teocéntrica ligada a la fe, la caballería y la enseñanza moral', 'Espíritu ilustrado que subordina el arte a la razón y la utilidad social', 'Experimentación irracional enfocada en abolir toda lógica discursiva']],
        ['Ilustración neoclásica', 'Espíritu ilustrado que subordina el arte a la razón y la utilidad social', ['Ideal de medida, armonía y perfección formal basada en modelos míticos', 'Cosmovisión teocéntrica ligada a la fe, la caballería y la enseñanza moral', 'Espíritu ilustrado que subordina el arte a la razón y la utilidad social', 'Experimentación irracional enfocada en abolir toda lógica discursiva']],
      ],
      'Cada periodo articuló su literatura en torno a un horizonte cultural distinto: armonía clásica, teocentrismo y razón ilustrada.'
    ),
  ],

  // 3.5.3.2 Fábula y epopeya
  '3.5.3.2': [
    q4(
      '¿Qué intención comunicativa define de manera esencial a la fábula como subgénero narrativo?',
      'Ofrecer una enseñanza moral o crítica de costumbres a través de una anécdota breve y simbólica',
      ['Conmemorar las batallas fundacionales de una nación mediante cantos de tono solemne', 'Explicar el origen sagrado de los astros y las estaciones antes de la aparición humana', 'Explorar la evolución psicológica compleja de varios protagonistas a lo largo de décadas'],
      'La fábula combina concisión narrativa y propósito didáctico para señalar virtudes o defectos humanos.'
    ),
    q4(
      'En una fábula tradicional, ¿por qué los animales u objetos inanimados hablan y actúan con pasiones humanas?',
      'Porque funcionan como alegorías que encarnan virtudes o vicios universales con eficacia satírica',
      ['Porque buscan documentar la conducta biológica de distintas especies en su hábitat natural', 'Porque sustituyen a las divinidades olímpicas que intervienen en las guerras antiguas', 'Porque permiten extender el relato en múltiples subtramas y cambios generacionales'],
      'Mediante la prosopopeya alegórica, la fábula proyecta conductas humanas en figuras tipificadas que facilitan la reflexión moral.'
    ),
    q4(
      'Lee la microfábula: «Una brújula presumía de señalar siempre el norte y se burlaba del remo por hundirse en el agua turbia; cuando cesó el viento, la nave solo avanzó gracias al remo». Aunque falta una sentencia final, ¿qué rasgo propio de la fábula conserva?',
      'Una moraleja implícita que el lector infiere sobre el valor complementario del esfuerzo práctico',
      ['Un epíteto épico destinado a ensalzar la estirpe guerrera de los objetos marinos', 'Una invocación inicial a las divinidades protectoras de la navegación antigua', 'Un anclaje geográfico preciso que la vincula con una crónica portuaria real'],
      'La moraleja puede aparecer formulada al cierre o quedar implícita en el desenlace ejemplar de la acción.'
    ),
    q4(
      '¿Qué función cultural desempeñó la epopeya en las civilizaciones antiguas que la transmitieron oralmente?',
      'Preservar la memoria heroica, los códigos de honor y la identidad fundacional de un pueblo',
      ['Ridiculizar defectos domésticos cotidianos mediante relatos breves con animales parlantes', 'Exponer las dudas íntimas de un yo solitario desconectado de la vida comunitaria', 'Registrar actas administrativas y tratados comerciales entre ciudades vecinas'],
      'La epopeya actuó como archivo poético de valores colectivos, linajes y hazañas ejemplares.'
    ),
    q4(
      '¿Qué rasgo caracteriza al protagonista de la epopeya clásica frente al personaje típico de una fábula?',
      'Encarna ideales comunitarios de valentía o astucia y afronta pruebas decisivas bajo un destino superior',
      ['Representa de forma esquemática un solo defecto ridículo que recibe un escarmiento inmediato', 'Pertenece a un entorno burgués ordinario donde los conflictos se limitan a herencias familiares', 'Carece de prestigio social y recurre al engaño menudo para sobrevivir de amo en amo'],
      'El héroe épico posee estatura ejemplar y sus decisiones comprometen el destino o el honor de su comunidad.'
    ),
    q4(
      'En los poemas homéricos aparecen fórmulas recurrentes como «el de los pies ligeros» o «la de rosados dedos». ¿Cuál era la utilidad principal de este epíteto épico en su contexto de origen?',
      'Caracterizar de manera fija a héroes o deidades y facilitar la recitación mnemotécnica oral',
      ['Ocultar la identidad verdadera del protagonista hasta la revelación del canto final', 'Introducir burlas satíricas que restaban solemnidad al enfrentamiento bélico', 'Reemplazar los diálogos de los personajes por resúmenes breves del narrador'],
      'El epíteto épico fijaba atributos memorables y ayudaba a los aedos a mantener el ritmo métrico durante la recitación.'
    ),
    q4(
      '¿Con qué propósito muchas epopeyas clásicas comienzan invocando a una musa y situando la acción en un conflicto ya iniciado?',
      'Legitimar el canto como inspiración superior y sumergir al oyente de inmediato en la tensión heroica',
      ['Demostrar que el autor presenció los combates como cronista objetivo e imparcial', 'Resumir la enseñanza moral del relato antes de presentar a los personajes alegóricos', 'Advertir al auditorio que la historia carece de antecedentes míticos o religiosos'],
      'La invocación a la musa otorga solemnidad y autoridad al canto, mientras el inicio in medias res potencia el interés dramático.'
    ),
    q4(
      'Si se comparan la fábula y la epopeya desde el punto de vista estilístico y estructural, ¿cuál es su contraste más nítido?',
      'La fábula privilegia la brevedad y el tono didáctico cotidiano; la epopeya, la amplitud y el tono solemne',
      ['La fábula se escribe en prosa histórica rigurosa; la epopeya rechaza toda alusión a pueblos reales', 'La fábula excluye cualquier conflicto entre personajes; la epopeya suprime toda intervención sobrenatural', 'La fábula emplea numerosos cantos y subtramas; la epopeya concentra la acción en una sola escena breve'],
      'Ambas pertenecen a la narrativa antigua, pero divergen radicalmente en extensión, registro estilístico y finalidad.'
    ),
    q4(
      'En la epopeya grecolatina, las divinidades suelen intervenir directamente en batallas y travesías. ¿Cómo se articula esa presencia sobrenatural con el protagonismo humano?',
      'Los dioses favorecen u obstaculizan empresas humanas, pero el valor y las elecciones del héroe siguen siendo centrales',
      ['Las deidades ejecutan todas las hazañas mientras los mortales permanecen como espectadores pasivos', 'Los seres divinos aparecen solo al final para pronunciar una moraleja dirigida al público', 'La participación de los dioses elimina cualquier posibilidad de sufrimiento o pérdida para el héroe'],
      'El plano divino amplifica la trascendencia del conflicto sin anular la responsabilidad ni la grandeza humana del protagonista.'
    ),
    q4(
      'Durante el siglo XVIII neoclásico, varios escritores retomaron la fábula en verso con un enfoque renovado. ¿Qué objetivo predominó en esa recuperación del género?',
      'Corregir vicios sociales, errores educativos y afectaciones literarias mediante sátira clara y amena',
      ['Sustituir la epopeya guerrera por relatos extensos sobre conquistas ultramarinas', 'Promover la escritura automática y el rechazo a la métrica y la rima tradicionales', 'Recopilar leyendas locales de aparecidos situadas en barrios medievales concretos'],
      'El espíritu ilustrado halló en la fábula un vehículo ideal para combinar entretenimiento formal y reforma moral o intelectual.'
    ),
    q4(
      '¿Qué diferencia relevante separa a los cantares de gesta medievales de las epopeyas grecolatinas antiguas?',
      'Los cantares de gesta se apegan más a hechos históricos recientes y exaltan el honor feudal en lengua romance',
      ['Los cantares de gesta prescinden de héroes guerreros para centrarse en disputas de animales domésticos', 'Las epopeyas grecolatinas se recitaban únicamente en prosa breve y con intención humorística', 'Los cantares de gesta surgieron como novelas escritas para la lectura silenciosa individual'],
      'El cantar de gesta medieval, de métrica irregular y rima asonante, canta gestas próximas de vasallaje, fe y honra.'
    ),
    q4(
      'Una epopeya antigua gira en torno a la larga travesía marítima de un caudillo célebre por su ingenio, quien sortea monstruos, hechizos y tempestades para recobrar su hogar y su reino. ¿A qué obra corresponde este núcleo argumental?',
      'La Odisea, centrada en el retorno perseverante y la astucia del héroe tras la guerra',
      ['La Ilíada, enfocada en la cólera guerrera durante el asedio prolongado a una ciudad', 'El Cantar de mio Cid, articulado en torno al destierro y recuperación de la honra vasallática', 'La Araucana, dedicada al enfrentamiento bélico entre tropas españolas y guerreros mapuches'],
      'La Odisea desarrolla el viaje de regreso (nostos) de Odiseo hacia Ítaca, exaltando la prudencia y el ingenio.'
    ),
    q4(
      '¿Qué rasgo singular distingue a La Araucana dentro de la tradición de la epopeya culta del siglo XVI?',
      'Narra un conflicto contemporáneo de la conquista americana y reconoce valentía y dignidad también en el bando indígena',
      ['Recurre exclusivamente a personajes animales alegóricos para censurar la ambición imperial', 'Sitúa toda la acción en el pasado mitológico griego sin mencionar territorios americanos', 'Abandona el verso estrófico para adoptar el formato epistolar en prosa cotidiana'],
      'La Araucana empleó la octava real épica sobre un suceso histórico vivido por el poeta, enalteciendo el coraje mapuche.'
    ),
    q5(
      'Clasifica cada característica estructural según corresponda a la fábula o a la epopeya.',
      [['fab', 'Fábula'], ['epo', 'Epopeya']],
      [
        ['Concentra la acción en un episodio breve para evidenciar una conducta reprobable o prudente.', 'fab'],
        ['Se organiza en cantos extensos que enlazan batallas, viajes y linajes memorables.', 'epo'],
        ['Suele emplear personajes tipificados que representan un rasgo moral dominante.', 'fab'],
        ['Adopta un estilo elevado que incluye comparaciones extensas y fórmulas solemnes.', 'epo'],
      ],
      'Concisión y alegoría moral definen a la fábula; amplitud, solemnidad y dimensión colectiva definen a la epopeya.'
    ),
    q5(
      'Clasifica cada rasgo según sea característico de la epopeya clásica grecolatina o del cantar de gesta medieval.',
      [['cla', 'Epopeya clásica grecolatina'], ['ges', 'Cantar de gesta medieval']],
      [
        ['Participación activa de divinidades politeístas que debaten el curso de la guerra.', 'cla'],
        ['Tiradas de versos irregulares con rima asonante difundidas por juglares en plazas y cortes.', 'ges'],
        ['Raíz en un pasado mítico remoto con héroes emparentados con seres inmortales.', 'cla'],
        ['Fuerte proximidad temporal con personajes históricos y códigos de lealtad hacia el monarca.', 'ges'],
      ],
      'La epopeya clásica se ancla en la mitología politeísta; el cantar de gesta refleja el mundo feudal en lengua romance.'
    ),
    q6(
      'Ordena la secuencia estructural habitual en el desarrollo de una fábula tradicional.',
      [
        'Presentación concisa de los personajes alegóricos y su situación inicial.',
        'Surgimiento de un conflicto detonado por vanidad, codicia, imprudencia o ingenio.',
        'Desenlace inmediato en el que las decisiones producen un beneficio o un escarmiento.',
        'Formulación de la moraleja que sintetiza la enseñanza aplicable a la vida humana.',
      ],
      'La fábula progresa de la presentación breve al conflicto moral, su consecuencia concreta y la lección final.'
    ),
    q6(
      'Ordena los momentos característicos en la arquitectura narrativa de una epopeya clásica.',
      [
        'Invocación a la musa y anuncio solemne del tema central del canto.',
        'Desarrollo de pruebas, combates o travesías con intervención de fuerzas sobrenaturales.',
        'Clímax heroico en el que el protagonista afronta el desafío decisivo de su empresa.',
        'Cumplimiento del destino épico y restauración del orden, la gloria o el linaje.',
      ],
      'La epopeya clásica abre con invocación y proposición, escala a través de pruebas heroicas y culmina con el triunfo o destino cumplido.'
    ),
    q12(
      'Relaciona cada recurso característico de la fábula o la epopeya con la función que desempeña en el texto.',
      [
        ['Prosopopeya alegórica', 'Atribuir habla y pasiones humanas a animales u objetos para satirizar conductas', ['Atribuir habla y pasiones humanas a animales u objetos para satirizar conductas', 'Reiterar una fórmula calificativa que identifica al héroe y facilita la recitación', 'Condensar en una sentencia breve el aprendizaje ético derivado de la historia', 'Interrumpir el relato para insertar documentos históricos sobre el autor']],
        ['Epíteto épico', 'Reiterar una fórmula calificativa que identifica al héroe y facilita la recitación', ['Atribuir habla y pasiones humanas a animales u objetos para satirizar conductas', 'Reiterar una fórmula calificativa que identifica al héroe y facilita la recitación', 'Condensar en una sentencia breve el aprendizaje ético derivado de la historia', 'Interrumpir el relato para insertar documentos históricos sobre el autor']],
        ['Moraleja', 'Condensar en una sentencia breve el aprendizaje ético derivado de la historia', ['Atribuir habla y pasiones humanas a animales u objetos para satirizar conductas', 'Reiterar una fórmula calificativa que identifica al héroe y facilita la recitación', 'Condensar en una sentencia breve el aprendizaje ético derivado de la historia', 'Interrumpir el relato para insertar documentos históricos sobre el autor']],
      ],
      'Cada recurso responde a la naturaleza de su género: alegoría y enseñanza en la fábula; fórmula heroica en la epopeya.'
    ),
    q12(
      'Relaciona cada epopeya antigua con el núcleo narrativo que la distingue.',
      [
        ['Poema de Gilgamesh', 'Búsqueda desesperada de la inmortalidad emprendida por un rey tras perder a su amigo', ['Búsqueda desesperada de la inmortalidad emprendida por un rey tras perder a su amigo', 'Cólera de un guerrero sobresaliente durante el sitio prolongado de Troya', 'Peregrinación de un sobreviviente troyano destinado a fundar el linaje de Roma', 'Regreso ingenioso de un monarca hacia su isla tras diez años de extravío marino']],
        ['La Ilíada', 'Cólera de un guerrero sobresaliente durante el sitio prolongado de Troya', ['Búsqueda desesperada de la inmortalidad emprendida por un rey tras perder a su amigo', 'Cólera de un guerrero sobresaliente durante el sitio prolongado de Troya', 'Peregrinación de un sobreviviente troyano destinado a fundar el linaje de Roma', 'Regreso ingenioso de un monarca hacia su isla tras diez años de extravío marino']],
        ['La Eneida', 'Peregrinación de un sobreviviente troyano destinado a fundar el linaje de Roma', ['Búsqueda desesperada de la inmortalidad emprendida por un rey tras perder a su amigo', 'Cólera de un guerrero sobresaliente durante el sitio prolongado de Troya', 'Peregrinación de un sobreviviente troyano destinado a fundar el linaje de Roma', 'Regreso ingenioso de un monarca hacia su isla tras diez años de extravío marino']],
      ],
      'Gilgamesh explora la finitud humana; La Ilíada, la cólera de Aquiles; La Eneida, la misión fundacional romana.'
    ),
    q12(
      'Relaciona cada perfil de protagonista con la tradición narrativa que le corresponde.',
      [
        ['Animal astuto que adula la vanidad de otro para arrebatarle su alimento', 'Fábula clásica', ['Fábula clásica', 'Epopeya homérica', 'Cantar de gesta', 'Epopeya renacentista']],
        ['Guerrero noble que elige una gloria breve e imperecedera antes que una vida larga sin fama', 'Epopeya homérica', ['Fábula clásica', 'Epopeya homérica', 'Cantar de gesta', 'Epopeya renacentista']],
        ['Caballero desterrado por intrigas que conquista ciudades para recobrar el favor real y su honra', 'Cantar de gesta', ['Fábula clásica', 'Epopeya homérica', 'Cantar de gesta', 'Epopeya renacentista']],
      ],
      'Los tres perfiles condensan el tipo moral fabulístico, el ideal agonal homérico y la honra feudal del cantar de gesta.'
    ),
  ],

  // 3.5.3.3 Mito y leyenda
  '3.5.3.3': [
    q4(
      '¿Cómo se concibe el tiempo en el que transcurren los acontecimientos propios de un mito tradicional?',
      'Como un tiempo primordial y sagrado, anterior a la historia fechable, que funda el orden del mundo',
      ['Como una década colonial verificable en archivos municipales y crónicas vecinales', 'Como un presente cotidiano en el que la acción transcurre dentro de una sola jornada', 'Como un futuro tecnológico distante basado en proyecciones científicas hipotéticas'],
      'El mito sucede en un tiempo originario y sagrado que explica cómo llegó a existir la realidad actual.'
    ),
    q4(
      'A diferencia del mito, ¿de qué manera suele situar la leyenda los sucesos prodigiosos que relata?',
      'Anclándolos en lugares geográficos concretos y en una época histórica reconocible para la comunidad',
      ['Ubicándolos antes de la creación del sol y de la separación entre el cielo y la tierra', 'Desvinculándolos de cualquier espacio real para darles alcance abstracto y filosófico', 'Sitúandolos exclusivamente en asambleas de dioses alejadas de la vida cotidiana humana'],
      'La leyenda entrelaza lo extraordinario con calles, cerros, edificios o épocas históricas identificables.'
    ),
    q4(
      'Un relato sagrado mesoamericano refiere cómo las deidades crearon y destruyeron sucesivas edades cósmicas hasta instaurar el sol actual mediante un sacrificio divino. ¿A qué clase de mito corresponde?',
      'Mito cosmogónico, porque explica el origen y la ordenación del universo',
      ['Mito etiológico, porque detalla la procedencia de un oficio artesanal local', 'Mito teogónico, porque se limita a enumerar el parentesco entre fuerzas menores', 'Mito escatológico, porque describe únicamente el ocaso definitivo del tiempo'],
      'Los mitos cosmogónicos dan cuenta de la creación del cosmos y del establecimiento de sus ciclos fundamentales.'
    ),
    q4(
      'Un relato griego narra el nacimiento de Urano y Gea, el ascenso de Cronos y la posterior lucha mediante la cual Zeus establece su soberanía celeste. ¿Cómo se clasifica este tipo de mito?',
      'Mito teogónico, centrado en el origen, genealogía y sucesión de las divinidades',
      ['Mito antropogónico, dedicado a la formación del ser humano a partir de elementos naturales', 'Mito etiológico, orientado a justificar el nombre de una flor o de un río regional', 'Mito moral, diseñado para reprobar la pereza mediante animales personificados'],
      'La teogonía expone cómo surgen los dioses, sus vínculos de linaje y la distribución del poder sagrado.'
    ),
    q4(
      'Una narración tradicional explica por qué el plumaje de cierta ave nocturna tiene manchas cenicientas tras haber robado una brasa para entregar el fuego a los pobladores. ¿Qué tipo de mito ejemplifica?',
      'Mito etiológico, pues atribuye una causa sagrada a un rasgo natural o costumbre específica',
      ['Mito cosmogónico, pues narra la emergencia de los océanos a partir del vacío primordial', 'Mito escatológico, pues profetiza la destrucción final de la tierra por incendios sucesivos', 'Mito teogónico, pues describe el nacimiento de las deidades que rigen el inframundo'],
      'Los mitos etiológicos explican el porqué de fenómenos particulares, rasgos de animales, plantas o instituciones humanas.'
    ),
    q4(
      'Un relato ancestral anuncia que al cerrarse el ciclo actual la tierra se oscurecerá, fuertes terremotos derribarán las montañas y solo tras esa purificación renacerá una nueva humanidad. ¿Qué categoría mítica ilustra?',
      'Mito escatológico, porque trata sobre el fin de una era o del mundo y su posible renovación',
      ['Mito etiológico, porque explica el origen del lenguaje humano y la agricultura', 'Mito teogónico, porque relata la rivalidad entre hermanos divinos por el trueno', 'Mito heroico, porque celebra la victoria militar de un caudillo histórico real'],
      'Los mitos escatológicos abordan el destino último del cosmos, el cataclismo final o el tránsito hacia otro ciclo.'
    ),
    q4(
      'En el Popol Vuh, los dioses formadores ensayan modelar a la humanidad con barro y luego con madera antes de lograrlo definitivamente con masa de maíz. ¿Qué subtipo de mito representa este pasaje?',
      'Mito antropogónico, enfocado en el origen y constitución sagrada del ser humano',
      ['Mito escatológico, centrado en las señales que anuncian la extinción de los astros', 'Mito teogónico, consagrado a explicar cómo nacieron los dioses del cielo y del agua', 'Leyenda colonial, orientada a advertir a los campesinos sobre las malas cosechas'],
      'Los mitos antropogónicos explican la creación de los seres humanos y la materia simbólica que les da vida.'
    ),
    q4(
      'Al recopilar una leyenda en tres poblados vecinos, un investigador descubre que el nombre del protagonista y el desenlace cambian ligeramente, aunque se mantiene el conflicto central. ¿A qué se debe este fenómeno?',
      'A la transmisión oral colectiva, que adapta el relato a la memoria y geografía de cada localidad',
      ['A la inexistencia de una estructura narrativa reconocible dentro del género legendario', 'Al plagio deliberado de crónicas oficiales redactadas por historiadores gubernamentales', 'A que las leyendas pierden su validez cultural en cuanto se introducen variaciones menores'],
      'La oralidad mantiene viva la leyenda permitiendo variantes locales que refuerzan su arraigo comunitario.'
    ),
    q4(
      'En las comunidades donde surgen, ¿qué diferencia funcional suele distinguirse entre el mito y la leyenda?',
      'El mito sustenta ritos y la cosmovisión sagrada; la leyenda conserva memoria local y refuerza pautas comunitarias',
      ['El mito tiene una finalidad puramente cómica; la leyenda se restringe a ceremonias sacerdotales', 'El mito se basa en biografías de ciudadanos comunes; la leyenda se ocupa de la creación del cosmos', 'El mito carece de valor simbólico para su cultura; la leyenda sustituye por completo a la historia escrita'],
      'El mito fundamenta el orden sagrado y ritual, mientras la leyenda entreteje memoria histórica, paisaje e identidad vecinal.'
    ),
    q4(
      '¿Qué contraste se observa normalmente entre los personajes principales del mito y los de la leyenda?',
      'El mito privilegia dioses y héroes arquetípicos; la leyenda incorpora humanos comunes, espectros o figuras históricas',
      ['El mito emplea animales satíricos; la leyenda recurre exclusivamente a figuras mitológicas griegas', 'El mito retrata oficios urbanos modernos; la leyenda se limita a criaturas sin contacto humano', 'El mito suprime toda fuerza sobrenatural; la leyenda exige la intervención de un consejo de dioses'],
      'Los actores míticos encarnan fuerzas fundacionales; en la leyenda predominan seres humanos en contacto con lo prodigioso.'
    ),
    q4(
      'Lee la síntesis: «Cuentan los vecinos de San Cristóbal que cada noche de noviembre una neblina helada desciende del antiguo puente desde que un correo virreinal se extravió allí intentando entregar un indulto». ¿Por qué se trata de una leyenda y no de un mito?',
      'Porque combina un suceso maravilloso con un referente histórico y un paraje concreto de la comunidad',
      ['Porque explica el origen universal de las estaciones del año antes de la historia humana', 'Porque incluye una enseñanza moral expresada en verso mediante personajes animales', 'Porque el narrador adopta una voz científica para explicar la condensación atmosférica'],
      'El anclaje en un sitio reconocible, una época histórica y la memoria vecinal definen a este relato como leyenda.'
    ),
    q4(
      '¿Qué rasgo cultural sobresale en gran parte de las leyendas tradicionales hispanoamericanas?',
      'El sincretismo entre creencias indígenas, imaginario colonial hispánico y escenarios locales reconocibles',
      ['El rechazo absoluto de elementos sobrenaturales para imitar el realismo documental europeo', 'La ubicación exclusiva de sus argumentos en castillos nórdicos ajenos a la geografía americana', 'La sustitución de la transmisión oral por tratados filosóficos escritos en verso latino'],
      'Las leyendas hispanoamericanas fusionaron raíces prehispánicas, tradición colonial y marcas del paisaje regional.'
    ),
    q4(
      '¿Por qué la figura de La Llorona se considera un ejemplo representativo de la leyenda hispanoamericana?',
      'Porque fusiona presagios prehispánicos con relatos coloniales y pervive en variantes ligadas a ríos y calles locales',
      ['Porque constituye un mito cosmogónico que explica la formación de los lagos del altiplano', 'Porque nació como una fábula neoclásica con moraleja explícita sobre la prudencia doméstica', 'Porque corresponde a un cantar de gesta medieval recitado para celebrar victorias militares'],
      'La Llorona condensa el mestizaje cultural, la transmisión oral con variantes y el vínculo con espacios urbanos y acuáticos.'
    ),
    q5(
      'Clasifica cada enunciado según describa un rasgo propio del mito o de la leyenda.',
      [['mit', 'Mito'], ['ley', 'Leyenda']],
      [
        ['Transcurre en un tiempo sagrado originario que antecede a la cronología histórica.', 'mit'],
        ['Sitúa sucesos inexplicables en callejones, puentes, montañas o épocas concretas.', 'ley'],
        ['Responde a interrogantes existenciales sobre la creación del cosmos, los dioses o la muerte.', 'mit'],
        ['Suele transformarse en múltiples versiones regionales conservando la memoria de un lugar.', 'ley'],
      ],
      'El mito remite al origen sagrado y universal; la leyenda se arraiga en tiempos y espacios reconocibles.'
    ),
    q5(
      'Clasifica cada argumento breve según corresponda a un mito cosmogónico/teogónico o a un mito etiológico/escatológico.',
      [['ct', 'Mito cosmogónico o teogónico'], ['ee', 'Mito etiológico o escatológico']],
      [
        ['Dos deidades primordiales separan las aguas celestes de las terrestres para dar forma al mundo.', 'ct'],
        ['Un árbol adquiere su savia roja tras resguardar la sangre de un mensajero herido.', 'ee'],
        ['El dios del viento nace de la unión entre el cielo estrellado y la montaña primigenia.', 'ct'],
        ['Un diluvio de fuego disolverá el ciclo actual antes de que surja una nueva era solar.', 'ee'],
      ],
      'Cosmogonía y teogonía tratan el origen del cosmos y los dioses; etiología y escatología, causas particulares y el fin de eras.'
    ),
    q6(
      'Ordena el proceso habitual mediante el cual se configura y consolida una leyenda tradicional.',
      [
        'Existencia de un hecho histórico memorable, personaje local o rasgo geográfico llamativo.',
        'Incorporación de sucesos prodigiosos o sobrenaturales en las narraciones vecinales.',
        'Difusión oral prolongada que genera variantes adaptadas a distintos poblados.',
        'Arraigo como símbolo de identidad comunitaria y eventual registro en compilaciones escritas.',
      ],
      'La leyenda parte de un núcleo real o espacial, se enriquece con lo maravilloso, circula oralmente y se fija en la tradición.'
    ),
    q6(
      'Ordena la progresión narrativa típica de un mito cosmogónico fundacional.',
      [
        'Estado primordial de vacío, oscuridad o caos indiferenciado antes del tiempo humano.',
        'Intervención creadora o sacrificio de las divinidades originarias.',
        'Formación del universo ordenado, los astros, el paisaje y la humanidad.',
        'Establecimiento de leyes sagradas y ritos que mantienen el equilibrio cósmico.',
      ],
      'Los mitos cosmogónicos transitan del caos originario a la acción divina, la creación ordenada y la instauración ritual.'
    ),
    q12(
      'Relaciona cada clase de mito con el tipo de explicación que ofrece dentro de una cultura.',
      [
        ['Cosmogónico', 'Explica cómo surgió el universo y se estableció el orden del mundo', ['Explica cómo surgió el universo y se estableció el orden del mundo', 'Narra el nacimiento, linaje y jerarquía de las distintas divinidades', 'Describe el cierre cataclísmico de una era cósmica y su renovación', 'Justifica el origen de una costumbre local o de un rasgo animal concreto']],
        ['Teogónico', 'Narra el nacimiento, linaje y jerarquía de las distintas divinidades', ['Explica cómo surgió el universo y se estableció el orden del mundo', 'Narra el nacimiento, linaje y jerarquía de las distintas divinidades', 'Describe el cierre cataclísmico de una era cósmica y su renovación', 'Justifica el origen de una costumbre local o de un rasgo animal concreto']],
        ['Escatológico', 'Describe el cierre cataclísmico de una era cósmica y su renovación', ['Explica cómo surgió el universo y se estableció el orden del mundo', 'Narra el nacimiento, linaje y jerarquía de las distintas divinidades', 'Describe el cierre cataclísmico de una era cósmica y su renovación', 'Justifica el origen de una costumbre local o de un rasgo animal concreto']],
      ],
      'Cada categoría mítica responde a una pregunta fundamental: origen del cosmos, genealogía divina o destino final.'
    ),
    q12(
      'Relaciona cada relato tradicional mexicano con el eje temático que lo caracteriza.',
      [
        ['Espectro femenino que lamenta la pérdida de sus hijos junto a ríos y calles nocturnas', 'Duelo trágico y advertencia en la tradición colonial', ['Duelo trágico y advertencia en la tradición colonial', 'Amor contrariado en un espacio urbano reconocible', 'Explicación poética del relieve volcánico mediante un amor heroico', 'Enseñanza práctica sobre la prudencia mediante animales del bosque']],
        ['Enamorados separados por sus familias que se encuentran desde balcones enfrentados', 'Amor contrariado en un espacio urbano reconocible', ['Duelo trágico y advertencia en la tradición colonial', 'Amor contrariado en un espacio urbano reconocible', 'Explicación poética del relieve volcánico mediante un amor heroico', 'Enseñanza práctica sobre la prudencia mediante animales del bosque']],
        ['Guerrero que vela eternamente junto a la princesa dormida, transformados en cumbres nevadas', 'Explicación poética del relieve volcánico mediante un amor heroico', ['Duelo trágico y advertencia en la tradición colonial', 'Amor contrariado en un espacio urbano reconocible', 'Explicación poética del relieve volcánico mediante un amor heroico', 'Enseñanza práctica sobre la prudencia mediante animales del bosque']],
      ],
      'Las leyendas mexicanas articulan memoria colonial, espacios urbanos emblemáticos y lecturas simbólicas del paisaje.'
    ),
    q12(
      'Relaciona cada rasgo narrativo con el género tradicional al que corresponde con mayor precisión.',
      [
        ['Presencia de deidades primordiales que instauran los ciclos del universo antes de la historia', 'Mito', ['Mito', 'Leyenda', 'Fábula', 'Crónica']],
        ['Suceso sobrenatural situado en un convento colonial específico y transmitido por los vecinos', 'Leyenda', ['Mito', 'Leyenda', 'Fábula', 'Crónica']],
        ['Diálogo breve entre dos aves del que se desprende una advertencia contra la soberbia', 'Fábula', ['Mito', 'Leyenda', 'Fábula', 'Crónica']],
      ],
      'Distinguir origen sagrado, anclaje local y alegoría moral permite diferenciar mito, leyenda y fábula.'
    ),
  ],

  // 3.5.3.4 El cuento
};
