using Biblioteca.API.Repositories;
using Biblioteca.API.Repositories.Interfaces;
using Biblioteca.API.Services.Interfaces;
using Biblioteca.Models;

namespace Biblioteca.API.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;
        public UserService(IUserRepository userRepository)
        {
            _userRepository = userRepository;
        }

        public async Task AddAsync(User User)
        {
            await _userRepository.AddAsync(User);
        }

        public async Task DeleteAsync(int id)
        {
            await _userRepository.DeleteAsync(id);
        }

        public async Task<IEnumerable<User>> GetAllAsync()
        {
            return await _userRepository.GetAllAsync();
        }

        public Task<User?> GetByIdAsync(int id)
        {
            return _userRepository.GetByIdAsync(id);
        }

        public async Task UpdateAsync(User User)
        {
            await _userRepository.UpdateAsync(User);
        }
    }
}