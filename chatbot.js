
import { chatbot } from './chat.js';

const renderHtml = document.querySelector('.chats');
const chatWrapper = document.querySelector('.chats-wrapper');
const inputText = document.getElementById('text-field');
const chatForm = document.getElementById('chat-form');
const sendBtn = document.getElementById('send-chat');

let chats = JSON.parse(localStorage.getItem('chats') || '[]');

function updateHtml() {

  renderHtml.innerHTML = '';

  chats.forEach(chat => {

    const message = document.createElement('div');

    message.classList.add('message', chat.sender);

    message.textContent = chat.text;

    renderHtml.appendChild(message);

  });

  chatWrapper.scrollTop = chatWrapper.scrollHeight;
}

// Typing indicator
function showTyping() {

  const typing = document.createElement('div');

  typing.classList.add('typing-indicator');

  typing.innerHTML = `
    <span></span>
    <span></span>
    <span></span>
  `;

  renderHtml.appendChild(typing);

  chatWrapper.scrollTop = chatWrapper.scrollHeight;

  return typing;
}

// Send message
chatForm.addEventListener('submit', (event) => {

  event.preventDefault();

  const text = inputText.value.trim();

  if (!text) return;

  // Add user message
  chats.push({
    text: text,
    sender: 'user-message'
  });

  updateHtml();

  localStorage.setItem('chats', JSON.stringify(chats));

  inputText.value = '';

  sendBtn.disabled = true;

  // Display loading dots
  const typing = showTyping();

  // Process after 1 second
  setTimeout(() => {

    const response = chatbot(text);

    typing.remove();

    chats.push({
      text: response,
      sender: 'ai-message'
    });

    updateHtml();

    localStorage.setItem('chats', JSON.stringify(chats));

    sendBtn.disabled = false;

  }, 1000);

});

updateHtml();



/*async function backendData(){
  try {
    const url = 'http:localhost:5000/api/chat'
    const msg = 'hello'
    const response = await fetch('http://localhost:5000/api/chat',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ msg })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    console.log(data.reply);

  } catch (error) {

      console.log(error.message);
  
  }
}
backendData()
*/