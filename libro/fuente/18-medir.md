# Medir

> ¿Qué tenía el sistema antes de que lo miráramos?

Los anteojos polarizados dejan pasar la luz que se sacude en una dirección. Poné dos cristales cruzados, uno a noventa grados del otro, y no pasa nada: negro.

Ahora meté un **tercer** cristal en el medio, inclinado a la mitad. Es un filtro más. Un filtro solo puede sacar luz. ¿Qué pasa?

Pasa luz.

Este capítulo sigue a [Lo cuántico](17-cuantico.html).

## Apostá antes de tocar

1. ¿Con qué inclinación del filtro del medio pasa más luz?
2. ¿Y si el del medio está en el mismo ángulo que alguno de los otros?

@juego
@lienzo filtros|240|Luz que atraviesa dos o tres filtros con distinta inclinación
@lectura leeFiltros
@opcion hay2|Poner el filtro del medio
@rango ang2|Inclinación del filtro del medio|0|90|1|45
@rango ang3|Inclinación del último|0|90|1|90
@fin

? 1. ¿Cuál es la mejor?
Cuarenta y cinco grados, justo en el medio. Con los otros cruzados, pasa un octavo de la luz inicial. Antes no pasaba nada.

? 2. ¿Y alineado con otro?
Vuelve a negro. El filtro del medio no agrega nada si repite una pregunta que ya se hizo.

## Un filtro es una pregunta

La luz llega en paquetes, y un paquete no puede pasar a medias. Cada filtro le hace una pregunta de sí o no: *¿te sacudís en esta dirección?* Si contesta que no, se pierde. Si contesta que sí, sigue. Y a partir de ahí **se sacude en esa dirección**, sea lo que sea que hacía antes.

Un paquete que pasó el primer filtro está derecho. Si le preguntan por la dirección cruzada, contesta que no, siempre. Pero si antes le preguntan por la diagonal, contesta sí la mitad de las veces, al azar. Y los que dijeron que sí ahora están en diagonal. Ya no están derechos. Cuando les preguntan por la cruzada, otra vez la mitad dice que sí.

La pregunta del medio no se limitó a averiguar algo. **Los dejó en otro estado.** Por eso importa el orden: preguntar A y después B no da lo mismo que B y después A.

## Muchas preguntas chiquitas

Con uno en el medio pasó un octavo. ¿Y si ponés más, repartiendo el giro en pasos iguales? Apostá cuánto pasa con veinte.

@juego
@lienzo hilera|210|Una hilera de filtros, cada uno apenas más girado que el anterior, y la luz que queda después de cada uno
@lectura leeHilera
@rango medio18|Filtros en el medio|0|40|1|1
@fin

Con muchos, pasa casi todo lo que había pasado el primero. Cada pregunta se parece muchísimo a la anterior, así que la respuesta es casi siempre que sí, y cada sí deja al paquete girado un poquito. Al final dio un cuarto de vuelta entero. **Nadie lo empujó. Lo llevaron preguntando.**

También funciona para lo contrario. Si algo tiende a cambiar solo, y le preguntás muy seguido "¿seguís igual?", contesta que sí casi siempre, y cada sí lo devuelve al comienzo. Mirarlo seguido lo frena. En 1990 se midió con unos cinco mil iones de berilio, y frenó como decían las cuentas. Todavía se discute cuál es la mejor manera de contar lo que pasó ahí.

## Preguntas que no se pueden contestar juntas

No existe un paquete con una respuesta segura para "¿derecho?" y a la vez para "¿diagonal?". Si una es segura, la otra es una moneda al aire. No es torpeza del aparato. Lo mismo pasa con la posición y la velocidad de un electrón: cuanto más definida una, menos la otra. Es el mismo límite que tiene una nota musical muy corta, que no llega a tener un tono preciso, visto en [Ondas](11-ondas.html).

La versión de la nota musical se puede ver entera. Arriba hay un sonido a lo largo del tiempo. Abajo, qué ritmos tiene. Apostá qué pasa abajo si acortás lo de arriba.

@juego
@lienzo golpe18|120|Una vibración que dura un rato
@lienzo ritmos18|130|Los ritmos que contiene esa vibración
@lectura leeGolpe
@rango dura18|Duración|0.1|1.5|0.05|0.6
@fin

Se ensancha. Un sonido muy corto es un "clac": tiene un momento preciso y ningún tono. Uno largo tiene un tono claro, y ya no se puede decir en qué instante ocurrió. El producto de los dos anchos no baja de cierto número, hagas lo que hagas.

No es que el tono exacto esté y no lo oigamos. En un clac **no hay** un tono exacto. Con el electrón es lo mismo: la posición hace el papel del momento, y la velocidad, el del ritmo. Preguntar por la velocidad exacta de un electrón muy localizado es preguntar por la nota de un aplauso.

## ¿Y si la respuesta estaba escrita desde antes?

Queda una salida razonable. Quizás cada paquete lleva adentro una lista de respuestas que no podemos ver, y nosotros le decimos azar a no conocerla. Durante décadas pareció una discusión de gustos. Después se encontró un juego que la decide.

Ana y Beto están en habitaciones separadas, sin comunicarse. A cada uno le tiran una moneda y le muestran cuál salió. Cada uno dice sí o no. Ganan si contestan **igual**, salvo cuando a los dos les salió cara: ahí tienen que contestar **distinto**. Antes de separarse pueden acordar lo que quieran.

Buscá el mejor acuerdo:

@juego
@lienzo juego18|170|Porcentaje de partidas ganadas en cada intento
@lectura leeJuego
@opcion a0|Ana dice sí si le sale ceca|si
@opcion a1|Ana dice sí si le sale cara|si
@opcion b0|Beto dice sí si le sale ceca|si
@opcion b1|Beto dice sí si le sale cara|si
@botones acordado:Jugar mil veces con este acuerdo|entrelazado:Mil veces con partículas entrelazadas
@fin

Con acuerdos no se pasa de 75 %. Hay dieciséis combinaciones y podés probarlas todas: siempre queda al menos uno de los cuatro casos mal. Tampoco ayuda decidir al azar, porque sería mezclar esos mismos acuerdos.

Si en cambio Ana y Beto comparten pares de partículas preparadas juntas, y cada uno mide la suya según su moneda, pueden llegar a un 85 %. Ese es el máximo de la teoría. En 2015 se hizo de verdad, con las dos partículas a más de un kilómetro, para que no hubiera tiempo de avisarse. El resultado equivale a ganar cerca del 80 %, con cierto margen de error, y otros experimentos lo confirmaron. **Ninguna lista de respuestas escrita de antemano, guardada en cada partícula, puede ganar tanto.**

O las respuestas no existían antes de preguntar, o existían y algo muy lejano participa en ellas. Cualquiera de las dos es extraña. La versión tranquila quedó descartada.

## Lo que sí se puede hacer con esto

Si mirar deja marca, nadie puede espiar sin que se note. Ana le manda a Beto paquetes de luz, cada uno preparado con una de dos preguntas, derecho o diagonal, elegida al azar. Quien intercepte uno tiene que elegir qué preguntarle, y la mitad de las veces elige mal. Entonces lo deja cambiado y lo manda así.

Después, Ana y Beto comparan en público una parte de los resultados. Si nadie espió, coinciden siempre que usaron la misma pregunta. Si alguien los espió a todos, falla **uno de cada cuatro**. No hace falta confiar en el cable: el cable se delata.

Hoy existen aparatos que hacen esto. No vuelven segura una red entera, porque una clave perfecta no sirve de nada si la contraseña está en un papelito. Cuidan un solo tramo, y ese lo cuidan con una ley de la física en lugar de un cálculo difícil.

## Para pensar otras cosas

**Hay preguntas que averiguan y preguntas que crean.** "¿Cuánto medís?" averigua. "¿Qué opinás de esta ley?", a alguien que nunca pensó en ella, produce una opinión ahí mismo. Y después la persona la sostiene. Antes de confiar en una respuesta, preguntate cuál de las dos cosas hiciste.

**El orden de las preguntas importa.** En una encuesta, preguntar primero por la pareja y después por la vida en general puede dar otro resultado que al revés. El efecto existe, pero no siempre va para el mismo lado: con preguntas casi iguales, distintos estudios encontraron resultados opuestos.

**Un indicador deja a las cosas en ese indicador.** Si medís a un equipo de soporte por la cantidad de casos cerrados, en un tiempo vas a tener casos cerrados. Lo que era antes ya no está para mirarlo.

**A veces agregar un paso abre un camino cerrado.** Dos posiciones cruzadas no dejan pasar nada. Una intermedia, aunque sea otro filtro, puede dejar pasar algo. Como imagen es linda. Como garantía, no.

## Un caso, paso a paso

Una empresa quiere saber si su gente está contenta. Manda una encuesta de cuarenta preguntas. El resultado es bueno, y a los tres meses renuncia una cuarta parte.

1. **¿Averiguó o fabricó?** "¿Te sentís valorado por tu equipo?" le pide una respuesta a quien quizás nunca lo pensó. La respuesta existe desde que se la pidieron.
2. **¿Qué orden tenía?** Empezaba por los beneficios y terminaba con "¿cómo te sentís en general?". Se puede probar: a la mitad de la gente se le cambia el orden, y se mira si da igual.
3. **¿Qué filtro ya habían pasado?** Contestaron los que contestan encuestas. Quien ya se había ido por dentro no la abrió.
4. **¿Qué deja marca aunque nadie pregunte?** Los días de ausencia, quién propone cosas, cuánto tardan en aprobarse los pedidos. Son rastros que ya estaban.
5. **¿Qué pasa si se convierte en objetivo?** Si el año que viene se premia a las áreas con mejor puntaje, el puntaje va a subir. No hará falta que nadie esté mejor.
6. **¿Entonces no hay que preguntar?** Sí, pero pocas cosas, y de las que averiguan. "¿Qué hiciste la última vez que tuviste un problema?" tiene una respuesta que existía de antes.

## Dónde engaña

**En las personas hay una explicación común.** Una encuesta cambia a la gente porque la gente piensa, recuerda y quiere quedar bien. No hay nada cuántico. El parecido está en la forma, "medir cambia", y no en el mecanismo.

**No permite mandar mensajes.** Ana, sola, ve sí y no al azar, haga lo que haga Beto. La coincidencia aparece recién cuando comparan sus listas, y para eso tienen que hablar por un medio común. No se viola el límite de [Relatividad](15-relatividad.html).

**No alcanza con "molestamos al medir".** Es cierto que tocar algo chico lo altera. Pero si fuera solo eso, las respuestas existirían desde antes, y el juego de Ana y Beto se ganaría como mucho 75 % de las veces.

## Para tocar con las manos

El de los filtros se hace en una mesa. Conseguí una lámina polarizadora común, de las llamadas lineales, y cortala en tres. Los anteojos de cine 3D no son un buen reemplazo, porque muchos tienen una capa extra que cambia el resultado. Cruzá dos hasta que se vea negro y deslizá el tercero en el medio, girado. Con un medidor de luz del teléfono se puede comparar con el octavo que da la cuenta. Va a dar menos, porque los filtros reales no son perfectos. No lo medimos.

## Para llevarse

- Medir es hacer una pregunta, y la respuesta deja al sistema en ella.
- El orden de las preguntas importa.
- Muchas preguntas parecidas pueden llevar algo muy lejos, sin empujarlo.
- No todas las preguntas pueden tener respuesta segura a la vez.
- No era ignorancia: ninguna lista escondida en cada partícula alcanza.

## Para quedarse pensando

1. ¿Qué opinión tuya nació en el momento en que te preguntaron?
2. ¿Qué estás midiendo que ya cambió por ser medido?
3. ¿Cuál de las dos salidas extrañas te molesta menos? ¿Por qué?

<script>
// Paquetes de luz. Cada filtro deja pasar con probabilidad cos² del ángulo, y deja al paquete en su dirección.
const cos2 = g => Math.cos(g * Math.PI / 180) ** 2;
const pasan = (a2, a3) => 0.5 * (a2 === null ? cos2(a3) : cos2(a2) * cos2(a3 - a2));
function recorrer(a2, a3) { // devuelve cuántos filtros pasó un paquete que llega sin dirección definida
  if (Math.random() > 0.5) return 0;
  let ang = 0;
  if (a2 !== null) { if (Math.random() > cos2(a2)) return 1; ang = a2; }
  return Math.random() > cos2(a3 - ang) ? 2 : 3;
}
let haz = [], cola18 = 0, lanz = 0, lleg = 0;
const cero18 = () => { haz = []; lanz = lleg = 0; };
for (const k of ["hay2", "ang2", "ang3"]) alMover(k, cero18);
const FX = [0.22, 0.5, 0.78];
juego(["filtros"], dt => {
  const a2 = marcado("hay2") ? val("ang2") : null; cola18 += dt * 60;
  for (; cola18 >= 1; cola18--) haz.push({ x: 0, y: (Math.random() - .5), n: recorrer(a2, val("ang3")), a: Math.random() * 180 });
  for (const p of haz) { const x = p.x; p.x += dt * 0.35; FX.forEach((f, k) => { if (x < f && p.x >= f) { if (p.n <= k && (k !== 1 || a2 !== null)) p.muere = true; else if (k !== 1 || a2 !== null) p.a = [0, a2, val("ang3")][k]; if (k === 2) { lanz++; if (!p.muere) lleg++; } if (k < 2 && p.muere) lanz++; } }); }
  haz = haz.filter(p => !p.muere && p.x < 1);
}, () => {
  const [c, w, h] = limpiar("filtros"), Y = h / 2, R = Math.min(70, h / 2 - 25), a2 = marcado("hay2") ? val("ang2") : null;
  [0, a2, val("ang3")].forEach((a, k) => {
    if (a === null) return; const X = FX[k] * w, r = a * Math.PI / 180;
    c.beginPath(); c.ellipse(X, Y, R * 0.45, R, 0, 0, 7); c.fillStyle = color("--tierra"); c.fill(); c.strokeStyle = color("--borde"); c.lineWidth = 2; c.stroke();
    for (let d = -0.6; d <= 0.61; d += 0.3) { const L = Math.sqrt(1 - d * d) * 0.9, u = Math.sin(r), v = -Math.cos(r); linea(c, [[X + (d * -v - L * u) * R * .45, Y + (d * u - L * v) * R], [X + (d * -v + L * u) * R * .45, Y + (d * u + L * v) * R]], "--borde", 1); }
    texto(c, `${a}°`, X, h - 6, "center");
  });
  for (const p of haz) { const r = p.a * Math.PI / 180, X = p.x * w, y = Y + p.y * R; linea(c, [[X - 4 * Math.sin(r), y + 7 * Math.cos(r)], [X + 4 * Math.sin(r), y - 7 * Math.cos(r)]], "--bola", 2.5); }
  $("leeFiltros").textContent = `Llegan al final ${lleg} de ${lanz} paquetes. A la larga, el ${coma(100 * pasan(a2, val("ang3")))} %.`;
}, cero18);

// Juego de Ana y Beto. Moneda: 0 ceca, 1 cara. Ganan si contestan igual, salvo con dos caras.
const gana = (x, y, a, b) => (a !== b) === (x === 1 && y === 1);
function partidaAcuerdo(A, B) { const x = Math.random() * 2 | 0, y = Math.random() * 2 | 0; return gana(x, y, A[x], B[y]); }
const GA = [0, 45], GB = [22.5, -22.5]; // ángulos en los que mide cada uno según su moneda
function partidaCuantica() { const x = Math.random() * 2 | 0, y = Math.random() * 2 | 0, a = Math.random() < 0.5; return gana(x, y, a, Math.random() < cos2(GA[x] - GB[y]) ? a : !a); }
let intentos18 = [];
const anotar = (f, q) => { let g = 0; for (let k = 0; k < 1000; k++) g += f(); intentos18.push([g / 1000, q]); intentos18 = intentos18.slice(-16); };
alPulsar("acordado", () => anotar(() => partidaAcuerdo([marcado("a0"), marcado("a1")], [marcado("b0"), marcado("b1")]), false));
alPulsar("entrelazado", () => anotar(partidaCuantica, true));
juego(["juego18"], fijo, () => {
  const [c, w, h] = limpiar("juego18"), py = u => h - 6 - u * (h - 26), a = w / 16;
  intentos18.forEach(([u, q], k) => caja(c, k * a + 2, py(u), a - 4, h - 6 - py(u), q ? "--otra" : "--bola"));
  linea(c, [[0, py(.75)], [w, py(.75)]], "--texto", 1.5, [5, 5]); texto(c, "75 %", w, py(.75) - 5, "right", "--texto");
  const u = intentos18.at(-1);
  $("leeJuego").textContent = u ? `Último intento${u[1] ? ", con partículas entrelazadas" : ""}: ganaron ${coma(100 * u[0])} % de las partidas.` : "Cada intento deja una barra.";
});
// n filtros intermedios que reparten 90 grados en pasos iguales. Devuelve lo que queda después de cada filtro.
function hilera18(n) { const paso = 90 / (n + 1), q = [0.5]; for (let k = 0; k <= n; k++) q.push(q.at(-1) * cos2(paso)); return q; }
juego(["hilera"], fijo, () => {
  const [c, w, h] = limpiar("hilera"), n = val("medio18"), q = hilera18(n), a = (w - 20) / q.length, y0 = h - 22, r = Math.min(a * 0.45, 13);
  q.forEach((v, k) => {
    const X = 10 + (k + 0.5) * a, g = k * 90 / (n + 1) * Math.PI / 180, H = v / 0.5 * (y0 - 55);
    linea(c, [[X - r * Math.sin(g), 26 + r * Math.cos(g)], [X + r * Math.sin(g), 26 - r * Math.cos(g)]], "--borde", 2.5); caja(c, X - a * 0.4, y0 - H, a * 0.8, H, "--bola");
  });
  linea(c, [[0, y0], [w, y0]], "--linea", 1); texto(c, "luz que queda", 0, h - 5); texto(c, "arriba: dirección del filtro", w, h - 5, "right");
  const f = q.at(-1); $("leeHilera").textContent = `Pasa el ${coma(100 * f)} % de la luz inicial. El primer filtro ya había dejado la mitad.`.replace("Pasa el 0,0 %", "No pasa nada, 0 %");
});

// Vibración con envolvente gaussiana de duración s, y su contenido de ritmos (también gaussiano, alrededor de F18).
const F18 = 8, golpe = (t, s) => Math.cos(2 * Math.PI * F18 * t) * Math.exp(-t * t / (4 * s * s));
const anchoRitmo = s => 1 / (4 * Math.PI * s); // desvíos de la intensidad: s en el tiempo, esto en el ritmo
juego(["golpe18", "ritmos18"], fijo, () => {
  const s = val("dura18") / 3; let [c, w, h] = limpiar("golpe18"); const ps = []; for (let x = 0; x <= w; x++) ps.push([x, h / 2 - golpe((x / w - 0.5) * 3, s) * (h / 2 - 6)]);
  linea(c, ps, "--bola"); texto(c, "tiempo →", 0, h - 4);
  [c, w, h] = limpiar("ritmos18"); const f = anchoRitmo(s), qs = []; for (let x = 0; x <= w; x++) qs.push([x, h - 20 - Math.exp(-((x / w * 2 * F18 - F18) ** 2) / (4 * f * f)) * (h - 34)]);
  linea(c, [[0, h - 20], [w, h - 20]], "--linea", 1); linea(c, qs, "--otra", 2.5); texto(c, "ritmo →", 0, h - 4);
  $("leeGolpe").textContent = `Ancho en el tiempo: ${coma(s, 2)}. Ancho en el ritmo: ${coma(f, 2)}. Multiplicados: ${coma(s * f, 3)}.`;
});
</script>
