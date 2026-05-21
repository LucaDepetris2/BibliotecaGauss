using Biblioteca.API.Repositories.Interfaces;
using Biblioteca.Data;
using Biblioteca.Models;
using Microsoft.EntityFrameworkCore;

namespace Biblioteca.API.Repositories
{
    public class UserRepository : IUserRepository
    {
        private readonly AppDbContext _context;
        public UserRepository(AppDbContext context)
        {
            _context = context;
        }
        public async Task AddAsync(User user)
        {
            await _context.Users.AddAsync(user);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var userById = await _context.Users.FirstOrDefaultAsync(u => u.Id == id);
            if (userById != null)
            {
                _context.Users.Remove(userById);
                await _context.SaveChangesAsync();
            }
            else
            {
                return;
            }
        }

        public async Task<IEnumerable<User>> GetAllAsync()
        {
            var userList = await _context.Users.OrderBy(b => b.Id).ToListAsync();
            return userList;
        }

        public async Task UpdateAsync(User user)
        {
            _context.Users.Update(user);
            await _context.SaveChangesAsync();

        }

        public async Task<User?> GetByIdAsync(int id)
        {
            var userById = await _context.Users.FirstOrDefaultAsync(u => u.Id == id);
            return userById;
        }
    }
}
