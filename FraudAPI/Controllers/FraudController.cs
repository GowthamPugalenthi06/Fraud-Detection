using Microsoft.AspNetCore.Mvc;
using FraudAPI.Models;

[ApiController]
[Route("api/fraud")]
public class FraudController : ControllerBase
{
    private readonly HttpClient _httpClient;

    public FraudController(IHttpClientFactory factory)
    {
        _httpClient = factory.CreateClient();
    }

    [HttpPost("predict")]
    public async Task<IActionResult> Predict([FromBody] FraudRequest request)
    {
        if (request?.Data == null || request.Data.Count != 30)
        {
            return BadRequest("Input must contain exactly 30 values.");
        }


        var response = await _httpClient.PostAsJsonAsync(
            "http://ml-service:8000/predict",
            request
        );

        if (!response.IsSuccessStatusCode)
        {
            return StatusCode((int)response.StatusCode, "Python service error");
        }

       var raw = await response.Content.ReadAsStringAsync();
Console.WriteLine("PYTHON RESPONSE: " + raw);

var result = System.Text.Json.JsonSerializer.Deserialize<FraudResponse>(raw);

return Ok(result);
    }
}