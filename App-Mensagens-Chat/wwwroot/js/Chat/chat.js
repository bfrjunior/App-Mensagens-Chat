$(function ()
{
    conts usuario = sessionStorage.getItem("usuario");
    conts nomeSala = sessionStorage.getItem("nomeSala");

    if (!usuario || !nomeSala) {

        window.location.href = "/Home/Login";
    }

    var connection = new signalR.HubConnectionBuilder().withUrl("/chat").build();

    connection.on("MensagemSistema", function (mensagem) {

        const areaMensagens = document.getElementById("areaMensagens");

        const msgSistema = document.createElement("div");
        msgSistema.classList.add("mensagem-sistema");
        msgSistema.textContent = [`Sistema]: ${mensagem}`];
        areaMensagens.appendChild(msgSistema);
        areaMensagens.scrollTop = areaMensagens.scrollHeight;
    })

    connection.start().then(function () {


        connection.invoke("EntrarSala", nomeSala, usuario).catch(function (err) {
            return console.error(err.toString());
        })


    }).catch(function (err) {
        return console.error(err.toString());
    })

})