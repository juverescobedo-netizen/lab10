async function mostrarPosts() {
    const lista = document.querySelector("#posts");

    try {
        const res = await fetch(
            "https://jsonplaceholder.typicode.com/posts?userId=1"
        );

        if (!res.ok) {
            throw new Error("No se encontró la información");
        }

        const publicaciones = await res.json();

        lista.innerHTML = publicaciones
            .map(publicacion => `<li>${publicacion.title}</li>`)
            .join("");

    } catch (error) {
        lista.innerHTML =
            "<li>No se pudo cargar la información</li>";
    }
}

mostrarPosts();

console.log("Tarea Lab 10 lista");