# Caos

> Por qué saber las reglas no alcanza para predecir.

El pronóstico del tiempo para mañana es bueno. El de dentro de tres días también. El de dentro de un mes no existe, y no es por falta de computadoras. En cambio, se puede decir con años de anticipación el minuto de un eclipse.

En los dos casos se conocen las reglas. ¿Qué tiene el clima que no tenga la Luna?

## Apostá antes de tocar

Abajo hay dos péndulos dobles: un brazo colgado de otro. No hay azar en ningún lado, solo la gravedad. Los dos arrancan casi iguales. La diferencia inicial la elegís vos.

1. Con una diferencia de una milésima, ¿van a moverse casi igual todo el tiempo?
2. Si hacés la diferencia inicial **diez veces más chica**, ¿el acuerdo dura diez veces más?

@juego
@lienzo doble|300|Dos péndulos dobles superpuestos que empiezan casi iguales
@lienzo separa|150|Diferencia entre los dos péndulos a lo largo del tiempo
@lectura leeDoble
@rango cifras|Decimales iguales al empezar|1|10|1|3
@fin

? 1. ¿Se mueven igual?
Un rato sí, y después no se parecen en nada. No se van separando de a poco a la vista: parecen idénticos, y de pronto cada uno hace lo suyo.

? 2. ¿Diez veces mejor, diez veces más tiempo?
No. Cada decimal agrega más o menos el mismo ratito, uno fijo. Para duplicar el tiempo de acuerdo no alcanza con medir el doble de bien. Hay que duplicar la cantidad de decimales.

## Errores que se multiplican

En un sistema tranquilo, un error chico queda chico, o crece parejo. Si tu reloj atrasa un segundo por día, en un mes atrasa treinta. Molesta, pero se puede prever.

En un sistema caótico el error se **multiplica** cada tanto por el mismo número. Si se duplica cada segundo, a los diez segundos es mil veces mayor, y a los veinte, un millón. Mirá el gráfico de arriba: cada raya horizontal es diez veces la anterior, y la diferencia sube más o menos en línea recta. Esa recta es la firma del caos.

Es la misma multiplicación de la espera en [Paisajes](01-paisajes.html), usada en tu contra. Por eso mejorar los instrumentos rinde tan poco. Medir mil veces mejor no te da mil veces más futuro. Te da un rato más.

### Todo tiene un horizonte

Entonces, ¿la Luna no es caótica y el clima sí? Más bien, cada sistema tiene su **horizonte**, el tiempo a partir del cual el pronóstico deja de valer. Lo que cambia es cada cuánto se multiplica el error.

- En el péndulo doble, el error se multiplica en cosa de segundos.
- En la atmósfera, en cosa de días. El horizonte para el tiempo de cada día ronda las dos semanas.
- En las órbitas de los planetas, en millones de años. También hay caos ahí arriba. Nadie puede decir dónde va a estar la Tierra en su órbita dentro de cien millones de años.

El eclipse se predice porque nuestra pregunta queda muy adentro del horizonte. No hay cosas predecibles e impredecibles. Hay preguntas que caen antes o después del horizonte, y vale la pena estimar dónde está antes de hacer el pronóstico.

## Estirar y doblar

¿Cómo puede algo alejarse siempre y no escapar al infinito? Como la masa del pan. La estirás, y dos pasas de uva que estaban juntas se separan. La doblás, y todo vuelve a entrar en la mesa. Repetís.

Probalo. La mitad izquierda de la masa es de un color y la derecha de otro. Los dos puntos grandes son dos pasas que arrancan casi pegadas. ¿Cuántas vueltas hacen falta para separarlas?

@juego
@lienzo masa6|190|Una masa de dos colores que se estira y se dobla
@lectura leeMasa
@botones amasar:Estirar y doblar|desamasar:Deshacer una vuelta|masaNueva:Masa nueva
@fin

En cada vuelta la distancia entre las pasas se duplica, hasta que son dos pasas cualesquiera. Y mirá los colores: primero franjas anchas, después finitas, al final un gris parejo. No se mezclaron de verdad, porque cada puntito sigue teniendo su color. Pero para verlo necesitás una lupa cada vez mejor.

Con "Deshacer" todo vuelve, porque la regla es exacta. En una masa de verdad no podrías: bastaría equivocarse en un pelo al desandar, y ese error también se duplicaría en cada paso.

Después de veinte vueltas, nadie puede decir dónde va a terminar una pasa. Sin embargo, sabés muy bien cómo va a quedar la **masa**: pareja, con pasas por todos lados. Perdiste el detalle y conservaste el conjunto.

Esa es la diferencia entre tiempo y clima. No se sabe si va a llover el 14 de julio del año que viene. Se sabe que en julio va a hacer más frío que en enero.

## Entonces, ¿qué se puede saber?

El caos no dice "no se puede predecir nada". Separa las preguntas en tres:

- **Qué va a pasar enseguida.** Se puede, y muy bien.
- **Qué va a pasar exactamente, mucho más adelante.** No se puede, y no va a mejorar con más datos de los mismos.
- **Qué tipo de cosas pasan y cada cuánto.** Se puede, aunque no sepas cuándo.

Los servicios meteorológicos usan esto. En lugar de una sola simulación, corren muchas, con comienzos apenas distintos. Si todas terminan parecido, el pronóstico es firme. Si se abren como un abanico, avisan que no se sabe. Sirve también fuera de la meteorología: **no preguntes solo qué va a pasar, sino cuánto cambia la respuesta si te equivocaste un poquito en el punto de partida.**

## El abanico

Acá hay treinta pronósticos de un modelo muy simplificado del aire que se calienta desde abajo. Es el que hizo famoso a Edward Lorenz. Los treinta arrancan casi del mismo punto, porque ninguna medición es perfecta. Cambiá el día de partida.

1. ¿El abanico se abre siempre a la misma altura?
2. Si medís diez veces mejor, ¿cuánto más lejos llegás?

@juego
@lienzo abanico|220|Treinta pronósticos que salen casi del mismo punto y se van abriendo
@lectura leeAbanico
@rango dia|Día de partida|0|30|1|4
@opcion mejor|Medir diez veces mejor
@fin

? 1. ¿Siempre se abre igual?
No. Hay días en que los treinta van juntos un buen rato, y días en que se abren casi enseguida. Las reglas son las mismas. Cambia el lugar de donde se sale: hay puntos desde los que todo se bifurca.

? 2. ¿Cuánto se gana midiendo mejor?
Un poco, y más o menos lo mismo cada vez. Se corre la apertura, no se elimina.

La confianza de un pronóstico no es una propiedad del que pronostica, sino **del momento**. Alguien que siempre está igual de seguro está escondiendo información. "Hoy no se sabe" es un pronóstico tan bueno como los otros, y a veces es el más útil.

## Para pensar otras cosas

Cuando una historia termina de una manera, es fácil contarla hacia atrás como si no hubiera podido ser otra. Si el proceso multiplica diferencias chicas, contar bien el pasado no prueba que se podía prever. La película, el libro o la aplicación que triunfó tuvo mérito, y también tuvo una primera semana que pudo salir de otra manera.

Eso cambia qué conviene hacer. En un sistema que multiplica errores:

- Un plan detallado a cinco años da una falsa tranquilidad. Rinde más corregir seguido, con pasos cortos.
- Conviene elegir posiciones que anden bien en muchos futuros, y no la que es perfecta en uno.
- Una intervención chica y temprana puede tener un efecto enorme. Lo que no se puede saber es *cuál*.

Quien programa vio algo parecido en una función de hash: cambiás una letra y cambia todo el resultado, sin nada de azar. La diferencia es que el hash está hecho para que ni siquiera el corto plazo sirva.

## Un caso, paso a paso

Hay que decidir si se abre un segundo local. Existe una planilla con las ventas proyectadas, mes por mes, a cinco años. Se la puede interrogar así:

1. **¿Dónde está el horizonte?** Mirá planillas viejas. ¿Hasta qué mes acertaron más o menos? Si después del octavo no pegaban una, este plan tiene ocho meses de pronóstico y cincuenta y dos de decorado.
2. **¿Cuánto se abre el abanico?** Cambiá apenas el primer mes, un cinco por ciento para arriba y para abajo. Si el resultado final casi no se mueve, bien. Si se da vuelta, el número final no significaba nada.
3. **¿Qué parte es clima y no tiempo?** Que en diciembre se vende más se puede afirmar. Cuánto se va a vender en diciembre del cuarto año, no.
4. **¿Qué decisión anda bien en casi todo el abanico?** Un alquiler con salida al año quizás es peor en el futuro soñado, y mucho mejor en los demás.
5. **¿Cada cuánto se vuelve a medir?** Más seguido que el horizonte. Si el pronóstico vale ocho meses, revisarlo una vez por año es manejar mirando por el espejo.

La planilla no estaba mal hecha. Respondía con la misma letra lo que sabía y lo que no.

## Dónde engaña

**Caos no es desorden ni azar.** Es seguir reglas exactas con un resultado que no se puede anticipar en detalle. Si repetís la simulación con *exactamente* el mismo comienzo, sale exactamente lo mismo.

**La mariposa no causa el tornado.** La famosa imagen dice que un aleteo puede cambiar si hay un tornado semanas después. Pero también lo cambian los otros millones de aleteos, y ninguno manda. Que un resultado sea sensible a todo quiere decir justamente que no hay un culpable.

**"Exactamente igual" es difícil hasta para una computadora.** Las computadoras redondean. Sumar los mismos números en otro orden puede cambiar el último decimal, y en un sistema caótico ese decimal termina mandando. Dos programas correctos pueden dar historias distintas y coincidir en el tipo de cosas que pasan.

**No todo lo complicado es caótico.** Muchos sistemas grandes son muy estables, y uno tan simple como dos palitos articulados es caótico. "Es un sistema complejo" no es una excusa para no pronosticar: hay que mirar si los errores crecen o se apagan.

**Muchas veces falla otra cosa.** Un pronóstico económico puede errar por caos, por usar reglas equivocadas o porque la gente leyó el pronóstico y cambió de conducta. Solo lo primero es de este capítulo.

## Para tocar con las manos

Un péndulo doble se arma con dos listones de madera y dos rulemanes. Filmalo en cámara lenta y largalo varias veces desde la misma marca. Los primeros movimientos van a coincidir, y después no. Con más cuidado al largarlo vas a ganar un poquito, y no más. Todavía no lo hicimos.

Más simple: dejá abierta una canilla hasta que gotee parejo, y abrila apenas más. En algún punto el goteo se vuelve irregular. En ciertas canillas se escucha el cambio.

## Para llevarse

- Conocer las reglas y poder predecir son dos cosas distintas.
- Si los errores se multiplican, medir mejor compra poco tiempo.
- El detalle se pierde y el conjunto se mantiene.
- Cada sistema tiene un horizonte. Estimalo antes de pronosticar.
- La confianza depende del momento, no solo del método.
- Preguntá cuánto cambia la respuesta si el comienzo está apenas mal.

## Para quedarse pensando

1. ¿Qué parte de tu vida es un eclipse y cuál es el tiempo del mes que viene?
2. ¿Qué plan tuyo depende de acertar un detalle lejano?
3. Pensá en un encuentro casual que te cambió la vida. ¿Fue una causa, o uno de miles de aleteos?

<script>
// Péndulo doble: dos masas iguales, dos brazos de 1 m. Estado: [a1, a2, v1, v2], ángulos desde la vertical.
const g6 = 9.8;
function ritmo6([a, b, u, v]) {
  const d = a - b, s = Math.sin(d), k = Math.cos(d), D = 2 - k * k;
  return [u, v,
    (-g6 * (2 * Math.sin(a) - Math.sin(b) * k) - s * (v * v + u * u * k)) / D,
    (2 * s * (u * u + g6 * Math.cos(a)) + s * v * v * k) / D];
}
function paso6(e, d) {
  const mas = (p, q, f) => p.map((x, i) => x + q[i] * f);
  const k1 = ritmo6(e), k2 = ritmo6(mas(e, k1, d / 2)), k3 = ritmo6(mas(e, k2, d / 2)), k4 = ritmo6(mas(e, k3, d));
  return e.map((x, i) => x + d * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]) / 6);
}
const energia6 = ([a, b, u, v]) => u * u + v * v / 2 + u * v * Math.cos(a - b) - g6 * (2 * Math.cos(a) + Math.cos(b));
const dist6 = (p, q) => Math.hypot(...p.map((x, i) => x - q[i]));
const s6 = { p: null, q: null, t: 0, curva: [], corte: null, cifras: 3 };
function largar6(n) {
  s6.p = [2, 2.4, 0, 0]; s6.q = [2 + 10 ** -n, 2.4, 0, 0];
  Object.assign(s6, { t: 0, curva: [[0, -n]], corte: null, cifras: n });
}
function avanzar6(dt) {
  for (let k = Math.round(dt / 0.001); k > 0; k--) {
    s6.p = paso6(s6.p, 0.001); s6.q = paso6(s6.q, 0.001); s6.t += 0.001;
    const d = dist6(s6.p, s6.q);
    if (s6.t - s6.curva.at(-1)[0] > 0.05) s6.curva.push([s6.t, Math.log10(d)]);
    if (s6.corte === null && Math.hypot(s6.p[0] - s6.q[0], s6.p[1] - s6.q[1]) > 0.5) s6.corte = s6.t;
  }
}
const marcas6 = {};
largar6(3);
alMover("cifras", () => largar6(val("cifras")));
juego(["doble", "separa"], dt => { if (s6.t < 40) avanzar6(dt * 0.7); if (s6.corte) marcas6[s6.cifras] = s6.corte; }, () => {
  let [c, w, h] = limpiar("doble"); const x0 = w / 2, y0 = h / 2 - 5, L = h / 4.4;
  for (const [e, col] of [[s6.q, "--otra"], [s6.p, "--bola"]]) {
    const x1 = x0 + L * Math.sin(e[0]), y1 = y0 + L * Math.cos(e[0]), x2 = x1 + L * Math.sin(e[1]), y2 = y1 + L * Math.cos(e[1]);
    linea(c, [[x0, y0], [x1, y1], [x2, y2]], col, 3); punto(c, x1, y1, 6, col); punto(c, x2, y2, 9, col);
  }
  punto(c, x0, y0, 4, "--texto");
  [c, w, h] = limpiar("separa"); const T = Math.max(12, s6.t), px = t => t / T * w, py = u => 20 + (1.5 - u) / 12 * (h - 30);
  for (let u = -10; u <= 1; u++) linea(c, [[0, py(u)], [w, py(u)]], "--linea", 1);
  linea(c, s6.curva.map(([t, u]) => [px(t), py(u)]), "--bola");
  texto(c, "Diferencia: cada raya es diez veces la de abajo", 0, 13);
  const lista = Object.entries(marcas6).map(([k, t]) => `${k} → ${coma(t)} s`).join(", ");
  $("leeDoble").textContent = (s6.corte ? "Ya van cada uno por su lado. " : "Todavía van juntos. ") + (lista ? `Decimales iguales y tiempo de acuerdo: ${lista}.` : "");
}, () => largar6(val("cifras")));
// Masa: transformación del panadero en el cuadrado de lado 1. Se estira al doble, se corta y se apila.
const amasa = ([x, y]) => x < 0.5 ? [2 * x, y / 2] : [2 * x - 1, (y + 1) / 2];
const desamasa = ([x, y]) => y < 0.5 ? [x / 2, 2 * y] : [(x + 1) / 2, 2 * y - 1];
const m6 = { n: 0, pasas: [] };
const masaNueva6 = () => Object.assign(m6, { n: 0, pasas: [[0.301, 0.42], [0.303, 0.42]] });
const colorDe = (x, y, n) => { let p = [x, y]; for (let k = 0; k < n; k++) p = desamasa(p); return p[0] < 0.5; };
masaNueva6();
alPulsar("amasar", () => { if (m6.n < 12) { m6.pasas = m6.pasas.map(amasa); m6.n++; } });
alPulsar("desamasar", () => { if (m6.n > 0) { m6.pasas = m6.pasas.map(desamasa); m6.n--; } });
alPulsar("masaNueva", masaNueva6);
juego(["masa6"], fijo, () => {
  const [c, w, h] = pintar("masa6", 180, 128, (i, j) => colorDe((i + 0.5) / 180, 1 - (j + 0.5) / 128, m6.n) ? [214, 170, 120] : [120, 150, 175]);
  m6.pasas.forEach(([x, y], k) => { punto(c, x * w, (1 - y) * h, 8, "--fondo"); punto(c, x * w, (1 - y) * h, 6, k ? "--texto" : "--bola"); });
  const d = Math.abs(m6.pasas[0][0] - m6.pasas[1][0]);
  $("leeMasa").textContent = `Vueltas: ${m6.n}. Distancia a lo largo entre las dos pasas: ${coma(d * 100)} % de la masa.` + (m6.n >= 8 ? " Las franjas ya son más finas que un punto de la pantalla." : "");
});

// Modelo de Lorenz (1963): 10, 28, 8/3. Un "día" es media unidad de tiempo.
const lz = ([x, y, z]) => [10 * (y - x), x * (28 - z) - y, x * y - 8 / 3 * z];
function pasoL(p, d) {
  const m = (q, f) => p.map((v, i) => v + q[i] * f), a = lz(p), b = lz(m(a, d / 2)), e = lz(m(b, d / 2)), f = lz(m(e, d));
  return p.map((v, i) => v + d * (a[i] + 2 * b[i] + 2 * e[i] + f[i]) / 6);
}
const FINAL6 = 8, POR = 50; // días dibujados y pasos por día
function abanico6(dia, error) {
  let p = [1, 1, 20]; for (let k = 0; k < (20 + dia) * POR; k++) p = pasoL(p, 0.01);
  const todas = [];
  for (let k = 0; k < 30; k++) {
    const a = k * 2.4, z = 1 - 2 * (k + 0.5) / 30, r = Math.sqrt(1 - z * z); // treinta puntos parejos sobre una esfera
    let q = [p[0] + error * r * Math.cos(a), p[1] + error * r * Math.sin(a), p[2] + error * z]; const xs = [q[0]];
    for (let n = 0; n < FINAL6 * POR; n++) { q = pasoL(q, 0.01); xs.push(q[0]); } todas.push(xs);
  }
  let corte = FINAL6;
  for (let n = 0; n <= FINAL6 * POR; n++) { const xs = todas.map(t => t[n]); if (Math.max(...xs) - Math.min(...xs) > 8) { corte = n / POR; break; } }
  return { todas, corte };
}
let ab = null; const rehacer6 = () => { ab = abanico6(val("dia"), marcado("mejor") ? 0.02 : 0.2); };
alMover("dia", rehacer6); alMover("mejor", rehacer6);
juego(["abanico"], fijo, () => {
  if (!ab) rehacer6();
  const [c, w, h] = limpiar("abanico"), px = n => n / (FINAL6 * POR) * w, py = x => h / 2 - x / 21 * (h / 2 - 18);
  ab.todas.forEach((xs, k) => linea(c, xs.filter((_, n) => n % 4 === 0).map((x, n) => [px(4 * n), py(x)]), k % 2 ? "--otra" : "--bola", 1));
  const X = ab.corte / FINAL6 * w; linea(c, [[X, 16], [X, h - 18]], "--texto", 1, [4, 5]); texto(c, "días →", 0, h - 4);
  $("leeAbanico").textContent = ab.corte < FINAL6 ? `Los treinta coinciden durante ${coma(ab.corte)} días.` : "Los treinta coinciden durante los ocho días.";
});
</script>
