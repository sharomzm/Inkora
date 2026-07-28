// ==========================
// CALIFICACIÓN CON ESTRELLAS
// ==========================

let calificacion = 0;

const estrellas = document.querySelectorAll(".star");

estrellas.forEach((star) => {

    star.addEventListener("click", () => {

        calificacion = Number(star.dataset.value);

        estrellas.forEach((s) => {
            s.classList.remove("active");
        });

        for (let i = 0; i < calificacion; i++) {
            estrellas[i].classList.add("active");
        }

    });

});

function guardarLibro(){

    const titulo = document.getElementById("titulo").value;
    const autor = document.getElementById("autor").value;
    const genero = document.getElementById("genero").value;
    const pdf = document.getElementById("pdf").files[0];
    const descripcion = document.getElementById("resena").value;

}