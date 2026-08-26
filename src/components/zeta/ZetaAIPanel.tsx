import React, { useState, useRef, useEffect } from 'react';
import { X, CornerDownLeft, Bot, User, Info, MessageSquare } from 'lucide-react';
import { DEMO_MODE } from '../../config';
import { ZetaIcon } from "./ZetaIcon";

interface ZetaAIPanelProps {
  isOpen: boolean;
  onOpen?: () => void;
  onClose: () => void;
}

interface Message {
  id: string;
  sender: 'zeta' | 'user';
  text: string;
  isHtml?: boolean;
}

export const ZetaAIPanel: React.FC<ZetaAIPanelProps> = ({ isOpen, onClose, onOpen }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'zeta',
      text: 'Hello. I am Zeta AI, your warehouse operations assistant. How can I help you today?'
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    "What needs attention today?",
    "What is low in stock?",
    "Which orders are delayed?",
    "Show today's receiving activity."
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const newMsg: Message = { id: Date.now().toString(), sender: 'user', text };
    setMessages(prev => [...prev, newMsg]);
    setInput('');

    setTimeout(() => {
      const lowerText = text.toLowerCase();
      let responseText = "";
      let isHtml = false;
      
      if (lowerText.match(/^(hi|hello|hey|greetings|good morning|good afternoon)/)) {
        responseText = `Hi! I'm Zeta, Acrely WMS's AI assistant.<br/><br/>Zeta AI is currently under development and isn't fully available yet. We're working on bringing the assistant into Acrely WMS.<br/><br/>Want updates when it launches?<br/>Follow Acrely WMS on LinkedIn to stay updated:<br/><a href="https://www.linkedin.com/company/acrelywms/" target="_blank" class="text-blue-500 hover:underline">https://www.linkedin.com/company/acrelywms/</a>`;
        isHtml = true;
      } else if (lowerText.includes("attention")) {
        responseText = `3 exceptions require attention.<br/><br/>
        <div class="space-y-2">
          <div class="flex items-center gap-2"><span class="text-red-500">🔴</span> <strong>SO-20491</strong></div>
          <div class="text-xs text-slate-500 ml-6">Dispatch cutoff approaching.</div>
          
          <div class="flex items-center gap-2 mt-2"><span class="text-orange-500">🟠</span> <strong>AC-2048</strong></div>
          <div class="text-xs text-slate-500 ml-6">Inventory approaching reorder threshold.</div>
          
          <div class="flex items-center gap-2 mt-2"><span class="text-yellow-500">🟡</span> <strong>PO-10482</strong></div>
          <div class="text-xs text-slate-500 ml-6">Receiving requires attention.</div>
        </div>
        <br/>
        <button class="w-full mt-2 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded font-medium text-sm transition-colors">View Exceptions</button>`;
        isHtml = true;
      } else if (lowerText.includes("delayed")) {
        responseText = `2 orders are currently at risk.<br/><br/>
        <div class="space-y-3">
          <div>
            <strong>SO-20491</strong><br/>
            <span class="text-xs text-slate-500">42 minutes to cutoff.</span>
          </div>
          <div>
            <strong>SO-20477</strong><br/>
            <span class="text-xs text-slate-500">1h 18m to cutoff.</span>
          </div>
        </div>`;
        isHtml = true;
      } else {
        responseText = `Thanks for your question! I'm Zeta, the AI assistant for Acrely WMS. I am currently under development and don't have live access to your warehouse data just yet. Stay tuned for future updates!`;
      }

      const zetaMsg: Message = { id: (Date.now() + 1).toString(), sender: 'zeta', text: responseText, isHtml };
      setMessages(prev => [...prev, zetaMsg]);
    }, 600);
  };

  return (
    <>
      {/* Floating Launcher Button - only visible when CLOSED */}
      {!isOpen && (
        <button 
          onClick={() => {
            if (onOpen) onOpen();
            
          }}
          className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ring-4 ring-blue-50 dark:ring-blue-900/30 group"
          aria-label="Open Zeta AI Chat"
        >
          <ZetaIcon className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
          </span>
        </button>
      )}

      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-[100] lg:hidden" 
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      
      {/* Chat Panel */}
      <div className={`fixed inset-y-0 lg:top-[72px] lg:bottom-6 lg:rounded-2xl right-0 lg:right-6 z-[110] w-full lg:w-[400px] bg-white dark:bg-[#0F172A] shadow-2xl flex flex-col border border-slate-200 dark:border-slate-800 transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-[120%]'}`}>
        
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-slate-100 dark:border-slate-800 bg-blue-50/50 dark:bg-blue-900/10 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-200 dark:shadow-blue-900/20">
              <ZetaIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-white leading-none">Zeta AI</h2>
                <span className="text-[9px] font-bold tracking-wider text-blue-700 bg-blue-100 dark:bg-blue-900/40 dark:text-blue-300 px-1.5 py-0.5 rounded uppercase">Preview</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium mt-1">Your warehouse operations assistant</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-white dark:hover:bg-slate-800 rounded-lg transition-colors shadow-sm bg-transparent border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-white dark:bg-[#0F172A]">
          {messages.map(msg => (
            <div key={msg.id} className={`flex gap-3 max-w-[90%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                msg.sender === 'user' 
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300' 
                  : 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`px-4 py-3 text-[13px] leading-relaxed shadow-sm ${
                msg.sender === 'user' 
                  ? 'bg-blue-600 text-white rounded-2xl rounded-tr-sm' 
                  : 'bg-white border border-slate-100 dark:border-slate-800 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 rounded-2xl rounded-tl-sm'
              }`}>
                {msg.isHtml ? (
                  <div dangerouslySetInnerHTML={{ __html: msg.text }} />
                ) : (
                  msg.text
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-[#0F172A] rounded-b-2xl">
          {/* Suggested Prompts */}
          <div className="mb-3 flex flex-wrap gap-2">
            {suggestedQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => handleSend(q)}
                className="text-left text-[11px] px-3 py-1.5 bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-200 dark:bg-slate-800/50 dark:hover:bg-blue-900/20 dark:border-slate-700 dark:hover:border-blue-800/50 text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 rounded-full transition-colors shadow-sm"
              >
                {q}
              </button>
            ))}
          </div>
          
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
            className="relative flex items-center"
          >
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Zeta about your warehouse..."
              className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm rounded-xl pl-4 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white placeholder:text-slate-400 shadow-inner"
            />
            <button 
              type="submit"
              disabled={!input.trim()}
              className="absolute right-2 p-1.5 bg-blue-600 text-white rounded-lg disabled:opacity-50 disabled:bg-slate-300 dark:disabled:bg-slate-700 transition-colors shadow-sm"
            >
              <CornerDownLeft className="w-4 h-4" />
            </button>
          </form>
          
          <div className="mt-3 flex items-start gap-1.5 text-slate-400 justify-center">
            <Info className="w-3 h-3 mt-0.5 shrink-0" />
            <p className="text-[10px] leading-tight text-center">
              ZETA AI PREVIEW: Responses shown in this demo use sample warehouse data.
            </p>
          </div>
        </div>

      </div>
    </>
  );
};
