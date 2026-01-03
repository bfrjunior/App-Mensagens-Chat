document.getElementById("entrarNaSala").onclick = function () {

    const usuario = document.getElementById("usuario").value;
    const nomeSala = document.getElementById("nomeSala").value;

    sessionStorage.setItem("usuario", usuario);
    sessionStorage.setItem("nomeSala", nomeSala);
    window.location.href = "/Home/index";
}