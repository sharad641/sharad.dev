import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles, ChevronRight, Terminal, Cpu, Maximize2, Minimize2, RefreshCw } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { HERO_CONTENT, SERVICES, PROJECTS, FAQS, SOCIAL_LINKS } from '../constants';

// --- Types ---
type Message = {
    id: string;
    role: 'bot' | 'user';
    text: string;
    timestamp: Date;
    isTyping?: boolean;
};

// --- Knowledge Base Logic (Local RAG-lite) ---
const generateResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();

    // 1. Identity / Bio
    if (lowerQuery.includes('who are you') || lowerQuery.includes('about') || lowerQuery.includes('bio')) {
        return `I am reasonable simulation of ${HERO_CONTENT.badge}. \n\n${HERO_CONTENT.subheadline} \n\nI specialize in scalable platforms and AI integrations.`;
    }

    // 2. Services
    if (lowerQuery.includes('service') || lowerQuery.includes('offer') || lowerQuery.includes('skills')) {
        const serviceTitles = SERVICES.map(s => `• ${s.title}`).join("\n");
        return `I offer high-impact engineering services:\n\n${serviceTitles}\n\nWhich one would you like to discuss?`;
    }

    // 3. Projects
    if (lowerQuery.includes('project') || lowerQuery.includes('work') || lowerQuery.includes('portfolio') || lowerQuery.includes('built')) {
        const topProjects = PROJECTS.slice(0, 3).map(p => `• ${p.title} (${p.category})`).join("\n");
        return `Here are some recent deployments:\n\n${topProjects}\n\nAsk about a specific project for details.`;
    }

    // 4. Contact
    if (lowerQuery.includes('contact') || lowerQuery.includes('email') || lowerQuery.includes('hire') || lowerQuery.includes('book')) {
        return `Ready to initiate? \n\nYou can email at ${SOCIAL_LINKS.email.url.replace('mailto:', '')} or use the 'Book Strategy Call' button on the main dashboard.`;
    }

    // 5. Tech Stack
    if (lowerQuery.includes('react') || lowerQuery.includes('next') || lowerQuery.includes('node') || lowerQuery.includes('tech')) {
        return "My stack is optimized for speed and scale: \n\n• Frontend: React, Next.js, TypeScript, Tailwind \n• Backend: Node.js, Python/FastAPI \n• AI: OpenAI API, LangChain, Pinecone";
    }

    // Default Fallback
    return "I am trained on Sharad's portfolio data. Try asking about:\n\n• Recent Projects\n• Services Offered\n• Tech Stack\n• Booking Availability";
};

const SUGGESTED_ACTIONS = [
    { label: "View Projects", query: "Show me your projects" },
    { label: "Check Services", query: "What services do you offer?" },
    { label: "Book Call", query: "How can I book a call?" },
];

const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', role: 'bot', text: "System Online. \nI am Sharad's AI Assistant. How can I facilitate your inquiry?", timestamp: new Date() }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesContainerRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        if (messagesContainerRef.current) {
            const container = messagesContainerRef.current;
            container.scrollTop = container.scrollHeight;
        }
    };

    useEffect(() => {
        // Use requestAnimationFrame for smoother timing with layout updates
        requestAnimationFrame(() => {
            scrollToBottom();
            // Fallback timeout for varying render speeds
            setTimeout(scrollToBottom, 50);
        });
    }, [messages, isTyping, isOpen, isExpanded]);

    const handleSend = async (text: string) => {
        if (!text.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            text: text,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsTyping(true);

        // Simulate AI Processing
        setTimeout(() => {
            const responseText = generateResponse(text);
            const botMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'bot',
                text: responseText,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botMessage]);
            setIsTyping(false);
        }, 800 + Math.random() * 800);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend(inputValue);
        }
    };

    return (
        <>
            {/* Holographic Launcher */}
            <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full flex items-center justify-center transition-all group lg:bottom-10 lg:right-10"
                aria-label="Toggle Chatbot"
            >
                {/* Glowing Orbs Ring */}
                <span className="absolute inset-0 rounded-full border-2 border-indigo-500/30 group-hover:border-indigo-500/60 transition-colors"></span>
                <span className="absolute inset-0 rounded-full blur-md bg-indigo-600/20 group-hover:bg-indigo-600/40 transition-colors"></span>
                <span className="absolute -inset-1 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity scale-110"></span>

                {/* Core Gradient */}
                <div className={`absolute inset-1.5 rounded-full bg-gradient-to-br from-black to-zinc-900 flex items-center justify-center overflow-hidden border border-white/10 transition-transform duration-500 ${isOpen ? 'rotate-90' : 'rotate-0'}`}>
                    <div className="absolute inset-0 bg-indigo-500/10 animate-pulse-glow"></div>
                </div>

                {/* Icon */}
                <div className="relative z-10 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                    {isOpen ? <X className="w-6 h-6" /> : <Bot className="w-7 h-7" />}
                </div>
            </motion.button>

            {/* Glassmorphic Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.95, filter: "blur(10px)" }}
                        animate={isExpanded
                            ? { opacity: 1, y: 0, scale: 1, borderRadius: 0, filter: "blur(0px)" }
                            : { opacity: 1, y: 0, scale: 1, borderRadius: '24px', filter: "blur(0px)" }
                        }
                        exit={{ opacity: 0, y: 40, scale: 0.95, filter: "blur(10px)" }}
                        transition={{ duration: 0.4, type: "spring", stiffness: 300, damping: 30 }}
                        className={`
                            fixed z-50 bg-[#0a0a0a]/90 backdrop-blur-3xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden origin-bottom-right
                            ${isExpanded
                                ? 'inset-0 w-full h-full'
                                : 'bottom-[5.5rem] right-4 left-4 md:left-auto md:right-8 w-auto md:w-[420px] h-[70vh] md:h-[650px] md:max-h-[80vh] rounded-3xl'
                            }
                        `}
                    >
                        {/* Grid Background Overlay */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none opacity-20"></div>

                        {/* Header */}
                        <div className="relative p-5 border-b border-white/5 flex items-center justify-between bg-black/40 backdrop-blur-md z-10">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 border border-white/10">
                                        <Bot className="w-5 h-5 text-white" />
                                    </div>
                                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-black rounded-full animate-pulse"></div>
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-sm tracking-wide font-heading">AI ARCHITECT</h3>
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-1 h-1 rounded-full bg-indigo-400"></div>
                                        <p className="text-zinc-400 text-[10px] font-mono uppercase tracking-wider">v2.4.0 Online</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-1">
                                <button
                                    onClick={() => setIsExpanded(!isExpanded)}
                                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-zinc-400 hover:text-white hidden md:flex items-center justify-center group"
                                    title={isExpanded ? "Minimize" : "Maximize"}
                                >
                                    {isExpanded ? <Minimize2 className="w-4 h-4 group-hover:scale-110 transition-transform" /> : <Maximize2 className="w-4 h-4 group-hover:scale-110 transition-transform" />}
                                </button>
                                <button
                                    onClick={() => setMessages([{ id: '1', role: 'bot', text: "System Online. \nI am Sharad's AI Assistant. How can I facilitate your inquiry?", timestamp: new Date() }])}
                                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-zinc-400 hover:text-white group"
                                    title="Reset Chat"
                                >
                                    <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                                </button>
                                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-red-500/20 rounded-lg transition-colors text-zinc-400 hover:text-red-400">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div
                            ref={messagesContainerRef}
                            className="relative flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent overscroll-contain z-10"
                        >
                            {messages.map((msg, index) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.3 }}
                                    key={msg.id}
                                    className={`flex items-end gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                                >
                                    {msg.role === 'bot' && (
                                        <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/5 flex items-center justify-center flex-shrink-0 mb-1 shadow-md">
                                            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                                        </div>
                                    )}

                                    <div
                                        className={`max-w-[85%] md:max-w-[80%] p-4 rounded-2xl text-[14px] leading-relaxed shadow-sm backdrop-blur-sm border ${msg.role === 'user'
                                            ? 'bg-indigo-600/20 border-indigo-500/30 text-white rounded-br-sm'
                                            : 'bg-zinc-900/80 border-white/10 text-zinc-200 rounded-bl-sm'
                                            }`}
                                    >
                                        <p className="whitespace-pre-wrap break-words font-light">{msg.text}</p>
                                        <span className={`text-[10px] mt-2 block font-mono opacity-50 ${msg.role === 'user' ? 'text-indigo-200' : 'text-zinc-500'}`}>
                                            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}

                            {isTyping && (
                                <div className="flex items-end gap-3">
                                    <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/5 flex items-center justify-center flex-shrink-0 mb-1">
                                        <Cpu className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                                    </div>
                                    <div className="bg-zinc-900/80 border border-white/10 px-4 py-3.5 rounded-2xl rounded-bl-sm backdrop-blur-sm">
                                        <div className="flex gap-1.5 h-full items-center">
                                            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-[bounce_1s_infinite_0ms]"></span>
                                            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-[bounce_1s_infinite_200ms]"></span>
                                            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-[bounce_1s_infinite_400ms]"></span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Suggested Actions (Floating) */}
                        {!isTyping && messages[messages.length - 1]?.role === 'bot' && (
                            <div className="px-5 pb-3 flex flex-wrap gap-2 relative z-10">
                                {SUGGESTED_ACTIONS.map((action, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleSend(action.query)}
                                        className="px-4 py-2 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 rounded-full text-xs font-medium text-zinc-400 hover:text-white hover:border-indigo-500/30 transition-all shadow-sm backdrop-blur-sm group"
                                    >
                                        <span className="group-hover:text-indigo-400 transition-colors mr-1">&gt;</span> {action.label}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Input Area */}
                        <div className="p-4 bg-black/60 backdrop-blur-xl border-t border-white/10 z-20">
                            <div className="relative flex items-center gap-2">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Enter system command or query..."
                                    className="flex-1 bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-4 text-sm text-white focus:outline-none focus:border-indigo-500/50 focus:bg-zinc-900/80 transition-all placeholder:text-zinc-600 font-mono"
                                />
                                <button
                                    onClick={() => handleSend(inputValue)}
                                    disabled={!inputValue.trim()}
                                    className="p-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] transform active:scale-95"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Chatbot;
