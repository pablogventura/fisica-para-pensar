"""Dibuja las láminas de los capítulos con la física de cada uno, en libro/fuente/laminas/NN.svg.

Uso: python3 scripts/laminas.py [números]. Necesita numpy, scipy y matplotlib (solo para las curvas de nivel).
El cuadro va de -300 a 300. Todo son líneas de un solo trazo y un único punto de color: la bolita.
"""
import sys
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from scipy.ndimage import gaussian_filter
from scipy.special import eval_genlaguerre, lpmv

SALIDA = Path(__file__).resolve().parent.parent / "libro" / "fuente" / "laminas"
TAU = 2 * np.pi


def afinar(p, e=0.25):
    """Saca los puntos que no cambian el dibujo (Ramer, Douglas y Peucker)."""
    p = np.asarray(p, float)
    queda = np.zeros(len(p), bool); queda[[0, -1]] = True
    pila = [(0, len(p) - 1)]
    while pila:
        a, b = pila.pop()
        if b - a < 2:
            continue
        d = p[b] - p[a]; q = p[a + 1:b] - p[a]; L = np.hypot(*d)
        h = np.abs(d[0] * q[:, 1] - d[1] * q[:, 0]) / L if L > 1e-9 else np.hypot(*q.T)
        k = h.argmax()
        if h[k] > e:
            k += a + 1; queda[k] = True; pila += [(a, k), (k, b)]
    return p[queda]


num = lambda v: f"{v:.1f}".replace("-0.0", "0.0").removesuffix(".0")
def camino(p, cerrar=False, e=0.25):
    return "M" + "L".join(f"{num(x)} {num(y)}" for x, y in afinar(p, e)) + ("Z" if cerrar else "")
def trazo(caminos, op=1.0, extra=""):
    d = caminos if isinstance(caminos, str) else "".join(caminos)
    return f'<path d="{d}"' + (f' opacity="{op:.2f}"' if op < 1 else "") + f"{extra}/>"
def circulo(x, y, r):
    return f"M{num(x - r)} {num(y)}a{num(r)} {num(r)} 0 1 0 {num(2*r)} 0a{num(r)} {num(r)} 0 1 0 {num(-2*r)} 0"
def bolita(x, y, r=9):
    return f'<circle class="bolita" cx="{num(x)}" cy="{num(y)}" r="{r}"/>'
def niveles(X, Y, Z, ls, e=0.25):
    f = plt.figure(); c = plt.contour(X, Y, Z, levels=ls); s = [[camino(t, e=e) for t in seg if len(t) > 3] for seg in c.allsegs]; plt.close(f)
    return s
def cortar(p, dentro):
    """Parte una curva en los tramos que quedan adentro."""
    p = np.asarray(p); ok = dentro(p[:, 0], p[:, 1]); s, a = [], None
    for k, v in enumerate(np.append(ok, False)):
        if v and a is None: a = k
        if not v and a is not None:
            if k - a > 1: s.append(p[a:k])
            a = None
    return s
marco = lambda R=290: (lambda x, y: (np.abs(x) < R) & (np.abs(y) < R))
FONDO = ' style="fill:var(--lamina)"'


def l01():  # terreno de dos valles mientras se inclina: cada perfil es una inclinación distinta
    x = np.linspace(-1.62, 1.62, 260); s = []; N = 36
    for k, i in enumerate(np.linspace(-1.1, 1.1, N)):
        h = (x * x - 1) ** 2 - i * x; y = -185 + k * 11.5 - h * 58; X = x / 1.62 * 285
        s.append(f'<path d="{camino(np.r_[np.c_[X, y], [[285, y.max() + 30], [-285, y.max() + 30]]], True)}" stroke="none"{FONDO}/>' + trazo(camino(np.c_[X, y]), .4 + .6 * k / (N - 1)))
        if k == 22: j = np.argmin(np.where(x < 0, h, 9)); s.append(bolita(X[j], y[j] - 10))
    return s


def l02():  # hilo cortado en cada momento de la vuelta: siempre sale derecho por la tangente
    s, R = [], 120
    for k in range(72):
        a = k / 72 * TAU; L = 232 if k % 2 else 200
        s.append(camino([(R * np.cos(a), R * np.sin(a)), (R * np.cos(a) - L * np.sin(a), R * np.sin(a) + L * np.cos(a))]))
    a = 53 / 72 * TAU
    return [trazo(s, .75), trazo(circulo(0, 0, R)), trazo(circulo(0, 0, 3)), bolita(R * np.cos(a) - 232 * np.sin(a), R * np.sin(a) + 232 * np.cos(a))]


def l03():  # péndulo: ángulo contra velocidad; cada línea es una energía que se conserva
    X, Y = np.meshgrid(np.linspace(-290, 290, 420), np.linspace(-290, 290, 420)); q, v = X / 290 * 1.5 * np.pi, Y / 290 * 3.1
    E = v * v / 2 - np.cos(q); s = [trazo(c, .8) for c in niveles(X, Y, E, np.r_[np.linspace(-.93, .8, 11), np.linspace(1.35, 6, 13)]) if c]
    return s + [trazo(c) for c in niveles(X, Y, E, [1.0])] + [bolita(np.arccos(.238) / (1.5 * np.pi) * 290, 0)]


def l04():  # un cubo de ocho de lado: 512 cubitos adentro, y solo 384 caras afuera
    n, L = 8, 282; F = np.array([0, 0.]); c = np.cos(np.pi / 6); d, i, b = np.array([c, -.5]) * L, np.array([-c, -.5]) * L, np.array([0, L * 1.]); s, g, r = [], [], []
    for A, B in (d, b), (i, b), (d, i):
        for P, Q in (A, B), (B, A):
            for k in range(n + 1): (g if k in (0, n) else s).append(camino([F + P * k / n, F + P * k / n + Q]))
    for k in range(64):  # sombra: rayado fino en la cara derecha y a medias en la izquierda
        if k % 8: r.append(camino([F + d * k / 64, F + d * k / 64 + b]))
        if k % 8 and k % 2 == 0: r.append(camino([F + i * k / 64, F + i * k / 64 + b]))
    return [trazo(r, .4), trazo(s, .8), trazo(g), bolita(*((d + i) / 16), 10)]


def l05():  # respuesta a un empujón rítmico, para muchos roces: con poco roce, el pico se dispara
    w = np.linspace(.25, 2.1, 500); s = []; X = (w - .25) / 1.85 * 580 - 290
    gs = np.geomspace(1.6, .105, 26)
    for k, g in enumerate(gs):
        s.append(trazo(camino(np.c_[X, 255 - 53 / np.hypot(1 - w * w, g * w)]), .4 + .6 * k / 25))
    return s + [bolita((1 - .25) / 1.85 * 580 - 291, 255 - 53 / gs[-1])]


def l06():  # Lorenz, 1963
    f = lambda p: np.array([10 * (p[1] - p[0]), p[0] * (28 - p[2]) - p[1], p[0] * p[1] - 8 / 3 * p[2]])
    p = np.array([1, 1, 20.]); t = []
    for k in range(11500):
        d = .006; a = f(p); b = f(p + a * d / 2); c = f(p + b * d / 2); e = f(p + c * d); p = p + d * (a + 2 * b + 2 * c + e) / 6
        if k > 1500: t.append(p)
    t = np.array(t); q = np.c_[t[:, 0] * 13.4 + t[:, 1] * 1.5, 290 - (t[:, 2]) * 11.9]
    n = 10; return [trazo(camino(q[k:k + len(q) // n + 1], e=.35), .5 + .05 * j) for j, k in enumerate(range(0, len(q) - 1, len(q) // n))] + [bolita(*q[-1])]


def l07():  # discos con velocidades repartidas al azar como en un gas; la cola mide la velocidad
    r = np.random.default_rng(12); ps = []
    while len(ps) < 150:
        x, y = r.uniform(-280, 280, 2); R = 11 if len(ps) < 26 else 5
        if all(np.hypot(x - a, y - b) > R + c + 7 for a, b, c in ps): ps.append((x, y, R))
    d, c = [], []; v = r.normal(size=(150, 2))
    for (x, y, R), q in zip(ps, v):
        q = q * (11 if R > 6 else 31); L = np.hypot(*q); d.append(circulo(x, y, R))
        if L > R: c.append(camino([(x - q[0] / L * R, y - q[1] / L * R), (x - q[0] / L * R - q[0], y - q[1] / L * R - q[1])]))
    x, y, _ = ps[60]
    return [trazo(c, .7), trazo(d[:60] + d[61:], 1, FONDO), bolita(x, y, 7)]


def l08():  # una cuadrícula ordenada que se desparrama: a la manera de «Schotter», de Georg Nees
    r = np.random.default_rng(5); s = []; N = 25; punto = None
    for j in range(N):
        for i in range(N):
            t = max(0, j - 3) / (N - 4); x, y = -276 + i * 23, -276 + j * 23
            x, y = np.array([x, y]) + r.normal(size=2) * 34 * t ** 1.5; g = r.normal() * 1.5 * t ** 1.3; h = 6.5
            if (i, j) == (15, 19): punto = (x, y); continue
            if max(abs(x), abs(y)) > 292: continue
            s.append(camino([(x + h * 1.414 * np.cos(g + k * np.pi / 2 + np.pi / 4), y + h * 1.414 * np.sin(g + k * np.pi / 2 + np.pi / 4)) for k in range(4)], True))
    return [trazo(s, .9), bolita(*punto, 8)]


def l09():  # vecinos que se copian (Ising) justo en la temperatura crítica: islas de todos los tamaños
    r = np.random.default_rng(3); n = 190; a = np.ones((n, n), int); T = 2 / np.log(1 + np.sqrt(2)); I, J = np.indices((n, n)); p = 1 - np.exp(-2 / T)
    for paso in range(1500):  # Wolff: da vuelta grupos enteros; para cuando hay de los dos por igual
        if paso > 300 and abs(a.mean()) < .06: break
        i, j = r.integers(n, size=2); v = a[i, j]; pila = [(i, j)]; a[i, j] = -v
        while pila:
            i, j = pila.pop()
            for x, y in ((i + 1) % n, j), (i - 1, j), (i, (j + 1) % n), (i, j - 1):
                x %= n; y %= n
                if a[x, y] == v and r.random() < p: a[x, y] = -v; pila.append((x, y))
    z = gaussian_filter(a.astype(float), .85, mode="wrap"); e = np.linspace(-290, 290, n); X, Y = np.meshgrid(e, e)
    s = [trazo(c, o) for c, o in zip(niveles(X, Y, z, [-.5, 0], .5), (.4, 1))]
    k = np.unravel_index(gaussian_filter(a.astype(float), 7)[30:-30, 30:-30].argmax(), (n - 60, n - 60))
    return s + [bolita(e[k[1] + 30], e[k[0] + 30])]


def l10():  # Gray y Scott: manchas que se sostienen porque entra alimento
    r = np.random.default_rng(8); n = 150; U = np.ones((n, n)); V = np.zeros((n, n))
    for _ in range(16):
        i, j = r.integers(8, n - 8, 2); U[i-4:i+4, j-4:j+4] = .5; V[i-4:i+4, j-4:j+4] = .3
    lap = lambda A: np.roll(A, 1, 0) + np.roll(A, -1, 0) + np.roll(A, 1, 1) + np.roll(A, -1, 1) - 4 * A
    for _ in range(9000):
        q = U * V * V; U, V = U + .16 * lap(U) - q + .035 * (1 - U), V + .08 * lap(V) + q - .095 * V
    e = np.linspace(-290, 290, n); X, Y = np.meshgrid(e, e); V = gaussian_filter(V, .6)
    k = np.unravel_index(V[50:100, 50:100].argmax(), (50, 50))
    return [trazo(c, o) for c, o in zip(niveles(X, Y, V, [.1, .17, .24], .4), (1, .6, .35))] + [bolita(e[k[1] + 50], e[k[0] + 50])]


def l11():  # crestas de dos fuentes; donde se cruzan se suman
    s = []; F = 88
    for f in (-F, F):
        for k in range(1, 46):
            a = np.linspace(0, TAU, 241); s.append((k, f, np.c_[f + k * 13 * np.cos(a), k * 13 * np.sin(a)]))
    return [trazo([camino(t, e=.15) for t in cortar(c, lambda x, y: np.hypot(x, y) < 288)], max(.35, 1 - k / 48)) for k, f, c in s if any(np.hypot(*c.T) < 288)] + [bolita(-F, 0), trazo(circulo(F, 0, 4))]


def l12():  # dos cargas opuestas: líneas del campo y curvas de igual potencial
    Q = [(-115, 0, 1), (115, 0, -1)]; s = []
    def E(p): return sum(q * (p - (a, b)) / max(1, np.hypot(*(p - (a, b)))) ** 3 for a, b, q in Q)
    for a in (np.arange(32) + .5) / 32 * TAU:
        p = np.array([-115 + 10 * np.cos(a), 10 * np.sin(a)]); t = [p]
        for _ in range(900):
            e = E(p); m = p + e / np.hypot(*e) * 1.5; e = E(m); p = p + e / np.hypot(*e) * 3; t.append(p)
            if np.hypot(*(p - (115, 0))) < 10 or np.abs(p).max() > 700: break
        t = np.array(t); s += t_ if (t_ := cortar(t, marco())) else []
        s += [q * (-1, 1) for q in cortar(t, marco())] if np.abs(t).max() > 290 else []
    e = np.linspace(-290, 290, 300); X, Y = np.meshgrid(e, e); V = 1 / np.hypot(X + 115, Y) - 1 / np.hypot(X - 115, Y)
    n = np.geomspace(.0009, .05, 9); eq = sum(niveles(X, Y, V, np.r_[-n[::-1], 0, n]), [])
    return [trazo(eq, .3), trazo([camino(q) for q in s], .95), trazo(circulo(115, 0, 9), 1, FONDO), bolita(-115, 0, 11)]


def lineas_carga(R, n=48, y=lambda t: 15 * np.sin(5.2 * t)):  # cada punto salió de donde estaba la carga hace un rato
    r = np.linspace(0, R, 420); return [np.c_[r * np.cos(a), y(r / -62) + r * np.sin(a)] for a in (np.arange(n) + .5) / n * TAU]
def l13(): return [trazo([camino(t) for p in lineas_carga(420) for t in cortar(p, lambda x, y: np.hypot(x, y) < 290)], .95), bolita(0, 0, 11)]
def portada():  # la misma carga sacudida, en un cuadro apaisado de 1600 por 900
    s = [camino(t) for p in lineas_carga(1500, 84, lambda t: 20 * np.sin(3.6 * t)) for t in cortar(p, lambda x, y: (np.abs(x) < 1300) & (np.abs(y) < 640))]
    return [trazo(s, .8), bolita(0, 0, 13)]


def l14():  # órbita con una fuerza apenas distinta de la de Newton: igual en todas las direcciones, dibuja una roseta
    p, v = np.array([1., 0]), np.array([0, .42]); t = []
    ac = lambda p: -p / np.hypot(*p) ** 3 - .0312 * p / np.hypot(*p) ** 4
    for k in range(60000):
        v = v + ac(p) * .0005; p = p + v * .001; v = v + ac(p) * .0005
        if k % 12 == 0: t.append(p)
    t = np.array(t) * 288; return [trazo(camino(t, e=.3), .9), trazo(circulo(0, 0, 5)), bolita(*t[0])]


def l15():  # espacio y tiempo: las hipérbolas unen sucesos a la misma distancia del centro para cualquiera que mida
    s = []; u = np.linspace(-3, 3, 400)
    for k in range(1, 15):
        a = k * 20
        for q in (np.c_[a * np.sinh(u), a * np.cosh(u)], np.c_[a * np.sinh(u), -a * np.cosh(u)], np.c_[a * np.cosh(u), a * np.sinh(u)], np.c_[-a * np.cosh(u), a * np.sinh(u)]):
            s += [camino(t) for t in cortar(q, marco())]
    c = [camino([(-290, -290), (290, 290)]), camino([(-290, 290), (290, -290)])]
    ejes = [camino([(-290 * np.tanh(b), -290), (290 * np.tanh(b), 290)]) for b in np.linspace(-1.6, 1.6, 9)]
    return [trazo(ejes, .35), trazo(s, .8), trazo(c), bolita(140 * np.sinh(.4), -140 * np.cosh(.4))]


def l16():  # el cañón de Newton: cada vez más rápido, hasta que caer es dar la vuelta
    s = []; R = 118; pt = None
    for k, v0 in enumerate(np.r_[np.linspace(.2, .92, 10), np.linspace(.955, 1.19, 9), 1.27, 1.36, 1.48, 1.7]):
        p, v = np.array([0, 1.1]), np.array([v0, 0.]); t = [p]; giro = 0
        for _ in range(40000):
            a = -p / np.hypot(*p) ** 3; v = v + a * .002; q = p + v * .004; giro += np.arctan2(p[1] * q[0] - p[0] * q[1], p @ q); p = q; a = -p / np.hypot(*p) ** 3; v = v + a * .002; t.append(p)
            if np.hypot(*p) < 1 or giro > TAU or np.hypot(*p) > 5: break
        t = np.array(t) * (R, -R) + (0, -40)
        s += [camino(q) for q in cortar(t, marco())]
        if k == 14: pt = t[len(t) // 9]
    r = [camino([(-np.sqrt(R*R - y*y), y - 40), (np.sqrt(R*R - y*y), y - 40)]) for y in np.arange(-R + 5, R, 6)]
    return [trazo(s, .85), trazo(r, .4), trazo(circulo(0, -40, R)), bolita(*pt)]


def l17():  # electrones de a uno contra una pantalla con dos ranuras abiertas
    r = np.random.default_rng(2); d = []
    while len(d) < 4200:
        x, y = r.uniform(-1, 1), r.uniform(-1, 1); u = 2.6 * x
        if r.random() < (np.sin(u) / u) ** 2 * np.cos(9 * x * 1.3) ** 2: d.append(f"M{num(x * 288)} {num(y * 288)}h0")
    return [trazo(d, .95, ' stroke-width="3.2" stroke-linecap="round" class="puntos"'), bolita(0, 60, 7)]


def l18():  # filtros que giran de a poco: treinta y seis pasos entre derecho y acostado
    s, n = [], 6; q = 96; R = 41
    for k in range(n * n):
        j, i = divmod(k, n); x, y = (i - 2.5) * q, (j - 2.5) * q; a = k / (n * n - 1) * np.pi / 2; u, v = np.array([np.sin(a), -np.cos(a)]), np.array([np.cos(a), np.sin(a)])
        for d in np.linspace(-.88, .88, 9): L = R * np.sqrt(1 - d * d); m = np.array([x, y]) + v * d * R; s.append(camino([m - u * L, m + u * L]))
        s.append(circulo(x, y, R))
    return [trazo(s, .9), bolita(2.5 * q, 2.5 * q, 10)]


def l19():  # hidrógeno, n = 4, l = 2, m = 0: curvas de igual probabilidad de encontrar al electrón
    e = np.linspace(-290, 290, 440); X, Y = np.meshgrid(e, e); x, z = X / 9.6, Y / 9.6; r = np.hypot(x, z) + 1e-9; c = z / r
    psi = np.exp(-r / 4) * (r / 2) ** 2 * eval_genlaguerre(1, 5, r / 2) * lpmv(0, 2, c); d = psi ** 2; d /= d.max()
    ls = np.geomspace(.0012, .85, 15); return [trazo(s, .4 + .6 * k / 14) for k, s in enumerate(niveles(X, Y, d, ls)) if s] + [bolita(0, 0, 7)]


def l20():  # un contorno complicado y sus versiones cada vez más simples, hasta el círculo
    r = np.random.default_rng(21); a = np.linspace(0, TAU, 1400); n = np.arange(1, 90); am = r.normal(size=89) * n ** -1.25 * .19; f = r.uniform(0, TAU, 89); s = []
    for k, m in enumerate([89, 60, 42, 30, 22, 16, 12, 9, 7, 5, 4, 3, 2, 1, 0]):
        R = (262 - k * 17) * (1 + sum(am[j] * np.cos((j + 1) * a + f[j]) for j in range(1, m)))
        s.append(trazo(camino(np.c_[R * np.cos(a), R * np.sin(a)], True, .2), 1 - .025 * k))
    return s + [bolita(0, 0)]


def guardar(nombre, partes, caja="-300 -300 600 600"):
    t = f'<svg viewBox="{caja}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linejoin="round" aria-hidden="true">{"".join(partes)}</svg>\n'
    (SALIDA / f"{nombre}.svg").write_text(t); print(nombre, len(t) // 1024, "KB")


if __name__ == "__main__":
    SALIDA.mkdir(exist_ok=True); pedidas = sys.argv[1:] or [f"{k:02}" for k in range(1, 21)] + ["portada"]
    for n in pedidas:
        guardar(n, portada(), "-1080 -450 1600 900") if n == "portada" else guardar(n, globals()["l" + n]())
