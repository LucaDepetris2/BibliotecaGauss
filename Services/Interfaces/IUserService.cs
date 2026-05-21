using Biblioteca.Models;

namespace Biblioteca.API.Services.Interfaces
{
    public interface IUserService
    {
        Task<IEnumerable<User>> GetAllAsync();

        Task<User?> GetByIdAsync(int id);
        Task AddAsync(User User);
        Task UpdateAsync(User User);
        Task DeleteAsync(int id);   
    }
}