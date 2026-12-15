import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Minimize2, Send, RotateCcw, Copy, ExternalLink, Leaf, AlertCircle } from 'lucide-react';

export default function EcoBuddyChat({ onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm EcoBuddy 🌿\n\nI'm your sustainability assistant. I can help you discover greener alternatives, compare products, understand environmental impact, and evaluate environmental claims." }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const suggestions = [
    "Find sustainable products under ₹500.",
    "Compare two products.",
    "Calculate my carbon footprint.",
    "Check an environmental claim.",
    "Explain a product's sustainability score.",
    "Help me use EcoChoice AI."
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (text) => {
    const messageText = text || input.trim();
    if (!messageText || isLoading) return;

    setInput('');
    const newMessages = [...messages, { role: 'user', content: messageText }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:8000/api/v1/chat/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages })
      });

      const data = await response.json();
      if (data.error) {
        setMessages([...newMessages, { role: 'assistant', content: data.error, isError: true }]);
      } else {
        setMessages([...newMessages, { role: 'assistant', content: data.response }]);
      }
    } catch (error) {
      setMessages([...newMessages, { role: 'assistant', content: "Network error: Unable to reach EcoBuddy. Please ensure the backend is running.", isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([{ role: 'assistant', content: "Hi! I'm EcoBuddy 🌿\n\nI'm your sustainability assistant. I can help you discover greener alternatives, compare products, understand environmental impact, and evaluate environmental claims." }]);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  // Helper to parse basic markdown and render simple links for navigation
  const renderMessageContent = (content) => {
    // Regex to match [text](#link) or **text**
    const parts = content.split(/(\[.*?\]\(#.*?\))|(\*\*.*?\*\*)/g).filter(Boolean);
    
    return (
      <span className="whitespace-pre-wrap">
        {parts.map((part, i) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={i}>{part.slice(2, -2)}</strong>;
          }
          if (part.startsWith('[') && part.includes('](#')) {
            const match = part.match(/\[(.*?)\]\(#(.*?)\)/);
            if (match) {
              const [_, text, route] = match;
              return (
                <button 
                  key={i} 
                  onClick={() => onNavigate(route)} 
                  className="text-[#14532D] font-black underline hover:text-emerald-500 transition-colors inline-flex items-center gap-1"
                >
                  {text} <ExternalLink className="w-3 h-3 inline" />
                </button>
              );
            }
          }
          return <span key={i}>{part}</span>;
        })}
      </span>
    );
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => { setIsOpen(true); setIsMinimized(false); }}
        className="fixed bottom-6 right-6 w-[56px] h-[56px] bg-[#059669] hover:bg-[#047857] text-white rounded-full flex items-center justify-center shadow-[0_10px_40px_-10px_rgba(5,150,105,0.8)] hover:shadow-[0_10px_40px_-5px_rgba(5,150,105,1)] transition-all hover:scale-105 z-[100] group outline-none focus:ring-4 focus:ring-emerald-300"
        aria-label="Open EcoBuddy AI chat"
        title="Chat with EcoBuddy AI"
      >
        <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
        <span className="absolute right-full mr-4 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat with EcoBuddy AI
        </span>
      </button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 z-[100] flex flex-col bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden transition-all duration-300 ${isMinimized ? 'w-[320px] h-[60px]' : 'w-[400px] h-[600px] max-h-[85vh]'}`}>
      
      {/* Header */}
      <div className="bg-[#14532D] text-white px-5 py-3 flex items-center justify-between shrink-0 cursor-pointer" onClick={() => isMinimized && setIsMinimized(false)}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center border border-white/30">
            <Leaf className="w-4 h-4 text-emerald-300" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm leading-tight">EcoBuddy AI</h3>
            {!isMinimized && <p className="text-emerald-200/80 text-[10px] font-medium leading-tight">Your sustainability assistant</p>}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={(e) => { e.stopPropagation(); setIsMinimized(!isMinimized); }} className="p-1.5 hover:bg-white/20 rounded-md transition-colors" title={isMinimized ? "Expand" : "Minimize"}>
            <Minimize2 className="w-4 h-4" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); setIsOpen(false); }} className="p-1.5 hover:bg-white/20 rounded-md transition-colors text-emerald-200 hover:text-white" title="Close">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Chat Area */}
          <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-5 bg-slate-50/50 scroll-smooth">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed relative group ${
                  msg.role === 'user' 
                    ? 'bg-[#059669] text-white rounded-br-sm shadow-md' 
                    : msg.isError 
                      ? 'bg-red-50 text-red-700 border border-red-100 rounded-bl-sm' 
                      : 'bg-white text-slate-800 border border-slate-100 shadow-sm rounded-bl-sm'
                }`}>
                  {msg.isError && <AlertCircle className="w-4 h-4 inline-block mr-1.5 mb-0.5" />}
                  {renderMessageContent(msg.content)}
                  
                  {msg.role === 'assistant' && !msg.isError && (
                    <button 
                      onClick={() => copyToClipboard(msg.content)}
                      className="absolute -right-8 bottom-0 p-1.5 text-slate-300 hover:text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity bg-white border border-slate-100 rounded shadow-sm"
                      title="Copy response"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
            
            {/* Typing indicator */}
            {isLoading && (
              <div className="flex items-start">
                <div className="bg-white border border-slate-100 shadow-sm px-4 py-3.5 rounded-2xl rounded-bl-sm flex items-center gap-1.5 w-[70px]">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce"></div>
                </div>
              </div>
            )}
            
            {/* Suggestions (only show if few messages) */}
            {messages.length < 3 && !isLoading && (
              <div className="mt-2 flex flex-wrap gap-2 justify-end">
                {suggestions.map((sug, i) => (
                  <button 
                    key={i} 
                    onClick={() => handleSend(sug)}
                    className="text-left bg-white border border-emerald-100 text-emerald-700 hover:bg-emerald-50 text-[11px] font-bold px-3 py-2 rounded-xl transition-colors shadow-sm"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Action Bar */}
          {(messages.length > 1 || isLoading) && (
            <div className="bg-slate-50 border-t border-slate-100 px-3 py-1.5 flex justify-between items-center text-[11px]">
               <button onClick={clearChat} className="text-slate-500 font-bold hover:text-red-500 flex items-center gap-1">
                 <RotateCcw className="w-3 h-3"/> Clear Chat
               </button>
               {messages[messages.length-1]?.isError && (
                 <button onClick={() => handleSend(messages[messages.length-2].content)} className="text-emerald-600 font-bold hover:text-emerald-800">
                   Retry last message
                 </button>
               )}
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-slate-100">
            <div className="relative flex items-center">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask EcoBuddy..."
                className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 focus:bg-white transition-all rounded-xl pl-4 pr-12 py-3 text-sm resize-none custom-scrollbar outline-none text-slate-800 font-medium"
                rows="1"
                style={{ minHeight: '44px', maxHeight: '120px' }}
                disabled={isLoading}
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isLoading}
                className="absolute right-1.5 bottom-1.5 w-8 h-8 flex items-center justify-center bg-[#059669] hover:bg-[#047857] text-white rounded-lg disabled:opacity-40 disabled:hover:bg-[#059669] transition-colors"
              >
                <Send className="w-4 h-4 ml-0.5" />
              </button>
            </div>
            <div className="text-center mt-2">
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">EcoBuddy AI Assistant</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
