import { useState, useRef } from 'react';
import axios from 'axios';

const WELCOME = {
  role: 'bot',
  text: '🌾 Hello! I\'m your Agriculture AI Assistant.\n\nI can help you with:\n• Crop cultivation techniques\n• Soil management\n• Irrigation methods\n• Government schemes for farmers\n• Weather & climate guidance\n\nWhat would you like to know?'
};

const SUGGESTED = [
  'Best practices for Rice cultivation in Tamil Nadu?',
  'What are the government schemes for farmers?',
  'How to improve soil health for better yields?'
];

// size: 'normal' | 'minimized' | 'fullscreen'
export default function ChatBot() {
  const [open,     setOpen]     = useState(false);
  const [size,     setSize]     = useState('normal'); // normal | minimized | fullscreen
  const [messages, setMessages] = useState([WELCOME]);
  const [input,    setInput]    = useState('');
  const [typing,   setTyping]   = useState(false);
  const inputRef  = useRef(null);
  const bottomRef = useRef(null);

  const scrollToBottom = () => setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);

  const sendMessage = async (text) => {
    const userText = (text || input).trim();
    if (!userText) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setTyping(true);
    scrollToBottom();
    try {
      const { data } = await axios.post('/api/chat', { message: userText });
      setMessages(prev => [...prev, { role: 'bot', text: data.response }]);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', text: '⚠️ Sorry, I could not reach the server. Please try again.' }]);
    } finally {
      setTyping(false);
      scrollToBottom();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    sendMessage();
  };

  const toggle = (newSize) => setSize(s => s === newSize ? 'normal' : newSize);

  // window class based on size
  const windowClass = `chatbot-window active chatbot-${size}`;

  return (
    <div className={`chatbot-container${size === 'fullscreen' ? ' chatbot-fullscreen-active' : ''}`}>
      {open && (
        <div className={windowClass}>
          <div className="chatbot-header">
            <h3><i className="fas fa-robot" style={{ marginRight: 8 }}></i>Agriculture AI Assistant</h3>
            <div className="chatbot-header-actions">
              {/* Minimize */}
              <button
                className="chatbot-ctrl-btn"
                title={size === 'minimized' ? 'Restore' : 'Minimize'}
                onClick={() => toggle('minimized')}
              >
                <i className={`fas fa-${size === 'minimized' ? 'chevron-down' : 'minus'}`}></i>
              </button>
              {/* Maximize / Full Screen */}
              <button
                className="chatbot-ctrl-btn"
                title={size === 'fullscreen' ? 'Restore' : 'Maximize'}
                onClick={() => { setSize(s => s === 'fullscreen' ? 'normal' : 'fullscreen'); }}
              >
                <i className={`fas fa-${size === 'fullscreen' ? 'compress' : 'expand'}`}></i>
              </button>
              {/* Close */}
              <button className="chatbot-ctrl-btn chatbot-close" title="Close" onClick={() => { setOpen(false); setSize('normal'); }}>
                <i className="fas fa-times"></i>
              </button>
            </div>
          </div>

          {/* Body — hidden when minimized */}
          {size !== 'minimized' && (
            <>
              <div className="chatbot-messages">
                {messages.map((m, i) => (
                  <div key={i} className={`message ${m.role}`}>{m.text}</div>
                ))}
                {typing && (
                  <div className="message bot">
                    <i className="fas fa-circle" style={{ fontSize: 6 }}></i>
                    &nbsp;<i className="fas fa-circle" style={{ fontSize: 6 }}></i>
                    &nbsp;<i className="fas fa-circle" style={{ fontSize: 6 }}></i>
                  </div>
                )}
                <div ref={bottomRef}></div>
              </div>

              <div className="suggested-questions">
                {SUGGESTED.map((q, i) => (
                  <button key={i} className="suggested-question" onClick={() => sendMessage(q)}>
                    <i className="fas fa-question-circle" style={{ marginRight: 8 }}></i>{q}
                  </button>
                ))}
              </div>

              <div className="chatbot-input">
                <form className="chatbot-input-form" onSubmit={handleSubmit}>
                  <input
                    ref={inputRef}
                    type="text"
                    placeholder="Ask about crops, soil, schemes..."
                    value={input}
                    onChange={e => setInput(e.target.value)}
                  />
                  <button type="submit" className="chatbot-send">
                    <i className="fas fa-paper-plane"></i>
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      )}

      <button className="chatbot-button" onClick={() => { setOpen(o => !o); setSize('normal'); }} title="Chat with Agriculture AI">
        <img src="/agribotnew.png" alt="Agriculture Bot" className="chatbot-avatar" />
      </button>
    </div>
  );
}
