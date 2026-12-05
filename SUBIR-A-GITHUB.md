# Subir la guía a GitHub Pages — paso a paso

Guía de publicación del repositorio `guia-aire-humedo`.
Al terminar, el sitio queda en `https://Javi1804.github.io/guia-aire-humedo/`.

Hay tres rutas. Elige una:

| Ruta | Sirve si… | Dificultad |
|---|---|---|
| **A · Navegador** | nunca has usado git y quieres publicar hoy | ninguna instalación |
| **B · GitHub Desktop** | vas a editar la guía varias veces al semestre | baja, recomendada |
| **C · Terminal** | ya tienes git instalado | media |

---

## Paso 0 · Requisito común: crear el repositorio

Esto se hace igual en las tres rutas.

1. Entra a <https://github.com> e inicia sesión (crea cuenta si no tienes).
2. Arriba a la derecha: **+ → New repository**.
3. Rellena:
   - **Repository name**: `guia-aire-humedo` (todo en minúsculas, con guion; el nombre define la URL).
   - **Description**: `Guía visual de psicrometría y balances de materia — Universidad del Atlántico`.
   - **Visibility**: **Public**. Con privado, GitHub Pages solo funciona en el plan de pago.
   - **NO marques** «Add a README file», «Add .gitignore» ni «Choose a license».
4. **Create repository**.

> **Por qué no marcar el README:** si GitHub crea un archivo que tú no tienes, el primer envío se rechaza con `rejected — fetch first`. Un repositorio vacío es lo que queremos.

Queda un repo vacío con una pantalla que muestra `git remote add origin …`. Ya tienes la URL:

```
https://github.com/Javi1804/guia-aire-humedo.git
```

Cambia `TU-USUARIO` por tu nombre de usuario real. Ese texto aparece en la esquina de GitHub y también en la URL de tu perfil.

---

## Ruta A · Todo desde el navegador

### A1. Descomprime el zip
Descomprime `guia-aire-humedo-github.zip`. Dentro hay una carpeta `guia-aire-humedo` y, dentro de ella, cinco elementos:

```
index.html
.nojekyll
README.md
assets/      (carpeta)
pdf/         (carpeta)
```

### A2. Sube los archivos
1. En tu repositorio vacío, pulsa **uploading an existing file** (o **Add file → Upload files**).
2. Abre la carpeta `guia-aire-humedo` en el explorador y **selecciona los cinco elementos de adentro**. Arrástralos a la zona de carga.
   - ⚠️ Arrastra **el contenido**, no la carpeta que los contiene. Si arrastras la carpeta, el sitio queda en `…/guia-aire-humedo/guia-aire-humedo/` y la portada da 404.
3. Espera a que termine de subir los 6 MB.
4. Abajo, en **Commit changes**, escribe `Versión inicial de la guía` y pulsa **Commit changes**.

### A3. Recrea el archivo `.nojekyll`
El navegador **no sube archivos ocultos** (los que empiezan por punto), así que `.nojekyll` se perdió. Se crea a mano en 20 segundos:

1. **Add file → Create new file**.
2. En el nombre escribe exactamente: `.nojekyll`
3. Deja el contenido **vacío**.
4. **Commit changes** → `Añadir .nojekyll`

> **Para qué sirve:** sin él, GitHub pasa el sitio por Jekyll y algunas rutas con guiones bajos o carpetas pueden dar 404. Con el archivo, sirve los HTML tal cual.

### A4. Activa Pages
1. **Settings** (arriba del repo, ⚙).
2. Menú izquierdo: **Pages**.
3. En **Build and deployment → Source**, elige **Deploy from a branch**.
4. En **Branch**, selecciona **`main`** y la carpeta **`/ (root)`**. Pulsa **Save**.
5. Arriba aparece un aviso amarillo: *Your site is live at …*. La primera publicación tarda **entre 1 y 3 minutos**.

### A5. Comprueba
Abre `https://Javi1804.github.io/guia-aire-humedo/`.

Debe verse la portada azul oscuro con «El agua en el aire», la carta psicrométrica funcionando al pasar el puntero y el índice lateral. Si sale 404, espera dos minutos más y recarga con `Ctrl + F5`.

**Ventaja de esta ruta:** cero instalación.
**Límite:** para actualizar hay que repetir la subida de los archivos modificados. Aceptable si publicas dos veces al año.

---

## Ruta B · GitHub Desktop (recomendada)

### B1. Instala y conecta
1. Descarga <https://desktop.github.com>, instala y abre.
2. **File → Options → Accounts → Sign in**, entra con tu cuenta de GitHub.

### B2. Trae el repositorio
1. **File → Clone repository → GitHub.com**.
2. Elige `TU-USUARIO/guia-aire-humedo` y una carpeta local, por ejemplo `Documentos`.
3. **Clone**. Queda una carpeta vacía en tu computador, conectada al repositorio.

### B3. Copia los archivos
Abre la carpeta clonada y pega **el contenido** de `guia-aire-humedo` (los cinco elementos). No pegues la carpeta contenedora.

### B4. Publica
1. Vuelve a GitHub Desktop. Verás la lista de archivos nuevos a la izquierda.
2. Abajo a la izquierda, en **Summary**, escribe `Versión inicial de la guía`.
3. Pulsa **Commit to main** y luego **Push origin** (arriba a la derecha).

### B5. Activa Pages
Igual que en A4: **Settings → Pages → Deploy from a branch → main / (root) → Save**.

### B6. Actualizar más adelante
Editas `index.html` o cambias una foto en `assets/img/`. GitHub Desktop detecta los cambios, pones un resumen, **Commit to main** y **Push origin**. El sitio se regenera solo en un minuto.

> Esta es la ruta que recomiendo: el «commit» y el «push» son dos botones, y siempre ves qué archivos cambiaste antes de publicar.

---

## Ruta C · Terminal

### C1. Comprueba git
```bash
git --version
```
Si no aparece la versión, instálalo: Windows <https://git-scm.com/download/win>, macOS `xcode-select --install`, Ubuntu `sudo apt install git`.

### C2. Entra a la carpeta y publica
```bash
cd ruta/a/guia-aire-humedo
git init
git add .
git commit -m "Versión inicial de la guía"
git branch -M main
git remote add origin https://github.com/Javi1804/guia-aire-humedo.git
git push -u origin main
```

`git add .` incluye `.nojekyll` automáticamente: la terminal sí ve los archivos ocultos.

### C3. Autenticación
GitHub **no acepta tu contraseña** por HTTPS desde 2021. Al pedir credenciales:

- **Usuario**: tu nombre de usuario.
- **Contraseña**: un **token**. Se genera en <https://github.com/settings/tokens> → **Generate new token (classic)** → marca la casilla **`repo`** → genera y **copia el token**. Pégalo en el campo de contraseña.

Guárdalo: no se vuelve a mostrar. Si lo pierdes, generas otro.

### C4. Activa Pages
Igual que en A4.

---

## Verificación (hazla siempre)

| Qué comprobar | Cómo | Si falla |
|---|---|---|
| El repo tiene `index.html` en la **raíz** | La lista de archivos empieza por `index.html`, no por una carpeta | Moviste la carpeta entera: entra a la carpeta con el nombre del repo, **⋯ → Move**, o vuelve a subir el contenido |
| Pages está activo | Settings → Pages muestra «Your site is live at…» | Vuelve a guardar la rama `main` / `/ (root)` |
| La portada abre | `https://Javi1804.github.io/guia-aire-humedo/` | Espera 3 minutos, recarga con `Ctrl + F5` |
| La carta responde | Mueve el puntero sobre el gráfico del capítulo 04 | Si no responde, falta `assets/js/guia.js`: revisa que la carpeta `assets` subió |
| Las fotos cargan | Baja hasta el capítulo 05 | Falta `assets/img`: súbela de nuevo |
| El PDF descarga | Clic en el enlace del README | Falta la carpeta `pdf` |

---

## Errores frecuentes y qué significan

**`404 — There isn't a GitHub Pages site here`**
Pages no está activo, o el repositorio es privado en plan gratuito. Revisa Settings → Pages y la visibilidad.

**`404` con el sitio activo y la URL correcta**
Casi siempre es que `index.html` quedó dentro de una subcarpeta. El archivo debe estar en la raíz del repo.

**`rejected — fetch first` o `Updates were rejected`**
El repositorio remoto tiene un commit que tú no tienes (porque marcaste «Add a README»). Solución:
```bash
git pull --rebase origin main
git push -u origin main
```
O, más simple: borra el repositorio y créalo vacío.

**`remote: Permission denied` / `Authentication failed`**
Estás usando la contraseña. Necesitas un token (paso C3).

**`Repository not found`**
URL mal escrita, o el repo es privado y el token no tiene permiso `repo`.

**El sitio muestra el código HTML como texto**
Falta `.nojekyll`, o el archivo se llama `Index.html` con mayúscula. GitHub distingue mayúsculas.

**Los acentos salen como `Ã¡`**
El archivo se guardó en otra codificación. Debe ser UTF-8; el `index.html` ya declara `charset="utf-8"`, así que ocurre solo si editaste con un programa que cambió la codificación.

---

## Después de publicar: dos detalles

**1. La URL en el README.** Abre `README.md` en GitHub, pulsa el lápiz ✏️ y reemplaza `https://Javi1804.github.io/guia-aire-humedo/` por tu dirección real. Commit changes.

**2. El PDF pesa 5,2 MB.** GitHub avisa si un archivo supera 50 MB, así que no hay problema, pero cada reemplazo del PDF añade 5 MB al historial del repositorio. Si vas a actualizarlo muchas veces, conviene publicarlo aparte (Google Drive, Zenodo) y dejar en el repo solo el enlace.

---

## Resumen en una línea

Crea el repo vacío y público → sube el **contenido** de la carpeta (no la carpeta) → recrea `.nojekyll` si usaste el navegador → Settings → Pages → `main` / `(root)` → espera 2 minutos → abre `https://Javi1804.github.io/guia-aire-humedo/`.
