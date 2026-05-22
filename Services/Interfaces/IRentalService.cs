using Biblioteca.Models;

namespace Biblioteca.API.Services.Interfaces
{
    public interface IRentalService
    {
        Task<IEnumerable<Rental>> GetAllAsync();
        Task<Rental?> GetByIdAsync(int id);
        Task AddAsync(Rental rental);
        Task DeleteAsync(int id);
    }
}
