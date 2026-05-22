using Biblioteca.API.Services.Interfaces;
using Biblioteca.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Biblioteca.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class UserController : ControllerBase
    {
        private readonly IUserService _userService;
        public UserController(IUserService userService)
        {
            _userService = userService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var users = await _userService.GetAllAsync();
            var usersDto = users.Select(u => new DTOs.Output.UserDtoOutput
            {
                Id = u.Id,
                Name = u.Name
            });
            return Ok(usersDto);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var user = await _userService.GetByIdAsync(id);
            if (user != null)
            {
                var userDto = new DTOs.Output.UserDtoOutput
                {
                    Id = user.Id,
                    Name = user.Name
                };
                return Ok(userDto);
            }
            return NotFound();
        }

        [HttpPost]
        [AllowAnonymous]
        public async Task<IActionResult> AddUser([FromBody] DTOs.Input.UserDtoInput dto)
        {
            var user = new User
            {
                Name = dto.Name,
                Password = dto.Password
            };
            await _userService.AddAsync(user);
            return Ok();
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateUser(int id, [FromBody] DTOs.Input.UserDtoInput dto)
        {
            var user = new User
            {
                Id = id,
                Name = dto.Name,
                Password = dto.Password
            };
            await _userService.UpdateAsync(user);
            return Ok();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUser(int id)
        {
            var user = await _userService.GetByIdAsync(id);
            if (user != null)
            {
                await _userService.DeleteAsync(id);
                return Ok();
            }
            return NotFound();
        }
    }
}
