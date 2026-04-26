"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Phone } from "lucide-react";

export function FloatingWidgets() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! How can we help you elevate your digital presence today?", isBot: true }
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { text: inputValue, isBot: false }]);
    setInputValue("");

    // Simulate bot response
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { text: "Thanks for reaching out! Our team will get back to you shortly. You can also reach us directly via WhatsApp.", isBot: true }
      ]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 pointer-events-none">

      {/* Chat Window */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="w-80 sm:w-96 bg-surface border border-border rounded-2xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col"
          >
            {/* Header */}
            <div className="p-4 bg-background border-b border-border flex justify-between items-center relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-r from-aurora-violet/10 to-aurora-cyan/10 pointer-events-none" />
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="font-clash font-semibold text-primary">SKS Assistant</span>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="text-muted hover:text-primary transition-colors relative z-10"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 flex flex-col gap-4 bg-background/50">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`max-w-[85%] p-3 rounded-xl text-sm leading-relaxed ${
                    msg.isBot
                      ? "bg-surface border border-border text-primary self-start rounded-tl-none"
                      : "bg-primary text-background self-end rounded-tr-none font-medium"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="p-4 bg-background border-t border-border flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 bg-surface border border-border rounded-lg px-4 py-2 text-sm text-primary outline-none focus:border-aurora-cyan/50 transition-colors"
              />
              <button
                type="submit"
                className="p-2 bg-primary text-background rounded-lg hover:bg-white/90 transition-colors flex items-center justify-center"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-3 pointer-events-auto">
        {/* WhatsApp Button */}
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="https://wa.me/1234567890" // Replace with actual number
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-surface border border-border rounded-full flex items-center justify-center shadow-lg hover:border-green-500/50 hover:bg-green-500/10 transition-all group relative"
        >
          <Phone className="text-muted group-hover:text-green-500 transition-colors" size={24} />
          {/* Tooltip */}
          <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-surface border border-border rounded-lg text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
            WhatsApp Us
          </div>
        </motion.a>

        {/* Chatbot Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="w-14 h-14 bg-primary text-background rounded-full flex items-center justify-center shadow-lg hover:bg-white/90 transition-all group relative"
        >
          {isChatOpen ? <X size={24} /> : <MessageSquare size={24} />}
           {/* Tooltip */}
           {!isChatOpen && (
             <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-surface border border-border rounded-lg text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
               Chat with us
             </div>
           )}
        </motion.button>
      </div>

    </div>
  );
}