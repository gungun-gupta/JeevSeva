import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hi! I am your Mock Pet triage assistant. How can I help you regarding a pet emergency?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue;
    setMessages((prev) => [...prev, { sender: 'user', text: userMessage }]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();
      setMessages((prev) => [...prev, { sender: 'ai', text: data.reply }]);
    } catch (error) {
      setMessages((prev) => [...prev, { sender: 'ai', text: 'Sorry, I am having trouble connecting right now.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="bg-white rounded-lg shadow-2xl w-80 sm:w-96 overflow-hidden flex flex-col border border-gray-200">
          <div className="bg-primary text-white p-4 flex justify-between items-center rounded-t-lg">
            <h3 className="font-bold">AI Triage Assistant</h3>
            <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200">
              <X size={20} />
            </button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto max-h-96 space-y-4 bg-gray-50 flex flex-col h-80">
            {messages.map((msg, idx) => (
              <div key={idx} className={`max-w-[80%] rounded-lg p-3 ${msg.sender === 'user' ? 'bg-primary text-white self-end rounded-br-none' : 'bg-gray-200 text-gray-800 self-start rounded-bl-none'}`}>
                {msg.text}
              </div>
            ))}
            {isLoading && (
              <div className="max-w-[80%] bg-gray-200 text-gray-800 self-start p-3 rounded-lg rounded-bl-none animate-pulse">
                Thinking...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex space-x-2 w-full">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about pet first aid..."
                className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary h-10 w-full min-w-0"
              />
              <button
                onClick={handleSend}
                disabled={isLoading}
                className="bg-primary text-white p-2 h-10 w-10 flex items-center justify-center rounded-lg hover:bg-primary-dark transition disabled:opacity-50 shrink-0"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-primary text-white p-4 justify-center items-center rounded-full shadow-2xl hover:bg-primary-dark transition-all duration-300 transform hover:scale-105 flex relative"
        >
          <span className="absolute top-0 right-0 h-3 w-3 rounded-full bg-red-500 animate-pulse border-2 border-white"></span>
          <MessageCircle size={28} />
        </button>
      )}
    </div>
  );
};

export default ChatWidget;
