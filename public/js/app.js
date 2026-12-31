/* ---------- CONFIGURACIÓN ---------- */

// Dirección que recibe el formulario por POST, por ejemplo "guardar_prospecto.php".
// Mientras esté vacía, el formulario valida pero no envía ni guarda nada.
const URL_ENVIO = "";

// Entrega las opciones de sucursal, distribuidor, producto y unidad.
const URL_CATALOGOS = "../../api/catalogos.php";


const VENDEDORES = {
  General: ["N/A", "Vendedor externo", "Marketing GT", "Marketing MX", "Grupo Unimotores"],
  Vendedores: [
    "Abigail López",
    "Adriana Arroyo Romero",
    "Alex Raymundo Yash Flores",
    "Ana Batres",
    "Angélica María Ordóñez Suy",
    "Arnoldo Sacul Caal",
    "Benjamin Santos",
    "Berlin Nohemi Guzmán García",
    "Braysi Yomira Saquil Barrientos",
    "Brenda Escamilla",
    "Byron Fernando Chumil Sotoj",
    "Carlos Estuardo Divas",
    "Carlos Federico Perello Grajeda",
    "Carlos Misael Rivera Ajanel",
    "Christopher Alexander Estrada Hernández",
    "Citlali Navani Elizalde Antonio",
    "Cristian Israel Manuel Xitumul",
    "Daniel Agustín Rodríguez Zavala",
    "Daniel Pérez",
    "Deisy Lisbeth Santos López",
    "Delmy Aydee Hernández De Paz",
    "Diego Ramírez Mendoza",
    "Edgar Roberto Lacan Coty",
    "Eduardo Estrada",
    "Erith Leonel Pérez Rivera",
    "Erwin Estuardo Sipaque González",
    "Fátima Espinoza",
    "Fátima Karina Hernández",
    "Gabriela Elizabeth López Hernández",
    "Gaudi Verónica Rutrian Parada de Solares",
    "Gilmar Eduardo Escobar",
    "Guillermo Rafael Tesucun Arevalo",
    "Héctor Amilcar del Cid Garay",
    "Hugo Lancerio",
    "Hugo Landero",
    "Isaías de Jesús Osorio",
    "Jordy Mencilla",
    "José Luis Roblero Díaz",
    "Juan Luis Pineda Godoy",
    "Junior Huertas",
    "Karin Julissa Pérez León",
    "Karla María Cadena Peñaloza",
    "Kimberli Gabriela Flores Molina",
    "Kimberly Rubí de León Escobar",
    "Kimberlyn del Rosario Montenegro Ramos",
    "Lesly Pamela Oscal García",
    "Luis Carlos de León Gómez",
    "Luis Fernando Felipe",
    "Luis Fernando Ramírez Martín",
    "Luis Mardoqueo Tziboy Choc",
    "Magdalena Lucas Paiz",
    "María de los Ángeles Véliz Garzona",
    "María de los Santos Saraos",
    "María Mancilla",
    "Mario Rolando Semeya Otzin",
    "Milly Daniela Domínguez Coro",
    "Mynor Oswaldo Rivera Monroy",
    "Natalia Jocelyn Del Barco Pérez",
    "Noemi Vásquez",
    "Norma Huertas",
    "Oscar David Moreno Herrera",
    "Oscar Elizardo Rivera Orozco",
    "Robin Poitan",
    "Ronald Fernando Hernández",
    "Sandra Nohemi De Paz",
    "Sandy Alvarez",
    "Sandy Quetzaly Velázquez Castillo",
    "Sara Izabel Santizo Coronado",
    "Vahuer Daniel Melgar García",
    "Yobany Pérez Bautista",
    "Youshua Manolo Zamora Hernández",
  ],
};

// [nombre del campo, etiqueta, obligatorio]
const DOCUMENTOS = [
  ["dpi_frente", "DPI, frente", true],
  ["dpi_reverso", "DPI, reverso", true],
  ["comp_domicilio", "Comprobante de domicilio", true],
  ["cons_historial", "Consulta de historial", true],
  ["hist_crediticio", "Historial crediticio", true],
  ["rtu_prospecto", "RTU", false],
  ["permiso", "Permiso", false],
  ["visita_dom", "Visita domiciliar", false],
  ["doc_extra", "Documento extra", false],
];

const MUNICIPIOS = {
  "Alta Verapaz":
    "Chahal|Chisec|Cobán|Fray Bartolomé de las Casas|Lanquín|Panzós|Raxruhá|San Cristóbal Verapaz|San Juan Chamelco|San Miguel Tucurú|San Pedro Carchá|Santa Catarina La Tinta|Santa Cruz Verapaz|Santa María Cahabón|Senahú|Tactic|Tamahú",
  "Baja Verapaz": "Cubulco|Granados|Purulhá|Rabinal|Salamá|San Jerónimo|San Miguel Chicaj|Santa Cruz El Chol",
  Chimaltenango:
    "Acatenango|Chimaltenango|El Tejar|Parramos|Patzicía|Patzún|San Andrés Itzapa|San José Poaquil|San Juan Comalapa|San Martín Jilotepeque|San Miguel Pochuta|San Pedro Yepocapa|Santa Apolonia|Santa Cruz Balanyá|Tecpán Guatemala|Zaragoza",
  Chiquimula: "Camotán|Chiquimula|Concepción Las Minas|Esquipulas|Ipala|Jocotán|Olopa|Quezaltepeque|San Jacinto|San José La Arada|San Juan Ermita",
  "El Progreso": "El Jícaro|Guastatoya|Morazán|San Agustín Acasaguastlán|San Antonio La Paz|San Cristóbal Acasaguastlán|Sanarate|Sansare",
  Escuintla: "Escuintla|Guanagazapa|Iztapa|La Democracia|La Gomera|Masagua|Nueva Concepción|Palín|Puerto San José|San Vicente Pacaya|Santa Lucía Cotzumalguapa|Sipacate|Siquinalá|Tiquisate",
  Guatemala:
    "Amatitlán|Chinautla|Chuarrancho|Fraijanes|Guatemala|Mixco|Palencia|San José del Golfo|San José Pinula|San Juan Sacatepéquez|San Miguel Petapa|San Pedro Ayampuc|San Pedro Sacatepéquez|San Raymundo|Santa Catarina Pinula|Villa Canales|Villa Nueva",
  Huehuetenango:
    "Aguacatán|Chiantla|Colotenango|Concepción Huista|Cuilco|Huehuetenango|Jacaltenango|La Democracia|La Libertad|Malacatancito|Nentón|Petatán|San Antonio Huista|San Gaspar Ixchil|San Ildefonso Ixtahuacán|San Juan Atitán|San Juan Ixcoy|San Mateo Ixtatán|San Miguel Acatán|San Pedro Necta|San Pedro Soloma|San Rafael La Independencia|San Rafael Petzal|San Sebastián Coatán|San Sebastián Huehuetenango|Santa Ana Huista|Santa Bárbara|Santa Cruz Barillas|Santa Eulalia|Santiago Chimaltenango|Tectitán|Todos Santos Cuchumatán|Unión Cantinil",
  Izabal: "El Estor|Livingston|Los Amates|Morales|Puerto Barrios",
  Jalapa: "Jalapa|Mataquescuintla|Monjas|San Carlos Alzatate|San Luis Jilotepeque|San Manuel Chaparrón|San Pedro Pinula",
  Jutiapa: "Agua Blanca|Asunción Mita|Atescatempa|Comapa|Conguaco|El Adelanto|El Progreso|Jalpatagua|Jerez|Jutiapa|Moyuta|Pasaco|Quesada|San José Acatempa|Santa Catarina Mita|Yupiltepeque|Zapotitlán",
  Petén: "Dolores|El Chal|Flores|La Libertad|Las Cruces|Melchor de Mencos|Poptún|San Andrés|San Benito|San Francisco|San José|San Luis|Santa Ana|Sayaxché",
  Quetzaltenango:
    "Almolonga|Cabricán|Cajolá|Cantel|Coatepeque|Colomba|Concepción Chiquirichapa|El Palmar|Flores Costa Cuca|Génova|Huitán|La Esperanza|Olintepeque|Palestina de los Altos|Quetzaltenango|Salcajá|San Carlos Sija|San Francisco La Unión|San Juan Ostuncalco|San Martín Sacatepéquez|San Mateo|San Miguel Sigüilá|Sibilia|Zunil",
  Quiché:
    "Canillá|Chajul|Chicamán|Chiché|Chichicastenango|Chinique|Cunén|Ixcán|Joyabaj|Nebaj|Pachalum|Patzité|Sacapulas|San Andrés Sajcabajá|San Antonio Ilotenango|San Bartolomé Jocotenango|San Juan Cotzal|San Pedro Jocopilas|Santa Cruz del Quiché|Uspantán|Zacualpa",
  Retalhuleu: "Champerico|El Asintal|Nuevo San Carlos|Retalhuleu|San Andrés Villa Seca|San Felipe|San Martín Zapotitlán|San Sebastián|Santa Cruz Muluá",
  Sacatepéquez:
    "Antigua Guatemala|Ciudad Vieja|Jocotenango|Magdalena Milpas Altas|Pastores|San Antonio Aguas Calientes|San Bartolomé Milpas Altas|San Juan Alotenango|San Lucas Sacatepéquez|San Miguel Dueñas|Santa Catarina Barahona|Santa Lucía Milpas Altas|Santa María de Jesús|Santiago Sacatepéquez|Santo Domingo Xenacoj|Sumpango",
  "San Marcos":
    "Ayutla|Catarina|Comitancillo|Concepción Tutuapa|El Quetzal|El Tumbador|Esquipulas Palo Gordo|Ixchiguán|La Blanca|La Reforma|Malacatán|Nuevo Progreso|Ocós|Pajapita|Río Blanco|San Antonio Sacatepéquez|San Cristóbal Cucho|San José El Rodeo|San José Ojetenam|San Lorenzo|San Marcos|San Miguel Ixtahuacán|San Pablo|San Pedro Sacatepéquez|San Rafael Pie de la Cuesta|Sibinal|Sipacapa|Tacaná|Tajumulco|Tejutla",
  "Santa Rosa":
    "Barberena|Casillas|Chiquimulilla|Cuilapa|Guazacapán|Nueva Santa Rosa|Oratorio|Pueblo Nuevo Viñas|San Juan Tecuaco|San Rafael Las Flores|Santa Cruz Naranjo|Santa María Ixhuatán|Santa Rosa de Lima|Taxisco",
  Sololá:
    "Concepción|Nahualá|Panajachel|San Andrés Semetabaj|San Antonio Palopó|San José Chacayá|San Juan La Laguna|San Lucas Tolimán|San Marcos La Laguna|San Pablo La Laguna|San Pedro La Laguna|Santa Catarina Ixtahuacán|Santa Catarina Palopó|Santa Clara La Laguna|Santa Cruz La Laguna|Santa Lucía Utatlán|Santa María Visitación|Santiago Atitlán|Sololá",
  Suchitepéquez:
    "Chicacao|Cuyotenango|Mazatenango|Patulul|Pueblo Nuevo|Río Bravo|Samayac|San Antonio Suchitepéquez|San Bernardino|San Francisco Zapotitlán|San Gabriel|San José El Ídolo|San José La Máquina|San Juan Bautista|San Lorenzo|San Miguel Panán|San Pablo Jocopilas|Santa Bárbara|Santo Domingo Suchitepéquez|Santo Tomás La Unión|Zunilito",
  Totonicapán: "Momostenango|San Andrés Xecul|San Bartolo Aguas Calientes|San Cristóbal Totonicapán|San Francisco El Alto|Santa Lucía La Reforma|Santa María Chiquimula|Totonicapán",
  Zacapa: "Cabañas|Estanzuela|Gualán|Huité|La Unión|Río Hondo|San Diego|San Jorge|Teculután|Usumatlán|Zacapa",
};

/* ---------- FUNCIONAMIENTO ---------- */

const $ = (id) => document.getElementById(id);
const form = $("formulario");

function llenar(select, opciones, vacio = "Selecciona…") {
  select.replaceChildren(new Option(vacio, ""));
  if (Array.isArray(opciones)) {
    opciones.forEach((o) => select.add(new Option(o, o)));
  } else {
    for (const [grupo, lista] of Object.entries(opciones)) {
      const g = document.createElement("optgroup");
      g.label = grupo;
      lista.forEach((o) => g.append(new Option(o, o)));
      select.append(g);
    }
  }
}

// Sucursales, distribuidores, productos y unidades vienen de la base de datos.
// Cada opción envía el id del registro, no el nombre.
const CATALOGOS = { sucursal: "sucursales", distribuidor: "distribuidores", producto: "productos", unidad: "unidades" };

async function cargarCatalogos() {
  const campos = Object.keys(CATALOGOS);
  campos.forEach((campo) => llenar($(campo), [], "Cargando…"));
  try {
    const r = await fetch(URL_CATALOGOS);
    if (!r.ok) throw new Error(r.status);
    const datos = await r.json();
    campos.forEach((campo) => {
      llenar($(campo), []);
      datos[CATALOGOS[campo]].forEach((o) => $(campo).add(new Option(o.nombre, o.id)));
    });
  } catch {
    campos.forEach((campo) => llenar($(campo), [], "No disponible"));
    avisar("danger", "No se pudieron cargar las listas de sucursal, distribuidor, producto y unidad. Recarga la página.");
  }
}

llenar($("vendedor"), VENDEDORES);
llenar($("departamento"), Object.keys(MUNICIPIOS));

$("documentos").innerHTML = DOCUMENTOS.map(
  ([campo, etiqueta, obligatorio]) => `
  <div class="col"><div class="doc">
    <input type="file" id="${campo}" name="${campo}" accept="image/*,.pdf" aria-labelledby="n-${campo} e-${campo}" ${obligatorio ? "required" : ""}>
    <div class="doc-caja">
      <span class="doc-nombre" id="n-${campo}">${etiqueta}${obligatorio ? "" : ' <span class="opcional">(opcional)</span>'}</span>
      <span class="doc-estado" id="e-${campo}">Elegir archivo</span>
    </div>
  </div></div>`,
).join("");

function actualizarDocumento(input) {
  const archivo = input.files[0];
  input.parentElement.classList.toggle("listo", !!archivo);
  $("e-" + input.id).textContent = archivo ? archivo.name : "Elegir archivo";
}
$("documentos").addEventListener("change", (e) => actualizarDocumento(e.target));

function actualizarMunicipios() {
  const depto = $("departamento").value;
  llenar($("municipio"), depto ? MUNICIPIOS[depto].split("|") : [], depto ? "Selecciona…" : "Elige departamento");
  $("municipio").disabled = !depto;
  unirUbicacion();
}
function unirUbicacion() {
  const m = $("municipio").value;
  $("depto_municipio").value = m ? `${m}, ${$("departamento").value}` : "";
}
$("departamento").addEventListener("change", actualizarMunicipios);
$("municipio").addEventListener("change", unirUbicacion);

const quetzales = (n) => "Q" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function actualizarMontos() {
  const valor = parseFloat($("valor").value),
    enganche = parseFloat($("enganche").value);
  const excede = enganche > valor;
  $("enganche").setCustomValidity(excede ? "El enganche supera el valor." : "");
  $("resumen").textContent = valor > 0 && enganche >= 0 && !excede ? `${((enganche / valor) * 100).toFixed(1)} % del valor. Saldo: ${quetzales(valor - enganche)}` : "";
}
$("valor").addEventListener("input", actualizarMontos);
$("enganche").addEventListener("input", actualizarMontos);

function ponerFecha() {
  const d = new Date();
  $("fecha_hora").value = new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

function avisar(tipo, texto) {
  $("aviso").className = `alert mb-0 alert-${tipo}`;
  $("aviso").textContent = texto;
}

form.addEventListener("reset", () =>
  setTimeout(() => {
    form.classList.remove("was-validated");
    $("aviso").classList.add("d-none");
    form.querySelectorAll("input[type=file]").forEach(actualizarDocumento);
    actualizarMunicipios();
    actualizarMontos();
    ponerFecha();
  }),
);

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  form.querySelectorAll("input:not([type=file]):not([type=hidden]), textarea").forEach((i) => (i.value = i.value.trim()));
  form.classList.add("was-validated");

  if (!form.checkValidity()) {
    const faltan = form.querySelectorAll("input:invalid, select:invalid").length;
    avisar("danger", faltan === 1 ? "Falta corregir 1 campo marcado en rojo." : `Faltan por corregir ${faltan} campos marcados en rojo.`);
    form.querySelector("input:invalid, select:invalid").focus();
    return;
  }
  if (!URL_ENVIO) {
    avisar("warning", "Los datos son válidos, pero no se guardaron: falta indicar la dirección de envío en URL_ENVIO.");
    return;
  }

  const boton = $("guardar");
  boton.disabled = true;
  boton.textContent = "Guardando…";
  try {
    const r = await fetch(URL_ENVIO, { method: "POST", body: new FormData(form) });
    if (!r.ok) throw new Error(r.status);
    form.reset();
    setTimeout(() => avisar("success", "Prospecto guardado."), 20);
  } catch {
    avisar("danger", "No se pudo guardar el prospecto. Revisa la conexión e inténtalo de nuevo; tus datos siguen aquí.");
  } finally {
    boton.disabled = false;
    boton.textContent = "Guardar prospecto";
  }
});

actualizarMunicipios();
ponerFecha();
cargarCatalogos();
