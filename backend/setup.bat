@echo off
echo ================================================
echo Sequential Chatbot API - Setup Script
echo ================================================
echo.

echo Step 1: Creating virtual environment...
python -m venv venv
if %errorlevel% neq 0 (
    echo ERROR: Failed to create virtual environment
    pause
    exit /b 1
)
echo ✓ Virtual environment created successfully
echo.

echo Step 2: Activating virtual environment...
call venv\Scripts\activate
if %errorlevel% neq 0 (
    echo ERROR: Failed to activate virtual environment
    pause
    exit /b 1
)
echo ✓ Virtual environment activated
echo.

echo Step 3: Upgrading pip...
python -m pip install --upgrade pip
echo ✓ Pip upgraded
echo.

echo Step 4: Installing dependencies...
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo ✓ Dependencies installed successfully
echo.

echo ================================================
echo Setup completed successfully!
echo ================================================
echo.
echo IMPORTANT: Before running the application:
echo 1. Open the .env file
echo 2. Replace 'your_openai_api_key_here' with your actual OpenAI API key
echo.
echo To run the application:
echo 1. Run: venv\Scripts\activate
echo 2. Run: python app.py
echo.
echo Or simply run: run.bat
echo ================================================
pause
