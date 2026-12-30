const $ = id => document.getElementById(id);
const val = id => +$(id).value;
const marcado = id => $(id).checked;
const coma = (n, d = 1) => n.toFixed(d).replace(".", ",");
const alPulsar = (id, f) => $(id).addEventListener("click", f);
const alMover = (id, f) => $(id).addEventListener("input", f);
const color = n => getComputedStyle(document.documentElement).getPropertyValue(n);
function normal() {
  return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
}
// Ajusta el lienzo a la pantalla, lo deja limpio y devuelve [contexto, ancho, alto].
function limpiar(id) {
  const l = $(id), c = l.getContext("2d"), w = l.clientWidth, h = l.clientHeight, d = window.devicePixelRatio || 1;
  if (l.width !== Math.round(w * d) || l.height !== Math.round(h * d)) { l.width = Math.round(w * d); l.height = Math.round(h * d); }
  c.setTransform(d, 0, 0, d, 0, 0);
  c.clearRect(0, 0, w, h);
  c.font = (w < 420 ? 13 : 15) + "px Rotulo,system-ui,sans-serif";
  return [c, w, h];
}
function linea(c, puntos, col = "--borde", ancho = 2, guion = []) {
  c.beginPath();
  for (const [x, y] of puntos) c.lineTo(x, y);
  c.strokeStyle = color(col); c.lineWidth = ancho; c.setLineDash(guion); c.stroke(); c.setLineDash([]);
}
function punto(c, x, y, r, col = "--bola") {
  c.beginPath(); c.arc(x, y, Math.max(r, 0), 0, 7); c.fillStyle = color(col); c.fill();
}
function caja(c, x, y, w, h, col) { c.fillStyle = color(col); c.fillRect(x, y, w, h); }
function texto(c, s, x, y, lado = "left", col = "--suave") {
  c.textAlign = lado; c.fillStyle = color(col); c.fillText(s, x, y); c.textAlign = "left";
}
function flecha(c, x, y, dx, dy, col = "--borde", ancho = 2) {
  const L = Math.hypot(dx, dy); if (L < 1) return;
  const p = Math.min(8, L / 2), ux = dx / L, uy = dy / L, X = x + dx, Y = y + dy;
  linea(c, [[x, y], [X, Y]], col, ancho);
  linea(c, [[X - p * (ux + uy * .6), Y - p * (uy - ux * .6)], [X, Y], [X - p * (ux - uy * .6), Y - p * (uy + ux * .6)]], col, ancho);
}
// Pinta una grilla de nx por ny celdas. f(i, j) devuelve [rojo, verde, azul].
const telas = {};
function pintar(id, nx, ny, f) {
  const [c, w, h] = limpiar(id);
  const t = telas[id] ??= document.createElement("canvas");
  if (t.width !== nx || t.height !== ny) { t.width = nx; t.height = ny; }
  const k = t.getContext("2d"), im = k.createImageData(nx, ny);
  for (let j = 0, n = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const [r, g, b] = f(i, j);
    im.data[n++] = r; im.data[n++] = g; im.data[n++] = b; im.data[n++] = 255;
  }
  k.putImageData(im, 0, 0);
  c.imageSmoothingEnabled = nx > 200;
  c.drawImage(t, 0, 0, w, h);
  return [c, w, h];
}
// Para los juegos que no se mueven solos: no llevan controles de pausa.
const fijo = () => {};
// Llama a avanzar(segundos) y dibujar() mientras alguno de los lienzos está a la vista.
// Si se mueve, pone debajo del dibujo "Pausar" y, si se pasa volver(), "Empezar de nuevo".
// Cualquier otro botón del panel saca la pausa, para que nunca parezca que no anda.
function juego(ids, avanzar, dibujar, volver, arranca = true) {
  let pausado = false;
  const pausar = (si, rotulo = "Seguir") => { pausado = si; boton.textContent = si ? rotulo : "Pausar"; boton.dataset.icono = si ? "seguir" : "pausa"; };
  const boton = document.createElement("button");
  if (avanzar !== fijo) {
    const mando = document.createElement("div"); mando.className = "mando";
    boton.id = "pausa-" + ids[0]; boton.addEventListener("click", () => pausar(!pausado)); mando.append(boton);
    if (volver) {
      const b = document.createElement("button"); b.id = "reinicio-" + ids[0]; b.textContent = "Empezar de nuevo"; b.dataset.icono = "volver";
      b.addEventListener("click", volver); mando.append(b);
    }
    $(ids.at(-1)).after(mando);
    mando.parentElement.addEventListener("click", e => { if (e.target.tagName === "BUTTON" && e.target !== boton) pausar(false); });
    pausar(!arranca, "Arrancar");
  }
  const vista = {};
  const vigia = new IntersectionObserver(es => { for (const e of es) vista[e.target.id] = e.isIntersecting; });
  for (const k of ids) vigia.observe($(k));
  let previo = null;
  requestAnimationFrame(function cuadro(t) {
    const dt = previo === null ? 0 : Math.min((t - previo) / 1000, 0.05);
    previo = t;
    if (ids.some(k => vista[k])) { if (!pausado) avanzar(dt); dibujar(); }
    requestAnimationFrame(cuadro);
  });
  return { pausar };
}
// Muestra el valor de cada control al lado de su nombre.
for (const e of document.querySelectorAll("input[type=range]")) {
  const v = document.createElement("span"), decimales = (e.step.split(".")[1] || "").length;
  v.className = "valor";
  document.querySelector(`label[for=${e.id}]`).append(" ", v);
  e.mostrar = () => { v.textContent = coma(+e.value, decimales); };
  e.addEventListener("input", e.mostrar);
  e.mostrar();
}
