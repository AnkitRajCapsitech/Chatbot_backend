
import { ChatMessage } from '../types';

interface MessageListProps {
  messages: ChatMessage[];
  onSuggestedQuestion: (question: string) => void;
}

export function MessageList({ messages }: { messages: ChatMessage[] }) {
  return (
    <div>
      {messages.map((message, index) => (
        <div
          key={index}
          className={`chat-message ${message.sender === 'user' ? 'user' : 'bot'}`}
          style={{
            display: 'flex',
            justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
            marginBottom: '10px',
          }}
        >
          <div
            className="message-bubble"
            style={{
              background: message.sender === 'user' ? 'linear-gradient(90deg, #A7BEFE 0%, #6E6EC5 100%)' : '#fff',
              color: message.sender === 'user' ? '#5347AA' : '#43319A',
              border: message.sender === 'user' ? '1.5px solid #A7BEFE' : '1.5px solid #E5E7EB',
              borderRadius: '20px',
              padding: '12px',
              fontSize: '16px',
              fontWeight: 400,
              boxShadow: message.sender === 'user' ? '0 2px 8px rgba(167,190,254,0.10)' : '0 2px 8px rgba(67,49,154,0.05)',
              maxWidth: '80%',
              minWidth: '60px',
              textAlign: 'left',
            }}
          >
            {message.text}
          </div>
        </div>
      ))}
    </div>
  );
} 