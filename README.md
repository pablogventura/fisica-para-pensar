# Física para pensar

**[Leer el libro](https://pablogventura.github.io/fisica-para-pensar/)**

Veinte ideas de la física para usar en otras cosas. Es un libro liviano, casi sin fórmulas, para quien no estudió física y quiere ganar intuición. Cada capítulo pide una apuesta, trae simulaciones para tocar y muestra dónde más sirve la idea y dónde engaña.

Las páginas son archivos sueltos: también se pueden bajar de `libro/` y abrir sin conexión.

## Cómo se arma

Los capítulos se escriben en `libro/fuente/` y las páginas de `libro/` se generan. Los cambios van en la fuente. Las láminas salen de `scripts/laminas.py` y las tipografías, Linux Libertine y Biolinum (licencia OFL), de `scripts/tipografias.py`; las dos ya están guardadas y solo se corren para cambiarlas.

```bash
python3 scripts/armar.py
node --test tests/simulaciones.test.js
node tests/interactivo.mjs
```

La segunda línea compara las simulaciones con resultados conocidos. La última abre las páginas en Chrome y prueba todos los controles. Tarda cerca de un minuto; con números, como `node tests/interactivo.mjs 04 05`, prueba solo esos capítulos.

Al subir un cambio a `main`, el sitio se publica solo.

## Qué está comprobado

Las simulaciones se prueban contra resultados conocidos. Los datos históricos y las cifras principales se cotejaron con resúmenes de búsqueda, sin leer los trabajos completos: el detalle está en [Fuentes](planning/fuentes.md). Los experimentos caseros son propuestas; todavía no se hizo ninguno.

## Tipografías

Linux Libertine y Linux Biolinum, de Philipp H. Poll, recortadas a los signos que usa el libro. Tienen licencia [OFL](libro/fuente/tipos/OFL.txt).
