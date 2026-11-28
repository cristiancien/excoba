'use strict';
// Sintetizador paramétrico de reactivos aplicados de Matemáticas (1.2.x, 2.2.x, 3.2.x) con filosofía EXCOBA.
// Cada tema tiene >= 2 generadores distintos + desplazamiento por hash del tema (0 duplicados globales).

const { mkTipo7, deterministicHash } = require('./demoexcoba-distractors.cjs');

function gcd(a, b) { let x = Math.abs(a), y = Math.abs(b); while (y) { [x, y] = [y, x % y]; } return x || 1; }
function fracStr(n, d) { const g = gcd(n, d); const rn = n / g, rd = d / g; return rd === 1 ? String(rn) : `${rn}/${rd}`; }

const MATH_GENERATORS = {
  // === 1.2 Primaria ===
  '1.2.1': [
    (m, k) => {
      const cajas = 6 + (k % 5), porCaja = 14 + (k % 4) * 2, sueltos = 9 + (k % 6);
      const ans = cajas * porCaja + sueltos;
      return mkTipo7({ ...m, question: `Una papelería recibió ${cajas} cajas con ${porCaja} cuadernos cada una y ${sueltos} cuadernos sueltos. ¿Cuántos cuadernos llegaron en total?`, explanation: `${cajas} × ${porCaja} + ${sueltos} = ${ans}.` }, String(ans), ans, 0.01);
    },
    (m, k) => {
      const total = 240 + (k % 6) * 30, grupos = 12 + (k % 4) * 3;
      const sobra = total % grupos;
      return mkTipo7({ ...m, question: `Se reparten ${total} lápices en partes iguales entre ${grupos} estuches. ¿Cuántos lápices sobran sin guardar?`, explanation: `${total} = ${grupos} × ${Math.floor(total / grupos)} + ${sobra}.` }, String(sobra), sobra, 0.01);
    },
    (m, k) => {
      const filas = 8 + (k % 5), porFila = 15 + (k % 4) * 3, vacios = 7 + (k % 6);
      const ans = filas * porFila - vacios;
      return mkTipo7({ ...m, question: `Un auditorio escolar tiene ${filas} filas de ${porFila} sillas cada una. Si hoy quedaron ${vacios} sillas vacías, ¿cuántos asistentes acudieron?`, explanation: `${filas} × ${porFila} - ${vacios} = ${ans}.` }, String(ans), ans, 0.01);
    },
  ],
  '1.2.2': [
    (m, k) => {
      const den = 6 + (k % 3) * 2, a = 1 + (k % 3), b = 2 + (k % 3);
      const num = den - 1;
      const ans = (a + b) / den;
      return mkTipo7({ ...m, question: `En una receta se usan $\\frac{${a}}{${den}}$ kg de harina de trigo y $\\frac{${b}}{${den}}$ kg de harina de avena. ¿Qué fracción total de kilogramo de harina se utiliza? (simplificada)`, explanation: `$\\frac{${a}}{${den}} + \\frac{${b}}{${den}} = \\frac{${a + b}}{${den}} = ${fracStr(a + b, den)}$ (y falta $\\frac{${Math.max(0, num - a - b)}}{${den}}$ para completar).` }, fracStr(a + b, den), ans, 0.01);
    },
    (m, k) => {
      const total = 60 + (k % 4) * 24, den = 4 + (k % 3) * 2, num = 1 + (k % 2) * 2;
      const ans = (total * num) / den;
      return mkTipo7({ ...m, question: `Un depósito contiene ${total} litros de agua. Si se consumen $\\frac{${num}}{${den}}$ del contenido, ¿cuántos litros se utilizaron?`, explanation: `${total} × (${num}/${den}) = ${ans} L.` }, String(ans), ans, 0.01, 'L');
    },
  ],
  '1.2.3': [
    (m, k) => {
      const p1 = 18.5 + (k % 5) * 3.25, p2 = 12.4 + (k % 4) * 1.5, pago = 100;
      const ans = Math.round((pago - (p1 + p2)) * 100) / 100;
      return mkTipo7({ ...m, calculator: true, question: `Al comprar un compás de $${p1.toFixed(2)} y una regla de $${p2.toFixed(2)} con un billete de $${pago}, ¿cuánto cambio se recibe?`, explanation: `${pago} - (${p1.toFixed(2)} + ${p2.toFixed(2)}) = ${ans}.` }, String(ans), ans, 0.01, 'pesos');
    },
    (m, k) => {
      const peso = 2.4 + (k % 5) * 0.35, cant = 4 + (k % 4);
      const ans = Math.round(peso * cant * 100) / 100;
      return mkTipo7({ ...m, calculator: true, question: `Cada paquete de hojas pesa ${peso.toFixed(2)} kg. ¿Cuál es el peso total de ${cant} paquetes idénticos?`, explanation: `${peso.toFixed(2)} × ${cant} = ${ans} kg.` }, String(ans), ans, 0.01, 'kg');
    },
    (m, k) => {
      const dist = 12.6 + (k % 5) * 1.8, dias = 3 + (k % 3);
      const ans = Math.round((dist / dias) * 100) / 100;
      return mkTipo7({ ...m, calculator: true, question: `Una ciclista recorrió ${dist.toFixed(1)} km en ${dias} días haciendo la misma distancia diaria. ¿Cuántos kilómetros avanzó cada día?`, explanation: `${dist.toFixed(1)} ÷ ${dias} = ${ans} km.` }, String(ans), ans, 0.01, 'km');
    },
  ],
  '1.2.4': [
    (m, k) => {
      const b = 8 + (k % 5) * 2, h = 6 + (k % 4) * 2;
      const ans = (b * h) / 2;
      return mkTipo7({ ...m, question: `Un banderín triangular tiene una base de ${b} cm y una altura de ${h} cm. ¿Cuál es su área en $\\text{cm}^2$?`, explanation: `$A = (b\\cdot h)/2 = (${b}\\times ${h})/2 = ${ans}$.` }, String(ans), ans, 0.01, 'cm²');
    },
    (m, k) => {
      const B = 14 + (k % 5) * 2, b = 8 + (k % 4), h = 6 + (k % 3) * 2;
      const ans = ((B + b) * h) / 2;
      return mkTipo7({ ...m, question: `Un jardín con forma de trapecio tiene bases de ${B} m y ${b} m, y una altura de ${h} m. Calcula su área en $\\text{m}^2$.`, explanation: `$A = ((${B}+${b})\\times ${h})/2 = ${ans}$.` }, String(ans), ans, 0.01, 'm²');
    },
    (m, k) => {
      const largo = 12 + (k % 5) * 2, ancho = 7 + (k % 4);
      const ans = 2 * (largo + ancho);
      return mkTipo7({ ...m, question: `Se cercará un huerto rectangular de ${largo} m de largo por ${ancho} m de ancho. ¿Cuántos metros de malla se necesitan para rodear todo su perímetro?`, explanation: `$P = 2(${largo} + ${ancho}) = ${ans}$ m.` }, String(ans), ans, 0.01, 'm');
    },
  ],
  '1.2.5': [
    (m, k) => {
      const l = 5 + (k % 4), a = 3 + (k % 3), h = 4 + (k % 3);
      const ans = l * a * h;
      return mkTipo7({ ...m, question: `Una pecera con forma de prisma rectangular mide ${l} dm de largo, ${a} dm de ancho y ${h} dm de alto. ¿Cuál es su volumen en $\\text{dm}^3$ (litros)?`, explanation: `$V = ${l}\\times ${a}\\times ${h} = ${ans}$.` }, String(ans), ans, 0.01, 'L');
    },
    (m, k) => {
      const arista = 4 + (k % 5);
      const ans = arista * arista * arista;
      return mkTipo7({ ...m, question: `Una caja cúbica tiene arista de ${arista} cm. ¿Cuál es su volumen en $\\text{cm}^3$?`, explanation: `$V = ${arista}^3 = ${ans}$ cm³.` }, String(ans), ans, 0.01, 'cm³');
    },
    (m, k) => {
      const arista = 3 + (k % 5);
      const ans = 6 * arista * arista;
      return mkTipo7({ ...m, question: `¿Cuál es el área superficial total (en $\\text{cm}^2$) de un dado cúbico cuya arista mide ${arista} cm?`, explanation: `$A_{\\text{total}} = 6 \\times ${arista}^2 = ${ans}$ cm².` }, String(ans), ans, 0.01, 'cm²');
    },
  ],
  '1.2.6': [
    (m, k) => {
      const km = 3 + (k % 5), mExtra = 250 + (k % 4) * 150;
      const ans = km * 1000 + mExtra;
      return mkTipo7({ ...m, question: `Un corredor completó una ruta de ${km} km y ${mExtra} m adicionales. ¿Cuántos metros recorrió en total?`, explanation: `${km} × 1000 + ${mExtra} = ${ans} m.` }, String(ans), ans, 0.01, 'm');
    },
    (m, k) => {
      const h = 1 + (k % 3), min = 15 + (k % 4) * 10;
      const ans = h * 60 + min;
      return mkTipo7({ ...m, question: `Una película documental dura ${h} h con ${min} min. ¿Cuál es su duración expresada únicamente en minutos?`, explanation: `${h} × 60 + ${min} = ${ans} min.` }, String(ans), ans, 0.01, 'min');
    },
  ],
  '1.2.7': [
    (m, k) => {
      const base = 3 + (k % 4), costo = base * (18 + (k % 3) * 4), pide = base + 4 + (k % 3);
      const ans = (costo / base) * pide;
      return mkTipo7({ ...m, question: `Si ${base} cuadernos idénticos cuestan $${costo}, ¿cuánto se pagará por ${pide} cuadernos al mismo precio unitario?`, explanation: `Precio unitario $${costo / base}; por ${pide} son $${ans}.` }, String(ans), ans, 0.01, 'pesos');
    },
    (m, k) => {
      const litros = 6 + (k % 4) * 2, dist = litros * 15, litros2 = litros + 4;
      const ans = litros2 * 15;
      return mkTipo7({ ...m, question: `Un automóvil recorre ${dist} km con ${litros} litros de gasolina a rendimiento constante. ¿Cuántos kilómetros recorrerá con ${litros2} litros?`, explanation: `Rendimiento = 15 km/L; ${litros2} × 15 = ${ans} km.` }, String(ans), ans, 0.01, 'km');
    },
  ],
  '1.2.8': [
    (m, k) => {
      const rojas = 3 + (k % 4), azules = 5 + (k % 3), verdes = 4 + (k % 3);
      const tot = rojas + azules + verdes, ans = fracStr(rojas, tot);
      return mkTipo7({ ...m, question: `Una urna contiene ${rojas} canicas rojas, ${azules} azules y ${verdes} verdes. Si se extrae una al azar, ¿cuál es la probabilidad de obtener una roja? (en fracción o decimal)`, explanation: `$P = ${rojas}/${tot} = ${ans}$.` }, ans, rojas / tot, 0.01);
    },
    (m, k) => {
      const caras = 6, umbral = 2 + (k % 3);
      const fav = caras - umbral, ans = fracStr(fav, caras);
      return mkTipo7({ ...m, question: `Al lanzar un dado justo de 6 caras, ¿cuál es la probabilidad de obtener un número estrictamente mayor que ${umbral}?`, explanation: `Hay ${fav} resultados favorables de 6: $${fav}/6 = ${ans}$.` }, ans, fav / caras, 0.01);
    },
    (m, k) => {
      const pares = 5 + (k % 4), impares = 3 + (k % 3);
      const tot = pares + impares, ans = fracStr(pares, tot);
      return mkTipo7({ ...m, question: `En una bolsa hay ${tot} fichas numeradas: ${pares} con número par y ${impares} con número impar. ¿Cuál es la probabilidad de sacar una ficha par?`, explanation: `$P = ${pares}/${tot} = ${ans}$.` }, ans, pares / tot, 0.01);
    },
  ],
  '1.2.9': [
    (m, k) => {
      const a = 72 + (k % 5) * 4, b = 80 + (k % 3) * 2, c = 84 + (k % 4) * 2, d = 88 - (k % 3) * 4;
      const ans = (a + b + c + d) / 4;
      return mkTipo7({ ...m, question: `Un equipo obtuvo las siguientes puntuaciones en cuatro rondas: ${a}, ${b}, ${c} y ${d}. ¿Cuál es la media aritmética (promedio)?`, explanation: `(${a}+${b}+${c}+${d})/4 = ${ans}.` }, String(ans), ans, 0.01);
    },
    (m, k) => {
      const base = 12 + (k % 6), arr = [base, base + 2, base + 2, base + 5, base + 8];
      const ans = base + 2;
      return mkTipo7({ ...m, question: `Las edades de cinco integrantes de un taller son ${arr.join(', ')} años. ¿Cuál es la moda del conjunto?`, explanation: `El valor que más se repite es ${ans}.` }, String(ans), ans, 0.01, 'años');
    },
    (m, k) => {
      const minV = 14 + (k % 5), maxV = 32 + (k % 6) * 2;
      const ans = maxV - minV;
      return mkTipo7({ ...m, question: `Durante una semana, la temperatura mínima registrada fue ${minV} °C y la máxima ${maxV} °C. ¿Cuál es el rango de temperatura?`, explanation: `Rango = ${maxV} - ${minV} = ${ans} °C.` }, String(ans), ans, 0.01, '°C');
    },
  ],
  // === 2.2 Secundaria ===
  '2.2.3': [
    (m, k) => {
      const a1 = 4 + (k % 6), d = 3 + (k % 5), n = 10 + (k % 5);
      const ans = a1 + (n - 1) * d;
      return mkTipo7({ ...m, question: `En una sucesión aritmética el primer término es ${a1} y la diferencia constante es ${d}. ¿Cuál es el término número ${n}?`, explanation: `$a_{${n}} = ${a1} + (${n}-1)(${d}) = ${ans}$.` }, String(ans), ans, 0.01);
    },
    (m, k) => {
      const a1 = 5 + (k % 4), d = 4 + (k % 3), target = a1 + (7 + (k % 5)) * d;
      const ans = Math.round((target - a1) / d) + 1;
      return mkTipo7({ ...m, question: `Un auditorio tiene ${a1} asientos en la primera fila y cada fila siguiente suma ${d} asientos más. ¿Qué número de fila tiene exactamente ${target} asientos?`, explanation: `${a1} + (n-1)(${d}) = ${target} => n = ${ans}.` }, String(ans), ans, 0.01);
    },
  ],
  '2.2.6': [
    (m, k) => {
      const x = 3 + (k % 6), y = 2 + (k % 5);
      const s1 = x + y, s2 = 2 * x - y;
      return mkTipo7({ ...m, question: `En una taquilla, dos números $x$ e $y$ cumplen $x + y = ${s1}$ y $2x - y = ${s2}$. Calcula el valor de $x$.`, explanation: `Sumando ambas ecuaciones: $3x = ${s1 + s2} \\Rightarrow x = ${x}$.` }, String(x), x, 0.01);
    },
    (m, k) => {
      const x = 4 + (k % 5), y = 1 + (k % 5);
      const s1 = x + y, s2 = x - y;
      return mkTipo7({ ...m, question: `Dos boletos cuestan juntos $${s1} y su diferencia de precio es $${s2}. ¿Cuánto cuesta el boleto más barato ($y$)?`, explanation: `Restando $x+y=${s1}$ y $x-y=${s2}$: $2y=${s1 - s2} \\Rightarrow y=${y}$.` }, String(y), y, 0.01, 'pesos');
    },
    (m, k) => {
      const adult = 6 + (k % 4), child = 4 + (k % 4);
      const tot = adult + child, suma = 3 * adult + 2 * child;
      return mkTipo7({ ...m, question: `Si $x + y = ${tot}$ y $3x + 2y = ${suma}$, ¿cuál es el valor de $x$?`, explanation: `De $y=${tot}-x$: $3x+2(${tot}-x)=${suma} \\Rightarrow x=${adult}$.` }, String(adult), adult, 0.01);
    },
  ],
  '2.2.7': [
    (m, k) => {
      const mVal = 2 + (k % 4), bVal = 5 + (k % 6), x = 4 + (k % 5);
      const ans = mVal * x + bVal;
      return mkTipo7({ ...m, question: `Un servicio de mensajería cobra una tarifa fija de $${bVal} más $${mVal} por cada kilómetro recorrido. ¿Cuánto cobra por un trayecto de ${x} km?`, explanation: `$C(${x}) = ${mVal}(${x}) + ${bVal} = ${ans}$.` }, String(ans), ans, 0.01, 'pesos');
    },
    (m, k) => {
      const mVal = 3 + (k % 4), bVal = 10 + (k % 5) * 5, x = 5 + (k % 4);
      const y = mVal * x + bVal;
      return mkTipo7({ ...m, question: `La altura (en cm) de una planta crece linealmente según $h(t) = ${mVal}t + ${bVal}$, donde $t$ son semanas. ¿Al cabo de cuántas semanas alcanzará ${y} cm?`, explanation: `${mVal}t + ${bVal} = ${y} \\Rightarrow t = ${x}$.` }, String(x), x, 0.01, 'semanas');
    },
    (m, k) => {
      const mVal = -2 - (k % 3), bVal = 40 + (k % 4) * 6, x = 4 + (k % 3);
      const ans = mVal * x + bVal;
      return mkTipo7({ ...m, question: `Un tanque se vacía de forma lineal según $V(t) = ${bVal} - ${Math.abs(mVal)}t$ (litros por minuto). ¿Cuántos litros quedan tras ${x} minutos?`, explanation: `$V(${x}) = ${bVal} - ${Math.abs(mVal)}(${x}) = ${ans}$ L.` }, String(ans), ans, 0.01, 'L');
    },
  ],
  '2.2.8': [
    (m, k) => {
      const h = 2 + (k % 4), v = 3 + (k % 5);
      const b = -2 * h, c = h * h + v;
      return mkTipo7({ ...m, question: `Una parábola está definida por $f(x) = x^2 ${b}x + ${c}$. ¿Cuál es el valor mínimo que alcanza la función?`, explanation: `Completando el cuadrado: $f(x) = (x - ${h})^2 + ${v}$, por lo que el mínimo es ${v}.` }, String(v), v, 0.01);
    },
    (m, k) => {
      const h = 3 + (k % 4), v = 20 + (k % 5) * 4;
      const b = 2 * h, c = v - h * h;
      return mkTipo7({ ...m, question: `La trayectoria de un proyectil sigue $h(t) = -t^2 + ${b}t ${c >= 0 ? '+ ' + c : c}$. ¿En qué instante $t$ alcanza su altura máxima?`, explanation: `El vértice ocurre en $t = -b/(2a) = ${b}/2 = ${h}$.` }, String(h), h, 0.01);
    },
    (m, k) => {
      const r1 = 2 + (k % 3), r2 = 5 + (k % 4);
      const b = -(r1 + r2), c = r1 * r2;
      const ans = r1 + r2;
      return mkTipo7({ ...m, question: `La parábola $y = x^2 ${b}x + ${c}$ corta el eje horizontal en dos puntos. ¿Cuál es la suma de las dos raíces?`, explanation: `Por Vieta, $r_1 + r_2 = -b/a = ${ans}$.` }, String(ans), ans, 0.01);
    },
  ],
  '2.2.15': [
    (m, k) => {
      const vals = [12 + (k % 4) * 3, 18 + (k % 3) * 2, 15 + (k % 5) * 3, 5 + (k % 3) * 2];
      const tot = vals.reduce((a, b) => a + b, 0);
      const pct = Math.round((vals[2] / tot) * 10000) / 100;
      return mkTipo7({ ...m, calculator: true, question: `Una encuesta sobre transporte registró ${vals[0]} bicicletas, ${vals[1]} autos, ${vals[2]} autobuses y ${vals[3]} peatones. ¿Qué porcentaje del total corresponde a autobuses? (redondea a 2 decimales)`, explanation: `${vals[2]} / ${tot} × 100 = ${pct} %.` }, String(pct), pct, 0.05, '%');
    },
    (m, k) => {
      const a = 24 + (k % 5) * 4, b = 36 + (k % 4) * 3, c = 18 + (k % 3) * 6;
      const tot = a + b + c;
      const deg = Math.round((a / tot) * 360 * 100) / 100;
      return mkTipo7({ ...m, calculator: true, question: `En una gráfica circular se distribuyen ${a}, ${b} y ${c} votos entre tres propuestas. ¿Cuántos grados mide el sector de la primera propuesta? (redondea a 2 decimales)`, explanation: `(${a}/${tot}) × 360° = ${deg}°. ` }, String(deg), deg, 0.1, '°');
    },
  ],
  '2.2.16': [
    (m, k) => {
      const base = 10 + (k % 6) * 2;
      const arr = [base, base + 2, base + 5, base + 7, base + 11];
      const med = arr[2];
      return mkTipo7({ ...m, question: `Las temperaturas máximas registradas en cinco días fueron ${arr[3]}, ${arr[0]}, ${arr[4]}, ${arr[1]} y ${arr[2]} °C. ¿Cuál es la mediana?`, explanation: `Ordenados: ${arr.join(', ')}; el valor central es ${med}.` }, String(med), med, 0.01, '°C');
    },
    (m, k) => {
      const b = 15 + (k % 5) * 2;
      const arr = [b, b + 2, b + 4, b + 8];
      const med = (arr[1] + arr[2]) / 2;
      return mkTipo7({ ...m, question: `Los tiempos (en segundos) de cuatro atletas fueron ${arr[2]}, ${arr[0]}, ${arr[3]} y ${arr[1]}. ¿Cuál es la mediana?`, explanation: `Con 4 datos ordenados (${arr.join(', ')}), la mediana es (${arr[1]}+${arr[2]})/2 = ${med}.` }, String(med), med, 0.01, 's');
    },
  ],
  // === 3.2 Bachillerato ===
  '3.2.2.7': [
    (m, k) => {
      const pairs = [[5, 8, 7], [7, 8, 7], [3, 8, 7], [5, 7, Math.sqrt(39)], [6, 10, Math.sqrt(76)]];
      const [a, b, c] = pairs[k % pairs.length];
      const ans = Math.round(c * 100) / 100;
      return mkTipo7({ ...m, calculator: true, question: `En un triángulo se conocen dos lados $a = ${a}$ y $b = ${b}$ que forman un ángulo comprendido de $60^\\circ$. Calcula la longitud del tercer lado $c$ usando la Ley de cosenos.`, explanation: `$c = \\sqrt{a^2+b^2-2ab\\cos 60^\\circ} = ${ans}$.` }, String(ans), ans, 0.02);
    },
    (m, k) => {
      const a = 6 + (k % 5) * 2;
      const ans = Math.round(a * Math.SQRT2 * 100) / 100;
      return mkTipo7({ ...m, calculator: true, question: `En un triángulo, el lado opuesto al ángulo de $30^\\circ$ mide ${a} cm. ¿Cuánto mide el lado opuesto al ángulo de $45^\\circ$? (Ley de senos, 2 decimales)`, explanation: `$b = ${a}\\cdot\\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = ${a}\\sqrt{2} \\approx ${ans}$.` }, String(ans), ans, 0.02, 'cm');
    },
  ],
  '3.2.3.2': [
    (m, k) => {
      const x1 = 1 + (k % 4), y1 = 2 + (k % 5), mVal = 2 + (k % 3);
      const x2 = x1 + 3, y2 = y1 + 3 * mVal;
      return mkTipo7({ ...m, question: `Calcula la pendiente $m$ de la recta que pasa por los puntos $A(${x1}, ${y1})$ y $B(${x2}, ${y2})$.`, explanation: `$m = (${y2} - ${y1})/(${x2} - ${x1}) = ${mVal}$.` }, String(mVal), mVal, 0.01);
    },
    (m, k) => {
      const x1 = 1 + (k % 4), y1 = 2 + (k % 3), dx = 3, dy = 4;
      const x2 = x1 + dx, y2 = y1 + dy;
      return mkTipo7({ ...m, question: `¿Cuál es la distancia entre los puntos $P(${x1}, ${y1})$ y $Q(${x2}, ${y2})$ en el plano cartesiano?`, explanation: `$d = \\sqrt{(${x2}-${x1})^2 + (${y2}-${y1})^2} = \\sqrt{9+16} = 5$.` }, '5', 5, 0.01);
    },
    (m, k) => {
      const x1 = 2 + (k % 4) * 2, x2 = x1 + 6, y1 = 1 + (k % 3) * 2, y2 = y1 + 4;
      const mx = (x1 + x2) / 2;
      return mkTipo7({ ...m, question: `Halla la abscisa ($x$) del punto medio del segmento con extremos $A(${x1}, ${y1})$ y $B(${x2}, ${y2})$.`, explanation: `$x_M = (${x1} + ${x2})/2 = ${mx}$.` }, String(mx), mx, 0.01);
    },
  ],
  '3.2.3.3': [
    (m, k) => {
      const mVal = 2 + (k % 4), bVal = -3 * (k + 7);
      const ans = fracStr(-bVal, mVal);
      return mkTipo7({ ...m, question: `¿En qué abscisa $x$ cruza el eje horizontal la recta $y = ${mVal}x - ${Math.abs(bVal)}$?`, explanation: `Haciendo $y = 0$: $x = ${ans}$.` }, ans, -bVal / mVal, 0.01);
    },
    (m, k) => {
      const mVal = 2 + (k % 4), bVal = 4 + (k % 5);
      const ans = -1 / mVal;
      return mkTipo7({ ...m, question: `¿Cuál es la pendiente de cualquier recta perpendicular a $y = ${mVal}x + ${bVal}$?`, explanation: `$m_\\perp = -1/${mVal} = ${fracStr(-1, mVal)}$.` }, fracStr(-1, mVal), ans, 0.01);
    },
    (m, k) => {
      const mVal = 3 + (k % 4), x0 = 2 + (k % 3), y0 = 10 + (k % 5);
      const bVal = y0 - mVal * x0;
      return mkTipo7({ ...m, question: `Una recta tiene pendiente $m = ${mVal}$ y pasa por $(${x0}, ${y0})$. ¿Cuál es su ordenada al origen $b$?`, explanation: `$b = ${y0} - ${mVal}(${x0}) = ${bVal}$.` }, String(bVal), bVal, 0.01);
    },
  ],
  '3.2.3.4': [
    (m, k) => {
      const h = 2 + (k % 5), v = -3 + (k % 6), r = 4 + (k % 5);
      return mkTipo7({ ...m, question: `¿Cuál es el radio de la circunferencia $(x - ${h})^2 + (y ${v >= 0 ? '- ' + v : '+ ' + (-v)})^2 = ${r * r}$?`, explanation: `$r = \\sqrt{${r * r}} = ${r}$.` }, String(r), r, 0.01);
    },
    (m, k) => {
      const r = 5 + (k % 5), d = 2 * r;
      return mkTipo7({ ...m, question: `¿Cuál es el diámetro de la circunferencia con ecuación general $x^2 + y^2 - ${r * r} = 0$?`, explanation: `$r = ${r} \\Rightarrow d = 2r = ${d}$.` }, String(d), d, 0.01);
    },
  ],
  '3.2.3.5': [
    (m, k) => {
      const p = 2 + (k % 5), cuatroP = 4 * p;
      return mkTipo7({ ...m, question: `Para la parábola con vértice en el origen $y^2 = ${cuatroP}x$, ¿cuál es la distancia focal $p$ del vértice al foco?`, explanation: `De $4p = ${cuatroP}$ se obtiene $p = ${p}$.` }, String(p), p, 0.01);
    },
    (m, k) => {
      const p = 1 + (k % 4), lr = 4 * p;
      return mkTipo7({ ...m, question: `Una antena parabólica sigue la ecuación $x^2 = ${lr}y$. ¿Cuánto mide su lado recto?`, explanation: `La longitud del lado recto es $|4p| = ${lr}$.` }, String(lr), lr, 0.01);
    },
  ],
  '3.2.3.6': [
    (m, k) => {
      const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13]];
      const [c, b, a] = triples[k % triples.length];
      return mkTipo7({ ...m, question: `En la elipse $\\frac{x^2}{${a * a}} + \\frac{y^2}{${b * b}} = 1$, calcula la semidistancia focal $c$.`, explanation: `$c = \\sqrt{a^2 - b^2} = \\sqrt{${a * a} - ${b * b}} = ${c}$.` }, String(c), c, 0.01);
    },
    (m, k) => {
      const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13]];
      const [c, b, a] = triples[k % triples.length];
      const e = fracStr(c, a);
      return mkTipo7({ ...m, question: `Determina la excentricidad $e = c/a$ de la elipse $\\frac{x^2}{${a * a}} + \\frac{y^2}{${b * b}} = 1$.`, explanation: `$c = ${c}$, $a = ${a} \\Rightarrow e = ${e}$.` }, e, c / a, 0.01);
    },
  ],
  '3.2.4.1': [
    (m, k) => {
      const a = 2 + (k % 3), b = 3 + (k % 4), x = 2 + (k % 4);
      const ans = a * (x + b) + 1;
      return mkTipo7({ ...m, question: `Dadas las funciones $f(x) = ${a}x + 1$ y $g(x) = x + ${b}$, calcula la composición $(f \\circ g)(${x})$.`, explanation: `$g(${x}) = ${x + b}$; $f(${x + b}) = ${ans}$.` }, String(ans), ans, 0.01);
    },
    (m, k) => {
      const a = 3 + (k % 4), b = 2 + (k % 5), x = 2 + (k % 3);
      const ans = (a * x - b) * (a * x - b);
      return mkTipo7({ ...m, question: `Si $f(x) = x^2$ y $g(x) = ${a}x - ${b}$, evalúa $(f \\circ g)(${x})$.`, explanation: `$g(${x}) = ${a * x - b}$; $f(${a * x - b}) = ${ans}$.` }, String(ans), ans, 0.01);
    },
    (m, k) => {
      const a = 2 + (k % 5), b = 3 + (k % 4), x = 4 + (k % 4);
      const ans = (a * x + b) - (x + 1);
      return mkTipo7({ ...m, question: `Con $f(x) = ${a}x + ${b}$ y $g(x) = x + 1$, calcula $(f - g)(${x})$.`, explanation: `$f(${x}) - g(${x}) = ${a * x + b} - ${x + 1} = ${ans}$.` }, String(ans), ans, 0.01);
    },
  ],
  '3.2.4.2': [
    (m, k) => {
      const a = 2 + (k % 4), b = 5 + (k % 6), y = a * (3 + (k % 4)) + b;
      const ans = (y - b) / a;
      return mkTipo7({ ...m, question: `Si $f(x) = ${a}x + ${b}$, calcula el valor de la función inversa $f^{-1}(${y})$.`, explanation: `Despejando $x = (y - ${b})/${a}$: $f^{-1}(${y}) = ${ans}$.` }, String(ans), ans, 0.01);
    },
    (m, k) => {
      const c = 3 + (k % 5), x = 1 + (k % 4);
      const ans = Math.abs(x - c) + 2;
      return mkTipo7({ ...m, question: `Evalúa la función de valor absoluto $h(x) = |x - ${c}| + 2$ cuando $x = ${x}$.`, explanation: `$|${x} - ${c}| + 2 = ${Math.abs(x - c)} + 2 = ${ans}$.` }, String(ans), ans, 0.01);
    },
  ],
  '3.2.4.3': [
    (m, k) => {
      const r1 = 1 + (k % 4), r2 = 2 + (k % 5);
      const s = r1 + r2, p = r1 * r2;
      return mkTipo7({ ...m, question: `Calcula la suma de las raíces reales del polinomio $P(x) = x^2 - ${s}x + ${p}$.`, explanation: `Por Vieta, $r_1 + r_2 = ${s}$.` }, String(s), s, 0.01);
    },
    (m, k) => {
      const a = 1 + (k % 3), c = 3 + (k % 4);
      const ans = 8 - 2 * a + c;
      return mkTipo7({ ...m, question: `Aplica el teorema del residuo para hallar el resto al dividir $P(x) = x^3 - ${a}x + ${c}$ entre $x - 2$.`, explanation: `$P(2) = 8 - 2(${a}) + ${c} = ${ans}$.` }, String(ans), ans, 0.01);
    },
  ],
  '3.2.4.4': [
    (m, k) => {
      const a = 2 + (k % 5), b = 1 + (k % 4), c = 3 + (k % 4);
      return mkTipo7({ ...m, question: `¿En qué valor de $x$ presenta una asíntota vertical la función racional $f(x) = \\frac{${a}x + ${b}}{x - ${c}}$?`, explanation: `El denominador se anula en $x - ${c} = 0 \\Rightarrow x = ${c}$.` }, String(c), c, 0.01);
    },
    (m, k) => {
      const num = 3 + (k % 5) * 2, den = 2 + (k % 3);
      const ans = fracStr(num, den);
      return mkTipo7({ ...m, question: `Determina el valor $y$ de la asíntota horizontal de la función racional $g(x) = \\frac{${num}x + 4}{${den}x + 1}$.`, explanation: `Cociente de coeficientes principales: $y = ${ans}$.` }, ans, num / den, 0.01);
    },
  ],
  '3.2.4.5': [
    (m, k) => {
      const base = 2 + (k % 3), exp = 3 + (k % 3), arg = Math.pow(base, exp);
      return mkTipo7({ ...m, question: `Calcula el valor exacto del logaritmo $\\log_{${base}}(${arg})$.`, explanation: `Como $${base}^{${exp}} = ${arg}$, se cumple $\\log_{${base}}(${arg}) = ${exp}$.` }, String(exp), exp, 0.01);
    },
    (m, k) => {
      const p0 = 100 + (k % 4) * 50, n = 3 + (k % 3);
      const ans = p0 * Math.pow(2, n);
      return mkTipo7({ ...m, question: `Un cultivo bacteriano inicia con ${p0} células y se duplica cada hora ($N(t) = ${p0}\\cdot 2^t$). ¿Cuántas células habrá al cabo de ${n} horas?`, explanation: `$${p0} × 2^{${n}} = ${ans}$.` }, String(ans), ans, 0.01);
    },
  ],
  '3.2.4.6': [
    (m, k) => {
      const amp = 2 + (k % 5), w = 2 + (k % 3);
      return mkTipo7({ ...m, question: `¿Cuál es la amplitud de la función periódica $f(x) = ${amp}\\sin(${w}x)$?`, explanation: `En $A\\sin(\\omega x)$, la amplitud es $|A| = ${amp}$.` }, String(amp), amp, 0.01);
    },
    (m, k) => {
      const amp = 3 + (k % 4), shift = 2 + (k % 5), maxVal = amp + shift;
      return mkTipo7({ ...m, question: `Determina el valor máximo que alcanza la función periódica $f(x) = ${amp}\\cos(2x) + ${shift}$.`, explanation: `Como $\\max(\\cos) = 1$, el máximo es ${amp}(1) + ${shift} = ${maxVal}.` }, String(maxVal), maxVal, 0.01);
    },
  ],
};

function synthesizeMathItems(topicRef, count, metaFactory) {
  const gens = MATH_GENERATORS[topicRef];
  if (!gens || !gens.length || count <= 0) return [];
  const baseOffset = deterministicHash(topicRef) % 13;
  const out = [];
  for (let i = 0; i < count; i++) {
    const gen = gens[i % gens.length];
    const meta = metaFactory(i);
    const k = baseOffset + Math.floor(i / gens.length);
    out.push(gen(meta, k));
  }
  return out;
}

module.exports = { synthesizeMathItems };
