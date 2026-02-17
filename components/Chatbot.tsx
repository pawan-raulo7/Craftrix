
'use client';

import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm the Craftrix Studio assistant. How can I help you today?",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return "Hello! Welcome to Craftrix Studio. I'm here to help you with any questions about our services, process, or team.";
    }
    
    if (message.includes('help') || message.includes('what can you do')) {
      return "I can help you with:\n• Information about our services\n• Details about our team members\n• Project timelines and pricing\n• Our design and development process\n• Technology stack we use\n• Contact information\n• Project requirements and consultation";
    }
    
    if (message.includes('service') || message.includes('what do you do')) {
      return "We specialize in UI/UX Design, Web Development, and Brand Identity. Our team creates minimalist, user-centered digital experiences that combine beauty with functionality.";
    }
    
    if (message.includes('price') || message.includes('cost') || message.includes('budget') || message.includes('quote')) {
      return "Our pricing varies based on project scope and complexity. We offer flexible packages starting from $5,000. For a detailed quote, please contact us through our contact form or schedule a consultation.";
    }
    
    if (message.includes('team') || message.includes('who are you') || message.includes('members')) {
      return "We're a collective of 8 talented freelancers: Hasan (Creative Director), Akhilesh (Lead Developer), Pawan (UX Designer), Suraj (Frontend Specialist), Pritha (Brand Strategist), Aradhya (Visual Designer), Shubhangi (Content Strategist), and Nishchal (Project Manager).";
    }
    
    if (message.includes('process') || message.includes('how do you work') || message.includes('methodology')) {
      return "Our process has 4 key phases: 1) Discovery - understanding your needs, 2) Strategy - planning the approach, 3) Design - creating the solution, and 4) Delivery - implementation and launch.";
    }
    
    if (message.includes('time') || message.includes('duration') || message.includes('how long') || message.includes('timeline')) {
      return "Project timelines vary based on complexity. Simple websites take 2-4 weeks, while comprehensive projects can take 6-12 weeks. We'll provide a detailed timeline during consultation.";
    }
    
    if (message.includes('contact') || message.includes('reach') || message.includes('email') || message.includes('phone')) {
      return "You can reach us at hello@craftrixstudio.com or projects@craftrixstudio.com. You can also call us at +1 (555) 123-4567 or use our contact form for project inquiries.";
    }
    
    if (message.includes('portfolio') || message.includes('work') || message.includes('projects') || message.includes('examples')) {
      return "You can view our featured projects on the testimonials page. We've worked on e-commerce platforms, SaaS dashboards, corporate websites, mobile apps, and brand identity projects.";
    }
    
    if (message.includes('technology') || message.includes('tech') || message.includes('tools') || message.includes('stack')) {
      return "We use modern technologies including React, Next.js, Node.js, TypeScript, and various design tools like Figma, Adobe Creative Suite. Check our Skills page for the complete list!";
    }
    
    if (message.includes('support') || message.includes('maintenance') || message.includes('after launch')) {
      return "Yes! We provide ongoing support and maintenance services after project completion. We believe in long-term partnerships and are available for updates and optimizations.";
    }
    
    if (message.includes('skills') || message.includes('expertise') || message.includes('capabilities')) {
      return "Our team excels in Design (95% Adobe Creative Suite), Development (93% React/Next.js), and various technologies. Visit our Skills page to see our complete expertise breakdown!";
    }
    
    if (message.includes('consultation') || message.includes('meeting') || message.includes('discuss')) {
      return "We'd love to discuss your project! You can schedule a free consultation through our contact form, email us directly, or call us. We typically respond within 24 hours.";
    }
    
    if (message.includes('mobile') || message.includes('responsive') || message.includes('app')) {
      return "We specialize in mobile-first design and responsive development. We create apps and websites that work perfectly on all devices and screen sizes.";
    }
    
    if (message.includes('branding') || message.includes('logo') || message.includes('identity')) {
      return "Our brand identity services include logo design, color schemes, typography, visual guidelines, and complete brand packages. We create cohesive identities that resonate with your audience.";
    }
    
    if (message.includes('redesign') || message.includes('existing') || message.includes('improve')) {
      return "We offer website redesign and improvement services. We can modernize your existing site, improve performance, enhance user experience, and update the design to current standards.";
    }
    
    if (message.includes('seo') || message.includes('optimization') || message.includes('performance')) {
      return "We build websites with SEO optimization and performance in mind. This includes clean code, fast loading times, mobile optimization, and search engine friendly structure.";
    }
    
    if (message.includes('thank') || message.includes('thanks')) {
      return "You're welcome! Is there anything else you'd like to know about Craftrix Studio? I'm here to help!";
    }
    
    return "That's a great question! For detailed information about that topic, I'd recommend reaching out to our team directly through the contact form or calling us at +1 (555) 123-4567. They'll be happy to provide you with comprehensive answers.";
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputValue),
        isUser: false,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gray-900 text-white rounded-full shadow-lg hover:bg-gray-800 transition-all duration-200 z-50 flex items-center justify-center cursor-pointer"
      >
        {isOpen ? (
          <i className="ri-close-line text-xl w-6 h-6 flex items-center justify-center"></i>
        ) : (
          <i className="ri-chat-3-line text-xl w-6 h-6 flex items-center justify-center"></i>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 h-96 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 flex flex-col">
          {/* Chat Header */}
          <div className="bg-gray-900 text-white p-4 rounded-t-2xl">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                <i className="ri-customer-service-line w-4 h-4 flex items-center justify-center"></i>
              </div>
              <div>
                <h3 className="font-semibold text-sm">Craftrix Assistant</h3>
                <p className="text-xs text-gray-300">Online now</p>
              </div>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg text-sm whitespace-pre-line ${
                    message.isUser
                      ? 'bg-gray-900 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-800 px-3 py-2 rounded-lg text-sm">
                  <div className="flex space-x-1">
                    <div className="w-1 h-1 bg-gray-500 rounded-full animate-bounce"></div>
                    <div className="w-1 h-1 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-1 h-1 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="bg-gray-900 text-white px-3 py-2 rounded-lg hover:bg-gray-800 disabled:bg-gray-400 transition-colors whitespace-nowrap"
              >
                <i className="ri-send-plane-line w-4 h-4 flex items-center justify-center"></i>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}