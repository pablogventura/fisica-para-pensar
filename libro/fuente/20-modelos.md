# Modelos

> Una simplificación es buena cuando sabés qué dejaste afuera.

Un mapa del tamaño exacto del país, con cada piedra en su lugar, sería perfecto y no serviría para nada. Un mapa de subterráneos deforma las distancias, borra las calles y es una maravilla. Miente en casi todo, salvo en lo que necesitás.

En los diecinueve capítulos anteriores hubo barcos sin aire, bolitas perfectas y vecinos que solo saben copiar. ¿Por qué se le puede creer a algo tan falso?

## Apostá antes de tocar

Dejás caer un objeto y querés saber cuánto tarda. Tenés dos modelos: uno sin aire, que se resuelve en un renglón, y uno con aire. El primero está *mal*, porque aire hay. Elegí el objeto y la altura.

1. ¿Desde qué altura el modelo sin aire se equivoca más de un 5 % con una pelotita de ping-pong? ¿Y con una bola de acero?
2. ¿Hay un modelo mejor?

@juego
@lienzo error|240|Error de no tener en cuenta el aire según la altura
@lectura leeError
@rango altura20|Altura de la caída en metros|0.5|100|0.5|2
@botones acero:Bola de acero|tenis:Pelota de tenis|pong:Ping-pong|papel:Bollo de papel
@fin

? 1. ¿Desde qué altura?
Con ping-pong y con el bollo, entre los dos y los tres metros. Con acero, desde cien metros todavía anda bien. El objeto cambia la respuesta mucho más que la altura.

? 2. ¿Cuál es mejor?
Depende de la pregunta. Si la bola de acero cae de una mesa, el modelo sin aire da lo mismo y se entiende de un vistazo. Agregar el aire no lo hace mejor: lo hace más largo. Para el papel desde un balcón, sin aire no sirve.

## Qué hace bueno a un modelo

Todos los modelos son falsos en algo. "¿Es verdadero?" no es una pregunta que ayude. Estas sí:

- **¿Para qué pregunta es?** Un mapa de subtes para elegir la línea, no para saber cuánto vas a caminar.
- **¿Qué deja afuera, y cuánto pesa eso acá?** El aire siempre está. A veces pesa uno en mil.
- **¿Dónde se rompe?** Si no podés decir en qué caso fallaría, todavía no lo entendés.
- **¿Se arriesga?** Un modelo que explica cualquier resultado no dice nada. El bueno prohíbe cosas.

Agregar detalles tiene un costo que no se ve. Cada pieza nueva es algo más que hay que medir y algo más que puede estar mal. Con suficientes perillas se copia cualquier dato del pasado, incluso los errores, y eso no predice mañana. Quien ajustó modelos en una computadora lo conoce bien.

Los puntos naranjas son doce mediciones, con un poco de error. El control dice cuántas perillas tiene la curva que las sigue. Los puntos grises son mediciones nuevas, que la curva no vio.

Apostá: ¿con cuántas perillas acierta mejor los grises?

@juego
@lienzo perillas|250|Una curva que se ajusta a doce puntos, y otros puntos que no conoce
@lectura leePerillas
@rango grado|Perillas|1|11|1|2
@botones otros20:Otras mediciones
@fin

El error con los puntos vistos baja siempre. Con once perillas la curva los toca casi a todos, y para lograrlo hace piruetas entre uno y otro. El error con los nuevos baja al principio y después sube, unas veces poco y otras mucho. Aprendió de memoria el temblor.

**Lo bien que un modelo explica lo que ya viste no dice casi nada.** Lo que cuenta es cómo le va con lo que no vio. Por eso conviene guardar datos sin mirarlos, y por eso conviene escribir la predicción antes.

## Por qué lo simple puede acertar

**Cuando mirás de lejos, casi todos los detalles se borran.**

Para diseñar un barco no hacen falta átomos. El agua tiene tres o cuatro números que importan, como la densidad y qué tan espesa es, y todo lo microscópico entra por ahí. Dos líquidos con moléculas muy distintas y los mismos números fluyen igual.

La temperatura no pregunta por cada molécula. El clima sobrevive a que no se sepa el tiempo del mes que viene. Cerca de una transición, un imán y un fluido se comportan igual. Cada escala tiene sus propias reglas, y se puede entender una sin haber terminado con la de abajo.

Eso no quiere decir que la de abajo sea menos real. Quiere decir que **elegir bien la escala es la mitad de entender**.

### Los modelos viejos no se tiran

Se suele contar que Einstein demostró que Newton estaba equivocado. Pero la gravedad de Newton sigue mandando naves a otros planetas. Lo que cambió es que ahora tiene **un borde**: se sabe con qué velocidades y con qué masas empieza a fallar, y por cuánto.

Una teoría nueva tiene una obligación: donde la vieja andaba, tiene que dar lo mismo. La suma rara de velocidades de [Relatividad](15-relatividad.html) se convierte en la común cuando los números son chicos. Si alguien propone algo que revoluciona todo y no explica por qué lo anterior funcionaba tan bien, le falta la mitad del trabajo.

Antes de reemplazar una manera de hacer las cosas, conviene poder decir en qué casos acertaba.

## Calcular sin saber

¿Cuántas panaderías hay en Córdoba? No lo sabés, pero podés armarlo: cuánta gente vive ahí, cuánto pan come cada una, cuánto hace una panadería. Son varias adivinanzas multiplicadas, y cada una puede errar.

Supongamos que cada adivinanza puede errarle hasta en el doble o la mitad. Con seis, en el peor caso el resultado sale 64 veces más grande. Apostá cuánto erra en un caso común.

@juego
@lienzo fermi|190|Cuánto se equivoca una estimación hecha con varias adivinanzas multiplicadas
@lectura leeFermi
@rango factores|Adivinanzas|1|12|1|6
@botones estimar:Probar mil veces
@fin

Cerca del doble, para arriba o para abajo. Unas veces te pasás y otras te quedás corto, y los errores se compensan en parte. No es una respuesta exacta. Es una que distingue cien de diez mil, y muchas veces no hace falta más.

Partir una pregunta imposible en seis adivinables es el truco. Enrico Fermi era famoso por esto. La condición es que los errores sean independientes: si sos optimista en las seis, no se compensa nada, y ahí sí aparece el 64.

## El recorrido, como caja de herramientas

Cada idea de este libro es una pregunta que se le puede hacer a casi cualquier cosa:

- **No cambia.** ¿Está en un valle? ¿De qué está hecha la loma? [Paisajes](01-paisajes.html)
- **Sigue solo.** ¿Qué pasaría si nadie hiciera nada? [Inercia](02-inercia.html)
- **Apareció o desapareció algo.** ¿Dónde está la otra parte de la cuenta? [Lo que se conserva](03-conservacion.html)
- **Andaba bien y creció.** ¿Qué creció al cuadrado y qué al cubo? [Escalas](04-escalas.html)
- **Empujo y no responde.** ¿Cuál es su ritmo? [Resonancia](05-resonancia.html)
- **No acierto el pronóstico.** ¿Los errores se multiplican? [Caos](06-caos.html)
- **El promedio está quieto.** ¿Qué se mueve por debajo? [Temperatura](07-temperatura.html)
- **Se arruina solo.** ¿De cuántas maneras puede estar bien? [Entropía](08-entropia.html)
- **Cambió todo de golpe.** ¿Empezó a llegar la influencia de punta a punta? [Transiciones](09-transiciones.html)
- **Se mantiene.** ¿De qué se alimenta? [Lejos del equilibrio](10-lejos-del-equilibrio.html)
- **Dos esfuerzos dan nada.** ¿Se están contrarrestando? [Ondas](11-ondas.html)
- **Influye de lejos.** ¿Por qué camino, y cuánto tarda? [Campos](12-campos.html)
- **Mucho esfuerzo y cero resultado.** ¿Falta cantidad o falta tamaño? [La luz](13-luz.html)
- **Debería dar igual.** ¿Da igual? [Simetría](14-simetria.html)
- **No coinciden los relatos.** ¿Qué es lo mismo en todos? [Relatividad](15-relatividad.html)
- **Todos terminan haciendo lo mismo.** ¿Qué forma tiene el terreno? [Gravedad](16-gravedad.html)
- **Pregunté y me contestaron.** ¿Averigüé o fabriqué la respuesta? [Medir](18-medir.html)
- **Hay mucha variedad.** ¿Qué regla la produce? [La materia](19-materia.html)

[Lo cuántico](17-cuantico.html) no está en la lista a propósito. Su idea central, que las posibilidades se cancelen, casi no tiene uso honesto fuera de su lugar. Saber cuándo *no* llevarse una idea también es parte de la caja.

## Un caso, con varias miradas

Una biblioteca de barrio pierde visitantes hace tres años. Varias ideas sirven para pensarlo, y **no piden mirar lo mismo**:

1. *Lejos del equilibrio.* ¿Bajó la entrada de gente nueva, o se va antes la que viene? Son dos canillas. Hay que mirar altas y bajas por separado, no el total.
2. *Transiciones.* Si la gente iba porque iban sus amigos, una baja chica pudo cortar la cadena. Habría que ver si se fueron de a grupos.
3. *Paisajes.* Quizás hay una loma nueva, como un trámite para asociarse. Se vería en gente que llega a la puerta y no completa.
4. *Escalas.* ¿Cambió algo de tamaño, como el barrio o el edificio?
5. *Temperatura.* ¿La baja es más grande que lo que varía de un año a otro sin ninguna causa?

La última debería ir primera. Y fijate para qué sirvieron las ideas: ninguna contestó. Cada una dijo **qué dato buscar y qué se vería si fuera falsa**. Si una idea solo te da una frase linda sobre la biblioteca, todavía no la estás usando.

## Cuando dos ideas se contradicen

No hay que apurarse a elegir. Una lista de espera crece todos los meses.

- *Lo que se conserva* dice: entra más de lo que sale. Hay que agrandar la salida.
- *Transiciones* dice: quizás la gente se anota porque ve que los demás se anotan. Si la lista se achica, van a correr a anotarse más.
- *Lejos del equilibrio* dice: el problema es la holgura. Al 98 % de ocupación, la fila explota aunque entre lo mismo que sale.

Las tres suenan bien. Pero **no predicen lo mismo**. Si se agrega un poco de capacidad, la primera espera una baja pareja, la segunda espera que se vuelva a llenar, y la tercera espera una caída grande con muy poco. Se prueba un mes, en una sola sede, y se mira cuál acertó.

Para eso sirve tener varias ideas: para saber qué experimento las separa.

## Dónde engaña

**Tener un modelo favorito.** Con una sola idea, todo se parece a ella. La defensa es probar siempre con dos y buscar en qué se contradicen.

**Confundir parecido con mecanismo.** Que dos cosas tengan la misma forma no quiere decir que funcionen igual. El recorrido es: parecido, después pregunta, después dato. Saltearse el dato es hacer poesía, que está muy bien, pero avisando.

**La precisión no es acierto.** "Vamos a crecer 7,34 %" suena más serio que "un poco". Si no dice cuánto puede fallar, dice menos.

**"Es solo un modelo" no es una crítica.** Lo que uno llama ver las cosas como son también es un modelo. Solo que no está escrito, y por eso no se puede corregir.

## Para tocar con las manos

Repetí el juego de arriba con cosas de verdad. Filmá en cámara lenta la caída de una bolita de acero y la de un bollo de papel desde dos metros, contá los cuadros y compará con los dos modelos. Escribí tu predicción *antes*. Es el experimento más simple del libro, y resume todos: apostar, mirar, corregir. Todavía no lo hicimos.

## Para llevarse

- No preguntes si un modelo es verdadero, sino para qué sirve y dónde se rompe.
- Más detalle no es mejor. Es más caro.
- Explicar lo que ya viste es fácil. Medí con lo que no viste.
- Si dos ideas suenan bien, buscá dónde predicen cosas distintas.
- De lejos, casi todos los detalles se borran. Elegí la escala.
- Usar una idea es dejar que te diga qué dato buscar.

## Para quedarse pensando

1. ¿Qué modelo usás todos los días sin haberlo escrito nunca?
2. ¿Qué tendría que pasar para que cambies de opinión sobre algo que te importa?
3. ¿Cuál de las veinte ideas usarías de más, si nadie te frena?

<script>
// Caída con aire: resistencia proporcional al cuadrado de la velocidad, coeficiente 0,47. Radio en metros, masa en kilos.
const cosas = { acero: ["bola de acero", 0.01, 0.0327], tenis: ["pelota de tenis", 0.033, 0.058], pong: ["pelotita de ping-pong", 0.02, 0.0027], papel: ["bollo de papel", 0.03, 0.005] };
const tope20 = k => Math.sqrt(2 * cosas[k][2] * 9.8 / (1.2 * 0.47 * Math.PI * cosas[k][1] ** 2));
const sinAire = h => Math.sqrt(2 * h / 9.8);
const conAire = (h, k) => { const v = tope20(k); return v / 9.8 * Math.acosh(Math.exp(9.8 * h / v ** 2)); };
const error20 = (h, k) => 100 * (1 - sinAire(h) / conAire(h, k));
let cosa20 = "pong";
for (const k of Object.keys(cosas)) alPulsar(k, () => { cosa20 = k; });
juego(["error"], fijo, () => {
  const [c, w, h] = limpiar("error"), px = a => 6 + Math.log(a / 0.5) / Math.log(200) * (w - 12), py = e => h - 24 - e / 70 * (h - 46), H = val("altura20");
  linea(c, [[0, py(0)], [w, py(0)]], "--linea", 1); linea(c, [[0, py(5)], [w, py(5)]], "--suave", 1, [4, 5]);
  for (const k of Object.keys(cosas)) { const ps = []; for (let a = 0.5; a <= 100; a *= 1.05) ps.push([px(a), py(error20(a, k))]); linea(c, ps, k === cosa20 ? "--bola" : "--linea", k === cosa20 ? 3 : 1.5); }
  punto(c, px(H), py(error20(H, cosa20)), 6);
  texto(c, "Error del modelo sin aire (punteado: 5 %)", 0, 13); for (const a of [1, 10, 100]) texto(c, a + " m", Math.min(w - 2, px(a)), h - 6, a === 100 ? "right" : "center");
  $("leeError").textContent = `Una ${cosas[cosa20][0]} desde ${coma(H)} m. Sin aire: ${coma(sinAire(H), 2)} s. Con aire: ${coma(conAire(H, cosa20), 2)} s. Error: ${coma(error20(H, cosa20))} %.`.replace("Una bollo", "Un bollo");
});
// Ajuste por mínimos cuadrados con n perillas (polinomio de grado n - 1), usando una base ortogonal sobre los puntos vistos.
const verdad20 = x => Math.sin(4.2 * x) * 0.8;
const medir20 = n => Array.from({ length: n }, (_, k) => { const x = n === 12 ? k / 11 : Math.random(); return [x, verdad20(x) + 0.22 * normal()]; });
function ajustar20(ps, n) {
  const base = []; // cada función es una lista de coeficientes en potencias de u = 2x - 1
  const eva = (p, x) => { const u = 2 * x - 1; let s = 0; for (let k = p.length - 1; k >= 0; k--) s = s * u + p[k]; return s; };
  for (let g = 0; g < n; g++) {
    let p = g ? [0, ...base[g - 1]] : [1];
    for (let r = 0; r < 2; r++) for (const q of base) { const f = ps.reduce((s, [x]) => s + eva(p, x) * eva(q, x), 0); p = p.map((v, k) => v - f * (q[k] ?? 0)); }
    const N = Math.sqrt(ps.reduce((s, [x]) => s + eva(p, x) ** 2, 0)); base.push(p.map(v => v / N));
  }
  const co = base.map(p => ps.reduce((s, [x, y]) => s + eva(p, x) * y, 0));
  return x => base.reduce((s, p, k) => s + co[k] * eva(p, x), 0);
}
const falla20 = (f, ps) => Math.sqrt(ps.reduce((s, [x, y]) => s + (f(x) - y) ** 2, 0) / ps.length);
let vistos = medir20(12), nuevos = medir20(40); alPulsar("otros20", () => { vistos = medir20(12); nuevos = medir20(40); });
juego(["perillas"], fijo, () => {
  const [c, w, h] = limpiar("perillas"), n = val("grado"), f = ajustar20(vistos, n), px = x => 10 + x * (w - 20), py = y => h / 2 - Math.max(-2, Math.min(2, y)) * h / 3.4, ps = [];
  for (const [x, y] of nuevos) punto(c, px(x), py(y), 4, "--linea"); for (let k = 0; k <= 200; k++) ps.push([px(k / 200), py(f(k / 200))]); linea(c, ps, "--otra", 2.5); for (const [x, y] of vistos) punto(c, px(x), py(y), 6);
  $("leePerillas").textContent = `Error con los puntos vistos: ${coma(falla20(f, vistos), 2)}. Con los nuevos: ${coma(falla20(f, nuevos), 2)}.`;
});

// Cada adivinanza se equivoca en un factor al azar entre 1/2 y 2, parejo en proporciones.
const estimar20 = n => { let s = 0; for (let k = 0; k < n; k++) s += Math.random() * 2 - 1; return s; }; // en duplicaciones
let pruebas20 = []; const probar20 = () => { pruebas20 = Array.from({ length: 1000 }, () => estimar20(val("factores"))); };
probar20(); alPulsar("estimar", probar20); alMover("factores", probar20);
juego(["fermi"], fijo, () => {
  const [c, w, h] = limpiar("fermi"), q = Array(33).fill(0), y0 = h - 22; for (const s of pruebas20) q[Math.max(0, Math.min(32, Math.round((s + 6) / 12 * 32)))]++;
  const m = Math.max(...q); q.forEach((v, k) => { const H = v / m * (y0 - 20); caja(c, k / 33 * w + 1, y0 - H, w / 33 - 2, H, Math.abs(k - 16) <= 2.7 ? "--bola" : "--otra"); }); linea(c, [[0, y0], [w, y0]], "--borde", 1);
  [[-6, "÷64"], [-3, "÷8"], [0, "exacto"], [3, "×8"], [6, "×64"]].forEach(([s, t]) => texto(c, t, s === -6 ? 0 : s === 6 ? w : (s + 6) / 12 * w, h - 5, s === -6 ? "left" : s === 6 ? "right" : "center"));
  const d = pruebas20.map(Math.abs).sort((a, b) => a - b)[500];
  $("leeFermi").textContent = `La mitad de las veces el error es menor que un factor ${coma(2 ** d)}. El peor posible sería ${2 ** val("factores")}.`;
});
</script>
