# Adonys Mods - Sitio GTA V

Web estática sencilla para publicar y descargar mods de GTA V. Está creada con HTML, CSS y JavaScript puro para que puedas abrir todo el proyecto en Visual Studio Code y modificar cada detalle manualmente.

## Abrir el proyecto en Visual Studio Code

1. Extrae el ZIP.
2. Abre Visual Studio Code.
3. Pulsa **Archivo > Abrir carpeta**.
4. Selecciona la carpeta `Vice_City_Mods`.

## Ejecutar en local

### Método rápido

Haz doble clic en `run.bat`.

Luego abre:

```text
http://localhost:5500
```

### Con la extensión Live Server

1. Instala la extensión **Live Server** en Visual Studio Code.
2. Haz clic derecho sobre `index.html`.
3. Selecciona **Open with Live Server**.

## Cómo agregar un mod

### 1. Agrega la portada

Copia la imagen a:

```text
assets/images/
```

### 2. Agrega el archivo descargable

Copia el `.zip` o `.rar` a:

```text
downloads/
```

### 3. Edita `js/mods.js`

Duplica un bloque existente y cambia sus datos:

```js
{
  id: 4,
  title: "Nombre de mi mod",
  version: "1.0",
  category: "Jugabilidad",
  image: "assets/images/mi-portada.jpg",
  file: "downloads/mi-mod.zip",
  featured: false,
  description: "Descripción corta del mod.",
  requirements: [
    "Script Hook V",
    "ScriptHookVDotNet"
  ],
  features: [
    "Primera característica",
    "Segunda característica"
  ]
}
```

Recuerda poner una coma entre un mod y el siguiente.

## Archivos principales

- `index.html`: estructura de la web.
- `css/styles.css`: colores, tamaños y diseño.
- `js/mods.js`: información de todos los mods.
- `js/app.js`: buscador, filtros, tarjetas y ventana de detalles.
- `assets/images`: portadas.
- `downloads`: archivos descargables.

## Cambiar colores

Abre `css/styles.css` y modifica las variables del inicio:

```css
:root {
  --purple: #8b4dff;
  --purple-light: #b67cff;
  --pink: #ff4fb8;
}
```

## Publicar en Vercel

Puedes arrastrar la carpeta a Vercel o subirla a GitHub y conectar el repositorio. No necesita compilación, servidor ni base de datos.
