# Campos

> Cómo se afectan dos cosas que no se tocan.

Acercás un imán a un clavo. Antes de tocarlo, el clavo salta. En el medio no hay nada: ni un hilo, ni aire que haga falta. ¿Cómo se *enteró* el clavo de que el imán estaba ahí?

Y una pregunta más grande. El Sol no puede desaparecer así nomás, pero imaginemos que sí. Si pasara en este instante, ¿cuándo dejaríamos de girar a su alrededor?

## Apostá antes de tocar

Abajo hay dos cargas eléctricas. Arrastralas. Las flechas muestran para dónde sería empujada una bolita positiva puesta en cada lugar.

1. ¿Hay algún punto donde la bolita no sería empujada para ningún lado, con las dos cargas iguales?
2. Si te alejás al doble de una carga, ¿la flecha es la mitad de fuerte?

@juego
@lienzo mapa|300|Flechas que muestran el campo de dos cargas que se pueden arrastrar
@lectura leeMapa
@opcion signo|La segunda carga es del signo contrario|si
@fin

? 1. ¿Hay un punto sin empuje?
Sí. Con dos cargas iguales, justo en el medio los dos empujones se contrarrestan. Si una es del signo contrario, en el medio se refuerzan.

? 2. ¿La mitad?
Mucho menos: la cuarta parte. Al doble de distancia, la misma influencia tiene que cubrir una superficie cuatro veces más grande. Es la cuenta de [Escalas](04-escalas.html). Lo mismo le pasa a la luz de una vela.

## Un número en cada lugar

La idea de *campo* parece abstracta y la usás a diario. Un mapa del tiempo tiene una temperatura en cada punto. Eso es un campo de temperatura. El viento es un campo de flechas: en cada lugar, para dónde y con qué fuerza.

El salto de la física fue tomarlo en serio. El imán no actúa sobre el clavo. El imán cambia el espacio que lo rodea, y el clavo responde **a lo que hay donde está el clavo**. Nunca se entera del imán. Solo conoce su propio lugar.

Parece una manera rebuscada de decir lo mismo. No lo es, y se ve cuando algo cambia.

## Contar desde afuera

Tocá el dibujo para poner una burbuja imaginaria. La cuenta suma todo el campo que sale por la superficie de la burbuja y resta todo el que entra.

1. ¿Cuánto da si la burbuja encierra la carga positiva? ¿Cambia si la hacés más grande, sin tocar la otra?
2. ¿Y si no encierra ninguna, pero está pegada a una?

@juego
@lienzo burbuja|270|Dos cargas y una burbuja imaginaria que se pone tocando
@lectura leeBurbuja
@rango radio12|Tamaño de la burbuja|0.3|5|0.1|1.2
@fin

? 1. ¿Cuánto da?
Uno, siempre. Más cerca el campo es fuerte y la burbuja chica. Más lejos el campo es débil y la burbuja grande. Las dos cosas se compensan justo.

? 2. ¿Y si no encierra nada?
Cero, aunque el campo ahí sea fortísimo. Todo lo que entra por un lado sale por el otro.

Si encierra a las dos, también da cero, porque son opuestas. La cuenta solo se entera del total de adentro. **Mirando nada más que el borde se sabe cuánto hay adentro, sin abrir.** No se sabe cómo está acomodado.

Es la versión con campos de *entra, sale, se junta*, de [Lo que se conserva](03-conservacion.html). Una auditora que controla las puertas de un depósito puede saber cuánto queda sin contar los estantes. Y si le da distinto de cero donde no debería, sabe que adentro hay algo que nadie declaró.

## La noticia tarda

La fuente de la izquierda da una sacudida. Hay dos boyas, una a tres veces la distancia de la otra. Apostá: ¿se mueven a la vez?

@juego
@lienzo charco|250|Una superficie donde se propaga la sacudida de una fuente hacia dos boyas
@lectura leeCharco
@botones sacudir:Sacudir la fuente
@fin

La de lejos se entera después, y tarda el triple. La sacudida no salta de la fuente a la boya. Cada pedacito mueve solo a los de al lado, y la noticia avanza paso a paso.

Con lo eléctrico, lo magnético y la gravedad es igual, y el paso es la velocidad de la luz. Si el Sol desapareciera, seguiríamos girando alrededor de *nada* durante unos ocho minutos. También seguiríamos viéndolo. Durante ese rato la influencia ya no tiene dueño: está en camino.

## Reglas de vecindario

Esto cambia la forma de las explicaciones. Una ley de "acción a distancia" dice: *este objeto afecta a aquel otro, lejísimos, al instante*. Una ley de campo dice: *lo que pasa acá depende de lo que hay acá y justo al lado*. Nada más.

Las leyes fundamentales que conocemos son de la segunda clase. Todo lo que parece llegar lejos es una cadena de pasos cortos.

Podés construir un campo entero así. Cada celda de esta chapa hace una sola cosa: ponerse a la temperatura promedio de sus cuatro vecinas. Tocá para apoyar algo caliente o algo frío. El borde está siempre tibio.

Apostá: ¿puede aparecer un lugar más caliente que lo que apoyaste, o un pico de calor lejos de todo?

@juego
@lienzo chapa|250|Una chapa donde cada celda toma el promedio de sus vecinas
@lectura leeChapa
@opcion frio12|Apoyar algo frío
@botones limpia12:Sacar todo
@fin

No puede. Un pico sería una celda más caliente que todas sus vecinas, y eso contradice la única regla que hay, que es ser el promedio. Los extremos están siempre en las fuentes o en el borde. Así que si ves un pico, **ahí hay algo**. No hizo falta conocer la forma de la chapa.

El campo eléctrico en una zona vacía cumple una regla de la misma familia. Y sirve como pista en general: donde cada parte solo promedia a sus vecinas, nada se destaca por sí solo. Si un barrio, un turno o una sucursal sobresale mucho de lo que la rodea, no es por contagio. Buscá la fuente.

Quien haya visto un autómata celular reconoce el estilo: cada celda mira solo a sus vecinas, y emergen figuras que cruzan toda la pantalla. Y hay una velocidad máxima, porque nada puede avanzar más de una celda por paso. La comparación se rompe en que los campos, hasta donde se sabe, no tienen celdas.

## ¿Dónde está la energía?

Juntás dos imanes que se rechazan. Cuesta trabajo, y si los soltás, te lo devuelven. ¿Dónde estuvo guardado mientras tanto? En los imanes no cambió nada: son los mismos dos pedazos de metal.

La respuesta de la física es que estaba **en el campo**, en el espacio de alrededor. La luz del Sol te calienta la cara ocho minutos después de salir. Durante esos ocho minutos, esa energía ya no está en el Sol y todavía no está en tu cara. Está en el medio, en el campo. Si no la anotáramos ahí, las cuentas no cerrarían durante ocho minutos.

Por eso los físicos terminaron tratando a los campos como cosas de verdad, tan reales como una piedra. Tienen energía, empujan, viajan y siguen cuando el objeto ya no está.

## Para pensar otras cosas

**Preguntá por el camino.** Cuando se dice "la dirección decidió y la gente se desmotivó", falta el medio. ¿Qué cambió en el lugar donde está cada persona: su horario, su jefe directo, lo que escuchó en el almuerzo? Nadie responde a una decisión. Cada uno responde a lo que le llega.

**Tené en cuenta el retraso.** Lo que ves de algo lejano es como era cuando salió la noticia. Las ventas de hoy pueden responder a una decisión de hace seis meses, y la de ayer todavía está viajando. Corregir de nuevo porque "no hizo efecto" es una manera clásica de pasarse de largo.

**Se puede influir cambiando el lugar.** Las hormigas no se dan órdenes. Dejan un rastro en el piso, y la siguiente responde al piso. Un cartel, un formulario o un sendero marcado en el pasto funcionan así. Quien los puso puede haberse ido hace años, y siguen actuando.

## Un caso, paso a paso

La dirección anunció en enero que se puede trabajar desde casa dos días por semana. En junio casi nadie lo hace. ¿No les interesa? Sigamos el campo:

1. **¿Qué hay en el lugar de cada persona?** No el anuncio, que quedó en un correo de enero. Lo que hay es una jefa que nunca lo mencionó y tres compañeros que van todos los días.
2. **¿Por qué camino viajó la noticia?** De la dirección a las gerencias, y de ahí a cada equipo. ¿En qué paso se debilitó?
3. **¿Cuánto tarda en llegar?** Si cada nivel lo comenta en su reunión mensual y hay cuatro niveles, cuatro meses. En marzo era lógico que no se notara.
4. **¿Hay un pico?** Un solo equipo lo usa muchísimo. No es promedio de sus vecinos, así que ahí hay una fuente. Resulta que la jefa se queda en su casa los jueves.
5. **¿Qué conviene cambiar?** No otro correo. Que las otras jefas se queden en su casa un jueves cambia lo que hay en el lugar de cada uno.
6. **¿Qué va a seguir actuando después?** Si la planilla de horarios trae las dos opciones, el efecto continúa aunque cambie la dirección.

La pregunta "¿por qué no quieren?" se convirtió en "¿qué les llega?".

## Dónde engaña

**Un campo no es una sustancia que llena el espacio.** Durante mucho tiempo se buscó un material que ondulara para llevar la luz, y no apareció. El campo no está hecho de otra cosa, al menos hasta donde sabemos.

**Las flechas son un dibujo.** El espacio no tiene flechitas ni líneas. Lo real es qué le pasaría a algo puesto ahí.

**"Campo de energía" tiene un uso serio y otro que no.** Un campo físico se mide con un aparato y da el mismo número a cualquiera. Si solo lo percibe la persona que lo ofrece, es otra cosa con el nombre prestado.

**La gente no solo tiene vecinos.** Un mensaje puede llegar a un millón de personas a la vez. En lo social el vecindario existe, pero no se parece a un mapa.

## Para tocar con las manos

Poné un imán debajo de una hoja y espolvoreá limaduras de hierro o virulana cortada muy fina. Tocá apenas la hoja para que se acomoden. Protegé el imán con una bolsa, porque después no hay forma de limpiarlo.

Con el teléfono podés ir más lejos. Casi todos tienen un magnetómetro, y hay aplicaciones que muestran el valor. Acercá un imán de a un centímetro por vez y anotá. Baja muchísimo más rápido que con una carga sola, porque un imán siempre tiene los dos polos y de lejos casi se contrarrestan. Todavía no tomamos esos datos.

## Para llevarse

- Cada cosa responde a lo que hay en su lugar.
- Lo que llega lejos va de vecino en vecino, y tarda.
- Lo que ves lejos es viejo.
- Mirando el borde se sabe cuánto hay adentro, y no cómo está acomodado.
- Si cada uno promedia a sus vecinos, un pico delata una fuente.
- Para influir, a veces conviene cambiar el lugar y no hablarle a la cosa.

## Para quedarse pensando

1. ¿Qué rastro dejado por alguien que ya no está te sigue indicando el camino?
2. ¿En qué estás corrigiendo sin esperar a que llegue el efecto anterior?
3. Si el campo sigue existiendo cuando la fuente ya no está, ¿qué quiere decir "ahora" para dos lugares lejanos?

<script>
// Campo de cargas puntuales en un plano de 12 por 6: cada una empuja con 1 / distancia².
const cargas = [{ x: 4, y: 3, q: 1 }, { x: 8, y: 3, q: -1 }];
function campo12(x, y) {
  let a = 0, b = 0;
  for (const p of cargas) { const dx = x - p.x, dy = y - p.y, r = Math.max(0.15, Math.hypot(dx, dy)); a += p.q * dx / r ** 3; b += p.q * dy / r ** 3; }
  return [a, b];
}
let tomada = null; const lm = $("mapa"); lm.style.touchAction = "none"; lm.style.cursor = "grab";
const donde = e => { const c = lm.getBoundingClientRect(); return [(e.clientX - c.left) / c.width * 12, (e.clientY - c.top) / c.height * 6]; };
lm.addEventListener("pointerdown", e => { const [x, y] = donde(e); tomada = cargas.reduce((a, b) => Math.hypot(a.x - x, a.y - y) < Math.hypot(b.x - x, b.y - y) ? a : b); lm.setPointerCapture(e.pointerId); });
lm.addEventListener("pointermove", e => { if (tomada) { const [x, y] = donde(e); tomada.x = Math.max(0.3, Math.min(11.7, x)); tomada.y = Math.max(0.3, Math.min(5.7, y)); } });
lm.addEventListener("pointerup", () => { tomada = null; });
juego(["mapa"], fijo, () => {
  cargas[1].q = marcado("signo") ? -1 : 1;
  const [c, w, h] = limpiar("mapa"), ex = w / 12, ey = h / 6, n = w < 450 ? 0.8 : 0.5;
  for (let x = n / 2; x < 12; x += n) for (let y = 0.25; y < 6; y += 0.5) {
    if (cargas.some(p => Math.hypot(x - p.x, y - p.y) < 0.45)) continue;
    const [a, b] = campo12(x, y), F = Math.hypot(a, b); if (F < 1e-4) continue;
    const L = 5 + 15 * Math.min(1, F * 1.5), u = a / F * L, v = b / F * L;
    flecha(c, x * ex - u / 2, y * ey - v / 2, u, v, F > 0.12 ? "--borde" : "--linea", Math.min(3, 1 + 2 * F));
  }
  for (const p of cargas) { punto(c, p.x * ex, p.y * ey, 13, p.q > 0 ? "--bola" : "--otra"); c.font = "600 20px Libro,serif"; texto(c, p.q > 0 ? "+" : "−", p.x * ex, p.y * ey + 6, "center", "--fondo"); }
  const [a, b] = campo12((cargas[0].x + cargas[1].x) / 2, (cargas[0].y + cargas[1].y) / 2);
  $("leeMapa").textContent = `Las flechas largas y gruesas marcan más empuje. En el punto medio entre las cargas: ${Math.hypot(a, b) < 0.01 ? "ninguno" : coma(Math.hypot(a, b), 2)}.`;
});

// Superficie elástica: cada celda es empujada solo por sus cuatro vecinas.
const CX = 160, CY = 70, C2 = 0.25; let a12 = new Float32Array(CX * CY), b12 = a12.slice(), n12 = 1e9;
const F12 = [15, 35], BOYAS = [[55, 35], [135, 35]], llegada = [null, null];
function sacudir12() { a12.fill(0); b12.fill(0); n12 = 0; llegada[0] = llegada[1] = null; }
function pasos12(n) {
  for (; n > 0; n--) {
    const s = a12.slice();
    for (let y = 1; y < CY - 1; y++) for (let x = 1; x < CX - 1; x++) {
      const k = y * CX + x, borde = Math.min(x, y, CX - 1 - x, CY - 1 - y), g = borde < 10 ? 0.02 * (10 - borde) : 0;
      s[k] = (2 * a12[k] - (1 - g / 2) * b12[k] + C2 * (a12[k - 1] + a12[k + 1] + a12[k - CX] + a12[k + CX] - 4 * a12[k])) / (1 + g / 2);
    }
    if (n12 < 40) s[F12[1] * CX + F12[0]] = 3 * Math.sin(n12 / 40 * 2 * Math.PI);
    b12 = a12; a12 = s; n12++;
    BOYAS.forEach(([x, y], i) => { if (llegada[i] === null && Math.abs(a12[y * CX + x]) > 0.04) llegada[i] = n12; });
  }
}
alPulsar("sacudir", sacudir12);
let resto12 = 0;
juego(["charco"], dt => { resto12 += dt * 90; const n = Math.floor(resto12); resto12 -= n; if (n12 < 700) pasos12(n); }, () => {
  const [c, w, h] = pintar("charco", CX, CY, (i, j) => { const z = Math.max(-1, Math.min(1, a12[j * CX + i] * 2)); return [70 + 70 * z, 125 + 90 * z, 155 + 90 * z]; });
  const X = i => i / CX * w, Y = j => j / CY * h;
  punto(c, X(F12[0]), Y(F12[1]), 7, "--texto");
  BOYAS.forEach(([x, y]) => { c.beginPath(); c.arc(X(x), Y(y) - a12[y * CX + x] * 40, 8, 0, 7); c.fillStyle = "#e0572f"; c.fill(); });
  $("leeCharco").textContent = n12 > 1e8 ? "Todo quieto." : `Tiempo: ${n12}. ` + llegada.map((t, i) => `Boya ${i ? "lejana" : "cercana"}: ${t ? "se movió en " + t : "todavía no se enteró"}.`).join(" ");
}, () => { sacudir12(); n12 = 1e9; });
// Burbuja: esfera de verdad, en tres dimensiones, vista de frente. La cuenta suma el campo que atraviesa su superficie.
const Q12 = [{ x: 4, y: 3, q: 1 }, { x: 8, y: 3, q: -1 }], bu = { x: 4.4, y: 3.2 };
function flujo12(x, y, r) {
  let s = 0; const N = 60, M = 120;
  for (let i = 0; i < N; i++) { const z = -1 + 2 * (i + 0.5) / N, o = Math.sqrt(1 - z * z);
    for (let j = 0; j < M; j++) { const a = (j + 0.5) / M * 2 * Math.PI, u = [o * Math.cos(a), o * Math.sin(a), z];
      for (const p of Q12) { const d = [x + r * u[0] - p.x, y + r * u[1] - p.y, r * u[2]], R = Math.hypot(...d); s += p.q * (d[0] * u[0] + d[1] * u[1] + d[2] * u[2]) / R ** 3; } } }
  return s * r * r / (N * M); // en unidades de una carga
}
const lb = $("burbuja"); lb.style.cursor = "pointer";
$("burbuja").addEventListener("click", e => { const c = lb.getBoundingClientRect(); bu.x = (e.clientX - c.left) / c.width * 12; bu.y = (e.clientY - c.top) / c.height * 6; });
juego(["burbuja"], fijo, () => {
  const [c, w, h] = limpiar("burbuja"), r = val("radio12"), ex = w / 12, ey = h / 6, e = Math.min(ex, ey), n = 40;
  const X = p => w / 2 + (p.x - 6) * e, Y = p => h / 2 + (p.y - 3) * e, B = { x: 6 + (bu.x - 6) * ex / e, y: 3 + (bu.y - 3) * ey / e };
  for (let k = 0; k < n; k++) {
    const a = k / n * 2 * Math.PI, x = B.x + r * Math.cos(a), y = B.y + r * Math.sin(a); let fx = 0, fy = 0;
    for (const p of Q12) { const R = Math.max(0.2, Math.hypot(x - p.x, y - p.y)); fx += p.q * (x - p.x) / R ** 3; fy += p.q * (y - p.y) / R ** 3; }
    const F = Math.hypot(fx, fy), L = 6 + 20 * Math.min(1, F), sale = fx * Math.cos(a) + fy * Math.sin(a) > 0;
    flecha(c, X({ x }), Y({ y }), fx / F * L, fy / F * L, sale ? "--bola" : "--otra", 1.5);
  }
  c.beginPath(); c.arc(X(B), Y(B), r * e, 0, 7); c.strokeStyle = color("--texto"); c.lineWidth = 2; c.stroke();
  for (const p of Q12) { punto(c, X(p), Y(p), 12, p.q > 0 ? "--bola" : "--otra"); c.font = "600 20px Libro,serif"; texto(c, p.q > 0 ? "+" : "−", X(p), Y(p) + 6, "center", "--fondo"); }
  if (Q12.some(p => Math.abs(Math.hypot(B.x - p.x, B.y - p.y) - r) < 0.12)) { $("leeBurbuja").textContent = "La burbuja pasa justo por una carga. Movela un poco."; return; }
  const f = Math.round(flujo12(B.x, B.y, r) * 10) / 10 || 0;
  $("leeBurbuja").textContent = `Sale menos entra: ${coma(f).replace("-", "−")}. Naranja sale, azul entra.`;
});

// Chapa: cada celda libre toma el promedio de sus cuatro vecinas. El borde queda en 0.
const TX = 64, TY = 34, T12 = new Float32Array(TX * TY), fija12 = new Float32Array(TX * TY).fill(NaN);
function apoyar12(x, y, v) { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const X = x + i, Y = y + j; if (X > 0 && X < TX - 1 && Y > 0 && Y < TY - 1) fija12[Y * TX + X] = T12[Y * TX + X] = v; } }
function sacar12() { T12.fill(0); fija12.fill(NaN); }
function promediar12(n) { for (; n > 0; n--) for (let y = 1; y < TY - 1; y++) for (let x = 1; x < TX - 1; x++) { const k = y * TX + x; if (Number.isNaN(fija12[k])) T12[k] = (T12[k - 1] + T12[k + 1] + T12[k - TX] + T12[k + TX]) / 4; } }
const empezar12 = () => { sacar12(); apoyar12(18, 14, 1); apoyar12(45, 20, -1); };
empezar12();
alPulsar("limpia12", sacar12); $("chapa").style.cursor = "pointer";
$("chapa").addEventListener("click", e => { const c = $("chapa").getBoundingClientRect(); apoyar12(Math.floor((e.clientX - c.left) / c.width * TX), Math.floor((e.clientY - c.top) / c.height * TY), marcado("frio12") ? -1 : 1); });
juego(["chapa"], () => promediar12(6), () => {
  const [c, w, h] = pintar("chapa", TX, TY, (i, j) => { const v = T12[j * TX + i], a = Math.sqrt(Math.abs(v)); return v > 0 ? [235 - 20 * a, 230 - 150 * a, 222 - 175 * a] : [235 - 190 * a, 230 - 120 * a, 222 - 60 * a]; });
  const M = Math.max(...T12);
  $("leeChapa").textContent = M <= 0 ? "No hay nada caliente apoyado." : "El lugar más caliente es algo que apoyaste. Nunca aparece otro en el medio.";
}, empezar12);
</script>
