using Microsoft.EntityFrameworkCore;

namespace App_Mensagens_Chat.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public AppDbContext(DbContextOptions options) : base(options)
    {

    }
}
