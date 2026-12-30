# Inercia

> Moverse no necesita explicación. Cambiar, sí.

Un barco avanza parejo por un mar tranquilo. Arriba de todo del mástil, alguien suelta una piedra. No la tira: abre la mano. Mientras la piedra cae, el barco sigue avanzando.

¿Cae al pie del mástil, o más atrás?

## Apostá antes de tocar

1. Con el barco a velocidad pareja, ¿dónde cae la piedra?
2. ¿Qué camino dibuja en el aire para alguien que mira desde la costa? ¿Y para alguien que va en el barco?
3. Si el barco frena justo cuando se suelta la piedra, ¿dónde cae?

@juego
@lienzo barco|300|Un barco con un mástil del que cae una piedra
@lectura leeBarco
@rango vel|Velocidad del barco|0|8|0.5|5
@opcion abordo|Mirar desde el barco
@opcion frena|El barco frena cuando se suelta la piedra
@botones soltar:Soltar la piedra
@fin

? 1. ¿Dónde cae?
Al pie del mástil, vaya el barco a la velocidad que vaya. Antes de soltarla, la piedra ya avanzaba con el barco. Al abrir la mano nadie le quitó ese movimiento, así que sigue avanzando mientras cae. El aire la atrasa un poco, y en la simulación no hay aire.

? 2. ¿Qué camino hace?
Desde la costa, una curva. Desde el barco, una línea recta hacia abajo. Las dos descripciones son correctas. Ninguna de las dos personas puede reclamar que la suya es la verdadera.

? 3. ¿Y si el barco frena?
Cae más adelante. Parece que algo empujó la piedra, pero la piedra no hizo nada distinto. El que cambió fue el barco.

## La pregunta estaba al revés

Durante siglos se preguntó qué mantiene en movimiento a las cosas. Es una pregunta razonable: si dejás de empujar un mueble, se para. Parece que moverse cuesta.

Pero el mueble no se para porque dejaste de empujar. Se para porque el piso lo frena. Sobre una alfombra se detiene enseguida, sobre madera encerada sigue un poco, sobre hielo sigue mucho. Cuanto menos lo tocás, menos cambia. Llevado al extremo: si nada lo toca, no cambia nunca.

Entonces la pregunta que sirve es otra: **¿qué lo hizo cambiar?** Arrancar, frenar y doblar son cambios, y cada uno pide un responsable. Seguir igual no pide nada.

En la vida diaria no se nota porque el roce está en todos lados y trabaja en silencio. Cuando manejás a velocidad pareja, el motor no "mantiene el movimiento". Compensa, empujón por empujón, lo que el aire y las ruedas quitan. Los dos se cancelan, y el auto sigue solo.

### Dos rampas

Galileo lo pensó con dos rampas enfrentadas, como una letra V. Una bolita baja por la primera y sube por la segunda hasta casi la misma altura. Lo poco que falta es culpa del roce.

Ahora acostá un poco la segunda rampa. Para llegar a la misma altura, la bolita tiene que recorrer más camino, y lo recorre. Acostala más y va todavía más lejos. ¿Y si la segunda rampa queda horizontal? La bolita busca una altura que no va a encontrar nunca. Sin roce, no hay ningún lugar donde le toque parar.

Nadie vio nunca un movimiento sin roce. Pero se puede ir sacando roce de a poco, mirar hacia dónde va el resultado y preguntarse qué quedaría al final.

## Empujar no da velocidad

Si moverse no pide un empujón, ¿qué hace un empujón? Este carrito está en una pista sin roce. Los botones lo empujan siempre con la misma fuerza, hasta que apretás "Soltar".

1. Si lo empujás sin parar, ¿llega a una velocidad y se queda ahí?
2. Tratá de dejarlo quieto sobre la marca. ¿En qué momento hay que empezar a empujar para el otro lado?
3. Subí el roce y repetí las dos pruebas. ¿Qué cambia?

@juego
@lienzo pista|130|Un carrito en una pista recta con una marca de llegada
@lienzo tiraPista|130|La velocidad del carrito a lo largo del tiempo
@lectura leePista
@rango rocePista|Roce|0|1|0.1|0
@botones izq:← Empujar|soltarCarro:Soltar|der:Empujar →
@nota Este roce crece con la velocidad, como el del aire o el agua.
@fin

? 1. ¿Llega a una velocidad y se queda?
Sin roce, no. Cada segundo de empujón agrega otro tanto de velocidad, y la suma no tiene techo. Al soltar, no vuelve a cero: se queda con todo lo que juntó.

? 2. ¿Cuándo hay que empezar a frenar?
Si usás la misma fuerza para arrancar y para parar, a mitad de camino. Es fácil frenar tarde, porque a la mitad parece que falta mucho. Lo que se junta en la primera mitad hay que sacarlo en la segunda.

? 3. ¿Y con roce?
Ahora sí hay una velocidad que no se pasa: la que hace que el roce empate con tu empujón. Y al soltar, se para solo. Es el mundo que conocemos, y por eso tardamos tanto en separar las dos cosas.

Con mucho roce, empujar más fuerte da más velocidad, y dejar de empujar da quietud. Parece una ley de la naturaleza y es un caso particular: el caso en que el roce borra enseguida lo que hiciste.

Sin roce, **el empujón de ahora no decide la velocidad: decide cuánto cambia**. La velocidad es la suma de todos los empujones anteriores. Es memoria. Y la posición es, a su vez, la suma de todas las velocidades. Entre lo que hacés y dónde estás hay dos sumas de por medio, y por eso cuesta tanto estacionar el carrito.

Quien programa puede pensarlo como un acumulador: la fuerza no asigna un valor, suma. La comparación se rompe en que acá nadie puede poner el acumulador en cero de una vez. Para volver a cero hay que restar, y restar lleva tiempo.

## Doblar también es cambiar

Hacés girar una piedra atada a un hilo, y el hilo se corta. ¿Para dónde sale? Apostá y cortalo.

@juego
@lienzo hilo|280|Una piedra que gira atada a un hilo
@botones cortar:Cortar el hilo
@fin

Sale derecho, en la dirección que llevaba en ese instante. No sale hacia afuera ni sigue en curva. El hilo no estaba evitando que la piedra "escapara del centro": la estaba doblando, a cada momento, hacia adentro. Cuando deja de doblarla, la piedra hace lo que hacía siempre: seguir.

Lo mismo te pasa en el auto en una curva. Sentís que algo te tira contra la puerta. Nadie te tira. Vos ibas derecho, el auto dobló, y la puerta vino a buscarte.

## Cuánto cuesta cambiar

No todo resiste igual. A una pelota de ping-pong la desviás soplando, y a un tren no. Esa resistencia a cambiar de movimiento es la **masa**. No es lo mismo que el peso: en una estación espacial una caja de herramientas flota, y aun así cuesta ponerla en marcha y duele si te agarra la mano contra la pared.

El tiempo también cuenta. Una fuerza chica sostenida mucho rato cambia tanto como una grande y breve. El airbag no reduce lo que tenés que frenar. Lo reparte en más tiempo, y entonces cada instante pega menos.

## Cuánto cuesta frenar

Dos autos ven el mismo obstáculo y clavan los frenos en el mismo punto. Uno va a 60 kilómetros por hora. El otro, al doble.

1. ¿El segundo necesita el doble de distancia para parar?
2. Poné el segundo a 70. En el lugar donde el primero ya se detuvo, ¿a qué velocidad pasa el segundo?

@juego
@lienzo frenos|170|Dos autos que frenan desde el mismo punto
@lectura leeFrenos
@rango vAuto|Velocidad del segundo|60|130|5|120
@botones frenar:Frenar los dos
@fin

? 1. ¿El doble de distancia?
Cuatro veces más. Los frenos sacan la misma velocidad en cada segundo, así que el rápido tarda el doble en parar. Y mientras tanto va, en promedio, al doble. Doble de tiempo por doble de velocidad: cuatro.

? 2. ¿A qué velocidad pasa el de 70?
A unos 36. La intuición dice que a 10, que es la diferencia inicial. Pero el rápido recorre esos metros en menos tiempo, y los frenos trabajan por tiempo. Le quedó menos rato para perder velocidad.

Si te sorprende cuánto se tarda en frenar, es porque no viste cuánto se tardó en juntar esa velocidad.

La simulación supone frenos iguales y conductores sin demora. En la calle hay que agregar el tiempo de reacción, que empeora las cosas para el que va más rápido.

## No hay un "quieto" de verdad

Tomás un café en un avión a novecientos kilómetros por hora, y el café se sirve como en tu casa. Mientras el avión no cambie de velocidad ni de rumbo, ningún experimento hecho adentro, sin mirar afuera, te dice que se está moviendo.

No es que sea difícil de detectar. No hay nada que detectar. "Quieto" siempre quiere decir "quieto respecto de algo". En cambio, un cambio de velocidad sí se nota desde adentro: el café se inclina.

Esta idea tan mansa, llevada en serio hasta el final, termina en la relatividad. Es el capítulo 15.

## Por qué seguir no pide nada

Se puede tomar la inercia como una regla y listo. Pero tiene un porqué, y sale de lo anterior.

Pensá en una piedra quieta en el espacio, lejos de todo. ¿Para qué lado se va a mover? Para ninguno. No hay nada que distinga un lado de otro, así que moverse hacia alguno sería un capricho. Que lo quieto siga quieto no sorprende a nadie.

Ahora pasá al lado de esa piedra en una nave, a velocidad pareja. Desde tu ventanilla la piedra se mueve, derecho y parejo. ¿Qué la mantiene en movimiento? La pregunta perdió sentido: es la misma piedra que recién no necesitaba nada.

Si "quieto" y "moviéndose parejo" son la misma situación vista desde dos lugares, no puede ser que una pida explicación y la otra no. La inercia es eso: **la quietud, mirada desde otro lado**.

Un cambio de velocidad no se deshace así. Si la piedra dobla o frena, no hay ninguna nave de marcha pareja desde la que se la vea siempre quieta. Por eso el cambio sí pide un responsable.

## Para pensar otras cosas

La inercia enseña a preguntar por el **comportamiento por defecto**: ¿qué pasa acá si nadie hace nada?

Frente a algo que quisieras cambiar, probá con el pensamiento sacar la mano y mirar. Hay tres respuestas distintas, y piden remedios distintos:

- **Se frena.** Había roce. Lo que parecía andar solo se sostenía con un esfuerzo que nadie contaba. Conviene buscar el roce antes que empujar más fuerte.
- **Sigue igual.** Es inercia. Un gasto aprobado hace diez años se renueva cada año sin que nadie lo decida. Para pararlo hace falta una acción, y para que siga no hace falta ninguna.
- **Vuelve adonde estaba.** Es un valle, como en [Paisajes](01-paisajes.html). Empujar un rato no sirve si no se pasa la loma.

Las opciones que vienen marcadas en un formulario usan esto. La mayoría deja lo que ya estaba, y quien elige qué viene marcado decide bastante más que quien escribe la explicación.

### Lo que ves hoy viene de antes

Cuando algo acumula, como el carrito, el resultado de hoy habla de los empujones viejos, no del último.

Un equipo cambia su manera de trabajar en marzo y en abril los números siguen subiendo. ¿Funcionó? Puede que en abril todavía se esté viendo lo que se juntó el año anterior. También pasa al revés: se corrige bien, el resultado tarda, y alguien concluye que hay que corregir más fuerte. Es lo que hace pasarse de la marca.

Antes de juzgar un cambio conviene preguntarse cuánto tarda en borrarse lo anterior. Si hay mucho roce, enseguida. Si hay poco, el pasado manda un buen rato.

## Un caso, paso a paso

Todos los lunes alguien arma un informe. Lleva tres horas. Nadie recuerda quién lo pidió. ¿Se puede dejar de hacer?

1. **¿Qué pasa si nadie hace nada?** Sigue saliendo cada lunes. El comportamiento por defecto es continuar, así que la falta de quejas no prueba que sirva.
2. **¿Quién lo empuja?** Que siga no quiere decir que sea gratis: son tres horas por semana. Hay un roce y alguien lo compensa sin que figure en ningún lado.
3. **¿Qué lo arrancó?** Quizás un problema de hace dos años. El empujón terminó y el movimiento quedó.
4. **¿Se frena solo o vuelve?** Probá no mandarlo dos semanas. Si nadie lo nota, era inercia. Si lo reclaman el mismo martes, algo lo sostiene, y ahora sabés quién.
5. **¿Cuánto conviene tardar en frenarlo?** Si de ese informe cuelgan otros, cortarlo de golpe pega fuerte. Avisar con un mes reparte el mismo cambio en más tiempo.
6. **¿Qué va a seguir andando después?** Al informe nuevo ponele fecha de vencimiento. Así, si nadie hace nada, se termina.

El último paso es el que más rinde. No pide más voluntad a nadie: cambia lo que ocurre cuando nadie se ocupa.

## Dónde engaña

**"Inercia" en el habla común quiere decir otra cosa.** Se dice que una oficina "tiene inercia" cuando no se mueve. La inercia física no prefiere la quietud: algo pesado que ya va rápido tiene muchísima, y el problema ahí es pararlo.

**"Quieto" y "parejo" son equivalentes. "Girando" no.** El argumento de la nave vale para movimientos derechos y parejos. Un giro se nota desde adentro, aunque sea constante, porque girar es doblar todo el tiempo. El suelo mismo gira con la Tierra. Lo hace tan despacio que casi siempre se puede ignorar, pero con instrumentos finos se detecta.

**Las cosas humanas casi nunca siguen solas.** Un proyecto sin nadie que lo empuje no sigue derecho para siempre. Se frena, porque hay roce por todas partes. La inercia pura es el caso limpio que ayuda a ver el roce.

**La costumbre no es masa.** La masa de una piedra no aumenta por llevar años quieta. Un hábito sí se refuerza con el uso.

## Para tocar con las manos

Poné una moneda sobre una tarjeta, y la tarjeta sobre un vaso. Sacá la tarjeta de un tincazo y la moneda cae adentro. Después sacala muy despacio y la moneda viaja con ella. El roce es el mismo en los dos casos. Lo que cambia es cuánto tiempo tuvo para actuar.

Si tenés un teléfono con una aplicación que muestre el acelerómetro, llevalo en un ascensor. Marca algo distinto al arrancar y al frenar, y en el medio del viaje marca lo mismo que parado. Es una propuesta: todavía no lo registramos.

## Para llevarse

- Seguir igual no necesita causa. Cambiar sí.
- Si algo se frena solo, buscá qué lo frena.
- Doblar es cambiar, aunque la velocidad sea la misma.
- Un empujón no fija la velocidad: la cambia. Lo que ves ahora es la suma de lo anterior.
- Al doble de velocidad, cuatro veces más distancia para parar.
- Antes de actuar, preguntá qué pasa si nadie hace nada.

## Para quedarse pensando

1. ¿Qué cosa de tu semana sigue andando solo porque nadie la paró?
2. ¿Qué esfuerzo tuyo compensa un roce que se podría sacar?
3. ¿Qué resultado de hoy atribuís a algo que hiciste hace poco, y podría venir de mucho antes?
4. Si te despertaras en un tren sin ventanas y perfectamente suave, ¿tendría sentido preguntar si se mueve?

<script>
// Barco: metros y segundos. El mástil mide 10 m. La piedra sale con la velocidad del barco.
const G = 9.8, MASTIL = 10;
const b = { x: 8, v: 5, piedra: null, huella: [], fin: "" };
function soltarPiedra(v) { b.v = v; b.x = 8; b.piedra = { x: 8, y: MASTIL, vx: v, vy: 0 }; b.huella = []; b.fin = ""; }
function avanzarBarco(dt, frena) {
  const p = b.piedra;
  if (p) {
    if (frena) b.v = Math.max(0, b.v - 5 * dt);
    p.vy -= G * dt / 2; p.x += p.vx * dt; p.y += p.vy * dt; p.vy -= G * dt / 2;
    b.x += b.v * dt;
    b.huella.push([p.x, Math.max(p.y, 0), b.x]);
    if (p.y <= 0) {
      const d = p.x - b.x;
      b.fin = Math.abs(d) < 0.15 ? "Cayó al pie del mástil." : `Cayó ${coma(Math.abs(d))} metros más ${d > 0 ? "adelante" : "atrás"} del pie del mástil.`;
      b.piedra = null;
    }
  } else if (!b.fin) b.x = 4 + (b.x - 4 + b.v * dt) % 24;
}
function dibujarBarco() {
  const [c, w, h] = limpiar("barco"), e = Math.min(w / 32, h / 15), abordo = marcado("abordo");
  const cam = abordo ? b.x - 16 : 0, px = x => (x - cam) * e, piso = h - 50, py = y => piso - y * e;
  caja(c, 0, piso + 14, w, h, "--tierra");
  for (let k = -2; k < 20; k++) { const x = px(k * 4); linea(c, [[x, piso + 26], [x + e, piso + 26]], "--borde", 1.5); }
  linea(c, [[px(b.x - 4), piso], [px(b.x + 4.5), piso], [px(b.x + 3), piso + 20], [px(b.x - 3.2), piso + 20], [px(b.x - 4), piso]], "--texto", 2);
  linea(c, [[px(b.x), piso], [px(b.x), py(MASTIL)]], "--texto", 3);
  if (b.huella.length) linea(c, b.huella.map(([x, y, bx]) => [px(abordo ? x - bx + b.x : x) + 7, py(y)]), "--bola", 1.5, [3, 4]);
  const u = b.piedra || (b.huella.length ? { x: b.huella.at(-1)[0], y: 0 } : { x: b.x, y: MASTIL });
  punto(c, px(u.x) + 7, py(u.y) - 5, 6);
  $("leeBarco").textContent = b.fin || (b.piedra ? "Cayendo, en cámara lenta…" : `Mirando desde ${abordo ? "el barco" : "la costa"}.`);
}
alPulsar("soltar", () => soltarPiedra(val("vel")));
alMover("vel", () => { b.v = val("vel"); b.piedra = null; b.huella = []; b.fin = ""; });
juego(["barco"], dt => { for (let k = 0; k < 5; k++) avanzarBarco(dt * 0.4 / 5, marcado("frena")); }, dibujarBarco, () => { b.x = 8; b.v = val("vel"); b.piedra = null; b.huella = []; b.fin = ""; });

const q = { a: 0, suelta: null, t: 0 };
juego(["hilo"], dt => { if (q.suelta) q.t += dt; else q.a += 2.5 * dt; }, () => {
  const [c, w, h] = limpiar("hilo"), R = 85, x0 = w / 2, y0 = h / 2;
  const a = q.a, d = q.suelta ? 2.5 * R * q.t : 0;
  const x = x0 + R * Math.cos(a) - d * Math.sin(a), y = y0 + R * Math.sin(a) + d * Math.cos(a);
  const vuelta = []; for (let k = 0; k <= 60; k++) vuelta.push([x0 + R * Math.cos(k / 60 * 2 * Math.PI), y0 + R * Math.sin(k / 60 * 2 * Math.PI)]);
  linea(c, vuelta, "--linea", 1, [4, 5]);
  if (q.suelta) linea(c, [[x0 + R * Math.cos(a), y0 + R * Math.sin(a)], [x, y]], "--bola", 1.5, [3, 4]);
  else linea(c, [[x0, y0], [x, y]], "--texto", 1.5);
  punto(c, x0, y0, 3, "--texto"); punto(c, x, y, 9);
}, () => { q.suelta = null; q.a = 0; });
alPulsar("cortar", () => { if (!q.suelta) { q.suelta = true; q.t = 0; } });

// Carrito: 30 m de pista, el empujón da 1 m/s por segundo. El roce es proporcional a la velocidad.
const META = 24, carro = { x: 3, v: 0, f: 0, t: 0, hist: [] };
function reiniciarCarro() { Object.assign(carro, { x: 3, v: 0, f: 0, t: 0, hist: [] }); }
function avanzarCarro(dt, roce) {
  if (carro.x < 0 || carro.x > 30) return;
  const n = 10, d = dt / n;
  for (let k = 0; k < n; k++) { const v0 = carro.v; carro.v += (carro.f - roce * v0) * d / (1 + roce * d / 2); carro.x += (v0 + carro.v) / 2 * d; }
  carro.t += dt;
  carro.hist.push([carro.t, carro.v, carro.f]);
  while (carro.hist[0][0] < carro.t - 20) carro.hist.shift();
}
function dibujarCarro() {
  let [c, w, h] = limpiar("pista");
  const px = x => 15 + x / 30 * (w - 30), y = h - 35, x = px(Math.max(0, Math.min(30, carro.x)));
  linea(c, [[0, y], [w, y]]);
  caja(c, px(META - 1), y, px(META + 1) - px(META - 1), 7, "--bola"); texto(c, "marca", px(META), y + 24, "center");
  linea(c, [[px(13.5), y - 4], [px(13.5), y + 4]], "--suave"); texto(c, "mitad", px(13.5), y + 24, "center");
  caja(c, x - 14, y - 24, 28, 16, "--otra"); punto(c, x - 8, y - 5, 5, "--texto"); punto(c, x + 8, y - 5, 5, "--texto");
  flecha(c, x, y - 40, carro.f * 35, 0, "--bola", 3);
  [c, w, h] = limpiar("tiraPista");
  const t0 = Math.max(0, carro.t - 20), tope = Math.max(3, ...carro.hist.map(p => Math.abs(p[1]))) * 1.1, m = h / 2;
  linea(c, [[0, m], [w, m]], "--linea", 1);
  linea(c, carro.hist.map(([t, v]) => [(t - t0) / 20 * w, m - v / tope * (m - 4)]), "--otra");
  texto(c, "velocidad", 4, 14); texto(c, "0", w - 12, m - 4);
  const falta = META - carro.x, quieto = Math.abs(carro.v) < 0.1 && carro.f === 0;
  $("leePista").textContent = carro.x < 0 || carro.x > 30 ? "Se fue de la pista. Empezá de nuevo."
    : quieto && Math.abs(falta) < 1 ? "Estacionado sobre la marca."
    : `Velocidad: ${coma(carro.v)} metros por segundo. ${falta >= 0 ? "Faltan" : "Te pasaste por"} ${coma(Math.abs(falta))} metros.`;
}
alPulsar("izq", () => { carro.f = -1; }); alPulsar("der", () => { carro.f = 1; });
alPulsar("soltarCarro", () => { carro.f = 0; });
juego(["pista", "tiraPista"], dt => avanzarCarro(dt, val("rocePista")), dibujarCarro, reiniciarCarro);

// Frenada: los dos autos pierden 7 m/s por segundo. Velocidades en km/h, distancias en metros.
const FRENO = 7, distancia = v => (v / 3.6) ** 2 / (2 * FRENO);
const velocidadEn = (v, d) => 3.6 * Math.sqrt(Math.max(0, (v / 3.6) ** 2 - 2 * FRENO * d));
const fr = { t: 0, anda: false, v2: 120 };
function dondeVa(v, t) { const u = v / 3.6, T = Math.min(t, u / FRENO); return [u * T - FRENO * T * T / 2, 3.6 * (u - FRENO * T)]; }
alPulsar("frenar", () => { fr.t = 0; fr.anda = true; fr.v2 = val("vAuto"); });
alMover("vAuto", () => { fr.t = 0; fr.anda = false; fr.v2 = val("vAuto"); });
juego(["frenos"], dt => { if (fr.anda) fr.t += dt * 0.7; }, () => {
  const [c, w, h] = limpiar("frenos"), px = x => 40 + x / 100 * (w - 45), d1 = distancia(60);
  linea(c, [[px(d1), 20], [px(d1), h - 22]], "--suave", 1, [4, 5]);
  for (let k = 0; k <= 100; k += 25) texto(c, k + " m", px(k), h - 5, k === 100 ? "right" : "center");
  [[60, 60, "--otra"], [fr.v2, 120, "--bola"]].forEach(([v, y, col]) => {
    const [x, u] = dondeVa(v, fr.t);
    linea(c, [[px(0), y], [w, y]], "--linea", 1); linea(c, [[px(0), y], [px(x), y]], col, 4);
    caja(c, px(x) - 24, y - 15, 24, 12, col); texto(c, Math.round(u) + " km/h", px(x) - 12, y - 21, "center", "--texto");
  });
  const listo = fr.anda && fr.t > fr.v2 / 3.6 / FRENO;
  $("leeFrenos").textContent = listo
    ? `El primero paró en ${coma(d1, 0)} metros y el segundo en ${coma(distancia(fr.v2), 0)}. Donde paró el primero, el segundo iba a ${coma(velocidadEn(fr.v2, d1), 0)} km/h.`
    : "La línea punteada marca dónde se detiene el primero.";
}, () => { fr.t = 0; fr.anda = false; });
</script>
