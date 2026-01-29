# Sequential Chatbot API

A Flask-based REST API that uses LangChain and OpenAI to create a sequential chatbot. The chatbot processes topics through four sequential steps:
1. Generates a joke about the topic
2. Explains the joke
3. Provides two facts about the topic
4. Explains those facts

## Features

- **RESTful API** built with Flask
- **LangChain Integration** for sequential prompt chaining
- **OpenAI GPT-3.5-turbo** for natural language generation
- **CORS enabled** for frontend integration
- **Two endpoints**: Standard response and step-by-step streaming
- **Error handling** and validation

## Project Structure

```
Sequentila chatbot/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── .env.example          # Environment variables template
├── .env                  # Your actual environment variables (create this)
├── .gitignore            # Git ignore rules
└── README.md             # This file
```

## Installation

### Prerequisites
- Python 3.8 or higher
- OpenAI API key

### Setup Steps

1. **Clone or navigate to the project directory**
   ```bash
   cd "c:\Users\dell\OneDrive\Attachments\Desktop\Sequentila chatbot"
   ```

2. **Create a virtual environment**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment**
   - Windows:
     ```bash
     venv\Scripts\activate
     ```
   - Linux/Mac:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

5. **Set up environment variables**
   - Copy `.env.example` to `.env`
   - Add your OpenAI API key to `.env`:
     ```
     OPENAI_API_KEY=sk-your-actual-api-key-here
     ```

## Running the Application

1. **Start the Flask server**
   ```bash
   python app.py
   ```

2. **The API will be available at:**
   ```
   http://localhost:5000
   ```

## API Endpoints

### 1. Home
- **URL**: `/`
- **Method**: `GET`
- **Description**: Returns API information and available endpoints

### 2. Health Check
- **URL**: `/api/health`
- **Method**: `GET`
- **Description**: Check if the API is running
- **Response**:
  ```json
  {
    "status": "healthy",
    "service": "Sequential Chatbot API"
  }
  ```

### 3. Chat (Standard)
- **URL**: `/api/chat`
- **Method**: `POST`
- **Description**: Process a topic through all four sequential steps
- **Request Body**:
  ```json
  {
    "topic": "AI"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "topic": "AI",
    "results": {
      "step1_joke": "Why did the AI go to therapy?...",
      "step2_joke_explanation": "This joke is funny because...",
      "step3_facts": "1. AI was coined in 1956...",
      "step4_facts_explanation": "These facts are significant because..."
    }
  }
  ```

### 4. Chat (Streaming)
- **URL**: `/api/chat/stream`
- **Method**: `POST`
- **Description**: Returns results in a step-by-step format
- **Request Body**:
  ```json
  {
    "topic": "AI"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "topic": "AI",
    "steps": [
      {
        "step": 1,
        "title": "Joke",
        "content": "Why did the AI go to therapy?..."
      },
      {
        "step": 2,
        "title": "Joke Explanation",
        "content": "This joke is funny because..."
      },
      {
        "step": 3,
        "title": "Facts",
        "content": "1. AI was coined in 1956..."
      },
      {
        "step": 4,
        "title": "Facts Explanation",
        "content": "These facts are significant because..."
      }
    ]
  }
  ```

## Testing with cURL

### Test the chat endpoint:
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d "{\"topic\": \"AI\"}"
```

### Test the streaming endpoint:
```bash
curl -X POST http://localhost:5000/api/chat/stream \
  -H "Content-Type: application/json" \
  -d "{\"topic\": \"Python\"}"
```

## Testing with Python

```python
import requests

url = "http://localhost:5000/api/chat"
data = {"topic": "AI"}

response = requests.post(url, json=data)
print(response.json())
```

## Error Handling

The API returns appropriate HTTP status codes:
- `200`: Success
- `400`: Bad Request (missing topic)
- `500`: Internal Server Error

Error response format:
```json
{
  "success": false,
  "error": "Error message here"
}
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |
| `FLASK_ENV` | Flask environment (development/production) | No |
| `FLASK_DEBUG` | Enable debug mode | No |

## Technologies Used

- **Flask**: Web framework
- **LangChain**: LLM orchestration framework
- **OpenAI**: GPT-3.5-turbo for text generation
- **Flask-CORS**: Cross-Origin Resource Sharing support
- **python-dotenv**: Environment variable management

## Notes

- The original code had a typo in the chain invocation (`{"topic":Ai"}` should be `{"topic":"AI"}`). This has been fixed in the API.
- The sequential chain has been restructured for better control and error handling.
- Each step is now executed independently, allowing for better debugging and monitoring.

## Future Enhancements

- Add authentication and rate limiting
- Implement caching for common topics
- Add WebSocket support for real-time streaming
- Create a frontend interface
- Add logging and monitoring
- Support for multiple LLM providers

## License

MIT License

## Support

For issues or questions, please create an issue in the repository.
