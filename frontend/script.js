/**
 * SEQUENTIAL CHATBOT - JAVASCRIPT
 * Frontend logic for the Sequential Chatbot application
 */

// Configuration
const CONFIG = {
    API_URL: 'http://localhost:5000',
    ENDPOINTS: {
        HEALTH: '/api/health',
        CHAT: '/api/chat',
        CHAT_STREAM: '/api/chat/stream'
    },
    ICONS: {
        JOKE: '😄',
        EXPLANATION: '💡',
        FACTS: '📚',
        FACTS_EXPLANATION: '🎓'
    }
};

// DOM Elements
const elements = {
    topicInput: document.getElementById('topicInput'),
    submitBtn: document.getElementById('submitBtn'),
    loading: document.getElementById('loading'),
    error: document.getElementById('error'),
    errorMessage: document.getElementById('errorMessage'),
    results: document.getElementById('results'),
    resultsGrid: document.getElementById('resultsGrid'),
    topicName: document.getElementById('topicName'),
    apiStatus: document.getElementById('apiStatus'),
    statusDot: document.getElementById('statusDot'),
    statusText: document.getElementById('statusText')
};

/**
 * Initialize the application
 */
function init() {
    checkAPIHealth();
    setupEventListeners();
    console.log('Sequential Chatbot initialized successfully! 🚀');
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    // Enter key to submit
    elements.topicInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            processTopicStream();
        }
    });

    // Input focus animation
    elements.topicInput.addEventListener('focus', () => {
        elements.topicInput.parentElement.style.transform = 'scale(1.01)';
    });

    elements.topicInput.addEventListener('blur', () => {
        elements.topicInput.parentElement.style.transform = 'scale(1)';
    });
}

/**
 * Check API health status
 */
async function checkAPIHealth() {
    try {
        const response = await fetch(`${CONFIG.API_URL}${CONFIG.ENDPOINTS.HEALTH}`);

        if (response.ok) {
            updateAPIStatus(true, 'Connected to API');
        } else {
            updateAPIStatus(false, 'API connection failed');
        }
    } catch (error) {
        updateAPIStatus(false, 'Backend server is offline');
        console.error('API Health Check Failed:', error);
    }
}

/**
 * Update API status indicator
 */
function updateAPIStatus(isOnline, message) {
    elements.statusDot.className = `status-dot ${isOnline ? 'online' : 'offline'}`;
    elements.statusText.textContent = message;
}

/**
 * Set topic from quick examples
 */
function setTopic(topic) {
    elements.topicInput.value = topic;
    elements.topicInput.focus();

    // Add a subtle animation
    elements.topicInput.style.transform = 'scale(1.05)';
    setTimeout(() => {
        elements.topicInput.style.transform = 'scale(1)';
    }, 200);
}

/**
 * Reset search and show input section
 */
function resetSearch() {
    elements.results.classList.remove('active');
    elements.error.classList.remove('active');
    elements.topicInput.value = '';
    elements.topicInput.focus();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Show loading state
 */
function showLoading() {
    elements.loading.classList.add('active');
    elements.error.classList.remove('active');
    elements.results.classList.remove('active');
    elements.submitBtn.disabled = true;
}

/**
 * Hide loading state
 */
function hideLoading() {
    elements.loading.classList.remove('active');
    elements.submitBtn.disabled = false;
}

/**
 * Show error message
 */
function showError(message) {
    elements.errorMessage.textContent = message;
    elements.error.classList.add('active');
    elements.loading.classList.remove('active');
    elements.results.classList.remove('active');
    elements.submitBtn.disabled = false;

    // Auto-hide error after 10 seconds
    setTimeout(() => {
        elements.error.classList.remove('active');
    }, 10000);
}

/**
 * Validate topic input
 */
function validateTopic(topic) {
    if (!topic || topic.trim().length === 0) {
        showError('Please enter a topic to explore!');
        return false;
    }

    if (topic.trim().length < 2) {
        showError('Topic must be at least 2 characters long.');
        return false;
    }

    if (topic.trim().length > 100) {
        showError('Topic is too long. Please keep it under 100 characters.');
        return false;
    }

    return true;
}

/**
 * Process topic using streaming endpoint
 */
async function processTopicStream() {
    const topic = elements.topicInput.value.trim();

    // Validate input
    if (!validateTopic(topic)) {
        return;
    }

    // Show loading state
    showLoading();

    try {
        const response = await fetch(`${CONFIG.API_URL}${CONFIG.ENDPOINTS.CHAT_STREAM}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ topic: topic })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.success) {
            displayResults(data.topic, data.steps);
        } else {
            showError(data.error || 'An error occurred while processing your request.');
        }
    } catch (error) {
        console.error('API Error:', error);
        showError(
            `Failed to connect to the API: ${error.message}\n\n` +
            `Please ensure:\n` +
            `1. The Flask server is running on ${CONFIG.API_URL}\n` +
            `2. Your OpenAI API key is configured in the .env file\n` +
            `3. You have an active internet connection`
        );
    } finally {
        hideLoading();
    }
}

/**
 * Display results
 */
function displayResults(topic, steps) {
    // Clear previous results
    elements.resultsGrid.innerHTML = '';

    // Set topic name
    elements.topicName.textContent = topic;

    // Create result cards
    steps.forEach((step, index) => {
        const card = createResultCard(step, index);
        elements.resultsGrid.appendChild(card);
    });

    // Show results section
    elements.results.classList.add('active');

    // Scroll to results
    setTimeout(() => {
        elements.results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
}

/**
 * Create a result card
 */
function createResultCard(step, index) {
    const card = document.createElement('div');
    card.className = 'result-card';

    const icons = [
        CONFIG.ICONS.JOKE,
        CONFIG.ICONS.EXPLANATION,
        CONFIG.ICONS.FACTS,
        CONFIG.ICONS.FACTS_EXPLANATION
    ];

    card.innerHTML = `
        <div class="result-header">
            <div class="step-icon">${icons[index]}</div>
            <h3 class="result-title-text">${step.title}</h3>
        </div>
        <div class="result-content">${escapeHtml(step.content)}</div>
    `;

    return card;
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Copy result to clipboard
 */
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copied to clipboard! ✓');
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

/**
 * Show notification
 */
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

/**
 * Handle keyboard shortcuts
 */
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        elements.topicInput.focus();
    }

    // Escape to reset search
    if (e.key === 'Escape') {
        resetSearch();
    }
});

/**
 * Add CSS for animations
 */
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Export functions for global access
window.setTopic = setTopic;
window.resetSearch = resetSearch;
window.processTopicStream = processTopicStream;

console.log('%c Sequential Chatbot ', 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%c Powered by LangChain & OpenAI ', 'background: #f0f0f0; color: #333; font-size: 12px; padding: 5px;');
