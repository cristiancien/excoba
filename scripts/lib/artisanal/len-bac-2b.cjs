'use strict';
// Banco 100% artesanal EXCOBA: Lenguaje Bachillerato (Bloque 2: 3.5.1.5, 3.5.1.6, 3.5.1.7, 3.5.2.1).
const { q4, q5, q6, q12 } = require('./helpers.cjs');

module.exports = {
  '3.5.2.1': [
    q4(
      '¿Qué rasgo define de manera general a los textos funcionales independientemente de si son escolares, personales o laborales?',
      'Cumplen un propósito práctico concreto que facilita trámites, organización o decisiones',
      ['Priorizan el disfrute estético mediante figuras retóricas y lenguaje ambiguo', 'Relatan vivencias íntimas sin atender convenciones ni destinatarios definidos', 'Buscan demostrar una hipótesis científica mediante experimentos replicables'],
      'Los textos funcionales son utilitarios: orientan acciones, sistematizan conocimiento o formalizan gestiones específicas.'
    ),
    q4(
      'Un estudiante organiza la clasificación de los triángulos de izquierda a derecha usando llaves que desglosan primero la categoría general y luego sus criterios por lados y ángulos. ¿Qué texto funcional escolar elaboró?',
      'Cuadro sinóptico',
      ['Mapa conceptual', 'Mapa mental', 'Memorando'],
      'El cuadro sinóptico representa jerarquías de lo general a lo particular mediante llaves, columnas o corchetes.'
    ),
    q4(
      '¿Qué elemento estructural distingue de forma precisa a un mapa conceptual frente a un mapa mental?',
      'El enlace jerárquico de conceptos con palabras conectoras que forman proposiciones',
      ['La distribución radial a partir de un dibujo central con colores libres', 'El uso exclusivo de párrafos narrativos sin líneas ni nodos gráficos', 'La ordenación de actividades futuras por calendario semanal'],
      'En el mapa conceptual los nodos se unen mediante líneas etiquetadas con palabras de enlace que expresan relaciones lógicas precisas.'
    ),
    q4(
      'Al estudiar literatura universal, una alumna coloca el tema en el centro de la hoja y despliega ramas curvas de distintos colores con palabras clave y pequeños íconos asociados. ¿Qué organizador utiliza?',
      'Mapa mental',
      ['Cuadro sinóptico', 'Mapa conceptual', 'Solicitud de empleo'],
      'El mapa mental emplea una estructura radial asociativa apoyada en palabras clave, trazos orgánicos, colores e imágenes.'
    ),
    q4(
      'Un recién egresado de bachillerato redacta su currículum vitae para un puesto de asistente de biblioteca. ¿Qué conjunto de datos resulta pertinente incluir?',
      'Datos de contacto vigentes, formación académica, habilidades y experiencia relevante',
      ['Historia médica familiar, opiniones políticas y calificaciones de primaria', 'Anécdotas infantiles extensas y descripciones de pasatiempos sin vínculo laboral', 'Cartas privadas de amigos y fotografías informales de viajes vacacionales'],
      'El currículum vitae sintetiza de modo profesional y veraz el perfil académico, las competencias y la trayectoria útil para el puesto.'
    ),
    q4(
      '¿En qué se diferencia principalmente el currículum vitae de la solicitud de empleo durante una postulación laboral?',
      'El currículum ofrece diseño propio centrado en logros; la solicitud sigue campos fijos estandarizados',
      ['El currículum es un trámite interno entre oficinas; la solicitud solo se usa en escuelas', 'El currículum omite la escolaridad del candidato; la solicitud prohíbe anotar experiencia', 'El currículum carece de datos de contacto; la solicitud se redacta en forma de ensayo'],
      'La solicitud de empleo utiliza un formato preestablecido por la empresa o de papelería, mientras el currículum permite adaptar estructura y énfasis.'
    ),
    q4(
      'Los integrantes de una sociedad de alumnos redactan un escrito formal dirigido a la dirección para gestionar el préstamo del auditorio el próximo viernes, exponiendo motivos y responsables. ¿Qué documento elaboran?',
      'Carta petición',
      ['Memorando', 'Currículum vitae', 'Cuadro sinóptico'],
      'La carta petición es un texto formal dirigido a una persona o autoridad para solicitar un apoyo, servicio, permiso o solución fundamentada.'
    ),
    q4(
      'La dirección de una preparatoria envía un documento numerado, con membrete y sello, a la Secretaría de Cultura estatal para solicitar la donación de acervos bibliográficos. ¿Qué texto funcional emite?',
      'Oficio',
      ['Memorando', 'Solicitud de empleo', 'Mapa conceptual'],
      'El oficio es un documento administrativo oficial empleado en comunicaciones entre dependencias públicas, instituciones o autoridades.'
    ),
    q4(
      '¿Cuál de las siguientes situaciones exige redactar un memorando y no un oficio?',
      'Recordar a todos los departamentos internos de una empresa el cambio de horario de inventario',
      ['Solicitar a un municipio vecino la pavimentación de una avenida intermunicipal', 'Postularse como candidato externo a una vacante de auxiliar contable', 'Resumen jerárquico de los estados de la materia para un examen escolar'],
      'El memorando es una comunicación breve y ágil de circulación interna dentro de una misma organización o dependencia.'
    ),
    q4(
      '¿Qué combinación de funciones lingüísticas predomina en una carta petición bien formulada?',
      'Referencial al exponer los hechos y apelativa al solicitar una respuesta o gestión',
      ['Poética al embellecer las frases y fática al comprobar el tono del papel', 'Emotiva al desahogar frustraciones y metalingüística al definir palabras', 'Fática al saludar repetidamente y poética al incluir rimas en el cierre'],
      'La carta petición informa con claridad sobre la situación que motiva el trámite y apela formalmente a la acción del destinatario.'
    ),
    q4(
      'Al revisar un mapa conceptual sobre ecosistemas, el profesor señala que el alumno perdió la esencia del organizador. ¿Qué defecto cometió probablemente?',
      'Introdujo párrafos extensos en los recuadros y omitió palabras de enlace entre ellos',
      ['Colocó el concepto más inclusivo en la parte superior y los específicos debajo', 'Empleó sustantivos breves dentro de nodos unidos por verbos conectores', 'Jerarquizó las relaciones desde los niveles generales hasta los ejemplos'],
      'El mapa conceptual requiere conceptos breves en nodos y palabras de enlace que construyan proposiciones claras y jerarquizadas.'
    ),
    q4(
      '¿Qué función cumplen el número de folio, la clave de expediente y el sello en un oficio institucional?',
      'Acreditar autenticidad oficial y permitir el control y seguimiento archivístico del trámite',
      ['Decorar el encabezado para hacerlo más llamativo en campañas publicitarias', 'Sustituir la firma autógrafa del responsable que emite el documento', 'Indicar el salario y las referencias personales del destinatario'],
      'Los elementos de registro oficial respaldan la validez jurídica o administrativa del oficio y facilitan su rastreo documental.'
    ),
    q4(
      '¿Por qué suele recomendarse el orden cronológico inverso al redactar el historial académico y laboral de un currículum vitae?',
      'Destaca de inmediato la preparación y experiencia más recientes del aspirante',
      ['Oculta la fecha en que el candidato concluyó sus estudios anteriores', 'Permite eliminar los nombres de las instituciones donde se trabajó', 'Equivale a ordenar los empleos según la preferencia personal del autor'],
      'El orden cronológico inverso coloca primero lo más actual, facilitando una lectura rápida y pertinente por parte de quien recluta.'
    ),
    q5(
      'Clasifica cada texto funcional según el ámbito al que pertenece.',
      [['esc', 'Funcionales escolares'], ['lab', 'Funcionales laborales y sociales']],
      [
        ['Esquema de llaves que resume las ramas del derecho para un examen', 'esc'],
        ['Diagrama radial con ramas de colores e íconos sobre tipos de energía', 'esc'],
        ['Escrito formal de vecinos dirigido al municipio para pedir bacheo en su calle', 'lab'],
        ['Aviso interno breve emitido por recursos humanos sobre entrega de credenciales', 'lab'],
      ],
      'Los organizadores gráficos apoyan el aprendizaje escolar; la carta petición y el memorando resuelven gestiones laborales y sociales.'
    ),
    q5(
      'Clasifica cada rasgo según el organizador gráfico al que corresponde.',
      [['mc', 'Mapa conceptual'], ['mm', 'Mapa mental']],
      [
        ['Exige palabras de enlace sobre las líneas para construir proposiciones lógicas', 'mc'],
        ['Se organiza de arriba hacia abajo siguiendo jerarquía de conceptos inclusivos', 'mc'],
        ['Parte de una idea central y despliega ramas curvas radiales hacia el exterior', 'mm'],
        ['Aprovecha colores, símbolos e imágenes para estimular la asociación visual', 'mm'],
      ],
      'El mapa conceptual privilegia la jerarquía proposicional; el mapa mental privilegia la asociación radial y visual.'
    ),
    q5(
      'Clasifica cada comunicación administrativa según el documento adecuado.',
      [['of', 'Oficio'], ['mem', 'Memorando']],
      [
        ['Notificación formal de una universidad a una dependencia estatal para validar becas', 'of'],
        ['Respuesta foliada y sellada de un ayuntamiento ante la gestión de una escuela', 'of'],
        ['Recordatorio interno de la coordinación académica sobre la fecha límite de actas', 'mem'],
        ['Circular breve dentro de una empresa para informar cambio de contraseña de red', 'mem'],
      ],
      'El oficio formaliza trámites interinstitucionales o de autoridad; el memorando resuelve avisos internos ágiles.'
    ),
    q6(
      'Ordena de inicio a cierre las partes formales de una carta petición.',
      [
        'Lugar, fecha y datos completos del destinatario con su cargo',
        'Saludo formal y planteamiento claro de lo que se solicita',
        'Exposición breve de motivos que fundamentan la gestión y cierre cortés',
        'Nombre completo, firma y datos de contacto del solicitante',
      ],
      'La carta petición sigue una secuencia formal que identifica receptor, petición, argumentos y responsabilidad de quien firma.'
    ),
    q12(
      'Relaciona cada tarea de estudio con el texto funcional escolar más adecuado.',
      [
        ['Clasificar categorías y subcategorías de un tema mediante llaves ordenadas', 'Cuadro sinóptico', ['Cuadro sinóptico', 'Mapa conceptual', 'Mapa mental', 'Currículum vitae']],
        ['Mostrar cómo se vinculan teorías científicas mediante proposiciones jerárquicas', 'Mapa conceptual', ['Cuadro sinóptico', 'Mapa conceptual', 'Mapa mental', 'Currículum vitae']],
        ['Generar lluvia de ideas visual desde un núcleo temático usando íconos y colores', 'Mapa mental', ['Cuadro sinóptico', 'Mapa conceptual', 'Mapa mental', 'Currículum vitae']],
      ],
      'Cada organizador gráfico responde a una estrategia cognitiva distinta: clasificación por llaves, proposiciones jerárquicas o asociación radial.'
    ),
    q12(
      'Relaciona cada situación laboral o ciudadana con el texto funcional pertinente.',
      [
        ['Presentar trayectoria escolar, cursos y competencias en una postulación profesional', 'Currículum vitae', ['Currículum vitae', 'Solicitud de empleo', 'Carta petición', 'Memorando']],
        ['Llenar un formato impreso con campos fijos exigido en la recepción de una tienda', 'Solicitud de empleo', ['Currículum vitae', 'Solicitud de empleo', 'Carta petición', 'Memorando']],
        ['Gestionar por escrito ante el director la ampliación del horario de la biblioteca', 'Carta petición', ['Currículum vitae', 'Solicitud de empleo', 'Carta petición', 'Memorando']],
      ],
      'Cada trámite social o laboral demanda el formato funcional diseñado para esa interacción específica.'
    ),
    q12(
      'Relaciona cada marca formal con el texto funcional donde resulta característica.',
      [
        ['Encabezado interno breve con campos «PARA», «DE», «FECHA» y «ASUNTO»', 'Memorando', ['Memorando', 'Oficio', 'Cuadro sinóptico', 'Currículum vitae']],
        ['Membrete institucional, número de folio, asunto y sello oficial', 'Oficio', ['Memorando', 'Oficio', 'Cuadro sinóptico', 'Currículum vitae']],
        ['Secciones ordenadas de perfil, formación académica, experiencia y habilidades', 'Currículum vitae', ['Memorando', 'Oficio', 'Cuadro sinóptico', 'Currículum vitae']],
      ],
      'Los elementos de formato permiten identificar de inmediato la función comunicativa de cada documento.'
    ),
  ],
};
