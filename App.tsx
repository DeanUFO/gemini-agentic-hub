
import React, { useState, useRef, useEffect } from 'react';
import { AGENT_PROFILES } from './constants';
import { AgentProfile, Message, AppState, AgentRole } from './types';
import { AgentCard } from './components/AgentCard';
import { ChatMessage } from './components/ChatMessage';
import { geminiService } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    currentAgent: AGENT_PROFILES[0],
    messages: [],
    isThinking: false,
    status: 'idle'
  });
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [state.messages, state.isThinking]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || state.isThinking) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now()
    };

    const currentInput = input;
    setInput('');
    setState(prev => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isThinking: true,
      status: 'reasoning'
    }));

    try {
      const response = await geminiService.generateAgenticResponse(
        state.currentAgent,
        state.messages,
        currentInput
      );

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.text,
        timestamp: Date.now(),
        groundingLinks: response.groundingLinks,
        toolCalls: response.toolCalls
      };

      setState(prev => ({
        ...prev,
        messages: [...prev.messages, assistantMessage],
        isThinking: false,
        status: 'idle'
      }));
    } catch (error) {
      console.error(error);
      setState(prev => ({
        ...prev,
        isThinking: false,
        status: 'idle'
      }));
    }
  };

  const selectAgent = (agent: AgentProfile) => {
    setState(prev => ({ ...prev, currentAgent: agent, messages: [] }));
  };

  const getModeLabel = () => {
    if (state.currentAgent.role === AgentRole.RESEARCHER) return '網路檢索模式';
    if (state.currentAgent.model.includes('pro')) return '專家深度思考模式';
    return '快速回應模式';
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden">
      {/* 側邊欄 */}
      <aside className="w-80 border-r border-slate-800 bg-slate-900/50 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
            Gemini 代理樞紐
          </h1>
          <p className="text-xs text-slate-500 mt-1">技術驅動：Gemini 3 系列</p>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 px-2">選擇代理人設定</p>
          {AGENT_PROFILES.map(agent => (
            <AgentCard 
              key={agent.id}
              agent={agent}
              isSelected={state.currentAgent.id === agent.id}
              onSelect={selectAgent}
            />
          ))}
        </div>

        <div className="p-4 border-t border-slate-800 text-[10px] text-slate-600 text-center">
          版本 v1.1.0 • 多領域工程專家
        </div>
      </aside>

      {/* 主聊天區域 */}
      <main className="flex-1 flex flex-col relative bg-slate-950">
        {/* 頂部標頭 */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-950/80 backdrop-blur-md z-10">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">{state.currentAgent.icon}</span>
            <div>
              <h2 className="font-semibold text-sm">{state.currentAgent.role}</h2>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-[10px] text-slate-400 uppercase tracking-tighter">已準備就緒</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setState(prev => ({ ...prev, messages: [] }))}
              className="text-[10px] px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 transition-all"
            >
              清空工作區
            </button>
          </div>
        </header>

        {/* 對話顯示區 */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-4 scroll-smooth"
        >
          {state.messages.length === 0 && !state.isThinking && (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
              <div className="text-6xl mb-4">{state.currentAgent.icon}</div>
              <h3 className="text-lg font-medium mb-2">工作區目前沒有對話</h3>
              <p className="max-w-xs text-sm">
                請向 <b>{state.currentAgent.role}</b> 提出問題、請求系統配置或進行網路診斷。
              </p>
            </div>
          )}

          {state.messages.map(msg => (
            <ChatMessage key={msg.id} message={msg} />
          ))}

          {state.isThinking && (
            <div className="flex flex-col items-start space-y-2">
              <div className="bg-slate-800 border border-slate-700 p-4 rounded-2xl rounded-tl-none animate-pulse">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    {state.status === 'reasoning' ? '正在分析問題空間與系統邏輯...' : '正在檢索並驗證技術資訊...'}
                  </span>
                </div>
                <div className="h-2 w-48 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-1/3 animate-[shimmer_2s_infinite]"></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 輸入區域 */}
        <div className="p-6 bg-gradient-to-t from-slate-950 to-transparent">
          <form 
            onSubmit={handleSendMessage}
            className="max-w-4xl mx-auto relative group"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl blur opacity-20 group-focus-within:opacity-40 transition duration-1000"></div>
            <div className="relative bg-slate-900 border border-slate-700 rounded-2xl p-2 flex items-end">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder={`詢問 ${state.currentAgent.role}... (Shift+Enter 換行)`}
                className="flex-1 bg-transparent border-none focus:ring-0 text-slate-200 placeholder-slate-500 text-sm py-3 px-4 resize-none h-[52px] max-h-48"
              />
              <button
                type="submit"
                disabled={!input.trim() || state.isThinking}
                className={`p-3 rounded-xl transition-all ${
                  input.trim() && !state.isThinking
                    ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-500/20'
                    : 'bg-slate-800 text-slate-600'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </form>
          <div className="max-w-4xl mx-auto mt-3 flex items-center justify-between text-[10px] text-slate-500 px-2 uppercase tracking-tight">
            <div className="flex items-center space-x-4">
               <span>Token 預算：自動優化</span>
               <span>目前模式：{getModeLabel()}</span>
            </div>
            <div>Powered by Google Gemini-3 Pro / Flash</div>
          </div>
        </div>
      </main>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  );
};

export default App;
