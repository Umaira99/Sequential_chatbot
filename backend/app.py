from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import PromptTemplate
from langchain_core.runnables import RunnablePassthrough
import os

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)
CORS(app)  # Enable CORS for frontend integration

# Initialize the model
model = ChatOpenAI(
    model="minimax/minimax-m2.1",
    temperature=0.7,
    openai_api_key="5PxWajp28489aSJLw-OkqHufNP1RfZTUBFGmXy24wWc",
    openai_api_base="https://inference.canopywave.io/v1"
)
parser = StrOutputParser()

# Define prompts
prompt1 = PromptTemplate(
    template="Write a joke about {topic}",
    input_variables=["topic"]
)

prompt2 = PromptTemplate(
    template="Explain the following joke: {text}",
    input_variables=["text"]
)

prompt3 = PromptTemplate(
    template="Write two facts about {topic}",
    input_variables=["topic"]
)

prompt4 = PromptTemplate(
    template="Explain the two facts about {topic}: {facts}",
    input_variables=["topic", "facts"]
)


@app.route('/')
def home():
    """Home endpoint"""
    return jsonify({
        "message": "Sequential Chatbot API",
        "version": "1.0.0",
        "endpoints": {
            "/api/chat": "POST - Main chat endpoint",
            "/api/health": "GET - Health check"
        }
    })


@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "service": "Sequential Chatbot API"
    })


@app.route('/api/chat', methods=['POST'])
def chat():
    """
    Main chat endpoint that processes the sequential chain
    Expected JSON body: {"topic": "your topic here"}
    """
    try:
        # Get topic from request
        data = request.get_json()
        
        if not data or 'topic' not in data:
            return jsonify({
                "error": "Missing 'topic' in request body"
            }), 400
        
        topic = data['topic']
        
        # Step 1: Generate joke
        joke_chain = prompt1 | model | parser
        joke = joke_chain.invoke({"topic": topic})
        
        # Step 2: Explain joke
        explain_joke_chain = prompt2 | model | parser
        joke_explanation = explain_joke_chain.invoke({"text": joke})
        
        # Step 3: Generate facts
        facts_chain = prompt3 | model | parser
        facts = facts_chain.invoke({"topic": topic})
        
        # Step 4: Explain facts
        explain_facts_chain = prompt4 | model | parser
        facts_explanation = explain_facts_chain.invoke({
            "topic": topic,
            "facts": facts
        })
        
        # Return all results
        return jsonify({
            "success": True,
            "topic": topic,
            "results": {
                "step1_joke": joke,
                "step2_joke_explanation": joke_explanation,
                "step3_facts": facts,
                "step4_facts_explanation": facts_explanation
            }
        })
    
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500


@app.route('/api/chat/stream', methods=['POST'])
def chat_stream():
    """
    Streaming endpoint that returns results step by step
    Expected JSON body: {"topic": "your topic here"}
    """
    try:
        data = request.get_json()
        
        if not data or 'topic' not in data:
            return jsonify({
                "error": "Missing 'topic' in request body"
            }), 400
        
        topic = data['topic']
        results = []
        
        # Step 1: Generate joke
        joke_chain = prompt1 | model | parser
        joke = joke_chain.invoke({"topic": topic})
        results.append({
            "step": 1,
            "title": "Joke",
            "content": joke
        })
        
        # Step 2: Explain joke
        explain_joke_chain = prompt2 | model | parser
        joke_explanation = explain_joke_chain.invoke({"text": joke})
        results.append({
            "step": 2,
            "title": "Joke Explanation",
            "content": joke_explanation
        })
        
        # Step 3: Generate facts
        facts_chain = prompt3 | model | parser
        facts = facts_chain.invoke({"topic": topic})
        results.append({
            "step": 3,
            "title": "Facts",
            "content": facts
        })
        
        # Step 4: Explain facts
        explain_facts_chain = prompt4 | model | parser
        facts_explanation = explain_facts_chain.invoke({
            "topic": topic,
            "facts": facts
        })
        results.append({
            "step": 4,
            "title": "Facts Explanation",
            "content": facts_explanation
        })
        
        return jsonify({
            "success": True,
            "topic": topic,
            "steps": results
        })
    
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
