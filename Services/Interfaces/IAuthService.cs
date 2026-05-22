namespace Biblioteca.API.Services.Interfaces
{
    public interface IAuthService
    {
        Task<string?> LoginAsync(string name, string password);
    }
}
