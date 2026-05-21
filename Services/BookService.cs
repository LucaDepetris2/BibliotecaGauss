using Biblioteca.API.Repositories;
using Biblioteca.API.Repositories.Interfaces;
using Biblioteca.API.Services.Interfaces;
using Biblioteca.Models;

namespace Biblioteca.API.Services
{
    public class BookService : IBookService
    {
        private readonly IBookRepository _bookRepository;
        public BookService(IBookRepository bookRepository)
        {
            _bookRepository = bookRepository;
        }

        public async Task AddAsync(Book book)
        {
            await _bookRepository.AddAsync(book);
        }

        public async Task DeleteAsync(int id)
        {
            await _bookRepository.DeleteAsync(id);
        }

        public async Task<IEnumerable<Book>> GetAllAsync()
        {
            return await _bookRepository.GetAllAsync();
        }

        public Task<Book?> GetByIdAsync(int id)
        {
            return _bookRepository.GetByIdAsync(id);
        }

        public async Task UpdateAsync(Book book)
        {
            await _bookRepository.UpdateAsync(book);
        }
    }
}
