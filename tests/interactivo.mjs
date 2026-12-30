// Prueba todo lo interactivo en Chrome. Uso: node tests/interactivo.mjs [capítulos, por ejemplo 04 05]
// 1. Efecto: con reloj y azar fijos, compara la página con y sin tocar cada control. Si da igual, el control no hace nada.
// 2. Pausa: todo lo que se mueve tiene su botón, que lo congela y lo reanuda; lo que no se mueve no lo tiene.
// 3. Uso real: toca cada control con el mouse, a velocidad real, y mira errores, textos rotos, lienzos vacíos y fluidez.
import { spawn } from "child_process"; import fs from "fs"; import os from "os"; import path from "path"; import { pathToFileURL, fileURLToPath } from "url";
const LIBRO = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "libro"), pedidos = process.argv.slice(2);
const paginas = fs.readdirSync(LIBRO).filter(f => /^\d\d-.*html$/.test(f) && (!pedidos.length || pedidos.includes(f.slice(0, 2))));
const esp = ms => new Promise(r => setTimeout(r, ms));
const fallas = [], cuenta = { controles: 0, lienzos: 0, pausas: 0 }, abiertos = [];
// Cada Chrome corre una sola página por vez: las pestañas de fondo se frenan y falsean la prueba de uso real.
async function abrir() {
  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), "libro-"));
  const chrome = spawn("google-chrome", ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + perfil, "--no-first-run", "about:blank"], { stdio: "ignore" });
  abiertos.push([chrome, perfil]);
  for (let k = 0; k < 100; k++) { await esp(100); try { return fs.readFileSync(path.join(perfil, "DevToolsActivePort"), "utf8").split("\n")[0]; } catch {} }
  throw new Error("Chrome no arrancó");
}
process.on("exit", () => { for (const [c] of abiertos) c.kill(); });

const FIJO = `(() => { let s = 12345; Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647;
  let cola = [], t = 0; window.requestAnimationFrame = f => cola.push(f);
  window.IntersectionObserver = class { constructor(f) { this.f = f; } observe(e) { this.f([{ target: e, isIntersecting: true }]); } };
  window.pasar = n => { while (n--) { t += 16; const q = cola; cola = []; for (const f of q) f(t); } }; })()`;
const AYUDA = `window.huella = () => { let h = 0; const s = [...document.querySelectorAll("canvas")].map(c => c.toDataURL()).join() + [...document.querySelectorAll(".lectura")].map(e => e.textContent).join();
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; };
  window.obrar = ([tipo, id, v]) => { const e = document.getElementById(id);
    if (tipo === "rango") { e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); e.dispatchEvent(new Event("change", { bubbles: true })); }
    else if (tipo === "lienzo") { const r = e.getBoundingClientRect(), o = { clientX: r.left + r.width * v[0], clientY: r.top + r.height * v[1], bubbles: true, pointerId: 1 };
      e.setPointerCapture = () => {}; for (const n of ["pointerdown", "pointermove", "pointerup", "click"]) e.dispatchEvent(new (n === "click" ? MouseEvent : PointerEvent)(n, o)); }
    else e.click(); };`;
const LISTA = `[...document.querySelectorAll(".juego button,.juego input")].map(e => e.type === "range" ? ["rango", e.id, e.min, e.max, e.value] : ["boton", e.id])`;
const TOCABLES = f => [...new Set([...fs.readFileSync(path.join(LIBRO, f), "utf8").matchAll(/(?:\$\("(\w+)"\)|(\blm\b|\blienzo\b))\.addEventListener\("(?:click|pointerdown)"/g)].map(m => m[1]).filter(Boolean))];

async function pestana(puerto) {
  const t = await (await fetch(`http://127.0.0.1:${puerto}/json/new?about:blank`, { method: "PUT" })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let n = 0; const esperan = {}, p = { errores: [], carga: null };
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) esperan[m.id](m.result ?? m);
    if (m.method === "Runtime.exceptionThrown") p.errores.push(m.params.exceptionDetails.exception?.description ?? "error"); if (m.method === "Page.loadEventFired") p.carga?.(); };
  p.cmd = (method, params = {}) => new Promise(r => { esperan[++n] = r; ws.send(JSON.stringify({ id: n, method, params })); });
  p.ev = async x => { const r = await p.cmd("Runtime.evaluate", { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) p.errores.push(r.exceptionDetails.exception?.description); return r.result?.value; };
  p.ir = async f => { const l = new Promise(r => p.carga = r); await p.cmd("Page.navigate", { url: pathToFileURL(path.join(LIBRO, f)).href }); await l; await p.ev(AYUDA); };
  await p.cmd("Runtime.enable"); await p.cmd("Page.enable");
  await p.cmd("Emulation.setDeviceMetricsOverride", { width: 375, height: 812, deviceScaleFactor: 1, mobile: false });
  p.cerrar = () => { ws.close(); return fetch(`http://127.0.0.1:${puerto}/json/close/${t.id}`); };
  return p;
}
const J = JSON.stringify;

async function efecto(puerto, f) {
  const p = await pestana(puerto); await p.cmd("Page.addScriptToEvaluateOnNewDocument", { source: FIJO });
  const correr = async ([previas, luego, largo], accion) => { await p.ir(f); return p.ev(`pasar(5); for (const a of ${J(previas)}) { obrar(a); pasar(${largo ? 240 : 12}); } ${accion ? `obrar(${J(accion)});` : ""} pasar(25); for (const a of ${J(luego)}) { obrar(a); pasar(140); } huella()`); };
  await p.ir(f); const lista = await p.ev(LISTA), acciones = [];
  for (const [tipo, id, a, b, v] of lista) acciones.push(...(tipo === "rango" ? [a, b].filter(x => +x !== +v).map(x => [tipo, id, x]) : [[tipo, id]]));
  const tocables = await p.ev(`(window.TOCAR ??= ${J(TOCABLES(f))}).filter(i => document.getElementById(i)?.tagName === "CANVAS")`);
  const alt = await p.ev(`[...document.querySelectorAll("canvas")].filter(c => getComputedStyle(c).cursor !== "default").map(c => c.id)`);
  for (const id of new Set([...tocables, ...alt])) acciones.push(["lienzo", id, [0.3, 0.35]]);
  const base = {}, hay = {}, ids = lista.map(x => x[1]);
  for (const a of acciones) {
    const otras = lista.filter(x => x[1] !== a[1]), boton = x => [["boton", x[1]]];
    const casos = [[[], []], ...otras.filter(x => x[0] === "boton").flatMap(x => [[[], boton(x)], [boton(x), []], [boton(x), [], true]]),
      ...otras.filter(x => x[0] === "rango").map(x => [[["rango", x[1], x[3]]], []]), ...acciones.filter(x => x[0] === "lienzo" && x[1] !== a[1]).flatMap(x => [[[x], []], [[], [x]]])];
    let anduvo = false;
    for (const q of casos) { const k = J(q); base[k] ??= await correr(q); if (await correr(q, a) !== base[k]) { anduvo = true; break; } }
    hay[a[1]] ||= anduvo; if (!anduvo) fallas.push(`${f}: ${a[1]}${a[2] === undefined ? "" : " → " + a[2]} no cambia nada`);
  }
  cuenta.controles += ids.length; for (const e of new Set(p.errores)) fallas.push(`${f}: ${e}`); await p.cerrar();
}

async function pausa(puerto, f) {
  const p = await pestana(puerto); await p.cmd("Page.addScriptToEvaluateOnNewDocument", { source: FIJO });
  await p.ir(f);
  const paneles = await p.ev(`[...document.querySelectorAll(".juego")].map((e, i) => [i, e.querySelector("canvas").id, e.querySelector("[id^=pausa-]")?.id, [...e.querySelectorAll(".botones button")].map(b => b.id)])`);
  for (const [i, lienzo, boton, otros] of paneles) {
    // Se mueve solo, o después de tocar alguno de sus botones.
    let movio = false;
    for (const previo of [null, ...otros]) {
      await p.ir(f);
      const r = await p.ev(`(() => { const e = document.querySelectorAll(".juego")[${i}], ver = () => [...e.querySelectorAll("canvas")].map(c => c.toDataURL()).join() + (e.querySelector(".lectura")?.textContent ?? "");
        const mueve = n => { const a = ver(); for (let k = 0; k < n; k++) { pasar(1); if (ver() !== a) return true; } return false; };
        const b = ${boton ? `document.getElementById("${boton}")` : "null"}; pasar(2); if (b?.textContent.includes("Arrancar")) b.click();
        ${previo ? `document.getElementById("${previo}").click();` : ""} pasar(2); if (!mueve(20)) return { quieto: true }; if (!b) return { sinBoton: true };
        if (!b.textContent.includes("Pausar")) return { mal: "se mueve y no dice Pausar" };
        b.click(); pasar(1); if (mueve(40)) return { mal: "no se congela" }; if (!b.textContent.includes("Seguir")) return { mal: "en pausa no dice Seguir" };
        b.click(); if (!mueve(60)) return { mal: "no se reanuda" };
        ${otros.length ? `b.click(); pasar(1); document.getElementById("${otros[0]}").click(); if (!b.textContent.includes("Pausar")) return { mal: "otro botón no saca la pausa" };` : ""}
        return { bien: true }; })()`);
      if (r?.quieto) continue; movio = true;
      if (r?.sinBoton) fallas.push(`${f}: ${lienzo} se mueve y no tiene pausa`); else if (!r?.bien) fallas.push(`${f}: ${lienzo}: ${r?.mal ?? "la prueba de pausa no terminó"}`);
      break;
    }
    if (boton) { cuenta.pausas++; if (!movio) fallas.push(`${f}: ${lienzo} tiene pausa y no se mueve`); }
  }
  for (const e of new Set(p.errores)) fallas.push(`${f}: ${e}`); await p.cerrar();
}

async function uso(puerto, f) {
  const p = await pestana(puerto); await p.ir(f); await p.cmd("Page.bringToFront");
  const mouse = async (x, y) => { for (const type of ["mousePressed", "mouseReleased"]) await p.cmd("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 }); };
  const donde = id => p.ev(`(() => { const e = document.getElementById("${id}"); e.scrollIntoView({ block: "center" }); const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; })()`);
  const revisar = async q => { const mal = await p.ev(`[...document.querySelectorAll(".lectura,.valor")].map(e => e.textContent).filter(t => /NaN|undefined|Infinity|null|\\[object/.test(t))`); for (const t of mal ?? []) fallas.push(`${f}: después de ${q} se lee "${t}"`); };
  await p.ev(`window.cuadros = 0; (function k() { cuadros++; requestAnimationFrame(k); })()`); const t0 = Date.now();
  for (const id of await p.ev(`[...document.querySelectorAll("canvas")].map(c => c.id)`)) {
    const [x, y, w, h] = await donde(id); await esp(250);
    if (await p.ev(`(() => { const c = document.getElementById("${id}"), d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return false; return true; })()`)) fallas.push(`${f}: el lienzo ${id} quedó vacío`);
    for (const [a, b] of [[.2, .3], [.5, .5], [.8, .7], [.01, .01], [.99, .99]]) await mouse(x + a * w, y + b * h);
    await esp(80); await revisar(`tocar ${id}`); cuenta.lienzos++;
  }
  for (const [tipo, id, , , v] of await p.ev(LISTA)) {
    const [x, y, w, h] = await donde(id), lee = () => p.ev(`(e => e.type === "range" ? e.value : e.checked)(document.getElementById("${id}"))`), antes = await lee();
    if (await p.ev(`document.elementFromPoint(${x + w / 2}, ${y + h / 2})?.id`) !== id) fallas.push(`${f}: ${id} está tapado`);
    if (tipo === "rango") { for (const a of [.02, .5, .98]) { await mouse(x + a * w, y + h / 2); await esp(120); await revisar(id); } if (await lee() === antes && +antes !== +v) fallas.push(`${f}: ${id} no se mueve`); await p.ev(`obrar(${J([tipo, id, v])})`); await esp(80); }
    else { await mouse(x + w / 2, y + h / 2); await esp(350); await revisar(id); }
  }
  const fps = await p.ev("cuadros") / (Date.now() - t0) * 1000; if (fps < 25) fallas.push(`${f}: ${Math.round(fps)} cuadros por segundo`);
  if (await p.ev("document.documentElement.scrollWidth") > 375) fallas.push(`${f}: se sale de la pantalla`);
  for (const e of new Set(p.errores)) fallas.push(`${f}: ${e}`); await p.cerrar();
}
async function repartir(n, tareas) { await Promise.all([...Array(n)].map(async () => { while (tareas.length) await tareas.shift()(); })); }

const t0 = Date.now(), porEfecto = [...paginas], porUso = [...paginas].sort((a, b) => fs.statSync(path.join(LIBRO, b)).size - fs.statSync(path.join(LIBRO, a)).size);
let tEfecto, tUso;
await Promise.all([
  (async () => { const q = await abrir(); await repartir(6, porEfecto.flatMap(f => [() => efecto(q, f), () => pausa(q, f)])); tEfecto = Date.now(); })(),
  Promise.all([...Array(6)].map(async () => { const q = await abrir(); while (porUso.length) await uso(q, porUso.shift()); })).then(() => { tUso = Date.now(); }),
]);
console.log(`${paginas.length} páginas, ${cuenta.controles} controles, ${cuenta.lienzos} lienzos, ${cuenta.pausas} pausas. Efecto: ${Math.round((tEfecto - t0) / 1000)} s. Uso: ${Math.round((tUso - t0) / 1000)} s.`);
for (const x of fallas) console.log("✖", x); if (!fallas.length) console.log("Sin fallas.");
for (const [c] of abiertos) c.kill();
await esp(500); for (const [, d] of abiertos) fs.rmSync(d, { recursive: true, force: true, maxRetries: 5 });
process.exit(fallas.length ? 1 : 0);
