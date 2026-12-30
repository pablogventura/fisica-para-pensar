"""Recorta Linux Libertine y Biolinum (licencia OFL) a los signos que usa el libro, en libro/fuente/tipos/.

Uso: python3 scripts/tipografias.py. Hace falta solo si aparece un signo nuevo. Necesita fonttools y brotli.
"""
from pathlib import Path

from fontTools import subset

RAIZ = Path(__file__).resolve().parent.parent / "libro" / "fuente"
ORIGEN = Path("/usr/share/fonts/opentype/linux-libertine")
CARAS = {"texto": "LinLibertine_R", "cursiva": "LinLibertine_RI", "fuerte": "LinLibertine_RZ", "titulo": "LinLibertine_DR", "rotulo": "LinBiolinum_R"}

if __name__ == "__main__":
    (RAIZ / "tipos").mkdir(exist_ok=True)
    signos = set(map(chr, [*range(32, 127), *range(160, 256)])) | set("–—‘’“”…−×→←↑↓≈≤≥√πħ²³°·")
    for f in RAIZ.glob("[0-9]*"):
        signos |= set(f.read_text())
    for nombre, cara in CARAS.items():
        o = subset.Options(flavor="woff2", layout_features=["kern", "liga", "onum", "pnum", "lnum", "tnum", "smcp", "c2sc"], notdef_outline=True)
        f = subset.load_font(str(ORIGEN / f"{cara}.otf"), o)
        s = subset.Subsetter(o); s.populate(text="".join(signos)); s.subset(f)
        for r in f["name"].names:  # la OFL pide que una versión recortada no lleve el nombre original
            if r.nameID in (1, 3, 4, 6, 16, 18):
                r.string = f"Libro-{nombre}"
        f["CFF "].cff.fontNames[0] = f"Libro-{nombre}"
        for campo in ("FullName", "FamilyName"):
            if hasattr(f["CFF "].cff.topDictIndex[0], campo):
                setattr(f["CFF "].cff.topDictIndex[0], campo, f"Libro-{nombre}")
        subset.save_font(f, str(RAIZ / "tipos" / f"{nombre}.woff2"), o)
        print(nombre, (RAIZ / "tipos" / f"{nombre}.woff2").stat().st_size // 1024, "KB")
