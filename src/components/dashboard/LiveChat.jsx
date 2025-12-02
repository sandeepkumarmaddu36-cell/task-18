import React, { useState, useEffect } from 'react';
import './LiveChat.css';

const LiveChat = () => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');

  // Load persisted messages from localStorage on component mount
  useEffect(() => {
    const savedMessages = localStorage.getItem('liveChatMessages');
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    } else {
      // Set default messages if no saved messages
      const defaultMessages = [
        { id: 1, sender: 'System', text: 'Welcome to Live Chat Support!', time: '10:00 AM' },
        { id: 2, sender: 'Passenger', text: 'I need help with my ticket.', time: '10:05 AM' },
        { id: 3, sender: 'Agent', text: 'Sure, how can I assist you?', time: '10:06 AM' }
      ];
      setMessages(defaultMessages);
      localStorage.setItem('liveChatMessages', JSON.stringify(defaultMessages));
    }
  }, []);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const userMessage = {
        id: messages.length + 1,
        sender: 'You',
        text: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prevMessages => [...prevMessages, userMessage]);
      setNewMessage('');

      // Simulate automatic reply after 2 seconds
      setTimeout(() => {
        const autoReply = {
          id: messages.length + 2,
          sender: 'Agent',
          text: 'Thank you for your message. An agent will respond shortly.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prevMessages => [...prevMessages, autoReply]);
      }, 2000);
    }
  };

  return (
    <div className="live-chat">
      <h2>Live Chat Support</h2>
      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`message ${msg.sender === 'You' ? 'sent' : 'received'}`}>
            <div className="message-header">
              <span className="sender">{msg.sender}</span>
              <span className="time">{msg.time}</span>
            </div>
            <p>{msg.text}</p>
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message..."
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
        />
        <button onClick={handleSendMessage}>Send</button>
      </div>
    </div>
  );
};

export default LiveChat;
