namespace Biblioteca.Models
{
    public class User
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Password { get; set; }
        public ICollection<Rental> Rentals { get; set; }
    }
}
