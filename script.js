document.addEventListener("DOMContentLoaded", function() {
    const botaoCurtir = document.getElementById("btn-curtir");
    const contadorVisor = document.getElementById("contador");
    let cliques = 0;

    botaoCurtir.addEventListener("click", function() {
        cliques++;
        contadorVisor.textContent = cliques;
    });
});
