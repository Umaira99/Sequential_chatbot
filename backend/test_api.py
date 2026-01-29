"""
Test script for the Sequential Chatbot API
Run this after starting the Flask server to test the endpoints
"""

import requests
import json

# Base URL
BASE_URL = "http://localhost:5000"

def test_home():
    """Test the home endpoint"""
    print("\n" + "="*50)
    print("Testing Home Endpoint")
    print("="*50)
    
    response = requests.get(f"{BASE_URL}/")
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")

def test_health():
    """Test the health check endpoint"""
    print("\n" + "="*50)
    print("Testing Health Check Endpoint")
    print("="*50)
    
    response = requests.get(f"{BASE_URL}/api/health")
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")

def test_chat(topic="AI"):
    """Test the main chat endpoint"""
    print("\n" + "="*50)
    print(f"Testing Chat Endpoint with topic: '{topic}'")
    print("="*50)
    
    data = {"topic": topic}
    response = requests.post(f"{BASE_URL}/api/chat", json=data)
    
    print(f"Status Code: {response.status_code}")
    
    if response.status_code == 200:
        result = response.json()
        print(f"\nTopic: {result['topic']}")
        print(f"\n--- Step 1: Joke ---")
        print(result['results']['step1_joke'])
        print(f"\n--- Step 2: Joke Explanation ---")
        print(result['results']['step2_joke_explanation'])
        print(f"\n--- Step 3: Facts ---")
        print(result['results']['step3_facts'])
        print(f"\n--- Step 4: Facts Explanation ---")
        print(result['results']['step4_facts_explanation'])
    else:
        print(f"Error: {response.json()}")

def test_chat_stream(topic="Python"):
    """Test the streaming chat endpoint"""
    print("\n" + "="*50)
    print(f"Testing Chat Stream Endpoint with topic: '{topic}'")
    print("="*50)
    
    data = {"topic": topic}
    response = requests.post(f"{BASE_URL}/api/chat/stream", json=data)
    
    print(f"Status Code: {response.status_code}")
    
    if response.status_code == 200:
        result = response.json()
        print(f"\nTopic: {result['topic']}")
        
        for step in result['steps']:
            print(f"\n--- Step {step['step']}: {step['title']} ---")
            print(step['content'])
    else:
        print(f"Error: {response.json()}")

def test_error_handling():
    """Test error handling with missing topic"""
    print("\n" + "="*50)
    print("Testing Error Handling (Missing Topic)")
    print("="*50)
    
    response = requests.post(f"{BASE_URL}/api/chat", json={})
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")

if __name__ == "__main__":
    print("\n" + "="*50)
    print("SEQUENTIAL CHATBOT API TEST SUITE")
    print("="*50)
    print("\nMake sure the Flask server is running on http://localhost:5000")
    print("Press Enter to continue or Ctrl+C to cancel...")
    input()
    
    try:
        # Run all tests
        test_home()
        test_health()
        test_error_handling()
        test_chat("AI")
        test_chat_stream("Machine Learning")
        
        print("\n" + "="*50)
        print("ALL TESTS COMPLETED!")
        print("="*50)
        
    except requests.exceptions.ConnectionError:
        print("\n❌ ERROR: Could not connect to the server.")
        print("Please make sure the Flask server is running on http://localhost:5000")
    except KeyboardInterrupt:
        print("\n\nTests cancelled by user.")
    except Exception as e:
        print(f"\n❌ ERROR: {str(e)}")
