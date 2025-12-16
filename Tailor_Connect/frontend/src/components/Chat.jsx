import { useState, useEffect } from 'react';
import { Send, X, User } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Chat() {
  const location = useLocation();
  const navigate = useNavigate();
  const seller = location.state?.seller || 'Seller';
  const [messages, setMessages] = useState([
    { id: 1, text: `Hello! I'm ${seller}. How can I help you today?`, sender: 'seller', time: new Date().toLocaleTimeString() }
  ]);
  const [newMessage, setNewMessage] = useState('');

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: messages.length + 1,
        text: newMessage,
        sender: 'user',
        time: new Date().toLocaleTimeString()
      };
      setMessages([...messages, message]);
      setNewMessage('');

      // Simulate seller response
      setTimeout(() => {
        const responses = [
          "I'd be happy to help with that!",
          "Let me check our current stock.",
          "We can customize that for you.",
          "Great choice! When would you like to pick it up?",
          "I can offer you a special discount on this item."
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        const sellerMessage = {
          id: messages.length + 2,
          text: randomResponse,
          sender: 'seller',
          time: new Date().toLocaleTimeString()
        };
        setMessages(prev => [...prev, sellerMessage]);
      }, 1000 + Math.random() * 2000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl h-[600px] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Chat with {seller}</h2>
              <p className="text-sm opacity-90">Online</p>
            </div>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="text-white hover:text-gray-200 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                  message.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-br-sm'
                    : 'bg-gray-200 text-gray-900 rounded-bl-sm'
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                  {message.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex space-x-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={sendMessage}
              className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
