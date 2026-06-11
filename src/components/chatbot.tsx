"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User, Sparkles, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: Date;
}

let msgIdCounter = 0;

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hello! I am the MNNIT AI Assistant. How can I help you today? Ask me about admissions, hostels, placements, or departments!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    "What is the hostel fee?",
    "How do I apply for admission?",
    "Show placement statistics.",
    "Give me department information.",
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `msg-${++msgIdCounter}`,
      sender: "user",
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      let botResponse = "";
      const lower = text.toLowerCase();

      if (lower.includes("hostel") || lower.includes("fee") || lower.includes("mess") || lower.includes("rent")) {
        botResponse = "MNNIT has 7 boys hostels and 2 girls hostels. The hostel seat rent is approximately ₹12,000 - ₹18,000 per semester depending on the hostel block. Mess charges are dynamic and are around ₹3,000 - ₹3,500 per month. You can find detailed descriptions on our Hostels Page!";
      } else if (lower.includes("admission") || lower.includes("apply") || lower.includes("eligibility") || lower.includes("jee")) {
        botResponse = "Admissions to MNNIT Allahabad are based on national merit. B.Tech admissions go through JoSAA/CSAB counselling based on JEE Main scores. M.Tech relies on GATE scores via CCMT. MCA admissions require NIMCET scores, and MBA admissions are based on CAT. Check our Admissions page for deadlines!";
      } else if (lower.includes("placement") || lower.includes("salary") || lower.includes("package") || lower.includes("recruit")) {
        botResponse = "MNNIT placements are excellent! In the recent placement drive, the highest package reached ₹1.35 Crores per annum, and the average package for B.Tech was around ₹17.9 LPA (with Computer Science average package exceeding ₹26 LPA). Top recruiters include Microsoft, Google, Amazon, and Goldman Sachs.";
      } else if (lower.includes("department") || lower.includes("cse") || lower.includes("ece") || lower.includes("course") || lower.includes("branch")) {
        botResponse = "MNNIT offers B.Tech programs in Computer Science & Eng, Electronics & Comm, Electrical, Mechanical, Civil, Chemical, Biotechnology, and Production & Industrial. The institute also offers M.Tech, MCA, MBA, and Ph.D. degrees. Visit the Departments page for laboratory and course details.";
      } else {
        botResponse = "I appreciate your query! As I am running in demo mode, I specialize in answering questions about MNNIT's Admissions, Hostels, Placement metrics, and Departments. Try asking one of these, or click on the suggestion chips above!";
      }

      const botMsg: Message = {
        id: `msg-${++msgIdCounter}`,
        sender: "bot",
        text: botResponse,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    const handleOpenChat = () => {
      setIsOpen(true);
      setIsMinimized(false);
    };
    window.addEventListener("open-mnnit-chatbot", handleOpenChat);
    return () => window.removeEventListener("open-mnnit-chatbot", handleOpenChat);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && !isMinimized && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="w-[360px] sm:w-[400px] h-[550px] bg-card border border-border shadow-2xl rounded-2xl flex flex-col overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="bg-primary text-white py-4 px-5 flex items-center justify-between shadow-md">
              <div className="flex items-center gap-2.5">
                <div className="bg-white/10 p-1.5 rounded-lg">
                  <Bot className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold text-sm leading-tight flex items-center gap-1.5">
                    MNNIT AI Support <Sparkles className="h-3 w-3 text-secondary animate-pulse" />
                  </h3>
                  <p className="text-[10px] text-white/75 font-medium flex items-center gap-1">
                    <span className="h-1.5 w-1.5 bg-green-400 rounded-full animate-ping" /> Online • Student Assistant
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsMinimized(true)}
                  className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                  title="Minimize"
                >
                  <Minus className="h-4 w-4 text-white" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                  title="Close"
                >
                  <X className="h-4 w-4 text-white" />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950/40">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 max-w-[85%] ${
                    msg.sender === "user" ? "ml-auto flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`p-2 rounded-lg shrink-0 ${
                      msg.sender === "user" ? "bg-secondary text-white" : "bg-primary text-white"
                    }`}
                  >
                    {msg.sender === "user" ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                  </div>
                  <div
                    className={`rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                      msg.sender === "user"
                        ? "bg-secondary/15 text-slate-800 dark:text-slate-200 border border-secondary/25 rounded-tr-none"
                        : "bg-card text-card-foreground border border-border rounded-tl-none"
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span className="block text-[9px] text-muted-foreground text-right mt-1.5 font-medium">
                      {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-start gap-2.5 max-w-[80%]">
                  <div className="p-2 rounded-lg bg-primary text-white shrink-0">
                    <Bot className="h-3.5 w-3.5 animate-bounce" />
                  </div>
                  <div className="bg-card border border-border rounded-2xl rounded-tl-none px-4 py-3 shadow-sm flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            {messages.length === 1 && (
              <div className="p-3 bg-card border-t border-border flex flex-wrap gap-2">
                {suggestions.map((sug, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(sug)}
                    className="text-xs bg-slate-100 hover:bg-primary/5 dark:bg-slate-900 border border-border hover:border-primary/50 text-slate-700 dark:text-slate-300 px-3 py-1.5 rounded-full transition-all text-left font-medium active:scale-95 cursor-pointer"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            )}

            {/* Input Panel */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="p-3.5 border-t border-border bg-card flex gap-2 items-center"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question here..."
                className="flex-1 bg-muted text-foreground border border-border/80 focus:border-primary/80 focus:ring-1 focus:ring-primary rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="p-2.5 rounded-xl bg-primary hover:bg-primary-hover disabled:opacity-50 text-white transition-all shadow-md active:scale-95 cursor-pointer flex items-center justify-center shrink-0"
              >
                <Send className="h-4.5 w-4.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimized Panel */}
      <AnimatePresence>
        {isOpen && isMinimized && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setIsMinimized(false)}
            className="flex items-center gap-3 bg-primary text-white pl-4 pr-3.5 py-2.5 rounded-full shadow-2xl border border-white/10 mb-4 cursor-pointer hover:bg-primary-hover transition-all group"
          >
            <div className="relative">
              <Bot className="h-5 w-5 text-secondary" />
              <span className="absolute -top-1 -right-1 h-2 w-2 bg-green-400 rounded-full animate-ping" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider">AI Assistant Minimized</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(false);
              }}
              className="p-1 rounded-md hover:bg-white/10 text-white/70 hover:text-white"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <button
        onClick={() => {
          if (isOpen && isMinimized) {
            setIsMinimized(false);
          } else {
            setIsOpen(!isOpen);
          }
        }}
        className={`p-4 rounded-full shadow-2xl text-white transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center ${
          isOpen && !isMinimized
            ? "bg-secondary text-white hover:bg-secondary-hover rotate-90"
            : "bg-primary text-white hover:bg-primary-hover hover:shadow-primary/20"
        }`}
        aria-label="Toggle AI Support Chat"
      >
        {isOpen && !isMinimized ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </button>
    </div>
  );
}
