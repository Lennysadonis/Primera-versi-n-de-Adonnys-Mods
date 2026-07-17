/*
  ===========================================================
  CATÁLOGO GENERAL DE MODS
  ===========================================================

  Cada mod utiliza sus propias carpetas numeradas:

  MOD 1:
  mods/1_images/
  mods/1_downloads/
  mods/1_detalles/

  MOD 2:
  mods/2_images/
  mods/2_downloads/
  mods/2_detalles/

  Para agregar futuros mods solamente debes copiar uno de los
  bloques del arreglo MODS y cambiar su información.
*/


const MODS = [

  {
    id: 1,

    title: "Sentinel Squad",

    subtitle: "Realistic Bodyguard AI [.NET]",

    version: "1.0",

    category: "Scripts .NET",

    author: "adonnys_Z_19",

    /*
      Portada mostrada en la tarjeta.
    */
    image: "mods/1_images/portada.jpg",

    /*
      Archivo que se descarga.
    */
    file: "mods/1_downloads/Sentinel-Squad.zip",

    /*
      Página completa con todos los detalles.
    */
    details: "mods/1_detalles/detalles.html",

    description:
      "Sistema avanzado de guardaespaldas y escolta táctica para GTA V Story Mode. Guarda peatones como plantillas permanentes y despliega hasta 30 reclutas organizados en tres escuadrones.",

    featured: true
  }

];


/*
  ===========================================================
  COMPROBACIÓN DEL CATÁLOGO
  ===========================================================
*/

console.log(
  "Catálogo cargado:",
  MODS
);


/*
  ===========================================================
  ELEMENTOS DE LA WEB
  ===========================================================
*/

const modsGrid =
  document.getElementById("mods-grid");

const modsCount =
  document.getElementById("mods-count");

const searchInput =
  document.getElementById("search-input");

const categoryFilters =
  document.getElementById("category-filters");

const catalogToolbar =
  document.getElementById("catalog-toolbar");

const emptyState =
  document.getElementById("empty-state");

const emptyTitle =
  document.getElementById("empty-title");

const emptyDescription =
  document.getElementById("empty-description");


/*
  ===========================================================
  ESTADO ACTUAL DEL CATÁLOGO
  ===========================================================
*/

let activeCategory = "Todos";

let searchText = "";


/*
  Mostrar cantidad total de mods.
*/

if (modsCount) {

  modsCount.textContent =
    MODS.length;

}


/*
  ===========================================================
  PROTEGER LOS TEXTOS INSERTADOS EN EL HTML
  ===========================================================
*/

function escapeHTML(value) {

  const text =
    String(value ?? "");

  const characters = {

    "&": "&amp;",

    "<": "&lt;",

    ">": "&gt;",

    '"': "&quot;",

    "'": "&#039;"

  };

  return text.replace(

    /[&<>"']/g,

    (character) =>
      characters[character]

  );

}


/*
  ===========================================================
  OBTENER CATEGORÍAS
  ===========================================================
*/

function getCategories() {

  const categories =
    MODS.map(
      (mod) => mod.category
    );

  return [

    "Todos",

    ...new Set(categories)

  ];

}


/*
  ===========================================================
  CREAR FILTROS
  ===========================================================
*/

function renderFilters() {

  if (!categoryFilters) {

    return;

  }

  categoryFilters.innerHTML = "";


  if (MODS.length === 0) {

    return;

  }


  const categories =
    getCategories();


  categories.forEach(
    (category) => {

      const button =
        document.createElement("button");


      button.type = "button";

      button.textContent =
        category;


      button.className =

        category === activeCategory

          ? "filter-button active"

          : "filter-button";


      button.addEventListener(
        "click",
        () => {

          activeCategory =
            category;

          renderFilters();

          renderMods();

        }
      );


      categoryFilters.appendChild(
        button
      );

    }
  );

}


/*
  ===========================================================
  FILTRAR MODS
  ===========================================================
*/

function getFilteredMods() {

  return MODS.filter(
    (mod) => {

      const categoryMatches =

        activeCategory === "Todos" ||

        mod.category ===
          activeCategory;


      const searchableText = `

        ${mod.title ?? ""}

        ${mod.subtitle ?? ""}

        ${mod.description ?? ""}

        ${mod.category ?? ""}

        ${mod.author ?? ""}

        ${mod.version ?? ""}

      `.toLowerCase();


      const searchMatches =

        searchableText.includes(
          searchText
        );


      return (

        categoryMatches &&

        searchMatches

      );

    }
  );

}


/*
  ===========================================================
  CREAR TARJETA DE UN MOD
  ===========================================================
*/

function createModCard(mod) {

  const article =
    document.createElement(
      "article"
    );


  article.className =
    "mod-card";


  article.innerHTML = `

    <div class="mod-image">

      <div class="image-fallback">

        ADONNYS MODS

      </div>


      <img

        src="${escapeHTML(mod.image)}"

        alt="Portada de ${escapeHTML(mod.title)}"

        loading="lazy"

      >


      <span class="mod-category">

        ${escapeHTML(mod.category)}

      </span>

    </div>


    <div class="mod-card-content">


      <div class="mod-card-meta">

        <span>

          Versión ${escapeHTML(mod.version)}

        </span>


        <span>

          ${mod.featured
            ? "Destacado"
            : "GTA V"}

        </span>

      </div>


      <h3>

        ${escapeHTML(mod.title)}

      </h3>


      <span class="mod-subtitle">

        ${escapeHTML(mod.subtitle)}

      </span>


      <p class="mod-description">

        ${escapeHTML(mod.description)}

      </p>


      <div class="mod-buttons">


        <a

          class="mod-button details-button"

          href="${escapeHTML(mod.details)}"

        >

          Ver detalles

        </a>


        <a

          class="mod-button download-button"

          href="${escapeHTML(mod.file)}"

          download

        >

          Descargar

        </a>


      </div>

    </div>

  `;


  /*
    Si la portada no existe, quitamos la imagen rota
    y conservamos el fondo de respaldo.
  */

  const image =
    article.querySelector(
      ".mod-image img"
    );


  image.addEventListener(
    "error",
    () => {

      console.error(
        "No se encontró la portada:",
        mod.image
      );

      image.remove();

    }
  );


  return article;

}


/*
  ===========================================================
  MOSTRAR LOS MODS
  ===========================================================
*/

function renderMods() {

  if (!modsGrid) {

    console.error(
      "No se encontró #mods-grid dentro de index.html"
    );

    return;

  }


  modsGrid.innerHTML = "";


  /*
    Catálogo vacío.
  */

  if (MODS.length === 0) {

    if (catalogToolbar) {

      catalogToolbar.hidden =
        true;

    }


    if (emptyState) {

      emptyState.hidden =
        false;

    }


    if (emptyTitle) {

      emptyTitle.textContent =
        "Todavía no hay mods publicados";

    }


    if (emptyDescription) {

      emptyDescription.textContent =
        "Cuando agregues tu primer mod aparecerá aquí.";

    }


    return;

  }


  /*
    Hay mods disponibles.
  */

  if (catalogToolbar) {

    catalogToolbar.hidden =
      false;

  }


  const filteredMods =
    getFilteredMods();


  filteredMods.forEach(
    (mod) => {

      const card =
        createModCard(mod);

      modsGrid.appendChild(
        card
      );

    }
  );


  /*
    No hay coincidencias en la búsqueda.
  */

  if (filteredMods.length === 0) {

    if (emptyState) {

      emptyState.hidden =
        false;

    }


    if (emptyTitle) {

      emptyTitle.textContent =
        "No se encontraron mods";

    }


    if (emptyDescription) {

      emptyDescription.textContent =
        "Prueba buscando otro nombre o seleccionando otra categoría.";

    }

  } else {

    if (emptyState) {

      emptyState.hidden =
        true;

    }

  }

}


/*
  ===========================================================
  BUSCADOR
  ===========================================================
*/

if (searchInput) {

  searchInput.addEventListener(
    "input",
    (event) => {

      searchText =

        event.target.value

          .trim()

          .toLowerCase();


      renderMods();

    }
  );

}


/*
  ===========================================================
  INICIAR LA WEB
  ===========================================================
*/

renderFilters();

renderMods();