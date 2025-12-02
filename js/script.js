function buscar(event) {
    event.preventDefault();

    const query = document.getElementById("searchInput").value.trim();

    if (query !== "") {
        window.location.href = `resultados.html?q=${encodeURIComponent(query)}`;
    }
}
