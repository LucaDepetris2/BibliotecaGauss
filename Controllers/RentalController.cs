using Biblioteca.API.Services.Interfaces;
using Biblioteca.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Biblioteca.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class RentalController : ControllerBase
    {
        private readonly IRentalService _rentalService;
        public RentalController(IRentalService rentalService)
        {
            _rentalService = rentalService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var rentals = await _rentalService.GetAllAsync();
            var rentalsDto = rentals.Select(r => new DTOs.Output.RentalDtoOutput
            {
                Id = r.Id,
                UserId = r.UserId,
                UserName = r.User.Name,
                BookId = r.BookId,
                BookName = r.Book.Name
            });
            return Ok(rentalsDto);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var rental = await _rentalService.GetByIdAsync(id);
            if (rental != null)
            {
                var rentalDto = new DTOs.Output.RentalDtoOutput
                {
                    Id = rental.Id,
                    UserId = rental.UserId,
                    UserName = rental.User.Name,
                    BookId = rental.BookId,
                    BookName = rental.Book.Name
                };
                return Ok(rentalDto);
            }
            return NotFound();
        }

        [HttpPost]
        public async Task<IActionResult> AddRental([FromBody] DTOs.Input.RentalDtoInput dto)
        {
            var rental = new Rental
            {
                UserId = dto.UserId,
                BookId = dto.BookId
            };
            await _rentalService.AddAsync(rental);
            return Ok();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteRental(int id)
        {
            var rental = await _rentalService.GetByIdAsync(id);
            if (rental != null)
            {
                await _rentalService.DeleteAsync(id);
                return Ok();
            }
            return NotFound();
        }
    }
}
