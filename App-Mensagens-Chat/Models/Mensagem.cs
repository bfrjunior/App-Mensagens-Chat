namespace App_Mensagens_Chat.Models;

public class Mensagem
{
    public int Id { get; set; }
    public string Usuario { get; set; }
    public string Conteudo { get; set; }
    public string sala { get; set; }
    public DateTime DataEnvio { get; set; }
}
