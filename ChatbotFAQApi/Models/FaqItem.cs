using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace ChatbotFAQApi.Models
{
    public class FaqItem
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        [BsonElement("question")]
        [BsonRequired]
        public required string question { get; set; }

        [BsonElement("answer")]
        [BsonRequired]
        public required string answer { get; set; }

        [BsonElement("followUps")]
        [BsonIgnoreIfNull]
        public List<FaqOption> followUps { get; set; } = new List<FaqOption>();
    }

    public class FaqOption
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        [BsonElement("question")]
        [BsonRequired]
        public required string question { get; set; }

        [BsonElement("answer")]
        [BsonRequired]
        public required string answer { get; set; }


        [BsonElement("followUps")]
        [BsonIgnoreIfNull]
        public List<FaqOption>? followUps { get; set; } = new List<FaqOption>();
    }

    public class FaqBulkRequest
    {
        public required List<FaqItem> Items { get; set; }
    }
}
