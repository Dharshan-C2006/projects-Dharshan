document.addEventListener('DOMContentLoaded', () => {
    const chatScreen = document.getElementById('chat-screen');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');

    // Function to add a message to the chat screen
    function addMessage(message, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);
        messageDiv.innerHTML = `<p>${message}</p>`;
        chatScreen.appendChild(messageDiv);
        chatScreen.scrollTop = chatScreen.scrollHeight; // Auto-scroll to the bottom
    }

    // Function to handle sending a message
    async function sendMessage() {
        const message = userInput.value.trim();
        if (message === '') return; // Don't send empty messages

        addMessage(message, 'user'); // Add user's message to screen
        userInput.value = ''; // Clear input field

        // --- IMPORTANT: Placeholder for AI API Call ---
        // In a real application, you would send 'message' to your backend server.
        // The backend server would then securely call the AI API (e.g., OpenAI, Google Gemini).
        // The backend would then send the AI's response back to this frontend.

        // For demonstration, simulate a bot response after a delay
        addMessage('Typing...', 'bot'); // Show "Typing..." indicator

        try {
            // Replace this with your actual API call to your backend
            // Example of a hypothetical backend call:
            // const response = await fetch('/api/chat', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify({ message: message }),
            // });
            // const data = await response.json();
            // const botResponse = data.reply; // Assuming your backend sends 'reply'

            // --- SIMULATED BOT RESPONSE ---
            await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
            let botResponse = `I received your message: "${message}". I am a placeholder AI.`;
            if (message.toLowerCase().includes("hello")) {
                botResponse = "Hello there! How can I assist you further?";
            } else if (message.toLowerCase().includes("time")) {
                const now = new Date();
                botResponse = `The current time is ${now.toLocaleTimeString()}.`;
            } else if (message.toLowerCase().includes("date")) {
                const now = new Date();
                botResponse = `Today's date is ${now.toLocaleDateString()}.`;
            } else if (message.toLowerCase().includes("your name")) {
                 botResponse = "I am an AI assistant, I don't have a name.";
            }


            // Remove "Typing..." message
            const typingMessage = chatScreen.querySelector('.bot-message:last-child');
            if (typingMessage && typingMessage.textContent === 'Typing...') {
                chatScreen.removeChild(typingMessage);
            }

            addMessage(botResponse, 'bot'); // Add bot's response
        } catch (error) {
            console.error('Error fetching AI response:', error);
            // Remove "Typing..." message if an error occurs
            const typingMessage = chatScreen.querySelector('.bot-message:last-child');
            if (typingMessage && typingMessage.textContent === 'Typing...') {
                chatScreen.removeChild(typingMessage);
            }
            addMessage('Oops! Something went wrong. Please try again.', 'bot');
        }
    }

    // Event listeners
    sendButton.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});