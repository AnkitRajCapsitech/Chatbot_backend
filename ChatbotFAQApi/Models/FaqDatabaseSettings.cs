namespace ChatbotFAQApi.Models
{
    public class FaqDatabaseSettings
    {
        public required string ConnectionString { get; set; }
        public required string DatabaseName { get; set; }
        public required string FaqCollectionName { get; set; }
        public required string ChatSessionCollectionName { get; set; }
    }
}
