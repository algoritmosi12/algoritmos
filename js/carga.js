import consignasIniciales from "./consignas.js";

const CLAVE_STORAGE = "consignas_borrador";

const form = document.getElementById("form-carga");
const inputCategoria = document.getElementById("categoria");
const inputConsigna = document.getElementById("consigna");
const inputSolucion = document.getElementById("solucion");
const contador = document.getElementById("contador");
const estado = document.getElementById("estado");
const previewWrapper = document.getElementById("preview-wrapper");
const previewCodigo = document.getElementById("preview-codigo");
const btnGuardarArchivo = document.getElementById("btn-guardar-archivo");
const btnResetBorrador = document.getElementById("btn-reset-borrador");

function normalizarLista(lista) {
  return lista.map(({ categoria = "", consigna = "", solucion = "" }) => ({
    categoria,
    consigna,
    solucion
  }));
}

function cargarDesdeStorage() {
  const guardado = localStorage.getItem(CLAVE_STORAGE);
  if (!guardado) {
    return normalizarLista(consignasIniciales);
  }

  try {
    const parsed = JSON.parse(guardado);
    return Array.isArray(parsed) ? normalizarLista(parsed) : normalizarLista(consignasIniciales);
  } catch {
    return normalizarLista(consignasIniciales);
  }
}

function guardarEnStorage(lista) {
  localStorage.setItem(CLAVE_STORAGE, JSON.stringify(lista));
}

function escaparTemplateLiteral(texto = "") {
  return texto
    .replace(/\\/g, "\\\\")
    .replace(/`/g, "\\`")
    .replace(/\$\{/g, "\\${");
}

function generarContenidoJS(lista) {
  const bloques = lista.map(
    ({ categoria, consigna, solucion }) => `  {
    categoria: ${JSON.stringify(categoria)},
    consigna: \`${escaparTemplateLiteral(consigna)}\`,
    solucion: \`${escaparTemplateLiteral(solucion)}\`
  }`
  );

  return `export default [
${bloques.join(",\n")}
];
`;
}

function actualizarContador() {
  const total = listaEnMemoria.length;
  contador.textContent = total === 1 ? "1 ejercicio" : `${total} ejercicios`;
}

function mostrarVistaPrevia(solucion) {
  if (!solucion.trim()) {
    previewWrapper.hidden = true;
    return;
  }

  previewWrapper.hidden = false;
  previewCodigo.removeAttribute("data-highlighted");
  previewCodigo.className = "language-javascript p-3 d-block";
  previewCodigo.textContent = solucion;
  hljs.highlightElement(previewCodigo);
}

let listaEnMemoria = cargarDesdeStorage();
let fileHandleGuardado = null;

actualizarContador();

inputSolucion.addEventListener("input", () => {
  mostrarVistaPrevia(inputSolucion.value);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const categoria = inputCategoria.value.trim();
  const consigna = inputConsigna.value.trim();
  const solucion = inputSolucion.value;

  if (!categoria || !consigna) return;

  listaEnMemoria.push({ categoria, consigna, solucion });
  guardarEnStorage(listaEnMemoria);
  actualizarContador();

  estado.textContent = `Ejercicio #${listaEnMemoria.length} guardado en localStorage.`;
  form.reset();
  previewWrapper.hidden = true;
});

btnGuardarArchivo.addEventListener("click", async () => {
  const contenido = generarContenidoJS(listaEnMemoria);

  if ("showSaveFilePicker" in window) {
    try {
      if (!fileHandleGuardado) {
        fileHandleGuardado = await window.showSaveFilePicker({
          suggestedName: "consignas.js",
          types: [
            {
              description: "Archivo JavaScript",
              accept: { "text/javascript": [".js"] }
            }
          ]
        });
      }

      const writable = await fileHandleGuardado.createWritable();
      await writable.write(contenido);
      await writable.close();

      localStorage.removeItem(CLAVE_STORAGE);
      estado.textContent = "Archivo consignas.js actualizado en disco y borrador limpiado.";
      return;
    } catch (err) {
      if (err.name === "AbortError") return;
    }
  }

  const blob = new Blob([contenido], { type: "text/javascript;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = "consignas.js";
  enlace.click();
  URL.revokeObjectURL(url);

  localStorage.removeItem(CLAVE_STORAGE);
  estado.textContent = "Archivo consignas.js descargado (reemplazalo en la carpeta js/).";
});

btnResetBorrador.addEventListener("click", () => {
  localStorage.removeItem(CLAVE_STORAGE);
  listaEnMemoria = normalizarLista(consignasIniciales);
  actualizarContador();
  estado.textContent = "Borrador descartado; se recargaron los datos de consignas.js.";
});
