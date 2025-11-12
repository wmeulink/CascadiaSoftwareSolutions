public class Service
{
    public Service(int id, string title, string color)
    {
        ServiceId = id;
        Title = title;
        Color = color;
    }


    public int ServiceId { get; set; }
    public string Title { get; set; }
    public string Color { get; set; }
}