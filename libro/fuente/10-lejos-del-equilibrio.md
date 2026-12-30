# Lejos del equilibrio

> Cómo algo se mantiene igual mientras todo lo que lo forma se va.

Mirá la llama de una vela. Tiene forma, tamaño y color, y los conserva durante horas. Pero la cera que arde ahora no es la que ardía hace un segundo. ¿Es la misma llama?

Un remolino en la pileta es igual. Una ciudad también. Y vos: gran parte de los átomos que te formaban hace años ya no está. Hay cosas que no son un objeto quieto, sino **una forma que tiene algo al pasar**.

Este capítulo sigue a [Entropía](08-entropia.html).

## Apostá antes de tocar

En la pantalla hay dos sustancias que reaccionan. Una entra todo el tiempo y la otra se retira. Nadie dibuja nada: las manchas salen de la reacción.

1. Si cortás el alimento, ¿el dibujo queda congelado como está?
2. Si lo dejás andar, ¿llega a un dibujo final y se queda quieto? ¿Y por adentro?

@juego
@lienzo manchas|290|Dibujos que se forman solos por una reacción química simulada
@lectura leeManchas
@rango alimento|Alimento|0|0.06|0.001|0.035
@botones cortar10:Cortar el alimento|volver10:Reponerlo
@fin

? 1. ¿Queda congelado?
No. Se borra enseguida. La forma no estaba guardada en ningún lado: la sostenía el paso de material. Y al reponer el alimento no vuelve, porque no quedó de dónde. Empezá de nuevo y bajá el alimento muy de a poco: el dibujo se afina y aguanta, hasta que cerca de 0,02 se cae entero. No avisa que está por pasar.

? 2. ¿Se queda quieto?
Desde lejos, casi. Por adentro nunca: en cada punto entra, reacciona y sale material sin parar. Se ve quieto porque lo que llega compensa lo que se va.

## Dos maneras de estar quieto

Una piedra en el piso está quieta porque no le pasa nada. Es el **equilibrio**: todo lo que podía emparejarse ya se emparejó. No necesita nada para seguir así.

Una llama está quieta porque le pasan cosas al mismo ritmo en que las pierde. Es un **estado sostenido**. Se parece a la piedra en la foto y es lo opuesto en el fondo: si dejás de alimentarla, no está más.

La diferencia se descubre con una sola pregunta: *¿qué pasa si corto lo que entra?*

Para los seres vivos, el equilibrio no es una meta. Es la muerte. Comer no es solo cargar combustible. Es traer algo ordenado y devolverlo desordenado, y vivir de la diferencia. La Tierra entera hace eso. Devuelve al espacio casi la misma energía que recibe del Sol, así que no "se queda" con ella. Pero la recibe en paquetes grandes y la devuelve en muchos paquetes chicos, unos veinte por cada uno. Entre lo uno y lo otro pasan el clima, los bosques y nosotros.

¿Cuánto cuesta mantener a una persona? Menos de lo que parece. Con unas dos mil kilocalorías por día, funcionás con cien vatios: una lamparita de las viejas. Pero sos chico. Kilo por kilo, liberás miles de veces más energía que el Sol. El Sol es enorme y cada pedacito de él trabaja con mucha calma. Vos sos un incendio muy bien administrado.

## La bañera

La canilla está abierta y el desagüe también. Con la canilla en 1, el agua se queda a cierta altura. Apostá: si la abrís el doble, ¿rebalsa seguro, o encuentra otro nivel?

@juego
@lienzo banera|230|Una bañera con la canilla abierta y un desagüe
@lectura leeBanera
@rango canilla|Canilla|0|2|0.05|1
@rango desague|Desagüe|0.4|1.5|0.05|1
@fin

Encuentra otro nivel. Al subir el agua, sale más rápido por abajo, y en algún punto vuelven a empatar. Nadie controla la altura. La corrección viene sola, porque la salida depende de cuánto hay.

No sube el doble, sino cuatro veces, y si el desagüe es chico, rebalsa. **El nivel no te dice cuánto entra: te dice cómo se compara lo que entra con la facilidad para salir.** Una bandeja de entrada con cincuenta correos puede ser de alguien que recibe diez por día o de alguien que recibe quinientos.

## Casi llena

En la bañera el agua entra pareja. En la vida real, lo que entra viene a los saltos. Una ventanilla atiende a una persona por minuto en promedio, y la gente llega cuando quiere.

Apostá: si la ventanilla pasa de estar ocupada el 80 % del tiempo a estarlo el 95 %, ¿cuánto más larga se hace la fila?

@juego
@lienzo fila10|120|Una fila de personas frente a una ventanilla
@lienzo largo10|150|Largo de la fila a lo largo del tiempo
@lectura leeFila
@rango carga10|Ocupación (%)|40|98|1|80
@fin

A la larga, cerca de cinco veces más. Con 80 % hay unas cuatro personas en promedio, contando a la que se atiende. Con 95 %, unas diecinueve. Con 98 %, casi cincuenta. Y además salta muchísimo: hay ratos vacíos y ratos imposibles, sin que nadie haya hecho nada distinto.

El motivo es que el tiempo libre de la ventanilla **no se puede guardar**. Si durante diez minutos no viene nadie, ese rato se perdió. Si después vienen quince juntos, hay que atenderlos con el poco margen que queda. Con casi nada de margen, cada amontonamiento tarda una eternidad en deshacerse, y el siguiente llega antes.

Una persona ocupada al cien por ciento no es eficiente: es una fila infinita. **La holgura no es desperdicio. Es lo que absorbe los saltos.**

## Corregir con demora

Muchas cosas se sostienen porque alguien corrige: si falta, agrega, y si sobra, saca. Acá una ducha se corrige sola hasta llegar a los 38 grados. Pero el agua tarda en recorrer el caño, así que siempre corrige según la temperatura de hace un rato.

1. Si corrige con más fuerza, ¿llega antes?
2. ¿Qué pasa si además hay demora?

@juego
@lienzo ducha|200|Temperatura de una ducha que se corrige sola con demora
@lectura leeDucha
@rango fuerza10|Fuerza de la corrección|0.1|2|0.1|0.4
@rango demora10|Demora (segundos)|0|3|0.1|1
@fin

? 1. ¿Más fuerza, antes?
Sin demora, sí. Cuanto más fuerte corrige, más rápido llega, y se queda.

? 2. ¿Y con demora?
Se pasa de largo. Sigue agregando calor cuando ya no hacía falta, porque todavía no se enteró. Después corrige al revés y también se pasa. Con poca fuerza, los vaivenes se apagan. Con mucha, crecen, y cada corrección empeora la anterior.

Nadie se equivocó en la dirección: siempre corrigió hacia donde tenía que ir. Lo que falla es la combinación de fuerza y demora. Hay un límite para el producto de las dos, y pasado ese límite la corrección **es** el problema. Quien corrige con noticias viejas tiene que corregir suave.

Una empresa que contrata cuando hay mucho trabajo y despide cuando hay poco, con seis meses de atraso en cada decisión, puede fabricar sus propios ciclos. Desde adentro va a parecer que el mercado está loco.

## Cómo aparece una forma

¿Por qué no queda todo parejo, si mezclar es lo natural? En las manchas pasan dos cosas a la vez. Donde hay un poco más de una sustancia, se fabrica más: eso agranda la diferencia. Pero al hacerlo se come el alimento de alrededor, y ahí cerca no puede aparecer otra.

*Ayuda cerca, freno lejos*. Con esas dos reglas alcanza para tener manchas a distancias parecidas, sin que nadie las mida. Alan Turing propuso una idea de esta familia para explicar cómo un embrión parejo puede dibujar rayas y manchas. En algunos animales hay buenas pruebas de que ocurre algo así.

Fijate qué hace falta: algo que se refuerza, algo que lo limita y un flujo que lo pague. Sin el flujo, las otras dos se apagan.

## Para pensar otras cosas

**Preguntá de qué vive.** Un club, una revista, una costumbre familiar parecen cosas. Son llamas. Si alguien dice "esto existe desde hace treinta años", todavía no dijo si es una piedra o una vela. Preguntá qué entra cada semana y quién lo trae.

**No confundas estabilidad con firmeza.** Un negocio que vende mucho y gasta mucho puede verse idéntico a uno sólido durante años. La diferencia aparece el día que se corta la entrada: uno tiene de qué vivir unos meses y otro no llega al viernes.

**Las piezas pueden irse si queda la forma.** Un equipo aguanta que cambie toda su gente, siempre que cada persona que se va se cruce un tiempo con la que llega. Lo que hay que cuidar es el cruce, no a cada pieza.

**Para cambiar un nivel, mirá las dos canillas.** Ante algo que se acumula, casi todos piensan en cerrar la entrada. A veces es más fácil destapar la salida.

## Un caso, paso a paso

Un club de barrio cumple cuarenta años. Tiene sede, socios y un torneo que sale todos los inviernos. Parece una piedra. Alguien propone revisarlo como si fuera una llama:

1. **¿Qué entra cada semana?** Cuotas, sí. Y también las tardes de tres personas que abren, limpian y llaman a los que se olvidan.
2. **¿Qué pasa si se corta cada cosa?** Sin cuotas, aguanta un año con lo ahorrado. Sin esas tres personas, cierra en un mes. Lo que figura en los papeles no es lo que lo sostiene.
3. **¿Con cuánta holgura trabaja?** Las tres están al límite. Cualquier problema, una mudanza o una gripe larga, hace una fila que nadie va a poder deshacer.
4. **¿Las piezas se cruzan?** Nadie nuevo aprendió a organizar el torneo. Si la que sabe se va, no se pierde una pieza: se pierde la forma.
5. **¿Con qué atraso llegan las noticias?** La comisión mira los números una vez por año. Cuando vea la caída, van a haber pasado meses.
6. **¿Qué conviene hacer primero?** No es una campaña de socios. Es sumar a dos personas a las tardes, antes de que hagan falta.

El club puede durar otros cuarenta años. Lo que cambió es que ahora se sabe de qué vive.

## Dónde engaña

**Gastar no asegura orden.** Un incendio también es un sistema con muchísimo flujo. El flujo permite que aparezca una forma. Que aparezca, y que sirva, depende de cómo se conectan las partes.

**No hay una ley que diga "la naturaleza busca gastar más".** Se la suele enunciar como si estuviera probada. Hay casos donde ayuda y casos donde falla. Lejos del equilibrio no se conoce una regla general tan firme como la de la entropía.

**Una organización tiene planes y una llama no.** La gente puede ver venir el corte y ahorrar, pedir ayuda o convertirse en otra cosa. La comparación muestra la dependencia, no el destino.

## Para tocar con las manos

Poné una capa fina de aceite, de unos milímetros, en una sartén a fuego muy bajo, con un poco de pimienta o canela para ver el movimiento. No te alejes ni lo dejes humear. En algún momento aparecen celdas: el aceite sube por el centro y baja por los bordes. Apagás el fuego y se van. Con una cámara y un termómetro se podría ver a qué temperatura arrancan. Está sin hacer.

## Para llevarse

- Hay cosas quietas porque no les pasa nada, y cosas quietas porque les pasa todo a la vez.
- Para distinguirlas, imaginá que se corta lo que entra.
- El nivel compara entrada y salida. No mide ninguna de las dos.
- Si lo que entra viene a los saltos, sin holgura la fila explota.
- Corregir fuerte con noticias viejas empeora las cosas.
- Ayuda cerca y freno lejos alcanzan para que aparezca una forma.

## Para quedarse pensando

1. ¿Qué cosa de tu vida es una vela que tratás como una piedra?
2. ¿Qué se te acumula, y cuál de las dos canillas venís mirando?
3. Si cambian toda la gente, la oficina y el nombre, ¿qué tendría que quedar para decir que es el mismo grupo?

<script>
// Reacción de Gray y Scott: u es el alimento y v la sustancia que se copia a sí misma.
const GX = 140, GY = 80, DU = 0.16, DV = 0.08, RETIRO = 0.06;
let U = new Float32Array(GX * GY), V = new Float32Array(GX * GY), U2 = U.slice(), V2 = V.slice(), t10 = 0;
function sembrar10() {
  U.fill(1); V.fill(0); t10 = 0;
  for (let n = 0; n < 14; n++) {
    const x = Math.random() * GX | 0, y = Math.random() * GY | 0;
    for (let i = -4; i < 4; i++) for (let j = -4; j < 4; j++) { const k = (y + j + GY) % GY * GX + (x + i + GX) % GX; U[k] = 0.5; V[k] = 0.25 + 0.1 * Math.random(); }
  }
}
function reaccionar(F, pasos) {
  for (; pasos > 0; pasos--) {
    for (let y = 0; y < GY; y++) {
      const a = (y + GY - 1) % GY * GX, b = (y + 1) % GY * GX, f = y * GX;
      for (let x = 0; x < GX; x++) {
        const l = f + (x + GX - 1) % GX, r = f + (x + 1) % GX, k = f + x, u = U[k], v = V[k], q = u * v * v;
        U2[k] = u + DU * (U[l] + U[r] + U[a + x] + U[b + x] - 4 * u) - q + F * (1 - u);
        V2[k] = v + DV * (V[l] + V[r] + V[a + x] + V[b + x] - 4 * v) + q - (F + RETIRO) * v;
      }
    }
    [U, U2] = [U2, U]; [V, V2] = [V2, V]; t10++;
  }
}
const cantidad10 = () => V.reduce((a, b) => a + b, 0) / V.length;
sembrar10();
const poner10 = x => { $("alimento").value = x; $("alimento").mostrar(); };
alPulsar("cortar10", () => poner10(0)); alPulsar("volver10", () => poner10(0.035));
const rgb = n => { const v = color(n).trim(); return [1, 3, 5].map(k => parseInt(v.slice(k, k + 2), 16)); };
juego(["manchas"], dt => reaccionar(val("alimento"), Math.min(16, Math.round(dt * 700))), () => {
  const A = rgb("--panel"), B = rgb("--borde");
  pintar("manchas", GX, GY, (i, j) => { const z = Math.min(1, V[j * GX + i] * 3); return A.map((a, k) => a + (B[k] - a) * z); });
  const m = cantidad10();
  $("leeManchas").textContent = m < 0.002 ? "No queda nada que pueda volver a crecer. Empezá de nuevo." : val("alimento") === 0 ? "Sin alimento, se borra." : "Entra alimento y sale lo gastado.";
}, () => { sembrar10(); if (val("alimento") === 0) poner10(0.035); });

// Bañera: el agua sale por abajo más rápido cuanto más alta está (la salida va como la raíz de la altura).
const ba = { h: 0.2 };
function llenar(dt, q, s) { const d = dt / 20; for (let k = 0; k < 20; k++) ba.h = Math.max(0, Math.min(1, ba.h + 0.5 * (q * 0.45 - s * Math.sqrt(ba.h)) * d)); }
juego(["banera"], dt => llenar(dt, val("canilla"), val("desague")), () => {
  const [c, w, h] = limpiar("banera"), x0 = w * 0.2, x1 = w * 0.8, y1 = h - 45, y0 = 50, y = y1 - ba.h * (y1 - y0);
  caja(c, x0, y, x1 - x0, y1 - y, "--otra");
  const q = val("canilla"), s = val("desague"), x = x0 + 40, d = w / 2;
  if (q > 0) linea(c, [[x, 14], [x, y]], "--otra", 1 + 5 * q);
  if (ba.h > 0.001) linea(c, [[d, y1], [d, h]], "--otra", 1 + 9 * s * Math.sqrt(ba.h));
  linea(c, [[x0, y0 - 6], [x0, y1], [d - 9 * s, y1]], "--texto", 3); linea(c, [[d + 9 * s, y1], [x1, y1], [x1, y0 - 6]], "--texto", 3);
  linea(c, [[x0 - 10, 12], [x + 5, 12]], "--texto", 6);
  const meta = (q * 0.45 / s) ** 2;
  if (meta <= 1) linea(c, [[x0, y1 - meta * (y1 - y0)], [x1, y1 - meta * (y1 - y0)]], "--bola", 1.5, [5, 5]);
  $("leeBanera").textContent = ba.h >= 0.999 ? "Rebalsa." : `Altura: ${Math.round(ba.h * 100)} % de la bañera. La línea punteada marca adónde va.`;
}, () => { ba.h = 0.2; });
// Fila: llegadas y atenciones al azar, una por minuto como máximo. Largo medio: carga / (1 - carga).
const fi = { n: 0, t: 0, hist: [[0, 0]], suma: 0 };
const vaciarFila = () => Object.assign(fi, { n: 0, t: 0, hist: [[0, 0]], suma: 0 });
function andarFila(minutos, carga) {
  const fin = fi.t + minutos;
  for (;;) {
    const ritmo = carga + (fi.n > 0 ? 1 : 0), espera = -Math.log(1 - Math.random()) / ritmo;
    if (fi.t + espera > fin) { fi.suma += fi.n * (fin - fi.t); fi.t = fin; return; }
    fi.suma += fi.n * espera; fi.t += espera; fi.n += Math.random() * ritmo < carga ? 1 : -1; fi.hist.push([fi.t, fi.n]);
  }
}
alMover("carga10", vaciarFila);
juego(["fila10", "largo10"], dt => { andarFila(dt * 40, val("carga10") / 100); while (fi.hist.length > 2 && fi.hist[1][0] < fi.t - 1000) fi.hist.shift(); }, () => {
  let [c, w, h] = limpiar("fila10"); const por = Math.floor((w - 60) / 14), y0 = 30;
  caja(c, 4, y0 - 18, 30, 36, "--borde"); texto(c, "ventanilla", 0, h - 4);
  for (let k = 0; k < Math.min(fi.n, por * 3); k++) punto(c, 50 + (k % por) * 14, y0 + Math.floor(k / por) * 22, 5, k ? "--bola" : "--otra");
  if (fi.n > por * 3) texto(c, `y ${fi.n - por * 3} más`, w, h - 4, "right");
  [c, w, h] = limpiar("largo10"); const t0 = Math.max(0, fi.t - 1000), tope = Math.max(20, ...fi.hist.map(p => p[1])), px = t => Math.max(0, (t - t0) / 1000 * w), py = n => h - 6 - n / tope * (h - 26), ps = [];
  fi.hist.forEach(([t, n], k) => { if (k) ps.push([px(t), py(fi.hist[k - 1][1])]); ps.push([px(t), py(n)]); }); ps.push([px(fi.t), py(fi.n)]);
  const m = fi.t > 0 ? fi.suma / fi.t : 0; linea(c, [[0, py(m)], [w, py(m)]], "--otra", 1.5, [4, 5]); linea(c, ps, "--bola", 1.2); texto(c, `Largo de la fila (arriba: ${tope})`, w, 13, "right");
  $("leeFila").textContent = `Ahora hay ${fi.n}. Promedio en ${Math.round(fi.t).toLocaleString("es-AR")} minutos: ${coma(m)}.`;
}, vaciarFila);

// Ducha: el cambio es proporcional a lo que faltaba hace un rato.
const IDEAL = 38, du = { T: [18], paso: 0.02 };
function andarDucha(dt, f, demora) {
  for (let k = Math.round(dt / du.paso); k > 0; k--) { const T = du.T, vieja = T[Math.max(0, T.length - 1 - Math.round(demora / du.paso))]; T.push(Math.max(5, Math.min(75, T.at(-1) + f * (IDEAL - vieja) * du.paso))); }
}
const abrirDucha = () => { du.T = [18]; };
alMover("fuerza10", abrirDucha); alMover("demora10", abrirDucha);
juego(["ducha"], dt => { if (du.T.length * du.paso < 30) andarDucha(Math.max(0.02, dt * 4), val("fuerza10"), val("demora10")); }, () => {
  const [c, w, h] = limpiar("ducha"), px = k => k * du.paso / 30 * w, py = T => h - 20 - (T - 5) / 70 * (h - 40);
  linea(c, [[0, py(IDEAL)], [w, py(IDEAL)]], "--otra", 1.5, [4, 5]); texto(c, "38 grados", w, py(IDEAL) - 6, "right", "--otra");
  linea(c, du.T.filter((_, k) => k % 3 === 0).map((T, k) => [px(3 * k), py(T)]), "--bola"); texto(c, "tiempo →", 0, h - 4);
  const T = du.T.at(-1); $("leeDucha").textContent = `Ahora sale a ${Math.round(T)} grados.` + (T >= 74.9 || T <= 5.1 ? " Llegó al tope del calefón." : "");
}, abrirDucha);
</script>
