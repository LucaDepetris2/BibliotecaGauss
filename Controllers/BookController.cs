using Biblioteca.API.DTOs;
using Biblioteca.API.Repositories.Interfaces;
using Biblioteca.API.Services.Interfaces;
using Biblioteca.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Biblioteca.API
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class BookController : ControllerBase
    {
        private readonly IBookService _bookService;
        public BookController(IBookService bookService)
        {
            _bookService = bookService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var books = await _bookService.GetAllAsync();
            var booksDto = books.Select(b => new DTOs.Output.BookDtoOutput
            {
                Id = b.Id,
                Name = b.Name,
                Author = b.Author,
                Status = b.Status
            });
            return Ok(booksDto);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var bookById = await _bookService.GetByIdAsync(id);
            if (bookById!=null)
            {
                return Ok(bookById);
            }
            else
            {
                return NotFound();
            }
        }

        [HttpPost]
        public async Task<IActionResult> AddBook([FromBody] DTOs.Input.BookDtoInput dto)
        {
            var book = new Book
            {
                Name = dto.Name,
                Author = dto.Author,
                Status = dto.Status
            };
            await _bookService.AddAsync(book);
            return Ok();
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateBook(int id,[FromBody] DTOs.Input.BookDtoInput dto)
        {
            var book = new Book
            {
                Id = id,
                Name = dto.Name,
                Author = dto.Author,
                Status = dto.Status
            };
            await _bookService.UpdateAsync(book);
            return Ok();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBook(int id)
        {
            var bookFound = await _bookService.GetByIdAsync(id);
            if (bookFound != null)
            {
                await _bookService.DeleteAsync(id);
                return Ok();
            }
            else
            {
                return NotFound();
            }
        }

    }
}
