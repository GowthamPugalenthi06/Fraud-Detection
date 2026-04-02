using System.Text.Json.Serialization;

namespace FraudAPI.Models
{
    public class FraudResponse
    {
        [JsonPropertyName("fraud_probability")]
        public double FraudProbability { get; set; }

        [JsonPropertyName("prediction")]
        public string Prediction { get; set; }


        [JsonPropertyName("risk_level")]
        public string RiskLevel { get; set; }

        [JsonPropertyName("explanation")]
        public string Explanation { get; set; }
    }
}