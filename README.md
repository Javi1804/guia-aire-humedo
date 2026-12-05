# El agua en el aire — guía visual de psicrometría

Guía de estudio de la unidad final de **Balance de Materia** (Universidad del Atlántico).
Sustancia pura y tablas de vapor, mezclas gas–vapor, aire húmedo, carta psicrométrica
interactiva, fenómenos cotidianos (vaso frío, neblina, rocío, espejo empañado, aire
acondicionado) y balances de materia en condensadores y secadores.

**Sitio publicado:** `https://Javi1804.github.io/guia-aire-humedo/`
**PDF para imprimir:** [`pdf/Guia_Agua_en_el_Aire.pdf`](pdf/Guia_Agua_en_el_Aire.pdf)

---

## Estructura del repositorio

```
guia-aire-humedo/
├── index.html                 ← portada del sitio (GitHub Pages sirve este archivo)
├── .nojekyll                  ← evita que Jekyll procese los archivos
├── assets/
│   ├── css/
│   │   └── guia.css           ← todos los estilos (variables, layout, animaciones, print)
│   ├── js/
│   │   └── guia.js            ← carta interactiva, simuladores, cálculos y navegación
│   └── img/                   ← 7 fotografías y escenas (JPG, 80–130 KB cada una)
├── pdf/
│   └── Guia_Agua_en_el_Aire.pdf   ← edición paginada, tamaño carta, lista para imprimir
└── README.md
```

No hay dependencias que instalar ni proceso de compilación: es HTML, CSS y JavaScript
planos. GitHub Pages publica el contenido tal cual.

---

## Cómo publicarlo en GitHub Pages

1. Crea un repositorio público llamado `guia-aire-humedo`.
2. Sube el contenido de esta carpeta (no la carpeta en sí: `index.html` debe quedar en la raíz):

   ```bash
   cd guia-aire-humedo
   git init
   git add .
   git commit -m "Guía de psicrometría y aire húmedo"
   git branch -M main
   git remote add origin https://github.com/Javi1804/guia-aire-humedo.git
   git push -u origin main
   ```

3. En el repositorio: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. En 1–2 minutos el sitio queda en `https://Javi1804.github.io/guia-aire-humedo/`.

Para actualizarlo, edita el archivo correspondiente y haz `git add . && git commit -m "..." && git push`.
GitHub Pages reconstruye solo.

### Si prefieres un repositorio de usuario
Crea `usuario.github.io` y sube el contenido en la raíz; el sitio quedará en
`https://usuario.github.io/` sin subcarpeta.

---

## Qué contiene la guía

| Sección | Tema | Pieza interactiva |
|---|---|---|
| 00 | Mapa de la unidad y notación | — |
| 01 | Sustancia pura, diagrama P–T, domo T–v, calidad | Domo T–v dibujado con JavaScript |
| 02 | Gas con vapor condensable, Dalton, punto de rocío | — |
| 03 | Propiedades del aire húmedo (W, HR, H, v, T bh) | Calculadora de estado |
| 04 | Carta psicrométrica: seis familias de curvas | Carta que responde al puntero |
| 05 | Fenómenos cotidianos: vaso, neblina, rocío, espejo, split | Simulador «¿se empaña?» y 5 escenas animadas |
| 06 | Condensador | Simulador de enfriador |
| 07 | Secador y base seca | — |
| 08 | Taller de 6 problemas con solución | — |
| 09 | Apéndice: tabla de saturación, fórmulas, verificación | — |

---

## Rigor de los datos

- Propiedades del agua: **IAPWS-IF97**, calculadas en Python (`iapws`), contrastadas con las tablas de saturación.
- Aire húmedo: presión de saturación de **Hyland–Wexler** (la de ASHRAE), con `H = 1,006T + W(2501 + 1,86T)` y `v = 0,287T_K(1 + 1,608W)/P`.
- Constantes y resultados de todos los ejemplos recalculados; la tabla de control está en el apéndice del documento.
- La carta del sitio y del PDF se construye a **101,325 kPa**. Barranquilla está en ≈100,6 kPa: la diferencia es menor al 1 %, pero para trabajos de precisión usa las fórmulas del apéndice.

---

## Personalización rápida

- **Colores y tipografía:** variables CSS al inicio de `assets/css/guia.css` (`--water`, `--heat`, `--ink`…).
- **Presión de la carta:** `P0` en la primera línea de `assets/js/guia.js`.
- **Nombre del curso en la cabecera:** bloque `<aside class="rail">` de `index.html`.
- **Fotografías:** reemplaza los archivos de `assets/img/` conservando los nombres.

---

## Créditos y uso

Material docente de la asignatura Balance de Materia, Programa de Ingeniería Química,
Universidad del Atlántico. Las fotografías son imágenes ilustrativas generadas para esta guía;
el texto, las figuras técnicas y los datos son de elaboración propia.
