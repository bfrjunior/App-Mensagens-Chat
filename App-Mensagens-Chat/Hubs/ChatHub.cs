using Microsoft.AspNetCore.SignalR;

namespace App_Mensagens_Chat.Hubs;

public class ChatHub : Hub
{
    private static readonly Dictionary<string, Dictionary<string, string>> Salas = new();

    public async Task EntrarSala(string sala,string usuario)
    {
        if(!Salas.ContainsKey(sala))
        {
            Salas[sala] = new Dictionary<string, string>();
        }
        Salas[sala][Context.ConnectionId] = usuario;
        await Groups.AddToGroupAsync(Context.ConnectionId, sala);
        await Clients.OthersInGroup(sala).SendAsync("MensagemSistema", $"{usuario} entrou na sala.");
        await Clients.Caller.SendAsync("AtualizarUsuarios", Salas[sala].Values.ToList());
        await Clients.OthersInGroup(sala).SendAsync("AtualizarUsuarios", Salas[sala].Values.ToList());
    }

    public async Task SairSala(string sala, string usuario)
    {
        if (Salas.ContainsKey(sala) && Salas[sala].ContainsKey(Context.ConnectionId))
        {
            Salas[sala].Remove(Context.ConnectionId);
            await Groups.RemoveFromGroupAsync(Context.ConnectionId, sala);
            await Clients.OthersInGroup(sala).SendAsync("MensagemSistema", $"{usuario} saiu da sala.");
            await Clients.OthersInGroup(sala).SendAsync("AtualizarUsuarios", Salas[sala].Values.ToList());
        }
    }

    public async Task EnviarMensagem(string sala, string usuario, string mensagem)
    {
        await Clients.Group(sala).SendAsync("ReceberMensagem", usuario, mensagem);
    }

}
