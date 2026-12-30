# Simetría

> Lo que podés cambiar sin que cambie nada.

Un juego. Hay una mesa redonda y monedas iguales de sobra. Por turno, cada uno apoya una moneda donde quiera, sin tapar ni mover las otras. Pierde quien ya no encuentra lugar.

Parece un lío de geometría. Sin embargo, quien empieza gana siempre, y no necesita pensar.

## Jugalo

Empieza la computadora. Tocá la mesa para poner tu moneda. Antes, apostá: ¿se le puede ganar?

@juego
@lienzo mesa|320|Una mesa redonda con monedas
@lectura leeMesa
@botones otra14:Otra partida
@fin

? ¿Cómo juega?
Pone la primera en el centro exacto. Después copia: donde pusiste la tuya, pone la suya del lado opuesto. Si vos encontraste lugar, el lugar opuesto también está libre, porque la mesa se ve igual después de media vuelta. Nunca se queda sin respuesta antes que vos. Y no calculó nada.

## Qué es una simetría

Se suele pensar en algo lindo y parejo, como una mariposa. La idea útil es más amplia: **una simetría es un cambio que no se nota**. Girás la mesa media vuelta mientras alguien no mira, y al volver no puede saberlo.

Hay simetrías de dos clases, y la diferencia va a importar. Girá la figura punteada y buscá los ángulos en que cae justo sobre la otra.

@juego
@lienzo figura14|230|Una figura y su copia girada
@lectura leeFigura
@rango lados|Lados|3|10|1|4
@rango angulo14|Giro (grados)|0|360|1|20
@opcion circulo|Un círculo en lugar de la figura
@fin

El cuadrado tiene cuatro giros que no se notan. Son saltos: entre uno y el siguiente, se nota. El círculo no salta. Cualquier giro sirve, por más chico que sea. A eso se lo llama simetría **continua**, y es la que da lugar a lo que viene.

Las leyes de la física también tienen simetrías, y son cambios que uno da por sentados:

- Hacer el experimento **en otro lugar** da lo mismo.
- Hacerlo **mañana** en vez de hoy da lo mismo.
- Hacerlo **mirando para otro lado** da lo mismo.

Parecen obviedades. No lo son: podría existir un universo con un rincón especial. Que el nuestro no tenga rincones, ni momentos, ni direcciones privilegiadas es un dato.

## De no notarse a conservarse

En [Lo que se conserva](03-conservacion.html) aparecieron cantidades que nunca cambian. ¿Por qué justo esas? Emmy Noether demostró en 1918 que **cada simetría continua de las leyes trae algo que se conserva**:

- Todos los lugares valen igual: se conserva la cantidad de movimiento.
- Todos los momentos valen igual: se conserva la energía.
- Todas las direcciones valen igual: se conserva el giro.

Se puede entrever por qué. Imaginá una bolita sobre un piso perfectamente parejo. Para acelerarla hacia la derecha tendría que haber algo a la derecha distinto de lo que hay a la izquierda. Si ningún lugar se distingue, no hay de dónde salga el empujón, y el movimiento sigue igual. Poné una loma, y ya hay un lugar especial: el movimiento cambia ahí. La demostración completa necesita matemática.

La bolita rueda sobre un piso ondulado como una chapa: hay lomas al ir hacia la derecha, y nada cambia al ir hacia arriba. Apostá cuál de las dos velocidades se queda quieta.

@juego
@lienzo chapa14|230|Una bolita que rueda sobre un piso ondulado visto desde arriba
@lienzo veloc14|120|Velocidad de la bolita en cada dirección a lo largo del tiempo
@lectura leeChapa14
@opcion ambas|Ondular también en la otra dirección
@fin

Hacia la derecha sube y baja con cada loma. Hacia arriba no cambia nunca, porque en esa dirección ningún lugar se distingue de otro. Si ondulás también la otra dirección, se pierde. No hubo que mirar ninguna loma en particular. **La forma del piso ya decía qué se iba a conservar.**

## Rompé una simetría

Un planeta gira alrededor de un sol fijo. Visto desde el sol, ninguna dirección es especial. Mirá las dos líneas: la energía y el giro. Ahora agregá un segundo sol, también fijo.

Apostá: ¿cuál de las dos líneas deja de ser recta?

@juego
@lienzo orbita|300|Un planeta que gira alrededor de uno o dos soles fijos
@lienzo cuentas|130|Energía y giro del planeta a lo largo del tiempo
@lectura leeOrbita
@opcion dossoles|Agregar un segundo sol
@fin

El giro. Con dos soles ya hay una dirección distinta de las demás, y lo que dependía de que no la hubiera se pierde. La energía sigue recta, porque las reglas de mañana son las mismas que las de hoy. No hizo falta calcular la órbita: alcanzó con preguntar **qué se rompió**.

Una patinadora que junta los brazos gira más rápido por la misma razón. El hielo casi no tiene direcciones especiales que la frenen, así que el giro total se mantiene, y al achicarse tiene que dar más vueltas.

## Las unidades no pueden importar

Hay una simetría tan obvia que casi nadie la nombra: al mundo no le importa si medís en metros o en pies. Y sirve para averiguar cosas sin hacer ninguna cuenta de física.

¿De qué puede depender lo que tarda una hamaca en ir y volver? Candidatos: el largo de la cadena, el peso de quien se hamaca y la gravedad. La respuesta es un tiempo. No puede cambiar si mido el peso en kilos o en libras.

Pero de los tres candidatos, el único que tiene kilos es el peso. Si la respuesta dependiera de él, al pasar a libras cambiaría, y no hay ningún otro dato con kilos que lo compense. Así que **el peso no puede importar**. Lo que en [Resonancia](05-resonancia.html) salió pensando en fuerzas e inercia, acá salió sin pensar en nada de eso.

La trampa está en la lista. Si te olvidaste de un candidato, como el aire, la conclusión puede fallar. Pero es un control buenísimo. Si alguien suma metros con segundos, o te da un índice que cambia de orden según se mida en pesos o en dólares, algo está mal antes de mirar los datos.

## Reglas parejas, resultados desparejos

Un lápiz parado sobre la punta puede caer para cualquier lado. Todas las direcciones valen igual. Pero va a caer para *uno*. Después de caer, si no viste el comienzo, vas a pensar que ese lado tenía algo.

Es lo que pasó con las opiniones en [Transiciones](09-transiciones.html). La simetría está en las reglas y no se ve en el resultado. Encontrar la simetría escondida detrás de un mundo desparejo es buena parte de lo que hizo la física del último siglo.

## Para pensar otras cosas

**Usá la simetría para no trabajar.** Si dos casos se diferencian solo en algo que no importa, resolvé uno. La computadora del juego no analizó la mesa: usó que media vuelta no cambia nada.

**Usala para encontrar errores.** Si un programa de rutas dice que ir de A a B lleva veinte minutos por una calle de doble mano, vacía, y volver lleva cincuenta, algo está mal. No hace falta conocer la respuesta correcta. Alcanza con cambiar algo que *no debería* cambiarla.

**Usala como prueba de justicia.** Cambiá el nombre, el barrio o el género en una solicitud y mirá si cambia la decisión. Si cambia, algo que debía dar igual no da igual. Falta la parte difícil: decidir qué cosas *deben* dar igual. Eso no lo contesta la física.

**Y cuando algo no se conserva, buscá qué lugar es especial.** Si las quejas siempre aparecen los martes, los martes tienen algo.

## Un caso, paso a paso

Un programa calcula el precio de los envíos. Nadie sabe cuál es el precio correcto de cada uno, así que nadie sabe cómo probarlo. Las simetrías dan pruebas sin conocer la respuesta:

1. **¿Qué cambio no debería notarse?** Cargar los paquetes en otro orden. Pasar el peso de gramos a kilos. Escribir la dirección en mayúsculas.
2. **Se hace el cambio y se compara.** No hace falta saber cuánto es. Tiene que dar lo mismo.
3. **¿Qué cambio debería notarse de una manera conocida?** Un paquete más pesado nunca puede salir más barato, con todo lo demás igual.
4. **Da distinto. ¿Es un error?** Si ir de A a B cuesta más que volver, quizás hay un peaje en un solo sentido. Entonces hay algo especial, y conviene que esté escrito.
5. **¿Y si no hay nada especial?** Se encontró un error sin saber la respuesta correcta.
6. **¿Qué simetría *querríamos* que tuviera?** Que dos personas con el mismo paquete paguen igual, se conecten desde donde se conecten. Eso no lo decide el programa. Hay que decidirlo y después probarlo.

En programación esto tiene nombre: pruebas metamórficas. Es la misma idea que la mesa redonda.

## Dónde engaña

**Reglas simétricas no garantizan resultados justos.** Una carrera con las mismas reglas para todos no es pareja si algunos largaron antes. La simetría de la regla y la del punto de partida son dos cosas.

**No cualquier simetría conserva algo de esta manera.** El teorema habla de cambios que se pueden hacer de a poquito, como girar. Un espejo no da la cantidad conservada del mismo modo: no hay "medio espejo".

**El universo no está obligado a ser simétrico.** Durante mucho tiempo se dio por hecho que las leyes vistas en un espejo serían iguales. Un experimento dirigido por Chien-Shiung Wu, publicado en 1957, mostró que en ciertas desintegraciones no lo son. Que algo sea hermoso es una buena pista y una mala prueba.

## Para tocar con las manos

Sentate en una silla giratoria con una botella llena en cada mano y los brazos abiertos. Que alguien te haga girar despacio, y juntá los brazos. Dejá lugar alrededor. Con un video se pueden contar las vueltas antes y después. No lo medimos.

También podés jugar a las monedas en una mesa rectangular. Funciona igual. Probá después con una mesa triangular, y fijate qué se rompe.

## Para llevarse

- Simetría es poder cambiar algo sin que se note.
- Si nada distingue un lugar de otro, algo se conserva.
- Una respuesta de verdad no cambia al cambiar las unidades.
- Cuando algo deja de conservarse, algo se volvió especial.
- La regla puede ser pareja y el resultado no.

## Para quedarse pensando

1. ¿Qué cambio en tu trabajo *debería* no importar, y te animarías a probarlo?
2. ¿Qué resultado desparejo atribuís a una causa y quizás fue el lápiz que cayó?
3. Las leyes de hoy parecen ser las de ayer. ¿Cómo harías para comprobarlo?

<script>
// Mesa de radio 5,3 y monedas de radio 1. La computadora abre en el centro y responde en el punto opuesto.
const MESA = 5.3; let monedas = [], fin14 = false;
const entra = (x, y) => Math.hypot(x, y) <= MESA - 1 && monedas.every(m => Math.hypot(m.x - x, m.y - y) >= 2);
function hayLugar() {
  for (let x = -MESA; x <= MESA; x += 0.05) for (let y = -MESA; y <= MESA; y += 0.05) if (entra(x, y)) return true;
  return false;
}
function empezar14() { monedas = [{ x: 0, y: 0, mia: false }]; fin14 = false; }
function jugar14(x, y) {
  if (fin14 || !entra(x, y)) return false;
  monedas.push({ x, y, mia: true }); monedas.push({ x: -x, y: -y, mia: false });
  if (!hayLugar()) fin14 = true;
  return true;
}
empezar14(); alPulsar("otra14", empezar14);
let aviso14 = "Te toca.";
$("mesa").style.cursor = "pointer";
$("mesa").addEventListener("click", e => {
  const c = $("mesa").getBoundingClientRect(), r = c.height / 2 / (MESA + 0.2);
  aviso14 = jugar14((e.clientX - c.left - c.width / 2) / r, (e.clientY - c.top - c.height / 2) / r) ? "Respondió. Te toca." : "Ahí no entra.";
});
juego(["mesa"], fijo, () => {
  const [c, w, h] = limpiar("mesa"), e = h / 2 / (MESA + 0.2), X = w / 2, Y = h / 2;
  punto(c, X, Y, MESA * e, "--tierra");
  for (const m of monedas) punto(c, X + m.x * e, Y + m.y * e, e - 1, m.mia ? "--bola" : "--otra");
  if (monedas.length > 1) { const m = monedas.at(-1); linea(c, [[X + m.x * e, Y + m.y * e], [X - m.x * e, Y - m.y * e]], "--texto", 1, [3, 5]); }
  $("leeMesa").textContent = fin14 ? `No queda lugar y te toca a vos. La última moneda fue de la computadora, después de ${monedas.length}.` : aviso14;
});

// Planeta alrededor de soles fijos. Integrador que respeta la energía (salto de rana).
const p14 = {}; let cuentas14 = [], t14 = 0;
const soles14 = dos => dos ? [[0, 0, 1], [1.7, 0.5, 0.35]] : [[0, 0, 1]];
function fuerza14(x, y, dos) { let a = 0, b = 0; for (const [u, v, m] of soles14(dos)) { const r = Math.hypot(x - u, y - v, 0.05); a -= m * (x - u) / r ** 3; b -= m * (y - v) / r ** 3; } return [a, b]; }
const energia14 = dos => (p14.vx ** 2 + p14.vy ** 2) / 2 - soles14(dos).reduce((s, [u, v, m]) => s + m / Math.hypot(p14.x - u, p14.y - v, 0.05), 0);
const giro14 = () => p14.x * p14.vy - p14.y * p14.vx;
function empezarOrbita() { Object.assign(p14, { x: -1, y: 0, vx: 0, vy: -0.9, huella: [] }); cuentas14 = []; t14 = 0; }
function avanzar14(dt, dos) {
  for (let k = Math.round(dt / 0.001); k > 0; k--) {
    let [a, b] = fuerza14(p14.x, p14.y, dos); p14.vx += a * 0.0005; p14.vy += b * 0.0005; p14.x += p14.vx * 0.001; p14.y += p14.vy * 0.001;
    [a, b] = fuerza14(p14.x, p14.y, dos); p14.vx += a * 0.0005; p14.vy += b * 0.0005;
  }
  t14 += dt; p14.huella.push([p14.x, p14.y]); if (p14.huella.length > 500) p14.huella.shift();
  cuentas14.push([t14, energia14(dos), giro14()]); if (cuentas14.length > 900) cuentas14.shift();
}
empezarOrbita(); alMover("dossoles", empezarOrbita);
juego(["orbita", "cuentas"], dt => { if (dt) avanzar14(dt * 1.5, marcado("dossoles")); }, () => {
  let [c, w, h] = limpiar("orbita"); const e = h / 4.4, X = w / 2 - 0.3 * e, Y = h / 2;
  linea(c, p14.huella.map(([x, y]) => [X + x * e, Y - y * e]), "--linea", 2);
  for (const [u, v, m] of soles14(marcado("dossoles"))) punto(c, X + u * e, Y - v * e, 8 + 8 * m, "--borde");
  punto(c, X + p14.x * e, Y - p14.y * e, 6);
  [c, w, h] = limpiar("cuentas"); if (!cuentas14.length) return;
  const t0 = cuentas14[0][0], T = Math.max(20, t14 - t0), px = t => (t - t0) / T * w;
  linea(c, cuentas14.map(q => [px(q[0]), 48 - 14 * (q[1] - cuentas14[0][1])]), "--bola");
  linea(c, cuentas14.map(q => [px(q[0]), Math.max(62, Math.min(h - 4, 98 - 14 * (q[2] - cuentas14[0][2])))]), "--otra");
  texto(c, "Energía", 0, 32, "left", "--bola"); texto(c, "Giro", 0, 78, "left", "--otra");
  $("leeOrbita").textContent = marcado("dossoles") ? "Dos soles: hay una dirección especial." : "Un sol: desde el centro, todas las direcciones son iguales.";
}, empezarOrbita);
const seNota = (n, a) => { const p = 360 / n, r = ((a % p) + p) % p; return Math.min(r, p - r) > 1; };
juego(["figura14"], fijo, () => {
  const [c, w, h] = limpiar("figura14"), n = val("lados"), a = val("angulo14"), cir = marcado("circulo"), R = h / 2 - 10, N = cir ? 90 : n;
  const fig = g => Array.from({ length: N + 1 }, (_, k) => { const t = (k / N * 360 + g - 90) * Math.PI / 180; return [w / 2 + R * Math.cos(t), h / 2 + R * Math.sin(t)]; });
  const s = fig(0); c.beginPath(); for (const p of s) c.lineTo(...p); c.fillStyle = color("--tierra"); c.fill();
  const nota = !cir && seNota(n, a); linea(c, fig(a), nota ? "--bola" : "--borde", 3, [7, 5]);
  $("leeFigura").textContent = cir ? "No se nota. Con un círculo no se nota nunca." : nota ? `Se nota. Hay ${n} giros que no se notan en una vuelta entera.` : "No se nota.";
});

// Bolita sobre un piso de altura A cos(4x), y opcionalmente también A cos(4y). Sin roce.
const ch = {}; const tirar14 = () => Object.assign(ch, { x: 0.4, y: 0.3, vx: 1.1, vy: 0.45, t: 0, hist: [], huella: [] });
function rodar14(dt, dos) {
  for (let k = Math.round(dt / 0.002); k > 0; k--) { ch.vx += 1.2 * Math.sin(4 * ch.x) * 0.002; if (dos) ch.vy += 1.2 * Math.sin(4 * ch.y) * 0.002; ch.x += ch.vx * 0.002; ch.y += ch.vy * 0.002; }
  ch.t += dt; ch.hist.push([ch.t, ch.vx, ch.vy]); if (ch.hist.length > 700) ch.hist.shift(); ch.huella.push([ch.x, ch.y]); if (ch.huella.length > 60) ch.huella.shift();
}
tirar14(); alMover("ambas", tirar14);
juego(["chapa14", "veloc14"], dt => { if (dt) rodar14(dt, marcado("ambas")); }, () => {
  const dos = marcado("ambas"), v = [0, 1].map(k => color(k ? "--borde" : "--tierra").trim()).map(s => [1, 3, 5].map(k => parseInt(s.slice(k, k + 2), 16)));
  let [c, w, h] = pintar("chapa14", 160, 80, (i, j) => { const z = (Math.cos(i / 20 * 2 * Math.PI / 1.0) + (dos ? Math.cos(j / 20 * 2 * Math.PI) : 1)) / 4 + 0.5; return v[0].map((a, k) => a + (v[1][k] - a) * z * 0.6); });
  const L = Math.PI / 2, W = 8 * L, H = 4 * L, m = (a, b) => ((a % b) + b) % b, X = x => m(x, W) / W * w, Y = y => h - m(y, H) / H * h;
  ch.huella.forEach(([x, y], k) => punto(c, X(x), Y(y), 1 + k / 40, "--texto")); punto(c, X(ch.x), Y(ch.y), 7);
  [c, w, h] = limpiar("veloc14"); if (!ch.hist.length) return; const t0 = ch.hist[0][0], T = Math.max(8, ch.t - t0), py = u => h - 8 - (u + 0.6) / 2.6 * (h - 14);
  linea(c, ch.hist.map(p => [(p[0] - t0) / T * w, py(p[1])]), "--bola"); linea(c, ch.hist.map(p => [(p[0] - t0) / T * w, py(p[2])]), "--otra");
  $("leeChapa14").textContent = `Velocidad hacia la derecha (naranja): ${coma(ch.vx, 2)}. Hacia arriba (azul): ${coma(ch.vy, 2)}.`;
}, tirar14);
</script>
