import { useState, useEffect, useRef, useCallback } from 'react';
import { MessageCircle, X, Send, Loader2, ArrowLeft, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { chatApi } from '@/lib/api';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  streaming?: boolean;
}

const STORAGE_KEY = 'autostacks_chat_session';
const AGENT_ROLE = 'AI Support Specialist';

interface Agent { name: string; img: string; }

const AGENTS: Agent[] = [
  { name: 'Mahi', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face&auto=format&q=80' },
  { name: 'Emma', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face&auto=format&q=80' },
  { name: 'Olivia', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face&auto=format&q=80' },
  { name: 'Sophia', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face&auto=format&q=80' },
  { name: 'James', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face&auto=format&q=80' },
  { name: 'Daniel', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face&auto=format&q=80' },
  { name: 'Alex', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face&auto=format&q=80' },
  { name: 'Ryan', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=face&auto=format&q=80' },
];

function getOrCreateAgent(): Agent {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const data = JSON.parse(saved);
      if (data.agent_name && data.agent_img) return { name: data.agent_name, img: data.agent_img };
    } catch {}
  }
  const agent = AGENTS[Math.floor(Math.random() * AGENTS.length)];
  const existing = saved ? JSON.parse(saved) : {};
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...existing, agent_name: agent.name, agent_img: agent.img }));
  return agent;
}

function useIsMobile() {
  const [m, setM] = useState(window.innerWidth < 768);
  useEffect(() => {
    const h = () => setM(window.innerWidth < 768);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);
  return m;
}

function renderContent(text: string) {
  const lines = text.split('\n');
  const elements: JSX.Element[] = [];
  let listItems: string[] = [];
  let listType: 'ul' | 'ol' | null = null;
  const flushList = () => {
    if (listItems.length > 0 && listType) {
      const Tag = listType;
      elements.push(
        <Tag key={elements.length} className={listType === 'ul' ? 'list-disc pl-4 my-1 space-y-0.5' : 'list-decimal pl-4 my-1 space-y-0.5'}>
          {listItems.map((item, i) => <li key={i} dangerouslySetInnerHTML={{ __html: inlineFormat(item) }} />)}
        </Tag>
      );
      listItems = [];
      listType = null;
    }
  };
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (/^[-*•]\s/.test(trimmed)) { if (listType !== 'ul') flushList(); listType = 'ul'; listItems.push(trimmed.replace(/^[-*•]\s/, '')); continue; }
    if (/^\d+[.)]\s/.test(trimmed)) { if (listType !== 'ol') flushList(); listType = 'ol'; listItems.push(trimmed.replace(/^\d+[.)]\s/, '')); continue; }
    flushList();
    if (!trimmed) continue;
    if (trimmed.startsWith('### ')) elements.push(<h4 key={elements.length} className="font-semibold text-sm mt-2 mb-0.5">{trimmed.slice(4)}</h4>);
    else if (trimmed.startsWith('## ')) elements.push(<h3 key={elements.length} className="font-semibold mt-2 mb-0.5">{trimmed.slice(3)}</h3>);
    else elements.push(<p key={elements.length} className="my-0.5" dangerouslySetInnerHTML={{ __html: inlineFormat(trimmed) }} />);
  }
  flushList();
  return <>{elements}</>;
}

function inlineFormat(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code class="bg-black/10 dark:bg-white/10 px-1 py-0.5 rounded text-xs">$1</code>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank" class="underline text-blue-400 hover:text-blue-300">$1</a>');
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [sessionId, setSessionId] = useState<string>('');
  const [showPulse, setShowPulse] = useState(true);
  const [showTooltip, setShowTooltip] = useState(false);
  const [agent] = useState<Agent>(getOrCreateAgent);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) { try { setSessionId(JSON.parse(saved).session_id || ''); } catch {} }
  }, []);

  useEffect(() => {
    if (isOpen && sessionId && messages.length === 0) {
      chatApi.history(sessionId).then((data) => {
        if (data.messages?.length) setMessages(data.messages.map((m: any) => ({ role: m.role, content: m.content })));
      }).catch(() => {});
    }
  }, [isOpen, sessionId]);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);
  useEffect(() => { if (isOpen) setTimeout(() => inputRef.current?.focus(), 200); }, [isOpen]);

  useEffect(() => {
    const t1 = setTimeout(() => setShowPulse(false), 10000);
    const t2 = setTimeout(() => setShowTooltip(true), 3000);
    const t3 = setTimeout(() => setShowTooltip(false), 10000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  useEffect(() => {
    if (isMobile && isOpen) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [isMobile, isOpen]);

  const doStream = useCallback(async (text: string) => {
    try {
      let fullContent = '';
      for await (const event of chatApi.sendMessage({ message: text, session_id: sessionId })) {
        if (event.type === 'session') {
          setSessionId(event.session_id);
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ session_id: event.session_id }));
        } else if (event.type === 'token') {
          fullContent += event.content;
          setMessages(prev => {
            const u = [...prev]; const l = u[u.length - 1];
            if (l?.role === 'assistant') u[u.length - 1] = { ...l, content: fullContent, streaming: true };
            return u;
          });
        } else if (event.type === 'done') {
          setMessages(prev => {
            const u = [...prev]; const l = u[u.length - 1];
            if (l?.role === 'assistant') u[u.length - 1] = { ...l, streaming: false };
            return u;
          });
        }
      }
    } catch {
      setMessages(prev => {
        const u = [...prev]; const l = u[u.length - 1];
        if (l?.role === 'assistant') u[u.length - 1] = { role: 'assistant', content: "Sorry, I'm having trouble connecting. Please try again!" };
        return u;
      });
    } finally { setIsStreaming(false); }
  }, [sessionId]);

  const sendMessage = useCallback(async () => {
    const text = input.trim();
    if (!text || isStreaming) return;
    setInput('');
    if (inputRef.current) { inputRef.current.style.height = 'auto'; }
    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setIsStreaming(true);
    setMessages(prev => [...prev, { role: 'assistant', content: '', streaming: true }]);
    doStream(text);
  }, [input, isStreaming, doStream]);

  const quickSend = useCallback((text: string) => {
    if (isStreaming) return;
    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setIsStreaming(true);
    setMessages(prev => [...prev, { role: 'assistant', content: '', streaming: true }]);
    doStream(text);
  }, [isStreaming, doStream]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const isDark = document.documentElement.classList.contains('dark-mode');

  const panelBg = isDark ? '#0a0a0a' : '#ffffff';
  const msgBg = isDark ? '#0a0a0a' : '#fafafa';
  const inputAreaBg = isDark ? '#0f0f0f' : '#ffffff';
  const border = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const assistBg = isDark ? '#161616' : '#f4f4f5';
  const txt = isDark ? '#f0f0f0' : '#18181b';
  const txtSub = isDark ? '#71717a' : '#71717a';

  return (
    <>
      {/* ─── PANEL ─── */}
      {isOpen && (
        <div
          className="flex flex-col"
          style={isMobile ? {
            position: 'fixed', inset: 0, zIndex: 99999, background: panelBg,
          } : {
            position: 'fixed', bottom: 92, right: 20, zIndex: 99999,
            width: 400, maxHeight: 'calc(100vh - 120px)', height: 600,
            borderRadius: 16,
            boxShadow: '0 24px 48px -12px rgba(0,0,0,0.25)',
            background: panelBg,
            overflow: 'hidden',
            border: `1px solid ${border}`,
          }}
        >
          {/* ── HEADER ── */}
          <div
            className="flex-shrink-0 flex items-center gap-3"
            style={{
              padding: isMobile ? '14px 16px' : '12px 16px',
              background: isDark ? '#111' : '#fff',
              borderBottom: `1px solid ${border}`,
            }}
          >
            {isMobile && (
              <button onClick={() => setIsOpen(false)} className="p-1 -ml-1 rounded-lg text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div className="relative flex-shrink-0">
              <img src={agent.img} alt={agent.name} className="w-9 h-9 rounded-full object-cover" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white dark:ring-[#111]" />
            </div>  
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold truncate" style={{ color: txt }}>{agent.name}</p>
                <span className="flex items-center gap-1 text-[10px] text-emerald-500 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Online
                </span>
              </div>
              <p className="text-xs truncate" style={{ color: txtSub }}>{AGENT_ROLE}</p>
            </div>
            {!isMobile && (
              <button onClick={() => setIsOpen(false)} className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* ── MESSAGES ── */}
          <div className="flex-1 overflow-y-auto" style={{ background: msgBg, padding: '16px 14px' }}>
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center px-2">
                <div className="relative mb-4">
                  <img src={agent.img} alt={agent.name} className="w-16 h-16 rounded-full object-cover shadow-md" />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow">
                    <Sparkles className="w-3 h-3 text-white" />
                  </div>
                </div>
                <p className="text-base font-semibold mb-0.5" style={{ color: txt }}>Hi, I'm {agent.name}!</p>
                <p className="text-xs mb-5" style={{ color: txtSub }}>Ask me anything about our services or get instant help</p>
                <div className="w-full max-w-[280px] space-y-1.5">
                  {[
                    { t: 'What services do you offer?', ic: '🚀' },
                    { t: 'I need a custom AI solution', ic: '🤖' },
                    { t: 'Book a free consultation', ic: '📅' },
                    { t: 'Tell me about pricing', ic: '💰' },
                  ].map((q) => (
                    <button
                      key={q.t}
                      onClick={() => quickSend(q.t)}
                      className="w-full flex items-center gap-2 text-left text-[13px] px-3 py-2 rounded-lg transition-colors border hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30"
                      style={{ borderColor: border, color: txt }}
                    >
                      <span>{q.ic}</span>
                      <span>{q.t}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.length > 0 && (
              <div className="space-y-3">
                {messages.map((msg, i) => {
                  if (msg.role === 'assistant' && msg.streaming && !msg.content) return null;
                  return (
                    <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className="flex-shrink-0 mt-0.5">
                        {msg.role === 'assistant' ? (
                          <img src={agent.img} alt={agent.name} className="w-7 h-7 rounded-full object-cover" />
                        ) : (
                          <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold bg-gradient-to-br from-blue-500 to-violet-600 text-white">
                            U
                          </div>
                        )}
                      </div>
                      <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-[13px] leading-relaxed ${
                        msg.role === 'user' ? 'rounded-tr-sm' : 'rounded-tl-sm'
                      }`} style={
                        msg.role === 'user'
                          ? { background: 'linear-gradient(135deg, #2563eb, #4f46e5)', color: '#fff' }
                          : { background: assistBg, color: txt }
                      }>
                        {msg.role === 'assistant' ? (
                          <div className="chat-content">
                            {renderContent(msg.content)}
                            {msg.streaming && <span className="inline-block w-1 h-3.5 ml-0.5 rounded-sm animate-pulse" style={{ background: isDark ? '#666' : '#999' }} />}
                          </div>
                        ) : (
                          <p className="whitespace-pre-wrap">{msg.content}</p>
                        )}
                      </div>
                    </div>
                  );
                })}

                {isStreaming && messages[messages.length - 1]?.content === '' && (
                  <div className="flex gap-2">
                    <img src={agent.img} alt={agent.name} className="w-7 h-7 rounded-full object-cover flex-shrink-0" />
                    <div className="rounded-2xl rounded-tl-sm px-3.5 py-2.5" style={{ background: assistBg }}>
                      <div className="flex gap-1 items-center">
                        {[0, 150, 300].map((d) => (
                          <div key={d} className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: txtSub, animationDelay: `${d}ms` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* ── INPUT ── */}
          <div
            className="flex-shrink-0"
            style={{
              padding: isMobile ? '10px 12px calc(env(safe-area-inset-bottom, 6px) + 10px)' : '10px 14px 12px',
              borderTop: `1px solid ${border}`,
              background: inputAreaBg,
            }}
          >
            <div className="flex items-end gap-2">
              <div
                className="flex-1 flex items-end rounded-xl border transition-colors focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500/20"
                style={{ background: isDark ? '#161616' : '#f4f4f5', borderColor: border, minHeight: 42 }}
              >
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a message..."
                  rows={1}
                  className="flex-1 resize-none bg-transparent outline-none text-[13px] py-2.5 px-3 max-h-20 placeholder:text-muted-foreground"
                  style={{ color: txt, lineHeight: '1.4' }}
                  onInput={(e) => {
                    const t = e.target as HTMLTextAreaElement;
                    t.style.height = 'auto';
                    t.style.height = Math.min(t.scrollHeight, 80) + 'px';
                  }}
                />
              </div>
              <Button
                size="icon"
                onClick={sendMessage}
                disabled={!input.trim() || isStreaming}
                className="h-[42px] w-[42px] rounded-xl flex-shrink-0 bg-gradient-to-br from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white shadow-md disabled:opacity-30 disabled:shadow-none"
              >
                {isStreaming ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </Button>
            </div>
            <p className="text-center mt-1.5 text-[10px] text-muted-foreground flex items-center justify-center gap-1">
              <Sparkles className="w-2.5 h-2.5" /> Powered by AutoStacks AI
            </p>
          </div>
        </div>
      )}

      {/* ─── TOOLTIP ─── */}
      {showTooltip && !isOpen && (
        <div
          className="fixed z-[99998] animate-in fade-in slide-in-from-bottom-2 rounded-xl py-2.5 px-3.5 shadow-lg border cursor-pointer"
          style={{
            bottom: 84, right: 20,
            background: isDark ? '#161616' : '#fff',
            borderColor: border,
            maxWidth: 220,
          }}
          onClick={() => { setIsOpen(true); setShowTooltip(false); setShowPulse(false); }}
        >
          <button onClick={(e) => { e.stopPropagation(); setShowTooltip(false); }} className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-muted flex items-center justify-center">
            <X className="w-2.5 h-2.5 text-muted-foreground" />
          </button>
          <p className="text-[12px] leading-snug" style={{ color: txt }}>
            Hi! How can I assist you today? 👋
          </p>
        </div>
      )}

      {/* ─── FAB ─── (hidden when open on mobile) */}
      {!(isMobile && isOpen) && (
        <button
          onClick={() => { setIsOpen(!isOpen); setShowPulse(false); setShowTooltip(false); }}
          className="fixed z-[99999] flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden"
          style={{
            bottom: 20, right: 20,
            width: 56, height: 56, borderRadius: '50%',
            boxShadow: '0 6px 24px rgba(0,0,0,0.25), 0 0 0 3px rgba(59,130,246,0.3)',
          }}
        >
          {showPulse && !isOpen && (
            <span className="absolute inset-0 rounded-full animate-ping opacity-25" style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }} />
          )}
          {isOpen ? (
            <div className="w-full h-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>
              <X className="w-5 h-5 text-white" />
            </div>
          ) : (
            <img src={agent.img} alt={agent.name} className="w-full h-full object-cover" />
          )}
        </button>
      )}
    </>
  );
}
