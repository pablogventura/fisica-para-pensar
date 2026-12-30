# Transiciones

> Por qué el agua no se congela de a poco.

Enfriás agua de veinte grados a diez, y es agua más fría. De diez a uno, lo mismo. Bajás un grado más y se convierte en otra cosa: dura, con forma propia, capaz de romper una botella.

Las moléculas son las mismas. Ninguna se volvió "sólida". ¿Dónde está el hielo, si no está en ninguna de ellas?

Este capítulo usa las ideas de [Paisajes](01-paisajes.html) y de [Temperatura](07-temperatura.html).

## Apostá antes de tocar

Cada cuadradito es alguien con una de dos opiniones. Solo mira a sus cuatro vecinos y tiende a copiar a la mayoría. A veces, por ruido, hace lo contrario. Nadie ve el conjunto.

1. Con mucho ruido, la mezcla es pareja. Si bajás el ruido de a poco, ¿el acuerdo general crece de a poco?
2. Si nadie prefiere ninguna de las dos opiniones, ¿puede ganar una?

@juego
@lienzo vecinos|300|Una grilla de cuadraditos de dos colores que copian a sus vecinos
@lienzo acuerdo|150|Acuerdo general según el ruido
@lectura leeVecinos
@rango ruido9|Ruido|1|4|0.05|3.5
@rango campo|Propaganda|-0.3|0.3|0.05|0
@fin

? 1. ¿Crece de a poco?
No. Con ruido 4 o 3 casi no hay acuerdo. Cerca de 2,3 aparecen manchas de todos los tamaños, y por debajo una opinión se queda con casi todo. El cambio de ruido fue suave y el resultado no. A veces la grilla queda partida en dos bandos grandes: es un arreglo trabado, y puede durar mucho.

? 2. ¿Puede ganar una?
Sí, y no se puede saber cuál. Las reglas tratan igual a los dos colores, pero el resultado no. Una ventajita casual alcanza para inclinar todo. Con un poco de propaganda durante el enfriamiento ya no es casual.

## Dos fuerzas que compiten

Cada cuadradito está tironeado. Copiar a los vecinos lo lleva al acuerdo. El ruido lo lleva al desparramo, porque hay muchas más maneras de estar mezclado que de estar de acuerdo.

Con mucho ruido, si uno influye a su vecino, la influencia se pierde a los pocos pasos. Con poco ruido, se transmite de vecino a vecino sin perderse, y llega de punta a punta. Entre los dos casos hay un punto donde la influencia **apenas alcanza** para cruzar todo. Ahí cambia la clase de cosa que tenés delante.

Por eso el hielo no está en ninguna molécula. Es una manera de estar *entre* moléculas. Lo mismo un imán: cada átomo es un imancito, y el hierro atrae a la heladera cuando se ponen de acuerdo. Si lo calentás lo suficiente, deja de atraer, y ninguno de sus átomos se rompió.

### Un empate

Mirado así, el punto donde cambia algo es un empate. De un lado, lo que se gana estando juntos. Del otro, lo que se gana estando suelto, que son las muchas maneras de acomodarse. La temperatura decide cuánto pesa lo segundo. Enfriar no fuerza a nadie a ordenarse: le baja el valor al desorden, hasta que el otro lado gana.

Por eso el punto no es propiedad de la sustancia sola. Si cambiás alguno de los dos lados, el punto se corre. En una montaña hay menos aire apretando, le sale más barato al agua volverse vapor, y hierve antes de los cien grados. La sal en la calle hace que el agua líquida tenga más maneras de estar, y se congela a menos temperatura.

Y cruzar cuesta, aunque el termómetro no se mueva. Derretir un kilo de hielo a cero grados pide casi la misma energía que llevar esa agua de cero a ochenta. Durante todo ese rato la temperatura no cambia. Se está pagando la separación, no el movimiento. Un cambio de clase puede consumir muchísimo esfuerzo sin que ningún indicador se mueva.

## Dos clases de cambio

Conviene separar dos cosas que se llaman igual:

- **Con salto.** El agua que se congela. En el punto justo conviven las dos formas, hay una loma entre ellas, y el cambio empieza por un pedacito que crece. Puede demorarse, como en la botella de Paisajes. No necesariamente avisa.
- **Sin salto.** El imán, y este juego con la propaganda en cero. El acuerdo arranca desde cero, pero sube muy empinado. Cerca del punto, el sistema duda: aparecen manchas de todos los tamaños, tarda mucho en decidirse y cualquier empujoncito tiene un efecto enorme.

En el segundo caso, cerca del punto, sistemas que no tienen nada que ver se comportan igual, con los mismos números. Un imán y un fluido, por ejemplo. Cuando la influencia cruza todo el sistema, los detalles de cada pieza dejan de importar. Es una de las razones por las que un modelo tan tonto puede enseñar algo cierto.

## Uno trabado en lo viejo

Volvé a la grilla de los vecinos y hacé esta prueba. Poné la propaganda en 0,15 y el ruido en 1,8, y esperá a que gane un color. Ahora pasá la propaganda a −0,05, en contra de lo que ganó.

No pasa nada. La propaganda pide una cosa y el conjunto sostiene la otra, durante mucho rato. Cada uno mira a sus vecinos, y sus vecinos siguen igual. Ahora llevala a −0,15. En pocos segundos se da vuelta todo.

Nadie se hizo más terco ni más dócil entre una prueba y la otra. Para cambiar hace falta que aparezca un grupito del otro color lo bastante grande como para sostenerse solo. Con poca propaganda, el tamaño necesario es enorme y nunca sale por casualidad. Con un poco más, es chico y sale enseguida. Es el pedacito de hielo de la botella, visto de cerca.

Después de darse vuelta, el conjunto defiende lo nuevo con la misma firmeza con que defendía lo viejo.

## Llegar o no llegar

El bosque de abajo tiene árboles puestos al azar. El fuego empieza en el borde izquierdo y pasa solo de un árbol al de al lado. Elegí la densidad y encendelo. Cada prueba deja un punto en el gráfico.

Apostá: si pasás de 50 % a 70 % de árboles, ¿cuánto más se quema?

@juego
@lienzo bosque|270|Un bosque visto desde arriba, con un fuego que avanza desde la izquierda
@lienzo quemado|140|Parte del bosque que se quema según la densidad
@lectura leeBosque
@rango densidad|Árboles por cada cien lugares|30|90|1|50
@botones prender:Plantar y encender
@fin

De casi nada a casi todo. Cerca de 59 aparece, de golpe, un camino de árboles vecinos que cruza el bosque entero. Por debajo solo hay grupos sueltos y el fuego se queda sin adónde ir. La densidad creció de a poco. Lo que apareció de repente es la **conexión**.

Para frenar un incendio no hace falta sacar todos los árboles. Alcanza con quedar debajo del punto. Con una enfermedad contagiosa pasa algo parecido: si cada persona contagia en promedio a menos de una, el brote se apaga. Vacunar protege también a quien no se vacunó, porque corta los caminos.

## Cien personas y una distinta

Cien personas miran una plaza donde empieza una protesta. Cada una se suma si ya hay cierta cantidad de gente. La primera sale sola. La segunda sale si hay una. La tercera, si hay dos. Y así, hasta la última, que sale si hay noventa y nueve.

Salen las cien. Ahora cambiemos **a una sola persona**. La que salía con una, ahora necesita dos. Apostá cuánta gente sale.

@juego
@lienzo plaza|250|Cien personas, cada una con la cantidad de gente que necesita ver para sumarse
@lectura leePlaza
@rango arrancan|Los que salen pase lo que pase|1|10|1|1
@opcion cambiar9|Cambiar a la persona que salía con una
@botones protesta:Empezar
@fin

Sale una. La cadena se corta en el segundo eslabón y las otras noventa y ocho se quedan en su casa, igual de dispuestas que antes.

Es un ejemplo del sociólogo Mark Granovetter. Los dos pueblos son casi idénticos. Si hicieras una encuesta, no encontrarías la diferencia. Y sin embargo un diario diría que uno estaba furioso y el otro conforme. **El resultado del grupo no es el promedio de lo que quiere la gente.** Depende de cómo se encadenan unos con otros.

Con un segundo arranque la cadena sigue, porque se saltea el eslabón roto. A veces no hace falta convencer a más personas. Hace falta encontrar dónde está el hueco.

## Para pensar otras cosas

**El conjunto puede cambiar sin que cambie nadie.** Si un ambiente de trabajo se volvió hostil, la pregunta "¿quién lo arruinó?" puede no tener respuesta. Quizás todos se copian un poco más que antes, y alcanzó.

**Fijate a qué distancia del punto estás.** Lejos, un esfuerzo grande no cambia nada. Cerca, uno chico cambia todo. La misma campaña puede ser inútil en un lugar y decisiva en otro, y no por estar mejor hecha.

**Copiar tiene dos caras.** Si nadie copia, no hay acuerdo posible. Si todos copian, el grupo entero puede quedarse con una opinión que ganó por casualidad y defenderla como si la hubiera elegido.

## Un caso, paso a paso

Una organización quiere que todos dejen de mandar archivos por correo y usen una carpeta compartida. Hubo tres campañas. Cada vez sube un poco el uso y vuelve a caer.

1. **¿Con quién se compara cada uno?** No con el promedio de la organización, sino con las cuatro o cinco personas con las que trabaja. Si ellas mandan correo, usar la carpeta es hablar solo.
2. **¿El esfuerzo se reparte o se junta?** Convencer al diez por ciento, repartido por todos lados, deja a cada convencido rodeado. Convencer a un área entera deja un grupo que se sostiene.
3. **¿Cuánto borde tiene ese grupo?** Conviene un área que trabaje sobre todo consigo misma.
4. **¿Qué tan lejos está el punto?** Mirá qué pasa después de cada campaña. Si el uso cae enseguida, estás lejos. Si cada vez tarda más en caer, te estás acercando, aunque el número final sea el mismo.
5. **¿Qué puede correr el punto?** Que la carpeta avise por correo a quien no la usa. Así cruzar deja de costar tanto, porque los dos mundos se hablan.
6. **¿Y cuando cruce?** Se va a sostener sola. Conviene estar seguros antes, porque después va a costar lo mismo sacarla.

## Dónde engaña

**No todo cambio rápido es una transición.** Un producto que crece mucho en un mes puede estar creciendo parejo desde hace años, multiplicándose. Para hablar de transición tiene que haber piezas que se influyan y un punto donde la influencia alcanza a cruzar.

**La gente no es una grilla.** Cada persona tiene una cantidad distinta de vecinos, algunas influyen a miles, y todas pueden cambiar de vecinos. Eso corre el punto y a veces lo borra. El modelo enseña que el salto *puede* salir de reglas simples. No dice dónde está el tuyo.

**En algo chico no hay punto exacto.** El salto perfecto existe solo para una cantidad inmensa de piezas. En un grupo de diez personas todo es más borroso, y la casualidad pesa mucho.

## Para tocar con las manos

Un imán chico de los comunes atrae un clavo. Buscá uno de gadolinio, un metal que se compra por internet: su punto está cerca de los veinte grados, aunque las impurezas lo pueden correr bastante. Frío de la heladera, el imán lo levanta. Tibio de la mano, no. Es un pedazo de metal que cambia de clase con el calor de tus dedos. No lo probamos todavía.

## Para llevarse

- Lo que cambia de golpe no es la pieza, sino la relación entre las piezas.
- Hay un punto donde la influencia apenas alcanza a cruzar todo.
- Lejos del punto casi nada importa. Cerca, casi todo.
- Un grupo puede sostener algo que casi nadie prefiere.
- El resultado del conjunto no es el promedio de sus partes.
- Reglas parejas pueden dar resultados desparejos.

## Para quedarse pensando

1. ¿Qué acuerdo de tu entorno ganó por casualidad y hoy parece obvio?
2. ¿Qué camino cortarías para que algo deje de propagarse?
3. ¿Hay algo que estés empujando lejos de su punto?

<script>
// Vecinos que se copian: modelo de Ising en una grilla cerrada, con la regla de Metropolis.
const NX = 90, NY = 54, s9 = new Int8Array(NX * NY);
function mezclar9() { for (let i = 0; i < s9.length; i++) s9[i] = Math.random() < 0.5 ? 1 : -1; }
function barrer(T, H) {
  for (let n = s9.length; n > 0; n--) {
    const x = Math.random() * NX | 0, y = Math.random() * NY | 0, k = y * NX + x;
    const v = s9[y * NX + (x + 1) % NX] + s9[y * NX + (x + NX - 1) % NX] + s9[(y + 1) % NY * NX + x] + s9[(y + NY - 1) % NY * NX + x];
    const dE = 2 * s9[k] * (v + H);
    if (dE <= 0 || Math.random() < Math.exp(-dE / T)) s9[k] = -s9[k];
  }
}
const imantacion = () => s9.reduce((a, b) => a + b, 0) / s9.length;
mezclar9();
let medio9 = 0, marcas9 = {}, quieto = 0;
alMover("ruido9", () => { quieto = 0; }); alMover("campo", () => { quieto = 0; marcas9 = {}; });
const rgb = n => { const v = color(n).trim(); return [1, 3, 5].map(k => parseInt(v.slice(k, k + 2), 16)); };
juego(["vecinos", "acuerdo"], dt => {
  for (let k = Math.round(dt * 240); k > 0; k--) barrer(val("ruido9"), val("campo"));
  medio9 += (Math.abs(imantacion()) - medio9) * Math.min(1, dt * 2); quieto += dt;
  if (quieto > 3) marcas9[val("ruido9")] = medio9;
}, () => {
  const A = rgb("--bola"), B = rgb("--otra"); pintar("vecinos", NX, NY, (i, j) => s9[j * NX + i] > 0 ? A : B);
  const [c, w, h] = limpiar("acuerdo"), px = t => 6 + (t - 1) / 3 * (w - 12), py = u => h - 22 - u * (h - 44);
  linea(c, [[0, py(0)], [w, py(0)]], "--linea", 1); texto(c, "Acuerdo general", 0, 13); texto(c, "ruido →", 0, h - 5);
  for (const [t, u] of Object.entries(marcas9)) punto(c, px(+t), py(u), 4, "--borde");
  punto(c, px(val("ruido9")), py(medio9), 6);
  $("leeVecinos").textContent = `Acuerdo: ${Math.round(100 * medio9)} %. Si dejás quieto el ruido unos segundos, queda marcado un punto.`;
}, () => { mezclar9(); quieto = 0; medio9 = 0; marcas9 = {}; });

// Bosque: cada lugar tiene un árbol con probabilidad p. El fuego pasa a los cuatro vecinos.
const BX = 100, BY = 60; let b9 = new Uint8Array(BX * BY), frente = [], total9 = 1, p9 = 50, puntos9 = [], ardiendo = false;
function plantar(p) { // 0 vacío, 1 árbol, 2 fuego, 3 quemado
  for (let i = 0; i < b9.length; i++) b9[i] = Math.random() < p ? 1 : 0;
  total9 = b9.reduce((a, b) => a + b, 0); frente = [];
  for (let y = 0; y < BY; y++) if (b9[y * BX]) { b9[y * BX] = 2; frente.push(y * BX); }
}
function propagar() {
  const nuevo = [];
  for (const k of frente) {
    const x = k % BX;
    for (const v of [x > 0 ? k - 1 : -1, x < BX - 1 ? k + 1 : -1, k - BX, k + BX]) if (v >= 0 && v < b9.length && b9[v] === 1) { b9[v] = 2; nuevo.push(v); }
    b9[k] = 3;
  }
  frente = nuevo; return frente.length > 0;
}
const quemados = () => b9.filter(v => v > 1).length / total9;
const bosqueSano = () => { plantar(val("densidad") / 100); for (const k of frente) b9[k] = 1; frente = []; ardiendo = false; };
bosqueSano();
alPulsar("prender", () => { p9 = val("densidad"); plantar(p9 / 100); ardiendo = true; });
let resto9 = 0;
juego(["bosque", "quemado"], dt => {
  resto9 += dt * 50;
  for (; resto9 >= 1; resto9--) if (ardiendo && !propagar()) { ardiendo = false; puntos9.push([p9, quemados()]); }
}, () => {
  const C = [rgb("--panel"), rgb("--borde"), rgb("--bola"), rgb("--suave")]; pintar("bosque", BX, BY, (i, j) => C[b9[j * BX + i]]);
  const [c, w, h] = limpiar("quemado"), px = t => 6 + (t - 30) / 60 * (w - 12), py = u => h - 22 - u * (h - 44);
  linea(c, [[0, py(0)], [w, py(0)]], "--linea", 1); texto(c, "Parte quemada", 0, 13); texto(c, "densidad →", 0, h - 5);
  for (const [p, u] of puntos9) punto(c, px(p), py(u), 4);
  $("leeBosque").textContent = ardiendo ? "Ardiendo…" : puntos9.length ? `Se quemó el ${Math.round(100 * puntos9.at(-1)[1])} % de los árboles.` : "Todavía no lo encendiste.";
}, () => { bosqueSano(); puntos9 = []; });
// Umbrales de Granovetter: cada persona se suma si ya hay al menos tantas como su umbral.
const umbrales = (sinCondicion, cambiada) => Array.from({ length: 100 }, (_, k) => k < sinCondicion ? 0 : k === 1 && cambiada ? 2 : k);
const sumar9 = (us, dentro) => { const n = dentro.filter(Boolean).length, k = us.findIndex((u, i) => !dentro[i] && u <= n); if (k < 0) return false; dentro[k] = true; return true; };
const pl = { us: umbrales(1, false), dentro: Array(100).fill(false), anda: false, t: 0 };
const vaciar9 = anda => Object.assign(pl, { us: umbrales(val("arrancan"), marcado("cambiar9")), dentro: Array(100).fill(false), anda, t: 0 });
alPulsar("protesta", () => vaciar9(true)); alMover("arrancan", () => vaciar9(false)); alMover("cambiar9", () => vaciar9(false));
juego(["plaza"], dt => { pl.t += dt; if (pl.anda && pl.t > 0.03) { pl.t = 0; pl.anda = sumar9(pl.us, pl.dentro); } }, () => {
  const [c, w, h] = limpiar("plaza"), a = w / 20, b = h / 5;
  pl.us.forEach((u, k) => {
    const x = (k % 20) * a, y = Math.floor(k / 20) * b; caja(c, x + 1, y + 1, a - 2, b - 2, pl.dentro[k] ? "--bola" : "--linea");
    c.font = `${Math.min(15, a * 0.62)}px Rotulo,system-ui,sans-serif`; texto(c, String(u), x + a / 2, y + b / 2 + 4, "center", "--texto");
  });
  const n = pl.dentro.filter(Boolean).length;
  $("leePlaza").textContent = n === 0 ? "El número es la cantidad de gente que cada persona necesita ver." : `Salieron ${n} de 100.` + (pl.anda ? "" : " No se suma nadie más.");
}, () => vaciar9(false));
</script>
