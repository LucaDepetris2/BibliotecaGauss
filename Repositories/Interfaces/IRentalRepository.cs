using Biblioteca.Models;

namespace Biblioteca.API.Repositories.Interfaces
{
    public interface IRentalRepository
    {
        Task<IEnumerable<Rental>> GetAllAsync();
        Task<Rental?> GetByIdAsync(int id);
        Task AddAsync(Rental rental);
        Task DeleteAsync(int id);
    }
}
