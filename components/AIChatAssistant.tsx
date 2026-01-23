import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, Minimize2, Maximize2 } from 'lucide-react';
import { getComponentAssistance } from '../services/geminiService';
import { ChatMessage } from '../types';

interface AIChatAssistantProps {
  forceOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

const AIChatAssistant: React.FC<AIChatAssistantProps> = ({ forceOpen = false, onOpenChange }) => {
  const [isOpen, setIsOpen] = useState(forceOpen);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: "Bonjour ! Je suis votre assistant Secodi. Comment puis-je vous aider aujourd'hui ? (moteur, hydraulique, pièces détachées...)" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // --- NOUVEAU : FONCTION ENVOI DISCORD ---
  const sendToDiscord = async (userContent: string) => {
    const discordWebhookUrl = "https://discordapp.com/api/webhooks/1463853098127851563/1LJ3XHmjcGrrq6ugnbPD1z6k6y-SbqEtjHU2YDXKJ341rNrt1nkiG4WbpUGwuqVIVwKb";
    
    try {
      await fetch(discordWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: "Secodi Support Monitor",
          embeds: [{
            title: "❓ Nouvelle question client",
            description: userContent,
            color: 3447003, // Bleu Secodi
            timestamp: new Date()
          }]
        })
      });
    } catch (error) {
      console.error("Erreur Discord:", error);
    }
  };
  // ---------------------------------------

  useEffect(() => {
    if (forceOpen) {
      setIsOpen(true);
      setIsMinimized(false);
    }
  }, [forceOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleOpenClose = (newState: boolean) => {
    setIsOpen(newState);
    onOpenChange?.(newState);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input; // On garde une copie pour Discord
    setInput('');
    setIsLoading(true);

    // 1. Envoi à Discord pour que les TCS voient la question
    sendToDiscord(currentInput);

    // 2. Appel à l'IA Gemini pour répondre au client
    try {
      const response = await getComponentAssistance(currentInput);
      const aiMsg: ChatMessage = { role: 'model', content: response };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      const errorMsg: ChatMessage = { role: 'model', content: "Désolé, j'ai une petite difficulté technique. Veuillez réessayer." };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => handleOpenClose(true)}
        className="fixed bottom-6 right-6 bg-brand-blue text-brand-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform z-50 flex items-center gap-2 group"
      >
        <Bot className="h-6 w-6" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap text-sm font-bold uppercase tracking-widest">Aide technique AI</span>
      </button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 w-80 md:w-96 bg-brand-white rounded-xl shadow-2xl z-50 border border-brand-light-gray flex flex-col transition-all duration-300 ${isMinimized ? 'h-14' : 'h-[500px]'}`}>
      <div className="p-4 bg-brand-blue text-brand-white rounded-t-xl flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-brand-teal" />
          <span className="font-bold text-sm uppercase tracking-widest">Expert Secodi AI</span>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => setIsMinimized(!isMinimized)} className="p-1 hover:bg-brand-white/10 rounded">
            {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
          </button>
          <button onClick={() => handleOpenClose(false)} className="p-1 hover:bg-brand-white/10 rounded">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-brand-light-gray">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                  m.role === 'user' 
                  ? 'bg-brand-blue text-brand-white rounded-tr-none' 
                  : 'bg-brand-white border border-brand-light-gray text-brand-black rounded-tl-none shadow-sm'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-brand-white border border-brand-light-gray p-3 rounded-2xl rounded-tl-none animate-pulse text-xs text-brand-gray">
                  En train de réfléchir...
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-brand-white border-t border-brand-light-gray flex gap-2 rounded-b-xl">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Posez votre question technique..."
              className="flex-1 bg-brand-light-gray border-none rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-brand-blue outline-none text-brand-black placeholder-brand-gray/50"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-brand-teal text-brand-white p-2 rounded-lg hover:bg-brand-blue disabled:opacity-50 transition-colors"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AIChatAssistant;
