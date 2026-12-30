"""Arma los capítulos de libro/ a partir de libro/fuente/. Cada página queda en un solo archivo.

Formato de la fuente (.md): "# título", "> bajada", párrafos separados por líneas vacías,
"## " y "### ", listas con "- " o "1. ", **fuerte** y *énfasis*. Además:
  ? pregunta            seguida por la respuesta en las líneas siguientes: texto plegable
  @juego ... @fin       panel; adentro van las órdenes de abajo
  @lienzo id|alto|descripción
  @lectura id
  @rango id|etiqueta|mínimo|máximo|paso|valor
  @opcion id|etiqueta   casilla (con |si arranca marcada)
  @botones id:texto|id:texto
  @nota texto
Al final va un bloque <script> con la simulación.
"""
import base64
import html
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
FUENTE = RAIZ / "libro" / "fuente"
PARTES = {1: "Cómo cambian las cosas", 7: "Cuando son muchos", 11: "Lo que llena el espacio",
          15: "Espacio y tiempo", 17: "Lo muy chico", 20: "Cierre"}


def dentro(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"\*(.+?)\*", r"<em>\1</em>", t)
    return re.sub(r"\[(.+?)\]\((.+?)\)", r'<a href="\2">\1</a>', t)


def orden(l):
    nombre, _, resto = l[1:].partition(" ")
    p = resto.split("|")
    if nombre == "juego":
        return '<div class="juego">'
    if nombre == "fin":
        return "</div>"
    if nombre == "lienzo":
        return (f'<canvas id="{p[0]}" style="height:{p[1]}px;cursor:default" role="img" '
                f'aria-label="{html.escape(p[2])}"></canvas>')
    if nombre == "lectura":
        return f'<p id="{p[0]}" class="lectura"></p>'
    if nombre == "rango":
        i, et, a, b, paso, v = p
        return (f'<div class="control"><label for="{i}">{et}</label>'
                f'<input id="{i}" type="range" min="{a}" max="{b}" step="{paso}" value="{v}"></div>')
    if nombre == "opcion":
        return (f'<div class="opcion"><input id="{p[0]}" type="checkbox"{" checked" if len(p) > 2 else ""}>'
                f'<label for="{p[0]}">{p[1]}</label></div>')
    if nombre == "botones":
        return '<div class="botones">' + "".join(
            '<button id="{}">{}</button>'.format(*x.split(":", 1)) for x in p) + "</div>"
    if nombre == "nota":
        return f'<p style="margin:.8rem 0 0">{dentro(resto)}</p>'
    raise ValueError(l)


def convertir(texto):
    sale = []
    for bloque in re.split(r"\n\s*\n", texto.strip()):
        ls = bloque.split("\n")
        while ls and ls[0].startswith("@"):
            sale.append(orden(ls.pop(0)))
        if not ls:
            continue
        una = " ".join(ls)
        if m := re.match(r"(#+) (.*)", una):
            n = len(m[1])
            sale.append(f"<h{n}>{dentro(m[2])}</h{n}>")
        elif una.startswith("> "):
            sale.append(f'<p class="bajada">{dentro(una[2:])}</p>')
        elif una.startswith("? "):
            sale.append(f"<details><summary>{dentro(ls[0][2:])}</summary>\n<p>{dentro(' '.join(ls[1:]))}</p></details>")
        elif re.match(r"(- |\d+\. )", una):
            tag = "ul" if una[0] == "-" else "ol"
            items = [re.sub(r"^(- |\d+\. )", "", x) for x in ls]
            sale.append(f"<{tag}>\n" + "\n".join(f"<li>{dentro(x)}</li>" for x in items) + f"\n</{tag}>")
        else:
            sale.append(f"<p>{dentro(una)}</p>")
    return "\n".join(sale)


def leer(f):
    """Devuelve (título, bajada, cuerpo en HTML, código)."""
    cuerpo, _, js = f.read_text().partition("<script>\n")
    js = js.rpartition("</script>")[0]
    if f.suffix == ".md":
        cuerpo = convertir(cuerpo)
    titulo = re.search(r"<h1>(.*?)</h1>", cuerpo)[1]
    bajada = re.search(r'<p class="bajada">(.*?)</p>', cuerpo)[1]
    return titulo, bajada, cuerpo, js


def tipos():
    caras = [("Libro", "texto", ""), ("Libro", "cursiva", "font-style:italic;"), ("Libro", "fuerte", "font-weight:600 700;"),
             ("Titulo", "titulo", ""), ("Rotulo", "rotulo", "")]
    return "".join(f"@font-face{{font-family:{familia};{mas}src:url(data:font/woff2;base64,"
                   f"{base64.b64encode((FUENTE / 'tipos' / (f + '.woff2')).read_bytes()).decode()}) format('woff2')}}\n" for familia, f, mas in caras)


def pagina(titulo, cuerpo, js=""):
    """El cuerpo trae todo lo que va adentro de <body>, menos el guion."""
    guion = ""
    if js:
        guion = f'<script>\n"use strict";\n{(FUENTE / "comun.js").read_text()}\n{{\n{js}}}\n</script>\n'
    return (f'<!DOCTYPE html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n'
            f'<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="theme-color" content="#0e3a5f">\n<title>{titulo}</title>\n'
            f"<style>\n{tipos()}{(FUENTE / 'estilo.css').read_text()}</style>\n</head>\n<body>\n{cuerpo}\n{guion}</body>\n</html>\n")


def armar():
    fuentes = sorted(f for f in FUENTE.iterdir() if re.match(r"\d\d-", f.name))
    caps = [(int(f.name[:2]), f.stem + ".html", *leer(f)) for f in fuentes]
    lamina = {n: (FUENTE / "laminas" / f"{n:02}.svg").read_text().strip() for n, *_ in caps}
    pies = {int(l[:2]): l[3:] for l in (FUENTE / "laminas" / "pies.txt").read_text().splitlines()}
    indice = []
    for k, (n, nombre, titulo, bajada, cuerpo, js) in enumerate(caps):
        cuerpo = re.sub(r'\s*<h1>.*?</h1>\s*<p class="bajada">.*?</p>\s*', "", cuerpo, count=1, flags=re.S)
        tapa = (f'<header class="tapa"><div class="cuadro"><div><p class="capitulo"><a href="index.html">Capítulo {n}</a></p><h1>{titulo}</h1>'
                f'<p class="bajada">{bajada}</p></div><figure>{lamina[n]}<figcaption>{pies[n]}</figcaption></figure></div></header>')
        nav = [f'<a href="{caps[k-1][1]}">Anterior: {caps[k-1][2]}</a>'] if k else []
        sigue = ""
        if k + 1 < len(caps):
            m, archivo, t, b = caps[k + 1][:4]
            sigue = (f'<a class="sigue" href="{archivo}">{lamina[m]}<span><span class="rumbo">Sigue</span>'
                     f'<span class="nombre">{t}</span><span>{b}</span></span></a>')
        cierre = f'<footer class="cierre"><div class="cuadro">{sigue}<nav>{"".join(nav)}<a href="index.html">Índice</a></nav></div></footer>'
        (RAIZ / "libro" / nombre).write_text(pagina(titulo, f"{tapa}\n<main>\n{cuerpo}\n</main>\n{cierre}", js))
        if n in PARTES:
            if indice:
                indice.append("</ol></section>")
            indice.append(f'<section><h2>{PARTES[n]}</h2>\n<ol start="{n}">')
        indice.append(f'<li><a href="{nombre}">{lamina[n]}<span class="nombre">{titulo}</span><span class="de">{bajada}</span></a></li>')
    indice.append("</ol></section>")
    portada = (FUENTE / "laminas" / "portada.svg").read_text().strip().replace("<svg ", '<svg preserveAspectRatio="xMaxYMid slice" ', 1)
    cuerpo = (f'<header class="portada">{portada}<div><h1>Física para pensar</h1><p class="bajada">Veinte ideas de la física para usar en otras cosas.</p></div></header>\n'
              '<main class="indice">\n<p>Se pueden leer salteadas. Cuando una idea se apoya en otra, el capítulo lo dice.</p>\n' + "\n".join(indice) + "\n</main>")
    (RAIZ / "libro" / "index.html").write_text(pagina("Física para pensar", cuerpo))
    return caps


if __name__ == "__main__":
    print(f"{len(armar())} capítulos armados")
