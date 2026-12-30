// Ejecuta el guion de un capítulo sin navegador y devuelve lo que se le pida.
const fs = require("fs"), path = require("path");
const fuente = path.join(__dirname, "..", "libro", "fuente");
module.exports = function cargar(n, nombres) {
  const f = fs.readdirSync(fuente).find(x => x.startsWith(n + "-")), todo = fs.readFileSync(path.join(fuente, f), "utf8");
  const js = todo.slice(todo.lastIndexOf("<script>\n") + 9, todo.lastIndexOf("</script>"));
  const elementos = {};
  for (const m of todo.matchAll(/^@rango (.*)$/gm)) { const p = m[1].split("|"); elementos[p[0]] = p[5]; }
  const el = {};
  const lienzo = new Proxy({}, { get: (_, k) => k === "createImageData" ? (w, h) => ({ data: new Uint8ClampedArray(4 * w * h) }) : () => ({ addColorStop() {} }), set: () => true });
  const document = {
    getElementById: id => el[id] ??= { id, value: elementos[id] ?? "0", checked: false, style: {}, clientWidth: 600, clientHeight: 300,
      addEventListener() {}, getContext: () => lienzo, append() {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 600, height: 300 }) },
    querySelectorAll: () => [], documentElement: {}, createElement: () => document.getElementById("nuevo" + Math.random()),
  };
  const juegos = [];
  const comun = fs.readFileSync(path.join(fuente, "comun.js"), "utf8");
  const cuerpo = `"use strict";\n${comun}\njuego = (ids, a, d) => juegos.push([ids, a, d]);\n{\n${js}\nreturn { ${[...nombres, "juegos", "el"].join(", ")} };\n}`;
  return new Function("document", "window", "getComputedStyle", "IntersectionObserver", "requestAnimationFrame", "juegos", "el", cuerpo.replace('"use strict";', ""))(
    document, {}, () => ({ getPropertyValue: () => "#000" }), class { observe() {} }, () => {}, juegos, el);
};
