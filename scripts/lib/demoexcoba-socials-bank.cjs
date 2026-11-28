'use strict';

// Banco original de Ciencias Sociales (2.4.1 Geografía, 2.4.2 Historia, 2.4.3 Formación Cívica y Ética)
// con filosofía EXCOBA: análisis espacial, cronología histórica, causa-consecuencia y dilemas cívicos objetivos.
// CERO "Respuesta modelo" y CERO plantillas mecánicas repetidas.

const { mkTipo4, mkTipo5, mkTipo6, mkTipo12 } = require('./demoexcoba-distractors.cjs');

const SOCIALS_SPECS = {
  // === 2.4.1.1 Espacio geográfico y mapas ===
  '2.4.1.1': [
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada elemento cartográfico con la información que proporciona en un mapa.' }, [
      ['Escala numérica (1:50 000)', 'Relación proporcional entre distancias del mapa y la realidad', ['Relación proporcional entre distancias del mapa y la realidad', 'Significado de los símbolos y colores utilizados', 'Dirección del norte y puntos cardinales', 'Líneas de latitud y longitud para localizar un punto']],
      ['Simbología o leyenda', 'Significado de los símbolos y colores utilizados', ['Relación proporcional entre distancias del mapa y la realidad', 'Significado de los símbolos y colores utilizados', 'Dirección del norte y puntos cardinales', 'Líneas de latitud y longitud para localizar un punto']],
      ['Red de paralelos y meridianos', 'Líneas de latitud y longitud para localizar un punto', ['Relación proporcional entre distancias del mapa y la realidad', 'Significado de los símbolos y colores utilizados', 'Dirección del norte y puntos cardinales', 'Líneas de latitud y longitud para localizar un punto']],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En un mapa a escala $1:250\\,000$, dos poblados están separados por $4\\text{ cm}$. ¿Cuál es la distancia real aproximada entre ellos?',
      explanation: '$4 \\times 250\\,000\\text{ cm} = 1\\,000\\,000\\text{ cm} = 10\\text{ km}$.',
    }, '$10\\text{ km}$', ['$1\\text{ km}$', '$25\\text{ km}$', '$100\\text{ km}$'], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'Si en el meridiano de Greenwich ($0^\\circ$) son las 14:00 h y una ciudad está situada en el huso horario de $90^\\circ\\text{ O}$, ¿qué hora local aproximada marca?',
      explanation: 'Cada $15^\\circ$ equivale a 1 hora; $90^\\circ / 15^\\circ = 6$ horas menos hacia el oeste: $14 - 6 = 8:00\\text{ h}$.',
    }, '08:00 h', ['20:00 h', '11:00 h', '05:00 h'], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada componente del espacio geográfico según sea Natural o Social-económico.' }, [
      ['nat', 'Componente natural'],
      ['soc', 'Componente social / económico'],
    ], [
      ['Cordillera volcánica y red hidrográfica de la cuenca.', 'nat'],
      ['Infraestructura portuaria y zonas industriales costeras.', 'soc'],
      ['Régimen climático tropical y selva húmeda.', 'nat'],
      ['Densidad de población urbana y rutas ferroviarias.', 'soc'],
    ], s),
  ],

  // === 2.4.1.2 Recursos naturales y preservación ===
  '2.4.1.2': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada recurso natural según su tasa de regeneración sea Renovable o No renovable.' }, [
      ['ren', 'Recurso renovable'],
      ['noren', 'Recurso no renovable'],
    ], [
      ['Radiación solar aprovechada en paneles fotovoltaicos.', 'ren'],
      ['Yacimientos de gas natural y petróleo crudo.', 'noren'],
      ['Energía eólica generada por corrientes de viento.', 'ren'],
      ['Depósitos minerales metálicos como cobre y litio.', 'noren'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué distingue a la rotación de la Tierra sobre su eje frente al movimiento de traslación alrededor del Sol?',
      explanation: 'La rotación (~24 h) origina la sucesión del día y la noche; la traslación (~365.25 días) + inclinación axial origina las estaciones.',
    }, 'La rotación genera el día y la noche; la traslación con eje inclinado produce las estaciones.', [
      'La rotación determina los eclipses lunares; la traslación produce únicamente las mareas.',
      'La traslación dura 24 horas y regula los husos horarios globales.',
      'Ambos movimientos tienen la misma duración y solo alteran la latitud.',
    ], s),
  ],

  // === 2.4.1.3 Dinámica de la población y riesgos ===
  '2.4.1.3': [
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué indica una pirámide de población con base estrecha y cúspide relativamente ancha?',
      explanation: 'Una base estrecha refleja baja natalidad y una cúspide amplia evidencia envejecimiento y alta esperanza de vida.',
    }, 'Baja tasa de natalidad y envejecimiento demográfico con alta esperanza de vida.', [
      'Crecimiento acelerado de población infantil y mortalidad temprana elevada.',
      'Migración masiva exclusiva de niños menores de cinco años.',
      'Equilibrio idéntico entre todos los grupos de edad por guerras recientes.',
    ], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada factor de riesgo territorial según sea de origen Natural (geológico/hidrometeorológico) o Antrópico.' }, [
      ['nat', 'Riesgo natural'],
      ['ant', 'Riesgo antrópico'],
    ], [
      ['Sismo de subducción en el litoral del Pacífico.', 'nat'],
      ['Fuga de sustancias tóxicas en un corredor petroquímico.', 'ant'],
      ['Desbordamiento de ríos provocado por un huracán categoría 4.', 'nat'],
      ['Incendio forestal originado por quema agrícola no controlada.', 'ant'],
    ], s),
  ],

  // === 2.4.1.4 Espacios económicos y desigualdad ===
  '2.4.1.4': [
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada actividad económica con el sector productivo al que pertenece.' }, [
      ['Pesca ribereña y silvicultura', 'Sector primario', ['Sector primario', 'Sector secundario', 'Sector terciario', 'Sector cuaternario']],
      ['Ensamblaje automotriz e industria textil', 'Sector secundario', ['Sector primario', 'Sector secundario', 'Sector terciario', 'Sector cuaternario']],
      ['Turismo, banca y transporte aéreo', 'Sector terciario', ['Sector primario', 'Sector secundario', 'Sector terciario', 'Sector cuaternario']],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué tres dimensiones combina el Índice de Desarrollo Humano (IDH) elaborado por la ONU?',
      explanation: 'El IDH evalúa salud (esperanza de vida), educación (escolaridad) y nivel de vida digno (ingreso nacional bruto per cápita).',
    }, 'Esperanza de vida, nivel educativo e ingreso por habitante.', [
      'Extensión territorial, reservas petroleras y volumen de exportaciones.',
      'Número de autopistas, tasa de inflación y déficit fiscal.',
      'Cantidad de puertos marítimos, altitud promedio y superficie agrícola.',
    ], s),
  ],

  // === 2.4.1.5 Espacios culturales y políticos ===
  '2.4.1.5': [
    (m, s) => mkTipo4({
      ...m,
      question: '¿Por qué las fronteras políticas suelen generar dinámicas culturales híbridas en lugar de aislamientos absolutos?',
      explanation: 'El intercambio comercial, laboral, lingüístico y familiar entre regiones vecinas produce síntesis culturales.',
    }, 'Porque los flujos cotidianos de comercio, migración e idioma entrelazan tradiciones de ambos lados.', [
      'Porque los acuerdos bilaterales unifican las leyes y sustituyen los idiomas locales.',
      'Porque las fronteras políticas coinciden casi siempre con barreras físicas despobladas.',
      'Porque la globalización ha sustituido la soberanía territorial por regiones culturales homogéneas.',
    ], s),
  ],

  // === 2.4.2.1–2.4.2.5 Historia Universal ===
  '2.4.2.1': [
    (m, s) => mkTipo6({ ...m, question: 'Ordena cronológicamente los procesos históricos de los siglos XV al XVIII.' }, [
      'Caída de Constantinopla (1453) y búsqueda de nuevas rutas marítimas hacia Asia.',
      'Llegada de las expediciones europeas a América y conformación de imperios ultramarinos.',
      'Reforma protestante y guerras religiosas en Europa central durante el siglo XVI.',
      'Consolidación de las monarquías absolutas y expansión del mercantilismo en el siglo XVII.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué consecuencia económica inmediata tuvo la apertura de rutas oceánicas entre Europa, América y Asia en el siglo XVI?',
      explanation: 'Se articuló por primera vez un circuito comercial intercontinental impulsado por la plata americana y las especias asiáticas.',
    }, 'La integración de un comercio mundial con circulación global de plata, productos agrícolas y manufacturas.', [
      'El cierre definitivo de todos los puertos del mar Mediterráneo y el océano Índico.',
      'La sustitución inmediata del trabajo artesanal por fábricas de vapor en América.',
      'La desaparición de las monarquías europeas y el surgimiento de repúblicas parlamentarias.',
    ], s),
  ],
  '2.4.2.2': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada principio según corresponda al Antiguo Régimen absolutista o al pensamiento de la Ilustración.' }, [
      ['abs', 'Absolutismo'],
      ['ilu', 'Ilustración'],
    ], [
      ['El poder del monarca proviene del derecho divino y no tiene contrapesos.', 'abs'],
      ['División de poderes en Ejecutivo, Legislativo y Judicial.', 'ilu'],
      ['Sociedad estamental con privilegios fiscales heredados por nacimiento.', 'abs'],
      ['Soberanía popular, contrato social e igualdad ante la ley.', 'ilu'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué transformación productiva definió la Primera Revolución Industrial en Gran Bretaña a fines del siglo XVIII?',
      explanation: 'La mecanización textil y la máquina de vapor concentraron la producción en fábricas y desplazaron al taller artesanal.',
    }, 'La mecanización fabril impulsada por el carbón mineral y la máquina de vapor.', [
      'La electrificación masiva mediante centrales nucleares y robótica digital.',
      'El retorno a la agricultura feudal de autoconsumo sin comercio urbano.',
      'La sustitución del hierro por polímeros sintéticos en el transporte.',
    ], s),
  ],
  '2.4.2.3': [
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué motivación central impulsó el imperialismo europeo de finales del siglo XIX sobre África y Asia?',
      explanation: 'Las potencias industriales buscaban materias primas baratas, nuevos mercados cautivos y control estratégico de rutas.',
    }, 'Controlar materias primas, mercados para manufacturas y rutas estratégicas globales.', [
      'Establecer estados independientes democráticos en todo el continente africano.',
      'Frenar la expansión del ferrocarril y reducir el comercio marítimo internacional.',
      'Restaurar el sistema feudal medieval bajo la autoridad del Imperio bizantino.',
    ], s),
  ],
  '2.4.2.4': [
    (m, s) => mkTipo6({ ...m, question: 'Ordena cronológicamente los acontecimientos decisivos del periodo 1914–1955.' }, [
      'Estallido de la Primera Guerra Mundial tras el atentado de Sarajevo (1914).',
      'Crisis financiera de 1929 (Gran Depresión) originada en Wall Street.',
      'Segunda Guerra Mundial (1939–1945) y creación de la Organización de las Naciones Unidas.',
      'Consolidación de bloques militares opuestos (OTAN y Pacto de Varsovia) durante la Guerra Fría.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Por qué el periodo 1947–1991 recibió el nombre de Guerra Fría?',
      explanation: 'Estados Unidos y la URSS libraron una rivalidad ideológica, militar y tecnológica sin llegar a un combate directo abierto entre sí.',
    }, 'Por la rivalidad bipolar entre EE. UU. y la URSS sin enfrentamiento bélico directo entre ambas superpotencias.', [
      'Porque los combates principales se concentraron exclusivamente en el círculo polar ártico.',
      'Porque provocó un congelamiento total del desarrollo científico y espacial.',
      'Porque ninguna región de Asia, África o América Latina sufrió conflictos locales en esas décadas.',
    ], s),
  ],
  '2.4.2.5': [
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué suceso de 1989 simbolizó el colapso del bloque socialista europeo y el fin del orden bipolar?',
      explanation: 'La caída del Muro de Berlín (noviembre de 1989) precipitó la reunificación alemana y la disolución soviética en 1991.',
    }, 'La caída del Muro de Berlín.', [
      'La firma del Tratado de Versalles.',
      'La crisis de los misiles en Cuba.',
      'La creación de la Sociedad de Naciones.',
    ], s),
  ],

  // === 2.4.2.6–2.4.2.8 Historia de México ===
  '2.4.2.6': [
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada área cultural del México antiguo con su rasgo geográfico y económico predominante.' }, [
      ['Mesoamérica', 'Agricultura intensiva de maíz, ciudades-Estado y centros ceremoniales', ['Agricultura intensiva de maíz, ciudades-Estado y centros ceremoniales', 'Grupos seminómadas cazadores-recolectores en zonas áridas del norte', 'Agricultura con canales de riego en enclaves desérticos del noroeste', 'Economía marítima exclusiva del Caribe insular']],
      ['Aridoamérica', 'Grupos seminómadas cazadores-recolectores en zonas áridas del norte', ['Agricultura intensiva de maíz, ciudades-Estado y centros ceremoniales', 'Grupos seminómadas cazadores-recolectores en zonas áridas del norte', 'Agricultura con canales de riego en enclaves desérticos del noroeste', 'Economía marítima exclusiva del Caribe insular']],
      ['Oasisamérica', 'Agricultura con canales de riego en enclaves desérticos del noroeste', ['Agricultura intensiva de maíz, ciudades-Estado y centros ceremoniales', 'Grupos seminómadas cazadores-recolectores en zonas áridas del norte', 'Agricultura con canales de riego en enclaves desérticos del noroeste', 'Economía marítima exclusiva del Caribe insular']],
    ], s),
    (m, s) => mkTipo6({ ...m, question: 'Ordena cronológicamente los horizontes y procesos de la historia temprana de México.' }, [
      'Horizonte Preclásico: desarrollo de la cultura olmeca en la costa del Golfo.',
      'Horizonte Clásico: apogeo urbano de Teotihuacan, Monte Albán y ciudades mayas.',
      'Horizonte Posclásico: expansión de la Triple Alianza mexica en el Altiplano Central.',
      'Caída de México-Tenochtitlan (1521) y establecimiento del Virreinato de Nueva España (1535).',
    ], s),
  ],
  '2.4.2.7': [
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué objetivo central persiguieron las Reformas Borbónicas aplicadas en Nueva España durante la segunda mitad del siglo XVIII?',
      explanation: 'La Corona buscó centralizar la administración, aumentar la recaudación fiscal y limitar el poder de los grupos criollos y el clero.',
    }, 'Centralizar el poder real, elevar la recaudación fiscal y reducir la autonomía criolla.', [
      'Otorgar independencia política inmediata a los virreinatos americanos.',
      'Abolir los impuestos mineros y disolver el monopolio comercial español.',
      'Restablecer los antiguos señoríos indígenas con plena soberanía militar.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué documento presentado por José María Morelos en 1813 propuso la abolición de la esclavitud, la división de poderes y la soberanía popular?',
      explanation: 'Los «Sentimientos de la Nación» (Chilpancingo, 1813) sentaron las bases republicanas y sociales de la independencia.',
    }, 'Sentimientos de la Nación', [
      'Plan de Iguala',
      'Tratados de Córdoba',
      'Plan de Ayala',
    ], s),
  ],
  '2.4.2.8': [
    (m, s) => mkTipo6({ ...m, question: 'Ordena cronológicamente los acontecimientos clave de la Revolución Mexicana y su consolidación constitucional.' }, [
      'Plan de San Luis (1910): convocatoria de Francisco I. Madero contra la reelección de Porfirio Díaz.',
      'Plan de Ayala (1911): exigencia zapatista de restitución y reparto agrario.',
      'Promulgación de la Constitución de 1917 en Querétaro con derechos sociales.',
      'Expropiación petrolera decretada por el presidente Lázaro Cárdenas en 1938.',
    ], s),
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada artículo emblemático de la Constitución de 1917 con la garantía social que consagra.' }, [
      ['Artículo 3.º', 'Educación pública laica y gratuita', ['Educación pública laica y gratuita', 'Propiedad originaria de tierras y aguas de la Nación y reforma agraria', 'Jornada máxima de 8 horas y derechos laborales', 'Libertad de imprenta y expresión']],
      ['Artículo 27', 'Propiedad originaria de tierras y aguas de la Nación y reforma agraria', ['Educación pública laica y gratuita', 'Propiedad originaria de tierras y aguas de la Nación y reforma agraria', 'Jornada máxima de 8 horas y derechos laborales', 'Libertad de imprenta y expresión']],
      ['Artículo 123', 'Jornada máxima de 8 horas y derechos laborales', ['Educación pública laica y gratuita', 'Propiedad originaria de tierras y aguas de la Nación y reforma agraria', 'Jornada máxima de 8 horas y derechos laborales', 'Libertad de imprenta y expresión']],
    ], s),
  ],

  // === 2.4.3.1–2.4.3.6 Formación Cívica y Ética ===
  '2.4.3.1': [
    (m, s) => mkTipo4({
      ...m,
      question: 'Ante la presión de un grupo escolar para difundir una fotografía privada de un compañero sin su permiso, ¿qué criterio ético fundamenta la negativa?',
      explanation: 'La autonomía moral prioriza la dignidad humana, la privacidad y el consentimiento por encima de la conformidad grupal.',
    }, 'El respeto a la dignidad, la privacidad y el consentimiento de las personas por encima de la presión grupal.', [
      'El temor exclusivo a perder popularidad en las redes sociales.',
      'La idea de que cualquier imagen digital pierde privacidad al existir en internet.',
      'La obligación de obedecer siempre a la mayoría aunque cause daño.',
    ], s),
  ],
  '2.4.3.2': [
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada poder de la Unión en México con su atribución constitucional principal.' }, [
      ['Poder Legislativo', 'Discutir, reformar y aprobar leyes federales', ['Discutir, reformar y aprobar leyes federales', 'Administrar el gobierno federal y ejecutar las leyes', 'Interpretar la Constitución e impartir justicia federal', 'Organizar comicios electorales locales']],
      ['Poder Ejecutivo', 'Administrar el gobierno federal y ejecutar las leyes', ['Discutir, reformar y aprobar leyes federales', 'Administrar el gobierno federal y ejecutar las leyes', 'Interpretar la Constitución e impartir justicia federal', 'Organizar comicios electorales locales']],
      ['Poder Judicial', 'Interpretar la Constitución e impartir justicia federal', ['Discutir, reformar y aprobar leyes federales', 'Administrar el gobierno federal y ejecutar las leyes', 'Interpretar la Constitución e impartir justicia federal', 'Organizar comicios electorales locales']],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué principio democrático exige que las autoridades informen el destino de los recursos públicos y respondan por sus decisiones ante la ciudadanía?',
      explanation: 'La rendición de cuentas y la transparencia permiten fiscalizar el ejercicio del poder público.',
    }, 'Rendición de cuentas y transparencia.', [
      'Concentración absoluta de facultades.',
      'Reserva discrecional de todo presupuesto estatal.',
      'Inmunidad perpetua sin supervisión legal.',
    ], s),
  ],
  '2.4.3.3': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada norma según corresponda al ámbito Moral (autónoma) o al ámbito Jurídico (coercible por el Estado).' }, [
      ['mor', 'Norma moral'],
      ['jur', 'Norma jurídica'],
    ], [
      ['Cumplir una promesa hecha a un amigo por convicción personal.', 'mor'],
      ['Respetar los límites de velocidad establecidos en el reglamento de tránsito.', 'jur'],
      ['Actuar con honestidad al devolver un objeto perdido cuando nadie observa.', 'mor'],
      ['Cubrir las contribuciones fiscales previstas en la ley.', 'jur'],
    ], s),
  ],
  '2.4.3.4': [
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué diferencia a la interculturalidad de la simple coexistencia aislada de culturas distintas en un mismo país?',
      explanation: 'La interculturalidad promueve el diálogo respetuoso en condiciones de igualdad y reconocimiento mutuo de derechos.',
    }, 'Promueve el diálogo equitativo, el aprendizaje mutuo y la defensa de derechos sin jerarquías culturales.', [
      'Exige que las culturas minoritarias abandonen su lengua para integrarse.',
      'Separa geográficamente a cada comunidad para impedir cualquier contacto.',
      'Limita la diversidad cultural únicamente a festivales folclóricos anuales.',
    ], s),
  ],
  '2.4.3.5': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada derecho humano según pertenezca a Derechos civiles y políticos o a Derechos económicos, sociales y culturales.' }, [
      ['civ', 'Civiles y políticos'],
      ['soc', 'Económicos, sociales y culturales'],
    ], [
      ['Libertad de expresión y derecho al voto libre y secreto.', 'civ'],
      ['Acceso a la salud pública y a la educación básica gratuita.', 'soc'],
      ['Derecho a un juicio justo con debido proceso legal.', 'civ'],
      ['Derecho a vivienda digna y a condiciones justas de trabajo.', 'soc'],
    ], s),
  ],
  '2.4.3.6': [
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué distingue a la equidad de un trato mecánicamente idéntico en una comunidad escolar diversa?',
      explanation: 'La equidad reconoce diferencias de partida (por ejemplo, discapacidad o idioma) para garantizar igualdad real de oportunidades.',
    }, 'Ajustar apoyos según las necesidades particulares para asegurar igualdad real de oportunidades.', [
      'Aplicar exactamente las mismas condiciones sin considerar barreras de accesibilidad.',
      'Otorgar privilegios permanentes a quienes ya tienen mayores ventajas.',
      'Sustituir las normas de convivencia por decisiones arbitrarias en cada caso.',
    ], s),
  ],
};

function getSocialsOriginals(topicRef) {
  return SOCIALS_SPECS[topicRef] || [];
}

module.exports = { getSocialsOriginals };
