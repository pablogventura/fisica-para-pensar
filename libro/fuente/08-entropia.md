# Entropía

> Por qué el tiempo va para un solo lado.

Te muestran una película de dos bolas de billar que chocan. No podés saber si la están pasando al revés. Ahora te muestran otra: un huevo que se junta del piso, se cierra y salta a la mesa. Lo sabés al instante.

Pero el huevo está hecho de piezas que obedecen reglas como las de las bolas. Si cada choque se puede pasar al revés, ¿por qué el conjunto no?

Conviene haber leído [Temperatura](07-temperatura.html), aunque no es obligatorio.

## Apostá antes de tocar

Todas las bolitas empiezan en la mitad izquierda. Después se mueven libremente y rebotan en las paredes. No hay ninguna fuerza que las separe.

1. Con cuatro bolitas, ¿van a volver solas a estar todas a la izquierda alguna vez? ¿Y con doscientas?
2. Si en medio del desparramo invertís todas las velocidades a la vez, ¿qué pasa?

@juego
@lienzo cajon|250|Bolitas en una caja dividida en dos mitades por una línea
@lienzo mitad|110|Porcentaje de bolitas en la mitad izquierda a lo largo del tiempo
@lectura leeCajon
@rango cuantas|Cantidad de bolitas|2|300|1|200
@botones invertir:Invertir las velocidades
@fin

? 1. ¿Vuelven solas?
Con cuatro, sí, cada tanto: en promedio están todas a la izquierda una de cada dieciséis veces que mires. Con doscientas no lo vas a ver nunca. No está prohibido. Habría que esperar muchísimo más que la edad del universo.

? 2. ¿Y si invertís las velocidades?
Vuelven todas a la izquierda, como si el tiempo fuera al revés, y después se vuelven a desparramar. Ninguna regla lo impide. Lo difícil no es que ocurra: es preparar todas las velocidades justo así. Estas bolitas no se chocan entre sí. En un gas real se chocan, y un error mínimo en una sola arruinaría la vuelta.

## Contar maneras

No hay una fuerza que empuje hacia el desparramo. Hay una cuenta.

¿De cuántas maneras pueden estar todas a la izquierda? De una sola: cada una, a la izquierda. ¿Y mitad y mitad? Con cuatro bolitas, de seis maneras. Con cien, hay un número de treinta cifras. Las bolitas pasan de una disposición a otra sin preferir ninguna. Pero casi todas las disposiciones que existen se ven "repartidas", así que casi siempre vas a ver eso.

Es como mezclar un mazo ordenado. Ninguna mezcla tiene algo contra el orden. Lo que pasa es que hay un solo mazo ordenado y una cantidad absurda de mazos que llamarías "mezclados".

La **entropía** mide eso: *cuántas disposiciones de las piezas se ven iguales desde afuera*. Que la entropía crece es decir que las cosas van de lo que se puede lograr de pocas maneras a lo que se puede lograr de muchas. Es una ley de una clase especial. No dice que lo contrario sea imposible, sino que hay tan pocos caminos que nadie los encuentra por casualidad.

Podés ver cómo aparece la "ley" a medida que hay más piezas. Tirá monedas y mirá qué cantidades de cara son probables.

@juego
@lienzo monedas8|190|Probabilidad de cada proporción de caras según la cantidad de monedas
@lectura leeMonedas
@rango cuantasM|Monedas|2|1000|2|4
@fin

Con cuatro monedas puede salir casi cualquier cosa. Con mil, la montaña es un alfiler clavado en la mitad. Cada moneda sigue siendo igual de libre que antes. Lo que se volvió seguro es el conjunto, y no porque algo lo obligue.

En un vaso de agua no hay mil moléculas: el número tiene veinticinco cifras. Ahí el alfiler es tan fino que "casi siempre" y "siempre" dejan de distinguirse. Por eso la segunda ley de la termodinámica parece tan firme como las otras, aunque sea una apuesta.

## Lo que no sabés

Hay otra manera de decir lo mismo, y a quien viene de la computación le va a sonar.

Alguien mira una caja con bolitas y te dice solo cuántas hay a cada lado. Vos querés saber dónde está cada una, y podés hacer preguntas de sí o no. ¿Cuántas te faltan? Si están todas a la izquierda, ninguna. Si están repartidas, casi una por bolita.

La entropía es eso: **cuántas preguntas de sí o no te faltan para conocer el detalle**. La fórmula de Shannon para la información y la de Boltzmann para los gases es la misma cuenta, en otra unidad. No es una comparación linda. Por eso borrar un bit tiene algo que ver con el calor.

También aclara de quién es la entropía. Depende de qué mirás. Quien solo conoce la presión y la temperatura de un gas ignora muchísimo. La ignorancia no es un capricho, porque hay cosas que nadie puede seguir. Pero la cuenta empieza al decidir qué se mira desde afuera.

## Lo que se gasta

En [Lo que se conserva](03-conservacion.html) quedó algo pendiente: si la energía nunca se pierde, ¿qué se gasta?

Se gasta la *concentración*. Un tanque de nafta tiene su energía junta y ordenada, y se puede usar para mover un auto. Después de quemarla, la misma cantidad está repartida en el temblor de muchísimas moléculas de aire. Para volver a usarla habría que juntarlas a todas tirando para el mismo lado. La energía está toda. Lo que ya no está es la diferencia entre un lugar y otro.

Toda máquina vive de una diferencia: caliente y frío, alto y bajo, lleno y vacío. Cuando la diferencia se acaba, la máquina para, aunque esté rodeada de energía. El mar tiene una cantidad colosal de energía térmica, y un barco no puede moverse solo con enfriar agua, porque le falta algo más frío adonde mandar el resto.

### Por qué un motor siempre tira calor

Un motor toma calor de algo caliente y lo convierte en movimiento. ¿Se podría convertir todo? Las cuentas de la energía lo permiten. Las de la entropía, no.

Sacar calor de lo caliente le quita posibilidades. Convertirlo entero en movimiento ordenado no agrega ninguna en otro lado, y el total habría bajado. Para compensar hay que entregar una parte a algo frío, donde ese calor abre más posibilidades de las que cerró. Esa parte es el precio de la entrada.

Cuánto hay que tirar depende solo de las dos temperaturas, contadas desde el cero verdadero. Si lo caliente está al doble que lo frío, se pierde por lo menos la mitad, con el mejor motor que se pueda construir. No es un defecto de los ingenieros. Por eso las centrales térmicas tienen torres enormes que largan vapor, y por eso conviene trabajar lo más caliente posible.

## Ordenar tiene un precio

Se puede bajar la entropía de una cosa. La heladera lo hace. Pero tocá la parte de atrás: está caliente. Para sacar calor de adentro tira más calor afuera, y sumando todo, la entropía crece.

**Se puede ordenar acá si se paga desordenando más allá.** Un ser vivo, una casa limpia o una base de datos cuidada no violan nada. Pagan todo el tiempo.

Hasta olvidar cuesta. Borrar un bit junta dos pasados posibles, "era cero" y "era uno", en un mismo presente. La información que se fue tiene que quedar en algún lado, y termina como un poquito de calor en el ambiente. Hay un mínimo por debajo del cual ningún aparato puede bajar. Las computadoras de hoy gastan muchísimo más que ese mínimo.

## El portero

Hay una trampa que se le ocurrió a Maxwell. Ponemos una pared en el medio, con una puertita. Alguien muy atento la abre solo cuando una bolita viene de la derecha. Al rato están todas a la izquierda, y nadie las empujó. ¿Se rompió la ley?

Probá ser el portero. Después dejá que lo haga solo.

@juego
@lienzo porton|250|Una caja con una pared en el medio y una puerta que se abre y se cierra
@lectura leePorton
@botones puerta:Abrir o cerrar
@opcion solo8|Portero automático
@fin

El portero funciona. Pero mirá de qué vive: **de saber**. Tiene que averiguar por dónde viene cada bolita y decidir. Cada decisión deja una marca en su memoria, y la memoria no es infinita. Tarde o temprano tiene que borrar para seguir, y borrar larga calor. Cuando se suma eso, lo que ordenó adentro lo pagó afuera.

Durante más de un siglo se discutió dónde estaba la trampa. La respuesta que hoy se acepta pasa por la información, que resultó no ser algo abstracto que flota por encima de la materia. Siempre está guardada en algo, y manejarla tiene un costo.

## Para pensar otras cosas

Una pregunta práctica: **¿de cuántas maneras puede estar bien esto, y de cuántas puede estar mal?**

Un proyecto funciona si están bien los permisos, las fechas, los datos y las personas. Falla si se rompe cualquiera de ellos, de cualquier forma. No hace falta mala voluntad para que las cosas se arruinen: hay muchas más maneras de estar roto que de estar sano. El deterioro es lo que sale solo, y mantener es un trabajo de verdad aunque no produzca nada nuevo.

De ahí salen dos estrategias. Una es pagar mantenimiento siempre. La otra es más astuta: **aumentar la cantidad de maneras de estar bien**. Un sistema que tolera una pieza rota, un enchufe que entra de los dos lados, un cajón donde cualquier cosa puede ir en cualquier lugar. No ordenan más. Achican lo que cuenta como desorden.

## Un caso, paso a paso

Una lista de clientes que estaba impecable, dos años después está llena de repetidos, teléfonos viejos y nombres mal escritos. La reacción habitual es buscar al culpable y hacer una gran limpieza. Mirémoslo de otra manera:

1. **¿De cuántas maneras puede estar bien un dato, y de cuántas mal?** Un teléfono correcto es uno solo. Incorrectos hay millones. Cualquier cambio al azar empeora.
2. **¿Hizo falta alguien descuidado?** No. La gente se muda. Aunque nadie toque la lista, la lista envejece.
3. **¿Qué pasa después de la gran limpieza?** Queda como hace dos años, y empieza a caer al mismo ritmo. Limpiar una vez no cambia la pendiente.
4. **¿Quién paga el mantenimiento?** Ordenar acá cuesta trabajo en algún lado. Si nadie lo tiene en su semana, la respuesta es "nadie", y eso se va a ver.
5. **¿Se puede agrandar lo que cuenta como bien?** Si el sistema acepta el teléfono con o sin espacios, muchos "errores" dejan de serlo. Si el cliente puede corregir sus propios datos, el portero es él, que ya tiene la información.
6. **¿Hace falta tenerlo?** Un campo que nadie usa se arruina igual, y además hay que cuidarlo. Borrarlo es el orden más barato.

## Dónde engaña

**"Entropía es desorden" es una mala traducción.** Lo que cuenta es la cantidad de disposiciones, no si te gusta cómo se ve. El aceite y el agua se separan solos, y eso parece ordenarse. Pero sumando lo que pasa con las moléculas de agua alrededor, las maneras posibles aumentan.

**No dice que todo se arruine siempre.** Un copo de nieve se forma solo y es precioso. Al congelarse suelta calor, y ese calor abre más posibilidades en el aire que las que el cristal cerró. Lo que crece es la suma, no cada parte.

**No explica del todo por qué hay un pasado distinto del futuro.** Contar maneras dice que la entropía va a subir desde donde está. Para que antes fuera más baja, el universo tuvo que empezar en un estado muy especial. Por qué fue así es una pregunta abierta.

**Un escritorio desordenado no "tiene mucha entropía" en serio.** La comparación ayuda a pensar en mantenimiento. La entropía física de esos papeles está en sus moléculas, y casi no cambia porque los acomodes.

## Para tocar con las manos

Poné diez monedas en una caja, todas en cara. Sacudí y contá las caras. Repetilo treinta veces y anotá. Después hacé lo mismo con dos monedas. Con dos, "todas cara" sale seguido. Con diez, sale una vez cada mil, y casi todos los resultados caen cerca de cinco.

## Para llevarse

- Cada choque se puede pasar al revés. El conjunto no, porque hay muchos más estados mezclados.
- La energía no se gasta. Se gastan las diferencias.
- Ordenar un lugar desordena otro.
- Hay más maneras de estar mal que de estar bien. Mantener es trabajo.
- La entropía es lo que te falta saber para conocer el detalle.
- Ordenar necesita información, y manejarla también cuesta.

## Para quedarse pensando

1. ¿Qué cosa cuidada de tu vida se nota solo cuando alguien deja de cuidarla?
2. ¿Dónde te convendría aceptar más formas de estar bien, en lugar de ordenar mejor?
3. Recordás el pasado y no el futuro. ¿Qué tendrá que ver eso con la bolita que se desparrama?

<script>
// Bolitas que no se chocan entre sí, en una caja de 2 por 1. Rebotan en las paredes.
let caja8 = [], hist8 = [], t8 = 0;
function empezar8(n) {
  caja8 = Array.from({ length: n }, () => {
    const a = Math.random() * 2 * Math.PI, v = 0.25 + 0.35 * Math.random();
    return { x: Math.random() * 0.98, y: Math.random(), vx: v * Math.cos(a), vy: v * Math.sin(a) };
  });
  hist8 = []; t8 = 0;
}
const izquierda = () => caja8.filter(p => p.x < 1).length;
function avanzar8(dt) {
  for (const p of caja8) {
    p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.x < 0) { p.x = -p.x; p.vx = -p.vx; } if (p.x > 2) { p.x = 4 - p.x; p.vx = -p.vx; }
    if (p.y < 0) { p.y = -p.y; p.vy = -p.vy; } if (p.y > 1) { p.y = 2 - p.y; p.vy = -p.vy; }
  }
  t8 += dt; hist8.push([t8, izquierda() / caja8.length]);
  while (hist8[0][0] < t8 - 40) hist8.shift();
}
const invertir8 = () => { for (const p of caja8) { p.vx = -p.vx; p.vy = -p.vy; } };
empezar8(200);
alMover("cuantas", () => empezar8(val("cuantas"))); alPulsar("invertir", invertir8);
juego(["cajon", "mitad"], avanzar8, () => {
  let [c, w, h] = limpiar("cajon"); const e = Math.min(w / 2, h), x0 = (w - 2 * e) / 2, r = caja8.length < 30 ? 7 : 4;
  linea(c, [[x0 + 1, 1], [x0 + 2 * e - 1, 1], [x0 + 2 * e - 1, e - 1], [x0 + 1, e - 1], [x0 + 1, 1]], "--borde");
  linea(c, [[x0 + e, 0], [x0 + e, e]], "--suave", 1, [4, 5]);
  for (const p of caja8) punto(c, x0 + r + p.x * (e - r), r + p.y * (e - 2 * r), r);
  [c, w, h] = limpiar("mitad"); const py = u => h - 6 - u * (h - 28), t0 = Math.max(0, t8 - 40);
  linea(c, [[0, py(0.5)], [w, py(0.5)]], "--linea", 1, [4, 5]); linea(c, [[0, py(0)], [w, py(0)]], "--linea", 1);
  linea(c, hist8.map(([t, u]) => [(t - t0) / 40 * w, py(u)]), "--bola"); texto(c, "Porcentaje a la izquierda (punteado: la mitad)", 0, 13);
  $("leeCajon").textContent = `A la izquierda: ${izquierda()} de ${caja8.length}.`;
}, () => empezar8(val("cuantas")));
// Monedas: probabilidad exacta de cada cantidad de caras.
function binomial8(n) { // relativa a la más probable
  const p = Array(n + 1).fill(0), m = n / 2; p[m] = 1;
  for (let k = m; k < n; k++) p[k + 1] = p[n - k - 1] = p[k] * (n - k) / (k + 1);
  return p;
}
const lejos8 = n => { const p = binomial8(n), s = p.reduce((a, b) => a + b); return p.reduce((a, q, k) => a + (Math.abs(k / n - 0.5) > 0.1 + 1e-9 ? q : 0), 0) / s; };
juego(["monedas8"], fijo, () => {
  const [c, w, h] = limpiar("monedas8"), n = val("cuantasM"), p = binomial8(n), px = u => 10 + u * (w - 20), y0 = h - 22, a = Math.max(1.2, Math.min(24, (w - 20) / (n + 1) - 1));
  caja(c, px(0.4), 20, px(0.6) - px(0.4), y0 - 20, "--linea");
  p.forEach((q, k) => { if (q > 1e-3) caja(c, px(k / n) - a / 2, y0 - q * (y0 - 24), a, q * (y0 - 24), "--bola"); });
  linea(c, [[0, y0], [w, y0]], "--borde", 1); [["todas ceca", 0, "left"], ["mitad", 0.5, "center"], ["todas cara", 1, "right"]].forEach(([t, u, l]) => texto(c, t, u === 0 ? 0 : u === 1 ? w : px(u), h - 5, l));
  const f = lejos8(n);
  $("leeMonedas").textContent = `Quedar afuera de la zona gris, entre 40 % y 60 % de caras, pasa ${f > 0.01 ? `el ${Math.round(100 * f)} % de las veces.` : f > 1e-9 ? `1 de cada ${Math.round(1 / f).toLocaleString("es-AR")} veces.` : "menos de una vez en mil millones."}`;
});

// Portero: una pared en x = 1 con una puerta entre 0,3 y 0,7 de altura.
const po = { ps: [], abierta: false, cambios: 0 };
function empezarPortero() {
  po.abierta = false; po.cambios = 0;
  po.ps = Array.from({ length: 40 }, (_, k) => { const a = Math.random() * 2 * Math.PI, v = 0.3 + 0.3 * Math.random(); return { x: (k % 2) + 0.05 + 0.9 * Math.random(), y: Math.random(), vx: v * Math.cos(a), vy: v * Math.sin(a) }; });
}
const mover8 = s => { if (po.abierta !== s) { po.abierta = s; po.cambios++; } };
const enPuerta = y => y > 0.3 && y < 0.7;
function avanzarPortero(dt, solo) {
  if (solo) { // mira un paso adelante quién va a cruzar
    let viene = 0, seVa = 0;
    for (const p of po.ps) { const X = p.x + p.vx * dt; if (enPuerta(p.y + p.vy * dt)) { if (p.x >= 1 && X < 1) viene++; if (p.x < 1 && X >= 1) seVa++; } }
    if (viene > seVa) mover8(true); else if (seVa) mover8(false);
  }
  for (const p of po.ps) {
    const X = p.x + p.vx * dt; p.y += p.vy * dt;
    if (p.y < 0) { p.y = -p.y; p.vy = -p.vy; } if (p.y > 1) { p.y = 2 - p.y; p.vy = -p.vy; }
    if ((p.x < 1) !== (X < 1) && !(po.abierta && enPuerta(p.y))) p.vx = -p.vx; else p.x = X;
    if (p.x < 0) { p.x = -p.x; p.vx = -p.vx; } if (p.x > 2) { p.x = 4 - p.x; p.vx = -p.vx; }
  }
}
const ladoIzq = () => po.ps.filter(p => p.x < 1).length;
empezarPortero(); alPulsar("puerta", () => mover8(!po.abierta));
juego(["porton"], dt => { for (let k = 0; k < 4; k++) avanzarPortero(dt / 4, marcado("solo8")); }, () => {
  const [c, w, h] = limpiar("porton"), e = Math.min(w / 2, h), x0 = (w - 2 * e) / 2;
  linea(c, [[x0 + 1, 1], [x0 + 2 * e - 1, 1], [x0 + 2 * e - 1, e - 1], [x0 + 1, e - 1], [x0 + 1, 1]], "--borde");
  linea(c, [[x0 + e, 0], [x0 + e, 0.3 * e]], "--texto", 3); linea(c, [[x0 + e, 0.7 * e], [x0 + e, e]], "--texto", 3);
  if (!po.abierta) linea(c, [[x0 + e, 0.3 * e], [x0 + e, 0.7 * e]], "--otra", 5);
  for (const p of po.ps) punto(c, x0 + 5 + p.x / 2 * (2 * e - 10), 5 + p.y * (e - 10), 5);
  $("leePorton").textContent = `A la izquierda: ${ladoIzq()} de 40. Puerta ${po.abierta ? "abierta" : "cerrada"}. Movimientos de la puerta: ${po.cambios}.`;
}, empezarPortero);
</script>
