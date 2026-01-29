# 🚀 Quick Start Guide

## Prerequisites
- Python 3.8 or higher installed
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Installation (3 Easy Steps)

### Step 1: Run Setup
Double-click `setup.bat` or run in terminal:
```bash
setup.bat
```
This will:
- Create a virtual environment
- Install all dependencies
- Set up the project structure

### Step 2: Add Your OpenAI API Key
1. Open the `.env` file in a text editor
2. Replace `your_openai_api_key_here` with your actual OpenAI API key:
   ```
   OPENAI_API_KEY=sk-your-actual-key-here
   ```
3. Save the file

### Step 3: Run the Server
Double-click `run.bat` or run in terminal:
```bash
run.bat
```

The server will start at `http://localhost:5000`

## Testing the API

### Option 1: Using the Test Script
Open a new terminal and run:
```bash
venv\Scripts\activate
python test_api.py
```

### Option 2: Using cURL
```bash
curl -X POST http://localhost:5000/api/chat -H "Content-Type: application/json" -d "{\"topic\": \"AI\"}"
```

### Option 3: Using Python
```python
import requests

response = requests.post(
    "http://localhost:5000/api/chat",
    json={"topic": "AI"}
)
print(response.json())
```

### Option 4: Using Postman or Thunder Client
- Method: POST
- URL: `http://localhost:5000/api/chat`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
  ```json
  {
    "topic": "AI"
  }
  ```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | API information |
| `/api/health` | GET | Health check |
| `/api/chat` | POST | Main chat endpoint (all results at once) |
| `/api/chat/stream` | POST | Streaming endpoint (step-by-step results) |

## Example Response

```json
{
  "success": true,
  "topic": "AI",
  "results": {
    "step1_joke": "Why did the AI go to therapy? Because it had too many neural networks and couldn't process its feelings!",
    "step2_joke_explanation": "This joke plays on the technical term 'neural networks'...",
    "step3_facts": "1. The term 'Artificial Intelligence' was coined in 1956...",
    "step4_facts_explanation": "These facts highlight the evolution of AI..."
  }
}
```

## Troubleshooting

### Virtual environment not found
Run `setup.bat` first

### Module not found errors
```bash
venv\Scripts\activate
pip install -r requirements.txt
```

### OpenAI API errors
- Check that your API key is correct in `.env`
- Ensure you have credits in your OpenAI account
- Verify the API key starts with `sk-`

### Port 5000 already in use
Edit `app.py` and change the port:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```

## Next Steps

1. ✅ Set up the backend (you're here!)
2. 🎨 Create a frontend (HTML/React)
3. 🚀 Deploy to production (Heroku/Railway/Render)

For detailed documentation, see `README.md`
