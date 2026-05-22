using Biblioteca.API.Repositories.Interfaces;
using Biblioteca.API.Services.Interfaces;
using Biblioteca.Models;

namespace Biblioteca.API.Services
{
    public class RentalService : IRentalService
    {
        private readonly IRentalRepository _rentalRepository;
        private readonly IBookRepository _bookRepository;
        private readonly IUserRepository _userRepository;

        public RentalService(IRentalRepository rentalRepository, IBookRepository bookRepository, IUserRepository userRepository)
        {
            _rentalRepository = rentalRepository;
            _bookRepository = bookRepository;
            _userRepository = userRepository;
        }

        public async Task<IEnumerable<Rental>> GetAllAsync()
        {
            return await _rentalRepository.GetAllAsync();
        }

        public async Task<Rental?> GetByIdAsync(int id)
        {
            return await _rentalRepository.GetByIdAsync(id);
        }

        public async Task AddAsync(Rental rental)
        {
            var user = await _userRepository.GetByIdAsync(rental.UserId)
                ?? throw new InvalidOperationException("Usuario no encontrado");

            var book = await _bookRepository.GetByIdAsync(rental.BookId)
                ?? throw new InvalidOperationException("Libro no encontrado");

            if (book.Status != "Available")
                throw new InvalidOperationException("El libro no está disponible para rentar");

            await _rentalRepository.AddAsync(rental);

            book.Status = "Rented";
            await _bookRepository.UpdateAsync(book);
        }

        public async Task DeleteAsync(int id)
        {
            var rental = await _rentalRepository.GetByIdAsync(id)
                ?? throw new InvalidOperationException("Alquiler no encontrado");

            var bookId = rental.BookId;
            await _rentalRepository.DeleteAsync(id);

            var book = await _bookRepository.GetByIdAsync(bookId);
            if (book != null)
            {
                book.Status = "Available";
                await _bookRepository.UpdateAsync(book);
            }
        }
    }
}
