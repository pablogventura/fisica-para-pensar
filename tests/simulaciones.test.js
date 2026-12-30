// Compara cada simulación con un resultado conocido. Se corre con: node --test tests/simulaciones.test.js
const test = require("node:test"), assert = require("node:assert"), fs = require("fs"), path = require("path");
const cargar = require("./cargar.js");
const cerca = (a, b, tol, que = "") => assert.ok(Math.abs(a - b) <= tol, `${que}: ${a} en lugar de ${b}`);
const N = [...Array(19)].map((_, k) => String(k + 2).padStart(2, "0"));

for (const n of N) test(`capítulo ${n}: los juegos corren y dibujan`, () => {
  const c = cargar(n, []); assert.ok(c.juegos.length > 0);
  for (const [, avanzar, dibujar] of c.juegos) for (let k = 0; k < 30; k++) { avanzar(0.016); dibujar(); }
});
test("los enlaces entre capítulos existen", () => {
  const d = path.join(__dirname, "..", "libro");
  for (const f of fs.readdirSync(d).filter(x => x.endsWith(".html")))
    for (const m of fs.readFileSync(path.join(d, f), "utf8").matchAll(/href="([^"]+)"/g)) assert.ok(fs.existsSync(path.join(d, m[1])), `${f} → ${m[1]}`);
});
test("01: cien bolitas llegan al reparto de Boltzmann", () => {
  const c = cargar("01", ["avanzar2", "derecha", "destino", "par2"]); c.avanzar2(600);
  let s = 0; for (let k = 0; k < 1500; k++) { c.avanzar2(2); s += c.derecha(); } cerca(s / 1500, c.destino(c.par2), 3);
});
test("02: la piedra cae al pie en el tiempo de caída libre", () => {
  const c = cargar("02", ["b", "soltarPiedra", "avanzarBarco"]); c.soltarPiedra(5); let t = 0;
  while (c.b.piedra) { c.avanzarBarco(0.001, false); t += 0.001; } cerca(t, Math.sqrt(20 / 9.8), 0.003); assert.match(c.b.fin, /al pie/);
});
test("03: energía y cantidad de movimiento", () => {
  const c = cargar("03", ["m", "largar", "avanzarRiel", "movimiento", "alto", "chocarDos"]), E = () => c.movimiento(c.m) + 9.8 * c.alto(c.m.x);
  for (const [h, pasa] of [[1.1, false], [1.15, true]]) { c.largar(h); let x = -9; for (let k = 0; k < 8000; k++) { c.avanzarRiel(0.001, 0); x = Math.max(x, c.m.x); } assert.equal(x > 1.2, pasa); cerca(E() / c.m.total, 1, 1e-6); }
  c.largar(2); c.avanzarRiel(5, 0.3); cerca((E() + c.m.calor) / c.m.total, 1, 1e-4);
  const [a, b] = c.chocarDos(1, 1, 3, 0, 1); cerca(a + 3 * b, 1, 1e-12); cerca(a * a + 3 * b * b, 1, 1e-12);
});
test("02: carrito y frenada", () => {
  const c = cargar("02", ["carro", "reiniciarCarro", "avanzarCarro", "distancia", "velocidadEn", "dondeVa"]);
  const empuja = (f, T, roce) => { c.carro.f = f; for (let k = 0; k < Math.round(T * 100); k++) c.avanzarCarro(0.01, roce); };
  const T = Math.sqrt(21); empuja(1, T, 0); empuja(-1, T, 0); cerca(c.carro.x, 24, 0.1); cerca(c.carro.v, 0, 0.02);
  c.reiniciarCarro(); empuja(1, 6, 1); cerca(c.carro.v, 1 - Math.exp(-6), 1e-4);
  cerca(c.distancia(120) / c.distancia(60), 4, 1e-9); cerca(c.velocidadEn(70, c.distancia(60)), Math.sqrt(1300), 1e-9);
  cerca(c.dondeVa(120, 99)[0], c.distancia(120), 1e-9);
});
test("03: dos rieles llegan con igual velocidad y distinto tiempo", () => {
  const c = cargar("03", ["corredor", "avanzarCarrera", "rapidez"]), corre = p => { const r = c.corredor(p); c.avanzarCarrera(r, 60); assert.ok(r.fin, `panza ${p}`); cerca(c.rapidez(r), Math.sqrt(19.6), 0.01, `panza ${p}`); return r.t; };
  const recto = corre(0); cerca(recto, Math.sqrt(2 * 17 / 9.8), 0.002);
  for (let k = 1; k <= 8; k++) assert.ok(corre(k / 10) < recto); for (const p of [-0.1, -0.2]) assert.ok(corre(p) > recto);
});
test("03: el tablero mantiene la diferencia y solo el mezclado se cubre", () => {
  const c = cargar("03", ["mesa3", "vaciar", "tocar", "libres", "vecinas"]), dif = () => { const [a, b] = c.libres(); return a - b; };
  c.vaciar(false); for (let k = 0; k < 3000; k++) { c.tocar(Math.floor(Math.random() * 36)); assert.equal(dif(), -2); }
  const cubrir = () => { const k = c.mesa3.casilla.indexOf(0); if (k < 0) return true;
    for (const j of [k + 1, k + 6]) if (j < 36 && c.mesa3.casilla[j] === 0 && c.vecinas(k, j)) { c.tocar(k); c.tocar(j); if (cubrir()) return true; c.tocar(k); } return false; };
  c.vaciar(true); assert.equal(dif(), 0); assert.ok(cubrir());
});
test("04: una gota de 1 mm de radio cae a unos 6,5 m/s", () => cerca(cargar("04", ["limite"]).limite(0.001), 6.5, 0.3));
test("05: amplitud del oscilador forzado", () => {
  const c = cargar("05", ["r1", "pasoMotor", "respuesta"]);
  for (const [w, g] of [[0.5, 0.12], [1, 0.12], [2, 0.12], [1, 0.5]]) { c.r1.x = c.r1.v = 0; c.pasoMotor(400, w, g); let m = 0; for (let k = 0; k < 4000; k++) { c.pasoMotor(0.005, w, g); m = Math.max(m, Math.abs(c.r1.x)); } cerca(m / c.respuesta(w, g), 1, 0.02); }
});
test("06: energía constante, y cada decimal agrega poco tiempo", () => {
  const c = cargar("06", ["s6", "largar6", "avanzar6", "energia6"]), T = {};
  for (const n of [3, 9]) { c.largar6(n); const E = c.energia6(c.s6.p); while (c.s6.corte === null) c.avanzar6(0.05); cerca(c.energia6(c.s6.p), E, 1e-6); T[n] = c.s6.corte; }
  assert.ok(T[9] > T[3] && T[9] < 4 * T[3]);
});
test("07: equipartición y reparto de fichas", () => {
  const c = cargar("07", ["avanzar7", "media7", "empezarFichas", "pasar", "juegos"]); let a = 0, b = 0; c.avanzar7(60);
  for (let k = 0; k < 1500; k++) { c.avanzar7(0.1); a += c.media7(1); b += c.media7(8); } cerca(a / b, 1, 0.12);
});
test("08: al invertir vuelven todas, y cuatro coinciden 1 de cada 16 veces", () => {
  const c = cargar("08", ["empezar8", "avanzar8", "invertir8", "izquierda"]); c.empezar8(200);
  for (let k = 0; k < 1000; k++) c.avanzar8(0.01); assert.ok(c.izquierda() < 140); c.invertir8(); for (let k = 0; k < 1000; k++) c.avanzar8(0.01); assert.equal(c.izquierda(), 200);
  c.empezar8(4); let z = 0; for (let k = 0; k < 200000; k++) { c.avanzar8(0.5); z += c.izquierda() === 4; } cerca(z / 200000, 1 / 16, 0.006);
});
test("09: solución de Onsager y umbral de percolación", () => {
  const c = cargar("09", ["s9", "barrer", "imantacion", "plantar", "propagar", "quemados"]);
  for (const T of [1.5, 2]) { c.s9.fill(1); for (let k = 0; k < 300; k++) c.barrer(T, 0); let m = 0; for (let k = 0; k < 800; k++) { c.barrer(T, 0); m += c.imantacion(); } cerca(m / 800, (1 - Math.sinh(2 / T) ** -4) ** 0.125, 0.01); }
  const q = p => { let s = 0; for (let k = 0; k < 30; k++) { c.plantar(p); while (c.propagar()); s += c.quemados(); } return s / 30; }; assert.ok(q(0.5) < 0.15); assert.ok(q(0.7) > 0.9);
});
test("10: sin alimento se borra, y la bañera encuentra su nivel", () => {
  const c = cargar("10", ["reaccionar", "cantidad10", "ba", "llenar"]); c.reaccionar(0.035, 3000); assert.ok(c.cantidad10() > 0.1); c.reaccionar(0, 400); assert.ok(c.cantidad10() < 1e-4);
  for (let k = 0; k < 4000; k++) c.llenar(0.05, 1, 1); cerca(c.ba.h, 0.45 ** 2, 1e-3);
});
test("11: el máximo de la suma es el que da la fórmula", () => {
  const c = cargar("11", ["amplitud", "altura11"]); let m = 0; for (let t = 0; t < 6.3; t += 0.001) m = Math.max(m, c.altura11(9, 3, t, 4, 1.5, true, false)); cerca(m, c.amplitud(9, 3, 4, 1.5, true, false), 1e-4);
});
test("12: inverso del cuadrado y retraso proporcional a la distancia", () => {
  const c = cargar("12", ["campo12", "cargas", "sacudir12", "pasos12", "llegada"]); c.cargas[1].q = 0; cerca(c.campo12(6, 3)[0] / c.campo12(8, 3)[0], 4, 1e-9);
  c.sacudir12(); c.pasos12(500); cerca(c.llegada[1] / c.llegada[0], 3, 0.1);
});
test("14: la respuesta opuesta siempre entra, y el giro se conserva con un solo sol", () => {
  const c = cargar("14", ["jugar14", "empezar14", "hayLugar", "entra", "avanzar14", "energia14", "giro14", "empezarOrbita"]);
  for (let g = 0; g < 5; g++) { c.empezar14(); while (c.hayLugar()) { let x, y, n = 0; do { x = Math.random() * 10 - 5; y = Math.random() * 10 - 5; } while (!c.entra(x, y) && ++n < 2e5); if (n >= 2e5) break; assert.ok(c.entra(-x, -y)); c.jugar14(x, y); } }
  for (const dos of [false, true]) { c.empezarOrbita(); const E = c.energia14(dos), L = c.giro14(); let d = 0; for (let k = 0; k < 3000; k++) { c.avanzar14(0.016, dos); d = Math.max(d, Math.abs(c.giro14() - L)); } cerca(c.energia14(dos), E, 0.03); assert.equal(d > 0.1, dos); }
});
test("15: factor de Lorentz", () => cerca(cargar("15", ["vertical"]).vertical(0.8), 0.6, 1e-12));
test("16: órbita circular y escape", () => {
  const c = cargar("16", ["bala", "disparar16", "volar"]); c.disparar16(7.9 / Math.sqrt(1.1)); for (let k = 0; k < 500; k++) c.volar(0.01); cerca(Math.hypot(c.bala.x, c.bala.y), 1.1, 1e-3);
  c.disparar16(10.8); for (let k = 0; k < 9000 && c.bala.vive; k++) c.volar(0.01); assert.match(c.bala.fin, /No vuelve/);
});
test("17: con dos ranuras no llega nada a la franja", () => { const c = cargar("17", ["chance", "MARCA"]); cerca(c.chance(c.MARCA, 1, 1, false), 0, 1e-9); assert.ok(c.chance(c.MARCA, 1, 0, false) > 0.9); });
test("18: filtros y juego de Ana y Beto", () => {
  const c = cargar("18", ["recorrer", "partidaAcuerdo", "partidaCuantica"]), M = 100000; let n = 0, a = 0, q = 0;
  for (let k = 0; k < M; k++) { n += c.recorrer(45, 90) === 3; a += c.partidaAcuerdo([true, true], [true, true]); q += c.partidaCuantica(); }
  cerca(n / M, 1 / 8, 0.006); cerca(a / M, 0.75, 0.008); cerca(q / M, Math.cos(Math.PI / 8) ** 2, 0.008);
});
test("19: el hidrógeno tiene su mínimo en -13,6 eV", () => { const c = cargar("19", ["energia19"]); cerca(c.energia19(1, false), -13.6, 1e-9); assert.ok(c.energia19(0.9, false) > -13.6 && c.energia19(1.1, false) > -13.6); });
test("20: el aire importa enseguida con ping-pong y casi no con acero", () => { const c = cargar("20", ["error20"]); assert.ok(c.error20(3, "pong") > 5 && c.error20(1.5, "pong") < 5 && c.error20(100, "acero") < 5); });
test("04: el agarre y el peso se cruzan cerca de 5 mm", () => { const c = cargar("04", ["peso4", "agarre4"]), L = Math.sqrt(4 * 0.072 / 9800); cerca(L, 0.0054, 1e-4); cerca(c.peso4(L) / c.agarre4(L), 1, 1e-9); cerca(c.peso4(2 * L) / c.peso4(L), 8, 1e-9); });
test("05: péndulos iguales se pasan todo, y distintos no", () => {
  const c = cargar("05", ["d5", "mover5", "pasoDos", "partes5", "vuelta5"]), max = L => { c.mover5(); let m = 0; const E = c.partes5(L).reduce((a, b) => a + b); for (let k = 0; k < 6000; k++) { c.pasoDos(0.02, L); m = Math.max(m, c.partes5(L)[1]); } cerca(c.partes5(L).reduce((a, b) => a + b) / E, 1, 1e-3); return m / E; };
  assert.ok(max(1) > 0.97); assert.ok(max(0.6) < 0.2 && max(1.5) < 0.4); let a = 1, b = 1; for (let k = 0; k < 200; k++) { a = c.vuelta5(a, 0.95); b = c.vuelta5(b, 1.05); } assert.ok(a < 1e-4 && b === 100);
});
test("06: la masa se deshace, y el abanico depende del día", () => {
  const c = cargar("06", ["amasa", "desamasa", "colorDe", "abanico6"]); let p = [0.3, 0.7]; for (let k = 0; k < 10; k++) p = c.amasa(p); for (let k = 0; k < 10; k++) p = c.desamasa(p); cerca(p[0], 0.3, 1e-9); cerca(p[1], 0.7, 1e-9);
  let n = 0; for (let k = 0; k < 20000; k++) n += c.colorDe(Math.random(), Math.random(), 5); cerca(n / 20000, 0.5, 0.02);
  const t = [], u = []; for (let d = 0; d <= 30; d++) { t.push(c.abanico6(d, 0.2).corte); u.push(c.abanico6(d, 0.02).corte); }
  const prom = x => x.reduce((a, b) => a + b) / x.length; console.log("abanico", Math.min(...t), Math.max(...t), prom(t), prom(u)); assert.ok(Math.max(...t) > 2 * Math.min(...t)); assert.ok(prom(u) > prom(t) && prom(u) < 4 * prom(t));
});
test("07: dos recipientes se encuentran en el promedio pesado, y las raras se multiplican", () => {
  const c = cargar("07", ["k7", "juntar7", "pasarCalor", "superan"]); for (const g of [0.3, 2]) { c.juntar7(); for (let k = 0; k < 4000; k++) c.pasarCalor(0.02, 3, g); cerca(c.k7.a, 30, 1e-6); cerca(c.k7.b, 30, 1e-6); }
  cerca(c.superan(1.2, 10) / c.superan(1, 10), 5.29, 0.01); cerca(c.superan(1.2, 20) / c.superan(1, 20), 28, 0.1);
});
test("08: monedas exactas, y el portero automático junta todo", () => {
  const c = cargar("08", ["lejos8", "po", "empezarPortero", "avanzarPortero", "ladoIzq"]); cerca(c.lejos8(4), 10 / 16, 1e-12); cerca(c.lejos8(10), 1 - (210 + 252 + 210) / 1024, 1e-12); assert.ok(c.lejos8(1000) < 1e-9 && c.lejos8(1000) > 0);
  c.empezarPortero(); assert.equal(c.ladoIzq(), 20); for (let k = 0; k < 40000; k++) c.avanzarPortero(0.004, false); assert.equal(c.ladoIzq(), 20); let mejor = 0; for (let k = 0; k < 40000; k++) { c.avanzarPortero(0.004, true); mejor = Math.max(mejor, c.ladoIzq()); } assert.ok(mejor >= 38, `portero ${mejor}`);
});
test("09: la cadena de Granovetter, y la grilla resiste la propaganda floja", () => {
  const c = cargar("09", ["umbrales", "sumar9", "s9", "barrer", "imantacion"]), salen = (a, b) => { const d = Array(100).fill(false); while (c.sumar9(c.umbrales(a, b), d)); return d.filter(Boolean).length; };
  assert.equal(salen(1, false), 100); assert.equal(salen(1, true), 1); assert.equal(salen(2, true), 100);
  c.s9.fill(1); for (let k = 0; k < 1500; k++) c.barrer(1.8, -0.05); assert.ok(c.imantacion() > 0.8); let k = 0; while (c.imantacion() > -0.8 && k++ < 4000) c.barrer(1.8, -0.15); assert.ok(k < 4000);
});
test("10: largo medio de la fila y borde de la corrección con demora", () => {
  const c = cargar("10", ["fi", "vaciarFila", "andarFila", "du", "abrirDucha", "andarDucha"]);
  for (const r of [0.5, 0.8]) { c.vaciarFila(); for (let k = 0; k < 300; k++) { c.andarFila(1000, r); c.fi.hist.length = 1; } cerca(c.fi.suma / c.fi.t / (r / (1 - r)), 1, 0.06, `fila ${r}`); }
  const vaiven = (f, d) => { c.abrirDucha(); c.andarDucha(120, f, d); const u = c.du.T.slice(-1000); return Math.max(...u) - Math.min(...u); }; assert.ok(vaiven(1.4, 1) < 5); assert.ok(vaiven(1.75, 1) > 20); assert.ok(vaiven(2, 0) < 1e-6);
});
test("11: la cuerda responde en los enteros, y cada ritmo se ajusta por separado", () => {
  const c = cargar("11", ["tam11", "falta11"]); for (const n of [1, 2, 3, 6]) cerca(c.tam11(n), 1 / 0.06, 1e-6); assert.ok(c.tam11(1.5) < 1.01);
  const meta = [0.6, -0.4, 0.8], mia = [0, 0, 0]; for (let k = 0; k < 3; k++) { let m = 9, v = 0; for (let i = -10; i <= 10; i++) { mia[k] = i / 10; const f = c.falta11(mia, meta); if (f < m) { m = f; v = i / 10; } } mia[k] = v; } cerca(c.falta11(mia, meta), 0, 1e-9);
});
test("12: la burbuja cuenta lo de adentro, y la chapa no inventa picos", () => {
  const c = cargar("12", ["flujo12", "T12", "sacar12", "apoyar12", "promediar12"]); cerca(c.flujo12(4.3, 3, 1.2), 1, 0.01); cerca(c.flujo12(4, 3, 2.5), 1, 0.01); cerca(c.flujo12(8, 3.4, 1), -1, 0.01); cerca(c.flujo12(6, 1, 1), 0, 0.01); cerca(c.flujo12(6, 3, 4), 0, 0.01);
  c.sacar12(); c.apoyar12(20, 15, 1); c.apoyar12(44, 18, -1); c.promediar12(3000); let picos = 0; for (let y = 1; y < 33; y++) for (let x = 1; x < 63; x++) { const k = y * 64 + x, v = c.T12[k]; if (Math.abs(v) < 1 && Math.abs(v) > 1e-3 && [k - 1, k + 1, k - 64, k + 64].every(j => c.T12[j] < v - 1e-5)) picos++; } assert.equal(picos, 0);
});
test("13: el mejor camino cumple la ley de Snell, y el cuerpo caliente la de Wien", () => {
  const c = cargar("13", ["mejor13", "planck", "maximo13", "visible13"]); for (const v of [2, 5]) { const x = c.mejor13(v); cerca(x / Math.hypot(x, 40) / 7, (60 - x) / Math.hypot(60 - x, 30) / v, 1e-5); } cerca(c.mejor13(7), 2400 / 70, 1e-3);
  for (const T of [300, 5800]) { const l = c.maximo13(T); assert.ok(c.planck(l, T) > c.planck(l * 1.02, T) && c.planck(l, T) > c.planck(l / 1.02, T)); } console.log("visible", c.visible13(3100), c.visible13(2800), c.visible13(5800)); assert.ok(c.visible13(3100) < 0.14 && c.visible13(5800) > 0.4 && c.visible13(5800) < 0.5);
});
test("14: giros que no se notan, y piso ondulado en una sola dirección", () => {
  const c = cargar("14", ["seNota", "ch", "tirar14", "rodar14"]); for (const n of [3, 4, 10]) { let q = 0; for (let a = 0; a < 3600; a++) if (Math.abs(a / 10 * n / 360 - Math.round(a / 10 * n / 360)) < 1e-9) { q++; assert.equal(c.seNota(n, a / 10), false); } assert.equal(q, n); } assert.ok(c.seNota(4, 45));
  c.tirar14(); let m = 9, M = -9; for (let k = 0; k < 3000; k++) { c.rodar14(0.016, false); m = Math.min(m, c.ch.vx); M = Math.max(M, c.ch.vx); } assert.equal(c.ch.vy, 0.45); assert.ok(M - m > 0.3); c.tirar14(); c.rodar14(2, true); assert.ok(c.ch.vy !== 0.45);
});
test("15: suma de velocidades y gemelas", () => { const c = cargar("15", ["sumar15", "edad15"]); cerca(c.sumar15(0.8, 0.8), 1.6 / 1.64, 1e-12); cerca(c.sumar15(0.37, 1), 1, 1e-12); cerca(c.edad15(0.8), 6, 1e-12); });
test("16: el anillo se estira el doble de lo que se afina, y la llave cae en 0,49 s", () => {
  const c = cargar("16", ["armarAnillo", "caer16", "medidas16", "alturaLlave"]); c.armarAnillo(); c.caer16(1); const [a, b] = c.medidas16(); cerca((b / 0.6 - 1) / (1 - a / 0.6), 2, 0.1); c.caer16(20); const [x, y] = c.medidas16(); assert.ok(y > 0.8 && x < 0.5);
  assert.equal(c.alturaLlave(1, 0.5), 0); assert.equal(c.alturaLlave(0, 9), 1.2);
});
test("17: caminos y túnel", () => {
  const c = cargar("17", ["flechas17", "largo17", "pasa17"]), L = (...a) => c.largo17(c.flechas17(...a)); assert.ok(L(0, 0.6, false) > 0.8 * L(0, 2, false)); assert.ok(L(0.6, 0.5, false) < 3); assert.ok(L(0.6, 0.5, true) > 2 * L(0.6, 0.5, false));
  cerca(c.pasa17(1e-9, 2), 1, 1e-6); const a = c.pasa17(0.5, 2), b = c.pasa17(1, 2); console.log("tunel", 1 / a, 1 / b, L(0.6, 0.5, false), L(0.6, 0.5, true), L(0, 2, false)); assert.ok(1 / b > 100 / a);
});
test("18: muchos filtros llevan la luz, y tiempo por ritmo es constante", () => {
  const c = cargar("18", ["hilera18", "golpe", "anchoRitmo"]); cerca(c.hilera18(0).at(-1), 0, 1e-12); cerca(c.hilera18(1).at(-1), 1 / 8, 1e-12); assert.ok(c.hilera18(20).at(-1) > 0.43 && c.hilera18(40).at(-1) > 0.46);
  for (const s of [0.2, 0.4]) { let n = 0, m = 0; for (let f = 4; f < 12; f += 0.05) { let r = 0; for (let t = -4; t < 4; t += 0.01) r += c.golpe(t, s) * Math.cos(2 * Math.PI * f * t) * 0.01; n += r * r; m += r * r * (f - 8) ** 2; } cerca(Math.sqrt(m / n) / c.anchoRitmo(s), 1, 0.02); }
});
test("19: rayas del hidrógeno", () => { const c = cargar("19", ["raya19", "cruza19"]); for (const [n, l] of [[3, 656.3], [4, 486.1], [5, 434.0], [6, 410.2]]) cerca(c.raya19(n, 2), l, 0.5); cerca(c.raya19(2, 1), 121.6, 0.2); assert.ok(c.cruza19(2, 2.4) && !c.cruza19(3, 2.4)); });
test("20: más perillas copian mejor lo visto y peor lo nuevo", () => {
  const c = cargar("20", ["medir20", "ajustar20", "falla20", "estimar20"]), V = Array(12).fill(0), N = Array(12).fill(0);
  for (let k = 0; k < 200; k++) { const v = c.medir20(12), n = c.medir20(40); let antes = 9; for (let g = 1; g <= 11; g++) { const f = c.ajustar20(v, g), e = c.falla20(f, v); assert.ok(e <= antes + 1e-9); antes = e; V[g] += e / 200; N[g] += c.falla20(f, n) / 200; } }
  console.log("perillas", N.map(x => x.toFixed(2)).join(" ")); assert.ok(N[4] < N[1] && N[11] > 1.5 * N[4]);
  const d = Array.from({ length: 20001 }, () => Math.abs(c.estimar20(6))).sort((a, b) => a - b)[10000]; console.log("fermi", 2 ** d); assert.ok(2 ** d < 3);
});
