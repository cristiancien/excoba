'use strict';

// Banco original de Ciencias Naturales (2.3.x) y Física de Bachillerato (3.3.x) con filosofía EXCOBA.
// Incluye clasificación conceptual real (tipo 5), ordenamiento de procesos (tipo 6), relación de columnas (tipo 12),
// razonamiento aplicado con distractores de error conceptual (tipo 4) y cálculo aplicado exacto (tipo 7).

const { mkTipo4, mkTipo5, mkTipo6, mkTipo12, mkTipo7 } = require('./demoexcoba-distractors.cjs');

const SCIENCES_SPECS = {
  // === 2.3.1.1 Biodiversidad ===
  '2.3.1.1': [
    (m, s) => mkTipo6({ ...m, question: 'Ordena los niveles de organización biológica del más simple al más complejo.' }, [
      'Célula (unidad estructural y funcional de los seres vivos).',
      'Tejido (conjunto de células semejantes con una función común).',
      'Órgano (agrupación de distintos tejidos que ejecutan una función específica).',
      'Organismo (individuo integrado por aparatos y sistemas interdependientes).',
    ], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada ejemplo según corresponda a una adaptación estructural o a una adaptación fisiológica.' }, [
      ['est', 'Adaptación estructural'],
      ['fis', 'Adaptación fisiológica'],
    ], [
      ['Espinas en cactáceas que reducen la pérdida de agua por transpiración.', 'est'],
      ['Producción de orina muy concentrada en mamíferos del desierto.', 'fis'],
      ['Membrana interdigital en las patas de aves acuáticas para nadar.', 'est'],
      ['Disminución del ritmo metabólico durante la hibernación invernal.', 'fis'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'En la selección natural propuesta por Darwin y Wallace, ¿por qué aumenta la frecuencia de un rasgo ventajoso en una población?',
      explanation: 'Los individuos con variaciones favorables sobreviven y dejan mayor descendencia fértil que hereda ese rasgo.',
    }, 'Porque quienes poseen la variación favorable sobreviven y dejan más descendencia fértil.', [
      'Porque los organismos modifican deliberadamente su ADN al percibir peligro.',
      'Porque el ambiente elimina todas las mutaciones aleatorias antes del nacimiento.',
      'Porque los rasgos adquiridos por ejercicio físico se heredan directamente.',
    ], s),
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada característica vital con el fenómeno que la ejemplifica.' }, [
      ['Homeostasis', 'Regulación de la temperatura corporal mediante sudoración', ['Regulación de la temperatura corporal mediante sudoración', 'Orientación del tallo vegetal hacia una fuente de luz', 'Transformación de nutrientes en energía química utilizable', 'Formación de nuevos individuos a partir de progenitores']],
      ['Irritabilidad', 'Orientación del tallo vegetal hacia una fuente de luz', ['Regulación de la temperatura corporal mediante sudoración', 'Orientación del tallo vegetal hacia una fuente de luz', 'Transformación de nutrientes en energía química utilizable', 'Formación de nuevos individuos a partir de progenitores']],
      ['Metabolismo', 'Transformación de nutrientes en energía química utilizable', ['Regulación de la temperatura corporal mediante sudoración', 'Orientación del tallo vegetal hacia una fuente de luz', 'Transformación de nutrientes en energía química utilizable', 'Formación de nuevos individuos a partir de progenitores']],
    ], s),
  ],

  // === 2.3.1.2 Nutrición ===
  '2.3.1.2': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada organismo según su tipo de nutrición sea autótrofa o heterótrofa.' }, [
      ['aut', 'Nutrición autótrofa'],
      ['het', 'Nutrición heterótrofa'],
    ], [
      ['Cianobacterias que sintetizan glucosa usando luz solar y CO₂.', 'aut'],
      ['Hongos descomponedores que absorben materia orgánica del suelo.', 'het'],
      ['Algas verdes marinas con clorofila.', 'aut'],
      ['Zooplancton que se alimenta de microalgas suspendidas.', 'het'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'Durante la fotosíntesis en las plantas, ¿de qué sustancia proviene el oxígeno ($O_2$) liberado a la atmósfera?',
      explanation: 'En la fase luminosa ocurre la fotólisis del agua ($H_2O$), liberando $O_2$.',
    }, 'De la ruptura de moléculas de agua ($H_2O$) durante la fase luminosa.', [
      'Del rompimiento directo del dióxido de carbono ($CO_2$) en los estomas.',
      'De los minerales nitrogenados absorbidos del suelo por las raíces.',
      'De la degradación de la glucosa almacenada en el tallo.',
    ], s),
    (m, s) => mkTipo6({ ...m, question: 'Ordena el recorrido del alimento a lo largo del aparato digestivo humano.' }, [
      'Ingestión y trituración mecánica con amilasa salival en la boca.',
      'Paso por la faringe y el esófago mediante movimientos peristálticos.',
      'Digestión ácida y enzimática de proteínas en el estómago.',
      'Absorción principal de nutrimentos a través de las vellosidades del intestino delgado.',
    ], s),
  ],

  // === 2.3.1.3 Respiración ===
  '2.3.1.3': [
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada grupo de organismos con su estructura principal de intercambio gaseoso.' }, [
      ['Insectos terrestres', 'Tráqueas', ['Tráqueas', 'Branquias', 'Alvéolos pulmonares', 'Estomas']],
      ['Peces óseos', 'Branquias', ['Tráqueas', 'Branquias', 'Alvéolos pulmonares', 'Estomas']],
      ['Hojas de plantas vasculares', 'Estomas', ['Tráqueas', 'Branquias', 'Alvéolos pulmonares', 'Estomas']],
    ], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada rasgo según corresponda a la respiración aerobia o a la respiración anaerobia (fermentación).' }, [
      ['aer', 'Respiración aerobia'],
      ['ana', 'Respiración anaerobia'],
    ], [
      ['Requiere oxígeno molecular como aceptor final de electrones.', 'aer'],
      ['Produce ácido láctico o etanol con menor rendimiento de ATP.', 'ana'],
      ['Ocurre en gran medida dentro de las mitocondrias eucariotas.', 'aer'],
      ['Se realiza por completo en el citosol en ausencia de oxígeno.', 'ana'],
    ], s),
  ],

  // === 2.3.1.4 Reproducción ===
  '2.3.1.4': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada proceso biológico según corresponda a Mitosis o a Meiosis.' }, [
      ['mit', 'Mitosis'],
      ['mei', 'Meiosis'],
    ], [
      ['Origina dos células hijas diploides genéticamente idénticas.', 'mit'],
      ['Produce cuatro gametos haploides con variabilidad genética.', 'mei'],
      ['Interviene en la reparación de tejidos y el crecimiento somático.', 'mit'],
      ['Presenta entrecruzamiento cromosómico en la profase I.', 'mei'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué ventaja evolutiva fundamental ofrece la reproducción sexual frente a la asexual en ambientes cambiantes?',
      explanation: 'La recombinación y fusión de gametos genera diversidad genética sobre la cual actúa la selección natural.',
    }, 'Incrementa la variabilidad genética de la descendencia ante cambios ambientales.', [
      'Aumenta la velocidad de duplicación sin requerir búsqueda de pareja.',
      'Garantiza descendientes idénticos al progenitor mejor adaptado.',
      'Elimina por completo las mutaciones en todas las generaciones futuras.',
    ], s),
  ],

  // === 2.3.2.1 El movimiento ===
  '2.3.2.1': [
    (m, s) => mkTipo4({
      ...m,
      question: 'Un ciclista recorre una pista circular de 400 m y regresa exactamente al punto de partida en 50 s. ¿Cuáles fueron su rapidez media y su velocidad media respectivamente?',
      explanation: 'Rapidez media = distancia/tiempo = 400/50 = 8 m/s; desplazamiento neto = 0 m, por lo que velocidad media = 0 m/s.',
    }, 'Rapidez media: 8 m/s; velocidad media: 0 m/s.', [
      'Rapidez media: 8 m/s; velocidad media: 8 m/s.',
      'Rapidez media: 0 m/s; velocidad media: 8 m/s.',
      'Rapidez media: 50 m/s; velocidad media: 400 m/s.',
    ], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada magnitud física en Escalar o Vectorial.' }, [
      ['esc', 'Magnitud escalar'],
      ['vec', 'Magnitud vectorial'],
    ], [
      ['Temperatura ambiente (22 °C)', 'esc'],
      ['Desplazamiento (150 m hacia el noreste)', 'vec'],
      ['Tiempo transcurrido (45 s)', 'esc'],
      ['Aceleración ($3\\text{ m/s}^2$ hacia abajo)', 'vec'],
    ], s),
    (m, s) => mkTipo7({
      ...m,
      calculator: true,
      question: 'Un tren parte del reposo y acelera uniformemente a $1.5\\text{ m/s}^2$ durante $12\\text{ s}$. ¿Qué velocidad alcanza al final de ese intervalo (en m/s)?',
      explanation: '$v = v_0 + at = 0 + 1.5 \\times 12 = 18\\text{ m/s}$.',
    }, '18', 18, 0.01, 'm/s'),
  ],

  // === 2.3.2.2 Las fuerzas ===
  '2.3.2.2': [
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada situación cotidiana con la ley de Newton que la explica.' }, [
      ['Los pasajeros se inclinan hacia adelante cuando el autobús frena bruscamente.', 'Primera ley (Inercia)', ['Primera ley (Inercia)', 'Segunda ley (F = m·a)', 'Tercera ley (Acción y reacción)', 'Ley de gravitación universal']],
      ['Se necesita el doble de fuerza para dar la misma aceleración a un carrito con el doble de masa.', 'Segunda ley (F = m·a)', ['Primera ley (Inercia)', 'Segunda ley (F = m·a)', 'Tercera ley (Acción y reacción)', 'Ley de gravitación universal']],
      ['Al remar hacia atrás sobre el agua, la canoa avanza hacia adelante.', 'Tercera ley (Acción y reacción)', ['Primera ley (Inercia)', 'Segunda ley (F = m·a)', 'Tercera ley (Acción y reacción)', 'Ley de gravitación universal']],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'Sobre un bloque de 5 kg se aplican dos fuerzas horizontales opuestas: 32 N a la derecha y 12 N a la izquierda (sin fricción). ¿Cuál es la magnitud de su aceleración?',
      explanation: 'Fuerza neta = 32 - 12 = 20 N; $a = F/m = 20/5 = 4\\text{ m/s}^2$.',
    }, '$4\\text{ m/s}^2$', ['$8.8\\text{ m/s}^2$', '$6.4\\text{ m/s}^2$', '$20\\text{ m/s}^2$'], s),
  ],

  // === 2.3.2.3 Interacciones de la materia (Energía) ===
  '2.3.2.3': [
    (m, s) => mkTipo4({
      ...m,
      question: 'Si la rapidez de un automóvil se duplica manteniendo constante su masa, ¿qué ocurre con su energía cinética?',
      explanation: 'Como $E_c = \\frac{1}{2}mv^2$, duplicar $v$ multiplica $E_c$ por $2^2 = 4$.',
    }, 'Se cuadruplica (aumenta 4 veces).', [
      'Se duplica (aumenta 2 veces).',
      'Aumenta a la mitad.',
      'Permanece constante si no cambia la altura.',
    ], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada situación según predomine energía cinética o energía potencial gravitatoria.' }, [
      ['cin', 'Energía cinética'],
      ['pot', 'Energía potencial gravitatoria'],
    ], [
      ['Una flecha desplazándose a 45 m/s en vuelo horizontal.', 'cin'],
      ['El agua retenida en la parte alta de una presa hidroeléctrica.', 'pot'],
      ['Un balón rodando velozmente sobre el césped plano.', 'cin'],
      ['Un péndulo detenido momentáneamente en su punto más alto.', 'pot'],
    ], s),
  ],

  // === 2.3.2.4 Estructura interna de la materia ===
  '2.3.2.4': [
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada mecanismo de transferencia de calor con el ejemplo que lo ilustra.' }, [
      ['Calentamiento del mango metálico de una cuchara sumergida en sopa caliente.', 'Conducción', ['Conducción', 'Convección', 'Radiación', 'Sublimación']],
      ['Corrientes ascendentes de aire caliente sobre un radiador.', 'Convección', ['Conducción', 'Convección', 'Radiación', 'Sublimación']],
      ['Energía térmica que llega a la Tierra desde el Sol a través del vacío.', 'Radiación', ['Conducción', 'Convección', 'Radiación', 'Sublimación']],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'De acuerdo con el modelo cinético de partículas, ¿qué sucede con las moléculas de un gas ideal al elevar su temperatura a volumen constante?',
      explanation: 'Mayor temperatura implica mayor energía cinética media y choques más frecuentes e intensos contra las paredes (mayor presión).',
    }, 'Aumentan su energía cinética promedio y chocan con mayor fuerza contra el recipiente.', [
      'Aumentan su tamaño individual hasta llenar los espacios vacíos.',
      'Se detienen gradualmente al incrementarse la presión interna.',
      'Disminuyen su velocidad para conservar constante la presión.',
    ], s),
  ],

  // === 2.3.3.1 Características de los materiales ===
  '2.3.3.1': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada propiedad de la materia según sea Intensiva o Extensiva.' }, [
      ['int', 'Propiedad intensiva'],
      ['ext', 'Propiedad extensiva'],
    ], [
      ['Densidad del cobre ($8.96\\text{ g/cm}^3$)', 'int'],
      ['Masa total de una barra metálica ($2.5\\text{ kg}$)', 'ext'],
      ['Punto de ebullición del etanol ($78.4\\text{ °C}$)', 'int'],
      ['Volumen ocupado por una muestra líquida ($450\\text{ mL}$)', 'ext'],
    ], s),
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada mezcla con el método físico de separación más adecuado.' }, [
      ['Agua salada para recuperar el agua pura', 'Destilación simple', ['Destilación simple', 'Imantación', 'Decantación', 'Tamizado']],
      ['Agua y aceite inmiscibles', 'Decantación', ['Destilación simple', 'Imantación', 'Decantación', 'Tamizado']],
      ['Limadura de hierro mezclada con arena fina', 'Imantación', ['Destilación simple', 'Imantación', 'Decantación', 'Tamizado']],
    ], s),
  ],

  // === 2.3.3.2 Diversidad de propiedades y estructura atómica ===
  '2.3.3.2': [
    (m, s) => mkTipo4({
      ...m,
      question: 'Un átomo neutro tiene número atómico $Z = 17$ y número de masa $A = 35$. ¿Cuántos protones, neutrones y electrones posee?',
      explanation: 'Protones = Z = 17; electrones (neutro) = 17; neutrones = A - Z = 35 - 17 = 18.',
    }, '17 protones, 18 neutrones y 17 electrones.', [
      '17 protones, 35 neutrones y 17 electrones.',
      '18 protones, 17 neutrones y 18 electrones.',
      '35 protones, 17 neutrones y 18 electrones.',
    ], s),
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada compuesto según predomine el enlace iónico o el enlace covalente.' }, [
      ['ion', 'Enlace iónico'],
      ['cov', 'Enlace covalente'],
    ], [
      ['Cloruro de sodio ($NaCl$)', 'ion'],
      ['Dióxido de carbono ($CO_2$)', 'cov'],
      ['Óxido de magnesio ($MgO$)', 'ion'],
      ['Metano ($CH_4$)', 'cov'],
    ], s),
  ],

  // === 2.3.3.3 La reacción química ===
  '2.3.3.3': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada fenómeno en Cambio físico o Cambio químico.' }, [
      ['fis', 'Cambio físico'],
      ['qui', 'Cambio químico'],
    ], [
      ['Fusión de cubos de hielo a temperatura ambiente.', 'fis'],
      ['Oxidación de una reja de hierro expuesta a la humedad.', 'qui'],
      ['Disolución de azúcar en agua tibia.', 'fis'],
      ['Fermentación de jugo de uva para formar etanol y $CO_2$.', 'qui'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'Al balancear la ecuación $a\\,Fe + b\\,O_2 \\rightarrow c\\,Fe_2O_3$ con los menores coeficientes enteros, ¿qué valores toman $(a, b, c)$?',
      explanation: '$4Fe + 3O_2 \\rightarrow 2Fe_2O_3$ conserva 4 átomos de Fe y 6 de O en ambos lados.',
    }, '$(4, 3, 2)$', ['$(2, 3, 1)$', '$(2, 2, 1)$', '$(4, 2, 2)$'], s),
  ],

  // === 2.3.3.4 Ácidos, bases y nuevos materiales ===
  '2.3.3.4': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada disolución acuosa a 25 °C según sea Ácida ($pH < 7$) o Básica ($pH > 7$).' }, [
      ['ac', 'Disolución ácida'],
      ['bas', 'Disolución básica'],
    ], [
      ['Jugo de limón ($pH \\approx 2.3$)', 'ac'],
      ['Disolución de bicarbonato de sodio ($pH \\approx 8.4$)', 'bas'],
      ['Vinagre de cocina ($pH \\approx 3.0$)', 'ac'],
      ['Leche de magnesia ($pH \\approx 10.5$)', 'bas'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué productos se forman en la neutralización completa entre ácido clorhídrico ($HCl$) e hidróxido de sodio ($NaOH$)?',
      explanation: 'Ácido + Base $\\rightarrow$ Sal + Agua: $HCl + NaOH \\rightarrow NaCl + H_2O$.',
    }, 'Cloruro de sodio ($NaCl$) y agua ($H_2O$).', [
      'Hidrógeno gaseoso ($H_2$) y cloro gaseoso ($Cl_2$).',
      'Óxido de sodio ($Na_2O$) y peróxido de hidrógeno ($H_2O_2$).',
      'Sodio metálico ($Na$) y ácido carbónico ($H_2CO_3$).',
    ], s),
  ],

  // === 3.3.1.1 Lenguaje técnico de la física ===
  '3.3.1.1': [
    (m, s) => mkTipo12({ ...m, question: 'Relaciona cada magnitud derivada con su unidad correspondiente en el Sistema Internacional (SI).' }, [
      ['Fuerza', 'newton (N)', ['newton (N)', 'joule (J)', 'pascal (Pa)', 'watt (W)']],
      ['Presión', 'pascal (Pa)', ['newton (N)', 'joule (J)', 'pascal (Pa)', 'watt (W)']],
      ['Potencia', 'watt (W)', ['newton (N)', 'joule (J)', 'pascal (Pa)', 'watt (W)']],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'Dos fuerzas perpendiculares de $6\\text{ N}$ y $8\\text{ N}$ actúan sobre un mismo punto. ¿Cuál es la magnitud de la fuerza resultante?',
      explanation: '$R = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = 10\\text{ N}$.',
    }, '$10\\text{ N}$', ['$14\\text{ N}$', '$7\\text{ N}$', '$48\\text{ N}$'], s),
    (m, s) => mkTipo7({
      ...m,
      calculator: true,
      question: 'Un dron vuela a $72\\text{ km/h}$. Expresa su rapidez en metros por segundo (m/s).',
      explanation: '$72 \\div 3.6 = 20\\text{ m/s}$.',
    }, '20', 20, 0.01, 'm/s'),
  ],

  // === 3.3.1.2 Tipos de movimiento ===
  '3.3.1.2': [
    (m, s) => mkTipo4({
      ...m,
      question: 'En un tiro vertical hacia arriba (sin fricción del aire), ¿qué valores tienen la velocidad y la aceleración del objeto justo en la altura máxima?',
      explanation: 'En la cima la velocidad instantánea es cero, pero la aceleración gravitatoria sigue siendo $g \\approx 9.8\\text{ m/s}^2$ hacia abajo.',
    }, 'Velocidad igual a cero; aceleración igual a $g$ dirigida hacia abajo.', [
      'Tanto la velocidad como la aceleración son iguales a cero.',
      'Velocidad máxima hacia arriba; aceleración igual a cero.',
      'Velocidad igual a cero; aceleración dirigida hacia arriba.',
    ], s),
    (m, s) => mkTipo7({
      ...m,
      calculator: true,
      question: 'Desde un puente se deja caer una piedra ($v_0 = 0$, $g = 10\\text{ m/s}^2$) y tarda $3\\text{ s}$ en tocar el agua. ¿Cuál es la altura del puente en metros?',
      explanation: '$h = \\frac{1}{2}gt^2 = 0.5 \\times 10 \\times 9 = 45\\text{ m}$.',
    }, '45', 45, 0.05, 'm'),
  ],

  // === 3.3.1.3 Movimiento a partir de leyes de Newton ===
  '3.3.1.3': [
    (m, s) => mkTipo4({
      ...m,
      question: 'Un satélite describe una órbita circular con rapidez constante alrededor de la Tierra. ¿Hacia dónde apunta la fuerza neta que actúa sobre él?',
      explanation: 'En movimiento circular uniforme, la fuerza centrípeta (gravedad) apunta siempre hacia el centro de la trayectoria.',
    }, 'Hacia el centro de la Tierra (fuerza centrípeta).', [
      'En dirección tangente al sentido del movimiento.',
      'Hacia afuera de la órbita alejándose del planeta.',
      'La fuerza neta es exactamente cero porque la rapidez no cambia.',
    ], s),
    (m, s) => mkTipo7({
      ...m,
      calculator: true,
      question: '¿Qué fuerza neta (en N) se requiere para acelerar un vehículo de $1200\\text{ kg}$ a razón de $2.5\\text{ m/s}^2$?',
      explanation: '$F = ma = 1200 \\times 2.5 = 3000\\text{ N}$.',
    }, '3000', 3000, 0.1, 'N'),
  ],

  // === 3.3.1.4 Trabajo y energía ===
  '3.3.1.4': [
    (m, s) => mkTipo4({
      ...m,
      question: 'Una persona sostiene una maleta de $15\\text{ kg}$ a altura fija mientras camina $20\\text{ m}$ en línea recta horizontal. ¿Cuánto trabajo mecánico realiza la fuerza vertical que sostiene la maleta?',
      explanation: 'La fuerza vertical es perpendicular ($90^\\circ$) al desplazamiento horizontal: $W = F d \\cos 90^\\circ = 0\\text{ J}$.',
    }, '$0\\text{ J}$ (la fuerza es perpendicular al desplazamiento).', [
      '$300\\text{ J}$',
      '$2940\\text{ J}$',
      '$150\\text{ J}$',
    ], s),
    (m, s) => mkTipo7({
      ...m,
      calculator: true,
      question: 'Un montacargas eleva una carga con una fuerza vertical de $800\\text{ N}$ a una altura de $6\\text{ m}$ en $12\\text{ s}$. ¿Qué potencia mecánica desarrolla en watts (W)?',
      explanation: '$W = 800 \\times 6 = 4800\\text{ J}$; $P = W/t = 4800/12 = 400\\text{ W}$.',
    }, '400', 400, 0.05, 'W'),
  ],

  // === 3.3.2.1 Fluidos e hidráulica ===
  '3.3.2.1': [
    (m, s) => mkTipo4({
      ...m,
      question: 'En una prensa hidráulica, el émbolo menor tiene área $A_1 = 4\\text{ cm}^2$ y el mayor $A_2 = 60\\text{ cm}^2$. Si se aplican $50\\text{ N}$ en el émbolo menor, ¿qué fuerza se obtiene en el mayor?',
      explanation: 'Principio de Pascal: $F_2 = F_1 (A_2/A_1) = 50 \\times (60/4) = 750\\text{ N}$.',
    }, '$750\\text{ N}$', ['$300\\text{ N}$', '$150\\text{ N}$', '$1200\\text{ N}$'], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'Un bloque macizo flota parcialmente sumergido en agua dulce. Según el principio de Arquímedes, ¿a qué es igual la fuerza de empuje?',
      explanation: 'Un cuerpo flotante en equilibrio recibe un empuje igual al peso del fluido desalojado (y equivalente al peso del propio cuerpo).',
    }, 'Al peso del volumen de agua desalojada por la parte sumergida.', [
      'Al peso total de un volumen de agua igual al bloque completo aunque sobresalga.',
      'A la diferencia entre la densidad del bloque y la presión atmosférica.',
      'Al producto del área de la base del bloque por la profundidad del recipiente.',
    ], s),
  ],

  // === 3.3.2.2 Calor y temperatura ===
  '3.3.2.2': [
    (m, s) => mkTipo4({
      ...m,
      question: 'Mientras el agua pura hierve a $100\\text{ °C}$ (a 1 atm) recibiendo calor continuamente de la estufa, ¿qué ocurre con su temperatura y con la energía suministrada?',
      explanation: 'Durante un cambio de fase la temperatura permanece constante; el calor latente rompe interacciones intermoleculares.',
    }, 'La temperatura permanece constante en $100\\text{ °C}$ porque el calor se usa en el cambio de fase.', [
      'La temperatura sube proporcionalmente al tiempo hasta superar los $150\\text{ °C}$.',
      'La energía térmica desaparece al no aumentar la lectura del termómetro.',
      'La presión atmosférica disminuye para mantener constante la masa líquida.',
    ], s),
    (m, s) => mkTipo7({
      ...m,
      calculator: true,
      question: 'Convierte una temperatura de $27\\text{ °C}$ a la escala Kelvin (usa $T_K = T_C + 273$).',
      explanation: '$27 + 273 = 300\\text{ K}$.',
    }, '300', 300, 0.2, 'K'),
  ],

  // === 3.3.2.3 Electricidad ===
  '3.3.2.3': [
    (m, s) => mkTipo5({ ...m, question: 'Clasifica cada característica según corresponda a un circuito resistivo en Serie o en Paralelo.' }, [
      ['ser', 'Circuito en serie'],
      ['par', 'Circuito en paralelo'],
    ], [
      ['La misma intensidad de corriente circula por todas las resistencias.', 'ser'],
      ['Todas las ramas están sometidas a la misma diferencia de potencial (voltaje).', 'par'],
      ['La resistencia equivalente es la suma directa $R_1 + R_2 + \\dots$', 'ser'],
      ['Si se abre una rama, las demás continúan recibiendo corriente.', 'par'],
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: 'Dos resistencias idénticas de $12\\,\\Omega$ se conectan en paralelo a una batería de $12\\text{ V}$. ¿Cuál es la corriente total que entrega la batería?',
      explanation: '$R_{eq} = 12/2 = 6\\,\\Omega$; $I = V/R_{eq} = 12/6 = 2\\text{ A}$.',
    }, '$2\\text{ A}$', ['$0.5\\text{ A}$', '$1\\text{ A}$', '$4\\text{ A}$'], s),
    (m, s) => mkTipo7({
      ...m,
      calculator: true,
      question: 'Una plancha eléctrica opera a $120\\text{ V}$ con una corriente de $8\\text{ A}$. ¿Cuál es su potencia eléctrica en watts (W)?',
      explanation: '$P = V \\cdot I = 120 \\times 8 = 960\\text{ W}$.',
    }, '960', 960, 0.1, 'W'),
  ],

  // === 3.3.2.4 Magnetismo ===
  '3.3.2.4': [
    (m, s) => mkTipo4({
      ...m,
      question: 'Si se parte por la mitad un imán recto de barra con polos norte y sur, ¿qué se obtiene en cada fragmento?',
      explanation: 'No existen monopolos magnéticos aislados: cada fragmento vuelve a formar un dipolo completo (norte y sur).',
    }, 'Dos imanes más pequeños, cada uno con su propio polo norte y polo sur.', [
      'Un fragmento únicamente con polo norte y otro únicamente con polo sur.',
      'Dos trozos de metal que pierden de inmediato cualquier propiedad magnética.',
      'Un imán con dos polos norte y otro con dos polos sur.',
    ], s),
    (m, s) => mkTipo4({
      ...m,
      question: '¿Qué describe fundamentalmente la ley de inducción electromagnética de Faraday?',
      explanation: 'Un cambio en el flujo magnético a través de una espira induce una fuerza electromotriz (voltaje) y corriente eléctrica.',
    }, 'Un flujo magnético variable a través de un circuito induce una corriente eléctrica.', [
      'Un imán inmóvil junto a un cable desconectado produce corriente perpetua.',
      'Las cargas eléctricas en reposo generan campos magnéticos de intensidad infinita.',
      'El campo magnético solo atraviesa materiales ferromagnéticos y nunca el vacío.',
    ], s),
  ],
};

function getSciencesOriginals(topicRef) {
  return SCIENCES_SPECS[topicRef] || [];
}

module.exports = { getSciencesOriginals };
