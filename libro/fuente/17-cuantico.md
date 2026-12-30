# Lo cuántico

> Qué cambia si las posibilidades se pueden cancelar.

Una pared con dos ranuras finas, y atrás una pantalla. Tirás electrones **de a uno**. Cada uno deja un solo puntito en la pantalla, en un solo lugar. Ninguno llega partido. No es un experimento imaginario: en 2013 se hizo con dos ranuras que se podían tapar por separado.

Dejás abierta una ranura y ves dónde caen. Después abrís la segunda, así que ahora hay más maneras de llegar. ¿Puede haber un lugar donde lleguen **menos** que antes?

Con pelotas, jamás. Más caminos, más llegadas. Este capítulo usa lo visto en [Ondas](11-ondas.html).

## Apostá antes de tocar

1. Con una sola ranura, ¿llegan electrones a la franja marcada? ¿Y con las dos?
2. Si ponés un detector que avisa por cuál ranura pasó cada uno, ¿cambia el dibujo?

@juego
@lienzo pantalla|270|Puntos que dejan los electrones uno por uno en una pantalla
@lectura leePantalla
@opcion ran1|Ranura izquierda abierta|si
@opcion ran2|Ranura derecha abierta
@opcion espia|Detector que registra por dónde pasa
@fin

? 1. ¿Llegan a la franja?
Con una ranura, sí. Con las dos, casi ninguno. Abriste otro camino y dejaron de llegar.

? 2. ¿Cambia con el detector?
Cambia por completo. Las franjas desaparecen y queda la suma aburrida, la que harían las pelotas. No hace falta que alguien lea el dato: alcanza con que haya quedado registrado en algún lado.

## Sumar flechas en lugar de números

Para lo que conocemos, las posibilidades se suman. Si hay un 10 % de que llegues por una calle y un 10 % de que llegues por otra, hay un 20 % de que llegues. Una posibilidad nunca le resta a otra.

En lo cuántico, cada manera de llegar no trae un porcentaje. Trae una **flecha**. La flecha gira a medida que el camino se alarga. Para saber la chance de llegar a un lugar, primero se ponen las flechas una a continuación de la otra, y recién al final se mira qué tan larga quedó la suma. La chance es ese largo multiplicado por sí mismo.

Mové el lugar de llegada y mirá las dos flechas:

@juego
@lienzo flechas|230|Dos flechas, una por ranura, y su suma
@lectura leeFlechas
@rango lugar|Lugar de la pantalla|-1|1|0.01|0
@fin

Si apuntan para el mismo lado, la suma es el doble de larga, y la chance no es el doble sino **cuatro** veces la de una sola. Si apuntan al revés, dan cero. En esos lugares hay dos maneras de llegar y no se llega nunca.

Toda la rareza está ahí. Las posibilidades tienen dirección y se pueden tapar entre sí *antes* de convertirse en probabilidades.

## Todos los caminos

¿Por qué detenerse en dos ranuras? Imaginá una pared con cien. O tantas que ya no quede pared. Para ir de un lugar a otro, cada camino posible aporta su flecha, también los que hacen un rodeo absurdo.

En el dibujo, cada camino pasa por un punto distinto del medio. Abajo están sus flechas, puestas una tras otra. La flecha larga es la suma.

1. ¿Qué caminos hacen casi toda la suma?
2. Dejá pasar solo los de un costado. ¿Llega algo? ¿Y si además **tapás** una parte de esos?

@juego
@lienzo caminos|300|Muchos caminos entre dos puntos, con la flecha de cada uno y la suma de todas
@lectura leeCaminos
@rango centro17|Centro de la abertura|-0.7|0.7|0.05|0
@rango abre17|Ancho de la abertura|0.1|2|0.1|2
@opcion rejilla|Tapar los que restan
@fin

? 1. ¿Cuáles hacen la suma?
Los del medio, cercanos al derecho. Ahí los caminos vecinos miden casi lo mismo, y las flechas apuntan parecido. Lejos del medio, cada camino es bastante más largo que el anterior, las flechas giran sin parar y se enroscan. El enrosque no avanza.

? 2. ¿Y por un costado?
Casi nada: las flechas dan vueltas y vuelven. Pero si tapás justo las que apuntan en contra, las que quedan suman, y aparece luz en un lugar donde no había. **Sacaste caminos y llegó más.** Es lo que hacen las rayitas de un CD, y por eso ves colores.

Con los electrones pasa lo mismo que en [La luz](13-luz.html): van todos los caminos, y el derecho es el que sobrevive a la suma. Una pelota de tenis también, solo que sus flechas giran tan rápido que fuera del camino de siempre no queda nada.

## No es que no sepamos

Cuando tapás una moneda con la mano, ya salió cara o ceca. Tu 50 % es ignorancia. Uno querría pensar que el electrón es igual: pasó por una ranura, solo que no sabemos cuál.

Pero si cada uno hubiera pasado por una sola, la que estuviera abierta al lado no podría importarle, y las franjas no aparecerían. La imagen de "pasó por una y no sabemos cuál" da la predicción equivocada. Decir "pasó por las dos" tampoco es cómodo, porque nunca se encuentra medio electrón. Las palabras se hicieron para pelotas, y acá no alcanzan. **La receta de las flechas sí alcanza**, y acierta con una precisión enorme.

## Por qué no lo vemos todos los días

Para que dos posibilidades se cancelen tienen que terminar en *exactamente* el mismo final. Si una dejó un rastro que la otra no, ya son dos finales distintos, y no se tapan más.

Una pelota choca todo el tiempo con el aire y con la luz. Cada choque registra por dónde va. Es un detector que nunca se apaga. Las cancelaciones se pierden en un instante y queda la suma común. El mundo de todos los días no obedece otras leyes: **está demasiado mirado**, no por personas sino por el aire.

Aislando mucho, se consiguió ver las franjas con grumos de sodio de más de siete mil átomos. Es el récord que encontramos a fines de 2026.

## Pasar sin subir

En [Paisajes](01-paisajes.html), para cambiar de valle había que pasar por arriba de la loma. La onda de un electrón, en cambio, no termina justo en la pared. Adentro se achica, muy rápido, pero no llega a cero. Si la pared es fina, del otro lado queda algo de flecha. Y si hay flecha, hay chance.

Apostá: si hacés la pared el doble de ancha, ¿pasa la mitad?

@juego
@lienzo tunel|210|Una onda que se achica dentro de una pared y sale más chica del otro lado
@lectura leeTunel
@rango anchoT|Ancho de la pared (nanómetros)|0.1|1.5|0.05|0.5
@rango altoT|Lo que le falta de energía (eV)|0.2|5|0.1|2
@fin

Muchísimo menos. Con los valores del comienzo pasa uno de cada cuatrocientos. Con el doble de ancho, uno de cada medio millón. Cada tramito de pared multiplica, y no suma. Es la misma clase de cuenta que la espera de Paisajes.

Se llama efecto túnel. El Sol brilla gracias a él, porque sus núcleos no tienen energía suficiente para juntarse pasando por arriba. Las memorias de los teléfonos lo usaron durante años para meter electrones detrás de un aislante, donde se quedan guardados.

Una pelota contra una pared tiene la misma posibilidad en principio. La pared es tan ancha, y la pelota tan pesada, que ninguna edad del universo alcanzaría.

### Átomos que no envejecen

Un átomo radiactivo se desintegra al azar. Si en una hora se va la mitad, en la siguiente se va la mitad de los que quedan. Un átomo que ya esperó mil años tiene exactamente la misma chance de irse en la próxima hora que uno recién hecho.

No hay adentro un reloj, ni una pieza que se gasta. Dos átomos idénticos en todo lo que puede saberse se desintegran en momentos distintos, y no hay un motivo escondido en el átomo que podamos señalar. De un grupo grande, en cambio, se sabe con enorme precisión cuántos quedan. Por eso sirven para fechar huesos.

## Para pensar otras cosas

Acá conviene ser cuidadoso, porque es la idea de la física que peor se exporta. Lo que sí se puede usar es bastante exacto:

**Hay azar que no es ignorancia.** Solemos pensar que con suficientes datos todo sería predecible. Al menos en el fondo de la materia, parece que no. "¿Por qué justo ahí?" puede no tener respuesta, y las estadísticas ser perfectas igual.

**Una computadora cuántica no prueba todo a la vez.** Se dice mucho. Si solo hiciera eso, al leer el resultado saldría uno al azar, y no serviría de nada. Lo difícil es armar el cálculo para que las flechas de las respuestas malas se cancelen y las de la buena se sumen. Se sabe hacer para algunos problemas y no para cualquiera. Es la diferencia entre "más caminos" y "caminos con signo".

**Desconfiá de una imagen que solo sirve para tranquilizar.** "Onda y partícula" son dos dibujos parciales. A veces entender no es encontrar el dibujo, sino saber usar bien la receta y decir dónde deja de haber dibujo.

## Un caso, paso a paso

Alguien te ofrece un curso de "liderazgo cuántico", o una pulsera, o un método. No hace falta saber física para revisarlo. Alcanza con las preguntas de este capítulo:

1. **¿Hay dos caminos al mismo final?** Sin eso no hay nada que cancelar.
2. **¿Hay algo que dé *menos* al sumar posibilidades?** Es la firma. Si todo lo que se describe se explica con "hay muchas opciones", alcanza con el azar común.
3. **¿Está aislado?** Una persona, una oficina y una pulsera chocan con el aire todo el tiempo. Lo que hubiera se perdió antes de empezar.
4. **¿Hay un número?** Lo cuántico es la teoría con predicciones más finas que tenemos. Si no predice nada que se pueda medir, tomó prestado el nombre.
5. **¿Qué queda si tachás la palabra?** A veces queda un consejo sensato: "considerá varias opciones antes de decidir". Vale por sí mismo. No necesitaba el adjetivo.

El mismo control sirve para lo que sí es serio. Un sensor o una computadora cuántica pasan las cinco, y quienes los hacen cuentan enseguida cuánto les cuesta el tercer punto.

## Dónde engaña

**No hace falta una conciencia.** El dibujo cambia cuando queda un registro, haya o no alguien mirando. "La mente crea la realidad" no sale de este experimento.

**No justifica cualquier cosa.** Que un electrón sea raro no hace más probable una curación, una coincidencia o una intuición. En algo tibio, húmedo y grande, las cancelaciones se pierden rapidísimo.

**Una persona indecisa no está en una superposición.** Es una comparación simpática, y le falta lo único propio de lo cuántico: que dos caminos juntos den menos que cada uno.

**Qué significa la flecha se sigue discutiendo.** Hay varias maneras de interpretar la teoría. Dan las mismas predicciones, y elegir entre ellas no está resuelto.

## Para tocar con las manos

Con un puntero láser de baja potencia y dos rayitas muy juntas, hechas con un filo en un vidrio ahumado o pintado, se ven franjas en la pared. No apuntes a los ojos. Eso muestra la parte de onda. Para ver los puntitos de a uno hace falta un detector muy sensible, de los que tienen algunos laboratorios. No hicimos ninguna de las dos cosas.

## Para llevarse

- Cada camino aporta una flecha y no un porcentaje.
- Las flechas se pueden cancelar: más caminos, menos llegadas.
- El camino derecho es el que sobrevive a la suma de todos.
- Una pared fina se puede pasar sin subirla, y cada tramo más multiplica la dificultad.
- Un registro, aunque nadie lo lea, termina con la cancelación.
- Lo cotidiano parece común porque deja rastros todo el tiempo.

## Para quedarse pensando

1. ¿Qué creencia tuya supone que detrás de todo azar hay algo que no sabés?
2. ¿Entendés algo si lo sabés usar perfecto y no lo podés imaginar?
3. ¿En qué se diferencia "nadie lo sabe" de "no quedó registrado en ningún lado"?

<script>
// Pantalla de -1 a 1. Cada ranura da la misma mancha ancha; entre las dos hay un giro proporcional al lugar.
const FRANJAS = 9; // vueltas de una flecha respecto de la otra por unidad de pantalla, en radianes / 2
const mancha = x => { const u = 2.6 * x; return Math.abs(u) < 1e-6 ? 1 : (Math.sin(u) / u) ** 2; };
function chance(x, r1, r2, espia) {
  const n = r1 + r2; if (!n) return 0;
  if (n === 1 || espia) return n * mancha(x);
  return mancha(x) * (2 + 2 * Math.cos(2 * FRANJAS * x));
}
const MARCA = Math.PI / 2 / FRANJAS, FR = 0.02; // primer lugar donde las flechas se oponen, y medio ancho de la franja
let puntos17 = [], tirados = 0, enFranja = 0, cola17 = 0; const cajas17 = Array(100).fill(0);
function borrar17() { puntos17 = []; tirados = enFranja = 0; cajas17.fill(0); }
function tirar(n, r1, r2, espia) {
  for (; n > 0; n--) {
    const x = Math.random() * 2 - 1; tirados++;
    if (Math.random() * 4 < chance(x, r1, r2, espia)) {
      puntos17.push([x, Math.random()]); if (puntos17.length > 6000) puntos17.shift();
      cajas17[Math.min(99, (x + 1) * 50 | 0)]++; if (Math.abs(x - MARCA) < FR) enFranja++;
    }
  }
}
for (const k of ["ran1", "ran2", "espia"]) alMover(k, borrar17);
juego(["pantalla"], dt => { cola17 += dt * 500; const n = Math.floor(cola17); cola17 -= n; if (tirados < 60000) tirar(n, +marcado("ran1"), +marcado("ran2"), marcado("espia")); }, () => {
  const [c, w, h] = limpiar("pantalla"), px = x => (x + 1) / 2 * w, alto = 150, y0 = 22;
  caja(c, px(MARCA - FR), y0, 2 * FR / 2 * w, h - y0, "--linea");
  c.fillStyle = color("--bola"); for (const [x, y] of puntos17) c.fillRect(px(x) - 1, y0 + y * alto, 2, 2);
  const tope = Math.max(8, ...cajas17);
  cajas17.forEach((n, k) => caja(c, k * w / 100, h - n / tope * (h - alto - 34), w / 100 - 0.5, n / tope * (h - alto - 34), "--otra"));
  texto(c, "Pantalla, con la franja marcada", 0, 13);
  const abiertas = marcado("ran1") + marcado("ran2");
  $("leePantalla").textContent = abiertas ? `Electrones lanzados: ${tirados.toLocaleString("es-AR")}. En la franja marcada: ${coma(1000 * enFranja / Math.max(1, tirados))} de cada mil.` : "Con las dos ranuras tapadas no llega ninguno.";
}, borrar17);
juego(["flechas"], fijo, () => {
  const [c, w, h] = limpiar("flechas"), x = val("lugar"), L = 48 * Math.sqrt(mancha(x)), g = FRANJAS * x, X = w * 0.25, Y = h / 2 + 10;
  texto(c, "Las flechas, en fila", X, 16, "center"); texto(c, "Chance de llegar ahí", w * 0.75, 16, "center");
  const a = [L * Math.cos(g), -L * Math.sin(g)], b = [L * Math.cos(-g), -L * Math.sin(-g)], x0 = X - 45;
  flecha(c, x0, Y, ...a, "--bola", 3); flecha(c, x0 + a[0], Y + a[1], ...b, "--otra", 3); flecha(c, x0, Y + 1, a[0] + b[0], a[1] + b[1], "--texto", 1.5);
  const p = chance(x, 1, 1, false), H = h - 60; caja(c, w * 0.75 - 25, h - 12 - p / 4 * H, 50, p / 4 * H, "--borde");
  const una = h - 12 - mancha(x) / 4 * H; linea(c, [[w * 0.75 - 45, una], [w * 0.75 + 45, una]], "--bola", 1.5, [4, 4]);
  $("leeFlechas").textContent = `La chance es ${coma(p / mancha(x))} veces la de una sola ranura, que está marcada con la línea punteada.`;
});
// Caminos que pasan por un punto a del medio. Lo que se alargan crece como a², y la flecha gira en proporción.
const GIRO17 = 45, POS17 = Array.from({ length: 101 }, (_, k) => -1 + k / 50);
function flechas17(centro, ancho, tapar) {
  let v = POS17.filter(a => Math.abs(a - centro) <= ancho / 2 + 1e-9).map(a => [Math.cos(GIRO17 * a * a), Math.sin(GIRO17 * a * a), a]);
  if (tapar) v = v.filter(p => p[0] > 0);
  return v;
}
const largo17 = v => Math.hypot(v.reduce((s, p) => s + p[0], 0), v.reduce((s, p) => s + p[1], 0));
juego(["caminos"], fijo, () => {
  const [c, w, h] = limpiar("caminos"), v = flechas17(val("centro17"), val("abre17"), marcado("rejilla")), H = 120, y = 64;
  POS17.forEach(a => { const va = v.some(p => p[2] === a); if (va) linea(c, [[14, y], [w / 2, y - a * 56], [w - 14, y]], "--linea", 1); else punto(c, w / 2, y - a * 56, 1.5, "--texto"); });
  punto(c, 14, y, 6); punto(c, w - 14, y, 6);
  let x = 0, z = 0; const ps = [[0, 0]]; for (const [a, b] of v) { x += a; z += b; ps.push([x, z]); }
  const xs = ps.map(p => p[0]), zs = ps.map(p => p[1]), e = Math.min((w - 40) / (Math.max(...xs) - Math.min(...xs) + 1), (h - H - 30) / (Math.max(...zs) - Math.min(...zs) + 1), 16), X = p => w / 2 + (p[0] - (Math.max(...xs) + Math.min(...xs)) / 2) * e, Y = p => (h + H) / 2 - (p[1] - (Math.max(...zs) + Math.min(...zs)) / 2) * e;
  linea(c, ps.map(p => [X(p), Y(p)]), "--bola", 1.5); flecha(c, X([0, 0]), Y([0, 0]), X([x, z]) - X([0, 0]), Y([x, z]) - Y([0, 0]), "--texto", 3);
  $("leeCaminos").textContent = `Caminos abiertos: ${v.length}. Largo de la suma: ${coma(largo17(v))} flechas.`;
});

// Pared rectangular. El electrón tiene 1 eV y le faltan U para pasar por arriba. Ancho en nanómetros.
const KE = 5.123; // √(2m·1 eV)/ħ, en 1/nm
const pasa17 = (L, U) => 1 / (1 + (1 + U) ** 2 * Math.sinh(KE * Math.sqrt(U) * L) ** 2 / (4 * U));
let t17 = 0;
juego(["tunel"], dt => { t17 += dt; }, () => {
  const [c, w, h] = limpiar("tunel"), L = val("anchoT"), U = val("altoT"), T = pasa17(L, U), e = w * 0.3 / 1.5, x0 = w * 0.38, x1 = x0 + L * e, m = h - 60, A = 42, H = 20 + U * 20;
  caja(c, x0, h - 12 - H - 40, x1 - x0, H + 40, "--tierra"); linea(c, [[0, h - 12], [w, h - 12]], "--borde", 1);
  const ps = [], k = 0.16, B = Math.max(Math.sqrt(T), 0), o = x => A * Math.sin(k * (x - x0) - 4 * t17);
  for (let x = 0; x <= w; x += 2) { const f = x < x0 ? 1 : x > x1 ? B : B ** ((x - x0) / (x1 - x0)); ps.push([x, m - (x <= x0 ? o(x) : x > x1 ? A * f * Math.sin(k * (x - x1) - 4 * t17) : A * f * Math.sin(-4 * t17))]); }
  linea(c, ps, "--bola", 2.5); const n = 1 / T;
  $("leeTunel").textContent = `Pasa 1 de cada ${n < 10 ? coma(n) : n < 1e7 ? Math.round(n).toLocaleString("es-AR") : n < 1e12 ? Math.round(n / 1e6).toLocaleString("es-AR") + " millones" : "un billón o más"}.`;
});
</script>
