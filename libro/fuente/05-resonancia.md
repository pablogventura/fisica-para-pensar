# Resonancia

> Cómo un empujón chico, dado a tiempo, termina moviendo algo enorme.

Una criatura de seis años puede hamacar a un adulto. No tiene fuerza para levantarlo ni un palmo, y sin embargo, en un minuto lo tiene volando. No empuja fuerte. Empuja **cuando corresponde**.

## Probá vos

El botón da siempre el mismo empujón, hacia la derecha. Tratá de llegar lo más alto posible. Después probá apretar rápido y sin mirar.

@juego
@lienzo hamaca|270|Una hamaca que se mueve cuando apretás el botón
@lectura leeHamaca
@botones empujar:Empujar
@fin

Si empujás cuando va hacia la derecha, cada empujón suma. Si empujás cuando viene hacia vos, la frenás. Apretar al azar da casi lo mismo que no hacer nada: la mitad de los empujones deshace lo que hizo la otra mitad.

## De dónde sale el ritmo

Un ritmo propio necesita dos ingredientes. Algo que **devuelva** a la posición de descanso, y algo que se **pase de largo**. Lo segundo es la [inercia](02-inercia.html): al llegar al centro, la hamaca viene rápido y nadie la frena justo ahí. Sigue, sube del otro lado, y todo empieza de nuevo.

Si lo que devuelve es más fuerte, la vuelta es más rápida. Por eso una cuerda tensa suena más aguda. Si hay más inercia, la vuelta es más lenta. Por eso las cuerdas graves son gordas.

¿Y una hamaca con un adulto en lugar de una criatura? El peso la devuelve con más fuerza, pero también hay más inercia para mover, en la misma proporción. Las dos cosas se cancelan, y el ritmo queda casi igual. Lo que cambia el ritmo de una hamaca es el largo de las cadenas: con cadenas cuatro veces más largas, cada vuelta tarda el doble.

El ritmo no lo elige quien empuja. **Está en el sistema**, escrito en cómo está hecho, y se puede averiguar sin empujarlo casi nada: dale un golpecito y mirá.

## Por qué funciona

Una hamaca, una copa, un edificio, el agua de una bañera: cada uno va y viene a su ritmo, que casi no depende de qué tan fuerte lo hayas movido.

Un empujón a ese mismo ritmo encuentra al sistema siempre en el mismo punto de la vuelta. Todos los empujones llegan a favor y se **acumulan**. A cualquier otro ritmo, el empuje empieza a favor, se va corriendo, y al rato llega en contra. Lo que dio lo vuelve a quitar.

¿Y hasta dónde crece? Hasta que el roce, que aumenta con el movimiento, se lleva en cada vuelta lo mismo que el empujón agrega. **El tamaño final no lo decide la fuerza del empujón solo, sino la fuerza comparada con las pérdidas.** Con pocas pérdidas, un empujón mínimo llega muy lejos.

## Un motor que empuja

Ahora empuja un motor, siempre con la misma fuerza. Vos elegís el ritmo. El ritmo propio del sistema es 1. Antes de probar, apostá:

1. Si el motor va al doble del ritmo propio, ¿el movimiento es más grande, más chico o igual?
2. Si aumentás el roce, ¿qué cambia más: lo que pasa cerca de 1, o lo que pasa lejos?

@juego
@lienzo resorte|130|Una bolita sujeta a un resorte que se mueve de lado a lado
@lienzo curva|170|Tamaño del movimiento según el ritmo del motor
@lectura leeCurva
@rango ritmo|Ritmo del motor|0.2|2.5|0.01|0.5
@rango roce5|Roce|0.05|0.8|0.01|0.12
@fin

? 1. ¿Al doble de ritmo?
Más chico. Antes de que el sistema llegue a responder, el motor ya está tirando para el otro lado. Empujar más seguido no es empujar mejor.

? 2. ¿Qué cambia el roce?
Cambia muchísimo cerca de 1 y casi nada lejos. El roce le corta la punta a la montaña. Si algo vibra demasiado en su ritmo propio, agregar un poco de roce suele ser más eficaz que hacerlo más fuerte.

## Prestarse el movimiento

Dos péndulos cuelgan de una misma soga, así que cada uno sacude apenas al otro. Movemos solo el primero.

1. Si son del mismo largo, ¿el segundo llega a moverse tanto como el primero?
2. Si los largos son bien distintos, ¿se contagia más lento, o se contagia menos?

@juego
@lienzo dospend|190|Dos péndulos colgados de una soga
@lienzo prestamo|120|Cuánto se mueve cada péndulo a lo largo del tiempo
@lectura leeDospend
@rango largo2|Largo del segundo|0.5|1.5|0.05|1
@fin

? 1. ¿Llega a moverse tanto?
Llega a moverse **todo**. El primero se detiene por completo, y en ese momento el segundo tiene el movimiento entero. Después lo devuelve. La unión es débil, pero cada sacudida cae a tiempo, y entre todas pasan hasta la última gota.

? 2. ¿Y con largos distintos?
Se contagia menos, y por más que esperes no mejora. Las sacudidas arrancan a favor, se corren, y le sacan al segundo lo poco que le habían dado. Tener paciencia no reemplaza tener el mismo ritmo.

Algunos edificios muy altos usan esto a propósito. Llevan arriba una masa enorme, colgada o sobre resortes, con el mismo ritmo propio que el edificio. Cuando el viento lo hace oscilar, el movimiento se muda a la masa, y ahí unos amortiguadores se lo comen. No hicieron el edificio más rígido: le pusieron al lado algo que acepta el movimiento con gusto.

## Elegir entre muchos

La resonancia también sirve para **elegir**. Por el aire pasan a la vez las señales de todas las radios. La antena las recibe todas. Adentro hay un circuito con ritmo propio, y al mover el dial cambiás ese ritmo. La única emisora que se acumula es la que coincide. El resto empuja a destiempo y no junta nada.

El oído hace algo así: distintas zonas del caracol responden a distintos ritmos. Escuchar un acorde y reconocer sus notas empieza ahí.

Y hay un precio. Cuanto más selectivo es un sistema, más empujones necesita para responder, y más tarda en callarse. Un sistema muy fino es también un sistema lento.

## Lo que vuelve multiplicado

El micrófono frente a su parlante no necesita que nadie empuje a tiempo. El sistema se empuja solo. Un ruidito sale por el parlante, entra al micrófono y vuelve a salir. Lo que importa es un solo número: **por cuánto se multiplica en cada vuelta**.

Hacé un ruidito con distintos valores. ¿Qué diferencia hay entre 0,9 y 1,1?

@juego
@lienzo vueltas|190|El nivel del sonido en cada vuelta entre el parlante y el micrófono
@lectura leeVueltas
@rango gana|Ganancia por vuelta|0.5|1.3|0.05|0.8
@botones ruidito:Hacer un ruidito
@fin

Con 0,9 el ruido se apaga, y con 1,1 crece hasta que el parlante no da más. Los dos números se parecen, y los finales son opuestos. El borde está justo en uno: si cada vuelta devuelve menos de lo que recibió, todo se calma. Si devuelve más, explota, **sin importar qué tan chico fue el ruido inicial**.

Fijate también en lo que pasa cerca del borde. Con 0,95 se apaga, pero tarda muchísimo. Un sistema que cada vez demora más en calmarse está avisando que se acerca a uno, como el valle que se aplana en [Paisajes](01-paisajes.html).

Un contagio, una corrida bancaria, un rumor y una pelea se dejan pensar con ese número. Preguntar quién hizo el primer ruidito es casi siempre la pregunta equivocada. Ruiditos hay todo el tiempo.

## Para pensar otras cosas

**Mirá el ritmo antes que la fuerza.** Si algo no responde, la reacción natural es insistir más fuerte o más seguido. A veces el problema es que cada intento cae cuando el otro está volviendo. Un pedido de presupuesto hecho una semana después de cerrar el presupuesto no necesita mejores argumentos. Necesita esperar.

**Buscá los ritmos que coinciden sin querer.** Si todos los sistemas de una empresa hacen su tarea pesada a la hora en punto, la carga se suma. Cada uno por separado es inofensivo. El remedio es desparejar los horarios, y no hace falta comprar nada.

**Mirá las vueltas.** Hay discusiones como el micrófono y su parlante: cada uno responde a la respuesta del otro, un poco más alto, y el tema inicial ya no importa. No se cortan ganando un argumento. Se cortan bajando la ganancia o esperando a que pase la vuelta.

## Un caso, paso a paso

Un sistema se cae casi todos los lunes a las nueve. El equipo compró un servidor más grande, y se sigue cayendo. Antes de comprar otro:

1. **¿Qué ritmo tiene?** Lunes, nueve. Ya es una pista: lo que falla no es la capacidad promedio, sino algo que coincide.
2. **¿Quiénes empujan a la vez?** La gente que entra, el informe semanal, la copia de seguridad que alguien programó "a las nueve, que es fácil de recordar". Cada uno por separado no molesta.
3. **¿Algo se multiplica?** Cuando el sistema tarda, los programas reintentan. Cada reintento es más carga, y la carga trae más reintentos. Es el micrófono con el parlante. La ganancia pasó de uno.
4. **¿Qué se puede correr de lugar?** El informe a las siete, la copia a la madrugada. No cuesta plata.
5. **¿Cómo se baja la ganancia?** Que cada programa espere un rato más largo antes de cada reintento, y que ese rato tenga algo de azar. El azar evita que todos vuelvan juntos.
6. **¿Hay pérdidas?** Un límite que descarte pedidos cuando hay demasiados. Suena mal, y es el roce que le corta la punta a la montaña.

El servidor más grande corría el problema unas semanas. Los pasos 4 y 5 lo sacan.

## Dónde engaña

**No toda vibración grande es resonancia.** El puente de Tacoma se retorció hasta caerse en 1940 y suele usarse como ejemplo. El viento no soplaba al ritmo del puente. Soplaba parejo, y el propio movimiento del puente organizaba el viento de una manera que lo empujaba más. Se parece al micrófono con el parlante, no a la hamaca.

**El microondas no usa la resonancia del agua.** Se repite mucho, y no es así. El campo hace girar las moléculas, que se chocan y se calientan, y ocurre en un rango amplio de ritmos. Si el agua absorbiera todo en un ritmo exacto, solo se calentaría la superficie de la comida.

**"Resonar" con alguien es una metáfora.** Es linda, pero no hay un ritmo que se pueda medir. Donde la idea sí ayuda es cuando existe un ciclo real: semanas, trimestres, temporadas, turnos.

**El ritmo propio puede cambiar con el tamaño del movimiento.** En la hamaca es casi constante mientras no subas demasiado. Muy arriba, cada vuelta tarda más, y el que empuja con reloj empieza a llegar mal. Por eso conviene mirar la hamaca y no el reloj.

**Las cosas reales tienen muchos ritmos propios.** Una cuerda de guitarra tiene toda una familia, y suenan juntos. Evitar uno no asegura haber evitado los demás.

## Para tocar con las manos

Tendé una soga floja entre dos sillas y colgá de ella dos péndulos del mismo largo. Mové uno solo. En un rato se detiene, y el otro, que nadie tocó, está a pleno. Después la energía vuelve. Repetilo con largos distintos: casi no pasa nada.

## Para llevarse

- Casi todo lo que vuelve a su lugar tiene un ritmo propio.
- A ese ritmo, los empujones se suman. A cualquier otro, se deshacen.
- El límite lo ponen las pérdidas.
- El ritmo está en el sistema, no en quien empuja.
- Si algo vuelve multiplicado, lo único que importa es si el número pasa de uno.
- Antes de empujar más fuerte, fijate cuándo empujás.

## Para quedarse pensando

1. ¿Qué cosa que intentás mover tiene un ritmo que nunca miraste?
2. ¿Dónde se te juntan en el mismo momento cosas que podrían repartirse?
3. Los soldados rompen el paso al cruzar un puente. ¿Qué sería "romper el paso" en un grupo que se está agitando solo?

<script>
// Hamaca: péndulo de ángulo a, con un poco de roce. El ritmo propio es de unos 2 segundos por vuelta.
const W = Math.PI, h1 = { a: 0.05, v: 0, tope: 0.05, max: 0.05 };
function pasoHamaca(dt) {
  const n = Math.max(1, Math.ceil(dt / 0.004)), d = dt / n;
  for (let k = 0; k < n; k++) {
    h1.v += (-W * W * Math.sin(h1.a) - 0.08 * h1.v) * d; h1.a += h1.v * d;
  }
  h1.tope = Math.acos(Math.max(-1, Math.cos(h1.a) - h1.v ** 2 / (2 * W * W)));
  h1.max = Math.max(h1.max, h1.tope);
}
alPulsar("empujar", () => { if (h1.tope < 1.5) h1.v += 0.25; });
juego(["hamaca"], pasoHamaca, () => {
  const [c, w, h] = limpiar("hamaca"), L = h - 60, x0 = w / 2, y0 = 16, arco = [];
  for (let k = -20; k <= 20; k++) { const a = k / 20 * h1.tope; arco.push([x0 + L * Math.sin(a), y0 + L * Math.cos(a)]); }
  linea(c, arco, "--linea", 2, [4, 5]);
  const x = x0 + L * Math.sin(h1.a), y = y0 + L * Math.cos(h1.a);
  linea(c, [[x0 - 40, y0], [x0 + 40, y0]], "--texto", 3); linea(c, [[x0, y0], [x, y]], "--texto", 1.5);
  punto(c, x, y, 14);
  flecha(c, x0 - 25, h - 14, 50, 0, "--otra"); texto(c, "empuja hacia acá", x0 + 32, h - 10);
  $("leeHamaca").textContent = `Ahora llega a ${Math.round(h1.tope * 57.3)} grados. Tu máximo: ${Math.round(h1.max * 57.3)}.`;
}, () => Object.assign(h1, { a: 0.05, v: 0, max: 0.05 }));

// Motor: x'' = -x - roce x' + fuerza cos(ritmo t), con fuerza 0,1.
const FZ = 0.1, r1 = { x: 0, v: 0, fase: 0, tam: 0 };
const respuesta = (w, g) => FZ / Math.hypot(1 - w * w, g * w);
function pasoMotor(dt, w, g) {
  const n = Math.max(1, Math.ceil(dt / 0.005)), d = dt / n;
  for (let k = 0; k < n; k++) {
    r1.v += (-r1.x - g * r1.v + FZ * Math.cos(r1.fase)) * d; r1.x += r1.v * d; r1.fase += w * d;
  }
  r1.tam = Math.hypot(r1.x, r1.v);
}
juego(["resorte", "curva"], dt => pasoMotor(dt * 4, val("ritmo"), val("roce5")), () => {
  let [c, w, h] = limpiar("resorte"); const y = h / 2, E = w * 0.42 / 1.7, x = w / 2 + Math.max(-1.7, Math.min(1.7, r1.x)) * E, res = [[0, y]];
  for (let k = 0; k <= 24; k++) res.push([8 + (x - 24) * k / 24, y + (k % 2 ? 9 : -9)]);
  res.push([x - 10, y]); linea(c, res, "--borde", 1.5); linea(c, [[w / 2, 10], [w / 2, h - 10]], "--linea", 1, [4, 5]);
  punto(c, x, y, 12); flecha(c, x, y + 32, Math.cos(r1.fase) * 45, 0, "--otra"); 
  [c, w, h] = limpiar("curva"); const g = val("roce5"), W0 = val("ritmo");
  const px = u => 6 + (u - 0.2) / 2.3 * (w - 12), py = u => h - 22 - Math.min(u, 2.1) / 2.1 * (h - 42), ps = [];
  for (let u = 0.2; u <= 2.5; u += 0.01) ps.push([px(u), py(respuesta(u, g))]);
  linea(c, [[0, py(0)], [w, py(0)]], "--linea", 1); linea(c, ps); punto(c, px(W0), py(respuesta(W0, g)), 6);
  texto(c, "Tamaño del movimiento", 0, 13); texto(c, "ritmo →", 0, h - 5); texto(c, "1", px(1), h - 5, "center");
  $("leeCurva").textContent = `A la larga, el movimiento es ${coma(respuesta(W0, g) / FZ)} veces lo que daría la misma fuerza sostenida sin ritmo.`;
}, () => Object.assign(r1, { x: 0, v: 0, fase: 0 }));
// Dos péndulos unidos por una soga floja. El primero tiene ritmo 1; el segundo, según su largo.
const LAZO = 0.12, d5 = { a: 1, b: 0, u: 0, v: 0, t: 0, hist: [] };
const mover5 = () => Object.assign(d5, { a: 1, b: 0, u: 0, v: 0, t: 0, hist: [] });
const partes5 = L => [(d5.u ** 2 + d5.a ** 2) / 2, (d5.v ** 2 + d5.b ** 2 / L) / 2, LAZO * (d5.a - d5.b) ** 2 / 2];
function pasoDos(dt, L) {
  const n = Math.max(1, Math.ceil(dt / 0.01)), d = dt / n, fa = () => -d5.a - LAZO * (d5.a - d5.b), fb = () => -d5.b / L + LAZO * (d5.a - d5.b);
  for (let k = 0; k < n; k++) { d5.u += fa() * d / 2; d5.v += fb() * d / 2; d5.a += d5.u * d; d5.b += d5.v * d; d5.u += fa() * d / 2; d5.v += fb() * d / 2; }
  d5.t += dt; const [p, q] = partes5(L); d5.hist.push([d5.t, p, q]); while (d5.hist[0][0] < d5.t - 90) d5.hist.shift();
}
alMover("largo2", mover5);
juego(["dospend", "prestamo"], dt => pasoDos(dt * 3, val("largo2")), () => {
  let [c, w, h] = limpiar("dospend"); const L = val("largo2"), l0 = (h - 45) / 1.5;
  c.beginPath(); c.moveTo(w * 0.12, 6); c.quadraticCurveTo(w / 2, 32, w * 0.88, 6); c.strokeStyle = color("--texto"); c.lineWidth = 2; c.stroke();
  for (const [x, a, l, col] of [[w * 0.35, d5.a, l0, "--bola"], [w * 0.65, d5.b, l0 * L, "--otra"]]) {
    const A = a * 0.4, X = x + l * Math.sin(A), Y = 18 + l * Math.cos(A); linea(c, [[x, 18], [X, Y]], "--texto", 1.5); punto(c, X, Y, 11, col);
  }
  [c, w, h] = limpiar("prestamo"); const t0 = Math.max(0, d5.t - 90), py = u => h - 6 - Math.min(u, 0.6) / 0.6 * (h - 26);
  linea(c, d5.hist.map(p => [(p[0] - t0) / 90 * w, py(p[1])]), "--bola"); linea(c, d5.hist.map(p => [(p[0] - t0) / 90 * w, py(p[2])]), "--otra");
  texto(c, "Energía de cada péndulo", 0, 13);
  const max = Math.max(0, ...d5.hist.map(p => p[2])) / 0.56;
  $("leeDospend").textContent = `Lo más que recibió el segundo: ${Math.min(100, Math.round(100 * max))} % del movimiento.`;
}, mover5);

// Vuelta de sonido: cada vuelta multiplica por la ganancia, hasta el tope del parlante.
const TOPE5 = 100, vu = { niveles: [], t: 0 };
const vuelta5 = (n, g) => Math.min(TOPE5, n * g);
alPulsar("ruidito", () => { vu.niveles = [1]; vu.t = 0; }); alMover("gana", () => { vu.niveles = []; });
juego(["vueltas"], dt => { vu.t += dt; if (vu.t > 0.12 && vu.niveles.length && vu.niveles.length < 60) { vu.t = 0; vu.niveles.push(vuelta5(vu.niveles.at(-1), val("gana"))); } }, () => {
  const [c, w, h] = limpiar("vueltas"), a = w / 60, tope = Math.max(2, ...vu.niveles), y1 = h - 20 - (h - 45) / tope;
  vu.niveles.forEach((n, k) => { const H = n / tope * (h - 45); caja(c, k * a, h - 20 - H, a - 1, H, "--bola"); });
  linea(c, [[0, h - 20], [w, h - 20]], "--borde", 1); linea(c, [[0, y1], [w, y1]], "--suave", 1, [4, 5]);
  texto(c, "Nivel. La línea punteada es el ruidito inicial", 0, 13); texto(c, "vueltas →", 0, h - 5);
  const n = vu.niveles.at(-1);
  $("leeVueltas").textContent = n === undefined ? "En silencio." : `Después de ${vu.niveles.length - 1} vueltas, el sonido es ${coma(n, n < 1 ? 3 : 1)} veces el ruidito inicial.` + (n >= TOPE5 ? " El parlante no da más." : "");
}, () => { vu.niveles = []; });
</script>
