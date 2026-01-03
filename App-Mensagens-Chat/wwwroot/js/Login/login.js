document.getElementById("entrarNaSala").onclick = function () {

    const usuario = document.getElementById("usuario").value.trim();
    const nomeSala = document.getElementById("nomeSala").value;
    const alertErro = document.getElementById("alertErro");

    alertErro.classList.add("d-none");

    if (!usuario) {
        alertErro.textContent = "Por favor, digite seu nome de usuário!";
        alertErro.classList.remove("d-none");
        document.getElementById("usuario").focus();
        return;
    }

    if (!nomeSala) {
        alertErro.textContent = "Por favor, selecione uma sala!";
        alertErro.classList.remove("d-none");
        document.getElementById("nomeSala").focus();
        return;
    }

    sessionStorage.setItem("usuario", usuario);
    sessionStorage.setItem("nomeSala", nomeSala);
    window.location.href = "/Home/index";
}