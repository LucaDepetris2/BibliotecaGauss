using Biblioteca.API.Repositories.Interfaces;
using Biblioteca.Data;
using Biblioteca.Models;
using Microsoft.EntityFrameworkCore;

namespace Biblioteca.API.Repositories
{
    public class BookRepository : IBookRepository
    {
        private readonly AppDbContext _context;
        public BookRepository(AppDbContext context)
        {
            _context = context;
        }
        public async Task AddAsync(Book book)
        {
            await _context.Books.AddAsync(book);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var bookById = await _context.Books.FirstOrDefaultAsync(b => b.Id == id);
            if (bookById != null)
            {
                _context.Books.Remove(bookById);
                await _context.SaveChangesAsync();
            }
            else
            {
                return;
            }
            
        }

        public async Task<IEnumerable<Book>> GetAllAsync()
        {
            var booksList = await _context.Books.OrderBy(b => b.Id).ToListAsync();
            return booksList    ;
        }

        public async Task<Book?> GetByIdAsync(int id)
        {
            var bookById = await _context.Books.FirstOrDefaultAsync(b => b.Id == id);
            return bookById;
        }

        public async Task UpdateAsync(Book book)
        {
            _context.Books.Update(book);
            await _context.SaveChangesAsync();

        }
    }
}
