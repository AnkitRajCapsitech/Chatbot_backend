import { useState, useEffect, useRef } from 'preact/hooks';
import { ChatMessage, FaqItem } from '../types';
import { ChatbotAPI } from '../api';
import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';

interface ChatbotDashboardProps {
  faqs: FaqItem[];
  isLoading: boolean;
  onClose: () => void;
}

export function ChatbotDashboard({ faqs, isLoading, onClose }: ChatbotDashboardProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentOptions, setCurrentOptions] = useState<string[]>([]);
  const [faqMap, setFaqMap] = useState<Record<string, FaqItem | undefined>>({});
  const [optionMap, setOptionMap] = useState<Record<string, any>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoading && messages.length === 0 && faqs.length > 0) {
      // Show welcome message and all main questions
      setMessages([
        {
          sender: 'bot',
          text: 'Hi! How can I help you?',
          timestamp: new Date()
        }
      ]);
      setCurrentOptions(faqs.map(f => f.question));
      // Build a map for quick lookup
      const map: Record<string, FaqItem> = {};
      faqs.forEach(f => { map[f.question] = f; });
      setFaqMap(map);
    }
  }, [isLoading, faqs]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Handles both main and follow-up questions
  const handleSuggestedQuestion = (question: string) => {
    // Find in main FAQ or in follow-ups
    let answer = '';
    let followUps: string[] = [];
    let found = false;
    // Check main FAQ
    if (faqMap[question]) {
      answer = faqMap[question]?.answer || '';
      followUps = (faqMap[question]?.followUps || []).map(o => o.question);
      // Build option map for follow-ups
      const optMap: Record<string, any> = {};
      (faqMap[question]?.followUps || []).forEach(o => { optMap[o.question] = o; });
      setOptionMap(optMap);
      found = true;
    } else if (optionMap[question]) {
      answer = optionMap[question]?.answer || '';
      followUps = (optionMap[question]?.followUps || []).map((o: any) => o.question);
      // Build option map for next level
      const optMap: Record<string, any> = {};
      (optionMap[question]?.followUps || []).forEach((o: any) => { optMap[o.question] = o; });
      setOptionMap(optMap);
      found = true;
    }
    if (found) {
      setMessages(prev => [
        ...prev,
        { sender: 'user', text: question, timestamp: new Date() },
        { sender: 'bot', text: answer, timestamp: new Date() }
      ]);
      setCurrentOptions(followUps);
    }
  };

  return (
    <div className="chatbot-dashboard">
      <div
        className="chat-header"
        style={{
          width: '400px',
          height: '123px',
          borderTopLeftRadius: '20px',
          borderTopRightRadius: '20px',
          padding: '16px 12px',
          background: 'linear-gradient(90deg, #43319A 0%, #5347AA 40%, #6E6EC5 75%, #A7BEFE 100%)',
          color: 'white',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '12px',
        }}
      >
        <div>
          <span style={{ fontWeight: 700, fontSize: '2rem', lineHeight: 1 }}>ChatFlow</span>
        </div>
        <div>
          <span style={{ fontSize: '1rem', opacity: 0.9 }}>
            A live chat interface that allows for seamless, natural communication and connection.
          </span>
        </div>
      </div>

      <div className="chat-messages" style={{ padding: '12px', background: '#fff', minHeight: 0, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', gap: '0' }}>
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-gray-500">Loading...</div>
          </div>
        ) : (
          <>
            <MessageList messages={messages} />
            {currentOptions.length > 0 && (
              <div className="suggested-questions" style={{ marginTop: '0', marginBottom: '12px' }}>
                {currentOptions.map((q, i) => (
                  <button
                    key={i}
                    className="suggested-question"
                    onClick={() => handleSuggestedQuestion(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>
      <ChatInput onSendMessage={handleSuggestedQuestion} />
    </div>
  );
} 