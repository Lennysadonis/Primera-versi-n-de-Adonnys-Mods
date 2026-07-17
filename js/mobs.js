/*
  ===========================================================
  CATÁLOGO GENERAL DE MODS
  ===========================================================

  Cada mod tendrá sus carpetas separadas:

  MOD 1:
  mods/1_images/
  mods/1_downloads/
  mods/1_detalles/

  MOD 2:
  mods/2_images/
  mods/2_downloads/
  mods/2_detalles/
*/

window.MODS = [

  {
    id: 1,

    title: "Sentinel Squad",

    subtitle: "Realistic Bodyguard AI [.NET]",

    version: "1.0",

    category: "Scripts .NET",

    author: "adonnys_Z_19",

    /*
      Imagen mostrada en la tarjeta del catálogo.
    */
    image: "mods/1_images/portada.jpg",

    /*
      Archivo descargable.
    */
    file: "mods/1_downloads/Sentinel-Squad.zip",

    /*
      Página donde aparecen todos los detalles.
    */
    details: "mods/1_detalles/detalles.html",

    description:
      "Sistema avanzado de guardaespaldas y escolta táctica para GTA V Story Mode. Guarda peatones como plantillas y despliega hasta 30 reclutas organizados en tres escuadrones.",

    featured: true
  }

];


/*
  Este mensaje aparecerá en la consola del navegador.
  Sirve para comprobar que mods.js cargó correctamente.
*/

console.log(
  "Catálogo cargado correctamente:",
  window.MODS
);