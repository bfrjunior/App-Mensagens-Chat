$(function ()
{
    const usuario = sessionStorage.getItem("usuario");
    const nomeSala = sessionStorage.getItem("nomeSala");

    if (!usuario || !nomeSala) {
        window.location.href = "/Home/Login";
    }

    document.getElementById("nomeSala").textContent = nomeSala;
    document.getElementById("usuario").textContent = `Usuário: ${usuario}`;

    var connection = new signalR.HubConnectionBuilder().withUrl("/chat").build();

    connection.on("MensagemSistema", function (mensagem) {
        const areaMensagens = document.getElementById("areaMensagens");
        const msgSistema = document.createElement("div");
        msgSistema.classList.add("mensagem-sistema");
        msgSistema.textContent = `[Sistema]: ${mensagem}`;
        areaMensagens.appendChild(msgSistema);
        areaMensagens.scrollTop = areaMensagens.scrollHeight;
    });

    connection.on("ReceberMensagem", function (user, mensagem) {
        const areaMensagens = document.getElementById("areaMensagens");
        const msgDiv = document.createElement("div");
        msgDiv.classList.add("mensagem");
        msgDiv.classList.add(user === usuario ? "eu" : "outro");
        msgDiv.innerHTML = `<strong>${user}:</strong> ${mensagem}`;
        areaMensagens.appendChild(msgDiv);
        areaMensagens.scrollTop = areaMensagens.scrollHeight;
    });

    connection.on("AtualizarUsuarios", function (usuarios) {
        const listaUsuarios = document.getElementById("usuariosOnline");
        listaUsuarios.innerHTML = "";
        usuarios.forEach(function (user) {
            const li = document.createElement("li");
            li.textContent = user;
            listaUsuarios.appendChild(li);
        });
    });

    connection.start().then(function () {
        connection.invoke("EntrarSala", nomeSala, usuario).catch(function (err) {
            return console.error(err.toString());
        });
    }).catch(function (err) {
        return console.error(err.toString());
    });

    document.getElementById("enviar").onclick = function () {
        const mensagem = document.getElementById("mensagem").value;
        if (mensagem.trim()) {
            connection.invoke("EnviarMensagem", nomeSala, usuario, mensagem).catch(function (err) {
                console.error(err.toString());
            });
            document.getElementById("mensagem").value = "";
        }
    };

    document.getElementById("mensagem").addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            document.getElementById("enviar").click();
        }
    });

    document.getElementById("sair").onclick = function () {
        connection.invoke("SairSala", nomeSala, usuario).then(function () {
            sessionStorage.clear();
            window.location.href = "/Home/Login";
        }).catch(function (err) {
            console.error(err.toString());
        });
    };

    const emojiBtn = document.getElementById("emoji-btn");
    const emojiPicker = document.getElementById("emoji-picker");
    const mensagemInput = document.getElementById("mensagem");

    emojiBtn.onclick = function () {
        if (!emojiPicker.firstChild) {
            const picker = document.createElement("emoji-picker");
            emojiPicker.appendChild(picker);
            picker.addEventListener("emoji-click", function (event) {
                mensagemInput.value += event.detail.unicode;
                emojiPicker.classList.remove("show");
            });
        }
        emojiPicker.classList.toggle("show");
    };

})