import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, MessageSquare, Send, Sparkles, X } from 'lucide-react';
import {
  achievementsList,
  chatbotQuickQuestions,
  educationList,
  personalInfo,
  projectsList,
  skillCategories,
} from '../data/portfolioData';

function generateRuleBasedReply(input) {
  const q = input.toLowerCase();

  if (q.includes('who') || q.includes('shikha') || q.includes('about') || q.includes('intro')) {
    return `${personalInfo.name} is a ${personalInfo.degree} student at ${personalInfo.college} in ${personalInfo.location}. She is passionate about web development, software engineering, and building creative digital experiences.`;
  }

  if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('language')) {
    const summary = skillCategories
      .map((cat) => `${cat.title}: ${cat.skills.join(', ')}`)
      .join(' | ');
    return `Here are Shikha's technical skills — ${summary}.`;
  }

  if (q.includes('project') || q.includes('work') || q.includes('built') || q.includes('portfolio')) {
    const names = projectsList.map((p) => `${p.title} (${p.category})`).join(', ');
    return `Shikha has worked on projects including ${names}. You can explore each project card in the Projects section above.`;
  }

  if (q.includes('education') || q.includes('college') || q.includes('school') || q.includes('degree') || q.includes('hsc') || q.includes('ssc')) {
    const eduLines = educationList
      .map((e) => (e.score ? `${e.level} at ${e.institution} (${e.score})` : `${e.level} at ${e.institution}`))
      .join('; ');
    return `Shikha's educational background: ${eduLines}.`;
  }

  if (q.includes('contact') || q.includes('email') || q.includes('github') || q.includes('linkedin') || q.includes('reach')) {
    return `You can reach Shikha via email at ${personalInfo.email}, on GitHub (${personalInfo.github}), or on LinkedIn (${personalInfo.linkedin}).`;
  }

  if (q.includes('achievement') || q.includes('award') || q.includes('hackathon') || q.includes('olympiad') || q.includes('moscow')) {
    const ach = achievementsList.map((a) => a.title).join('; ');
    return `Shikha's verified achievements include: ${ach}. You can view them on the dedicated Achievements page!`;
  }

  if (q.includes('intern') || q.includes('available') || q.includes('hire') || q.includes('opportunity') || q.includes('job')) {
    return `Shikha is a Computer Engineering student actively building her skills in full-stack and backend development. For internship or collaboration inquiries, please reach out directly via email (${personalInfo.email}) or LinkedIn.`;
  }

  return `I'm the portfolio assistant for ${personalInfo.name} (rule-based using her verified portfolio data). Try asking about her background, technical skills, projects, education, or contact details!`;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hi! I'm Ask AI – Shikha, a rule-based portfolio assistant. Ask me anything about Shikha's education, skills, projects, or contact details.",
    },
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg = { id: Date.now(), sender: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const replyText = generateRuleBasedReply(trimmed);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: 'bot', text: replyText },
      ]);
      setIsTyping(false);
    }, 550);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="mb-4 w-[330px] sm:w-[390px] rounded-3xl overflow-hidden border border-cyan-400/30 bg-[#070b18]/92 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.75)] flex flex-col max-h-[540px]"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-cyan-500/20 via-blue-600/20 to-purple-600/20 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(34,211,238,0.5)]">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                    Ask AI – Shikha
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  </h3>
                  <p className="text-[11px] font-mono text-cyan-300">
                    Portfolio Assistant
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chatbot"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[220px]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-br-sm'
                        : 'bg-white/8 border border-white/10 text-slate-200 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/8 border border-white/10 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce"
                      style={{ animationDelay: '0.15s' }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce"
                      style={{ animationDelay: '0.3s' }}
                    />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Question Chips */}
            <div className="px-4 py-2.5 border-t border-white/10 bg-[#050814]/60">
              <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                Quick Questions
              </p>
              <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                {chatbotQuickQuestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="px-2.5 py-1 rounded-lg text-[11px] bg-white/5 hover:bg-cyan-500/15 border border-white/10 hover:border-cyan-400/40 text-slate-300 hover:text-cyan-200 transition-colors cursor-pointer text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-white/10 bg-[#040610] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Shikha..."
                className="flex-1 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                aria-label="Send question"
                disabled={!input.trim() || isTyping}
                className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white disabled:opacity-40 hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Circular Glowing Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open Ask AI – Shikha chatbot"
        className="relative group w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 text-white flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.55)] cursor-pointer"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-cyan-400/40 animate-ping opacity-30"
        />
        {isOpen ? (
          <X className="w-6 h-6 relative z-10" />
        ) : (
          <MessageSquare className="w-6 h-6 relative z-10" />
        )}
      </motion.button>
    </div>
  );
}
