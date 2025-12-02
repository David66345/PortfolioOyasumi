// --- Páginas donde buscar ---
const paginas = [
    "index.html",
    "contacto.html",
    "autobiografia.html",
    "empresa.html",
    "ilustraciones.html",
    "escritos.html",
    "procesos.html"
];

// Obtener término buscado
const params = new URLSearchParams(window.location.search);
const query = params.get("q");
document.getElementById("resultados").innerHTML = `<p>Buscando: <strong>${query}</strong></p>`;

// Función para mostrar resultados
function mostrarResultado(pagina, coincidencia) {
    document.getElementById("resultados").innerHTML += `
        <div class="result-box">
            <h4>${pagina}</h4>
            <p>${coincidencia}</p>
            <a href="${pagina}" class="btn btn-dark btn-sm mt-2">Abrir página</a>
        </div>
    `;
}

// Buscar dentro de las páginas
paginas.forEach(pagina => {
    fetch(pagina)
        .then(response => response.text())
        .then(texto => {
            const contenido = texto.replace(/<[^>]+>/g, " "); // quitar etiquetas HTML
            const index = contenido.toLowerCase().indexOf(query.toLowerCase());

            if (index !== -1) {
                // Mostrar un fragmento del texto donde se encontró
                const inicio = Math.max(0, index - 60);
                const fin = Math.min(contenido.length, index + 60);
                const fragmento = contenido.substring(inicio, fin);

                mostrarResultado(pagina, fragmento + "...");
            }
        });
});