import { useState, useEffect } from 'preact/hooks';
import { ChatbotWidget } from './components/ChatbotWidget';
import { ChatbotDashboard } from './components/ChatbotDashboard';
import { ChatbotAPI } from './api';
import { FaqItem } from './types';

export default function App() {
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadFAQs();
  }, []);

  const loadFAQs = async () => {
    try {
      const faqData = await ChatbotAPI.getFAQs();
      setFaqs(faqData);
    } catch (error) {
      console.error('Failed to load FAQs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleDashboard = () => {
    setIsDashboardOpen(!isDashboardOpen);
  };

  return (
    <div className="chatbot-widget">
      {isDashboardOpen && (
        <ChatbotDashboard 
          faqs={faqs}
          isLoading={isLoading}
          onClose={() => setIsDashboardOpen(false)}
        />
      )}
      <ChatbotWidget onToggle={toggleDashboard} />
    </div>
  );
} 