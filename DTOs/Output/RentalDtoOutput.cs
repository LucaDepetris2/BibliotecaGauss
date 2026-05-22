namespace Biblioteca.API.DTOs.Output
{
    public class RentalDtoOutput
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string UserName { get; set; }
        public int BookId { get; set; }
        public string BookName { get; set; }
    }
}
