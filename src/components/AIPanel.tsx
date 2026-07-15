import React, { useState, useRef, useEffect } from 'react';
import { SQLProblem, DatabaseSchema } from '../types';
import { Sparkles, Send, Bot, AlertCircle, HelpCircle, Lightbulb, TrendingUp, CheckCircle } from 'lucide-react';

interface AIPanelProps {
  problem: SQLProblem;
  schema: DatabaseSchema;
  currentQuery: string;
  queryError?: string;
  isSolved: boolean;
  onTutorRequest: (type: 'hint' | 'explain_error' | 'optimize') => Promise<string>;
}

interface Message {
  sender: 'user' | 'coach';
  text: string;
  timestamp: string;
  type?: 'hint' | 'error' | 'optimization';
}

export default function AIPanel({ problem, schema, currentQuery, queryError, isSolved, onTutorRequest }: AIPanelProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'coach',
      text: `Hello! I am your **AI SQL Placement Coach**. 
I can help you analyze schemas, provide helpful hints without spoiling the answers, explain any execution error, or review your correct query for best practices!

What would you like assistance with?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const addMessage = (sender: 'user' | 'coach', text: string, type?: 'hint' | 'error' | 'optimization') => {
    setMessages(prev => [
      ...prev,
      {
        sender,
        text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type
      }
    ]);
  };

  const handleQuickAction = async (type: 'hint' | 'explain_error' | 'optimize') => {
    let actionLabel = '';
    if (type === 'hint') actionLabel = '💡 Request a conceptual hint';
    if (type === 'explain_error') actionLabel = '⚠️ Explain my SQL execution error';
    if (type === 'optimize') actionLabel = '🚀 Suggest optimizations and review';

    addMessage('user', actionLabel);
    setLoading(true);

    try {
      const responseText = await onTutorRequest(type);
      addMessage('coach', responseText, type === 'hint' ? 'hint' : type === 'explain_error' ? 'error' : 'optimization');
    } catch (err: any) {
      addMessage('coach', `Error connecting to AI Coach: ${err.message || 'Unknown issue'}. Make sure your Gemini API key is configured in Secrets.`);
    } finally {
      setLoading(false);
    }
  };

  // Highly robust custom markdown elements renderer
  const renderFormattedText = (text: string) => {
    const lines = text.split('\n');
    let inCodeBlock = false;
    let codeContent: string[] = [];

    return lines.map((line, idx) => {
      // Toggle code blocks
      if (line.trim().startsWith('```')) {
        if (inCodeBlock) {
          inCodeBlock = false;
          const code = codeContent.join('\n');
          codeContent = [];
          return (
            <pre key={idx} className="bg-[#111827] border border-gray-800 p-3 rounded-lg font-mono text-[11px] text-blue-300 overflow-x-auto my-2">
              <code>{code}</code>
            </pre>
          );
        } else {
          inCodeBlock = true;
          return null;
        }
      }

      if (inCodeBlock) {
        codeContent.push(line);
        return null;
      }

      // Format bold (**text**), bullet points, and clean highlights
      const formattedLine = line
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/`(.*?)`/g, '<code class="bg-[#111827] px-1.5 py-0.5 rounded text-indigo-400 font-mono text-[10px] border border-gray-800">$1</code>');

      // Detect bullet points
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        return (
          <li 
            key={idx} 
            className="ml-4 list-disc pl-1 py-0.5 text-gray-300"
            dangerouslySetInnerHTML={{ __html: formattedLine.substring(2) }}
          />
        );
      }

      // Detect numbered list
      const numMatch = line.trim().match(/^(\d+)\.\s(.*)/);
      if (numMatch) {
        return (
          <div key={idx} className="flex items-start space-x-1 py-1 text-gray-300 ml-2">
            <span className="font-bold text-blue-400 font-mono text-xs">{numMatch[1]}.</span>
            <span dangerouslySetInnerHTML={{ __html: numMatch[2] }} />
          </div>
        );
      }

      // Default paragraph
      if (line.trim() === '') return <div key={idx} className="h-2"></div>;

      return (
        <p 
          key={idx} 
          className="text-gray-300 leading-relaxed text-xs py-0.5" 
          dangerouslySetInnerHTML={{ __html: formattedLine }}
        />
      );
    });
  };

  return (
    <div id="ai-coach-panel" className="bg-[#0B0F19] border border-gray-800 rounded-xl flex flex-col h-full overflow-hidden font-sans">
      
      {/* Panel Header */}
      <div className="px-5 py-4 border-b border-gray-800 bg-[#0E1524] flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="bg-gradient-to-tr from-indigo-500 to-purple-600 p-1.5 rounded-lg text-white">
            <Sparkles className="h-4.5 w-4.5" />
          </div>
          <div>
            <h3 className="text-xs font-semibold text-white">AI Placement SQL Tutor</h3>
            <p className="text-[10px] text-gray-400 font-mono">Gemini 3.5 Flash Powered</p>
          </div>
        </div>
        <span className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse" title="Coach Online"></span>
      </div>

      {/* Messages Container */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#080B12]">
        {messages.map((msg, index) => {
          const isCoach = msg.sender === 'coach';
          return (
            <div 
              key={index} 
              className={`flex items-start ${isCoach ? 'justify-start' : 'justify-end'} space-x-2.5`}
            >
              {isCoach && (
                <div className="h-7 w-7 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center flex-shrink-0">
                  <Bot className="h-4 w-4" />
                </div>
              )}
              
              <div className={`max-w-[85%] rounded-xl p-3.5 text-xs ${
                isCoach 
                  ? 'bg-[#0E1524] text-gray-200 border border-gray-800/80' 
                  : 'bg-blue-600 text-white font-medium'
              }`}>
                {/* Visual badge depending on type */}
                {msg.type === 'hint' && (
                  <div className="flex items-center space-x-1 text-yellow-400 font-mono text-[9px] mb-1.5 uppercase tracking-wider font-bold">
                    <Lightbulb className="h-3 w-3" />
                    <span>Conceptual Hint</span>
                  </div>
                )}
                {msg.type === 'error' && (
                  <div className="flex items-center space-x-1 text-rose-400 font-mono text-[9px] mb-1.5 uppercase tracking-wider font-bold">
                    <AlertCircle className="h-3 w-3" />
                    <span>Error Explanation</span>
                  </div>
                )}
                {msg.type === 'optimization' && (
                  <div className="flex items-center space-x-1 text-emerald-400 font-mono text-[9px] mb-1.5 uppercase tracking-wider font-bold">
                    <TrendingUp className="h-3 w-3" />
                    <span>Performance Review</span>
                  </div>
                )}

                <div className="space-y-1">
                  {renderFormattedText(msg.text)}
                </div>
                <p className={`text-[9px] mt-2 font-mono text-right ${isCoach ? 'text-gray-500' : 'text-blue-200'}`}>
                  {msg.timestamp}
                </p>
              </div>
            </div>
          );
        })}

        {/* Loading Bubble */}
        {loading && (
          <div className="flex items-start justify-start space-x-2.5">
            <div className="h-7 w-7 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center flex-shrink-0 animate-pulse">
              <Bot className="h-4 w-4" />
            </div>
            <div className="bg-[#0E1524] text-gray-300 rounded-xl p-4 border border-gray-800 max-w-[85%]">
              <div className="flex items-center space-x-2 text-xs">
                <div className="flex space-x-1">
                  <span className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
                <span className="text-[10px] text-gray-400 font-mono">Analyzing SQL & Schemas...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Action Assistance Drawer */}
      <div className="p-3 border-t border-gray-800 bg-[#0E1524] space-y-1.5">
        <p className="text-[9px] font-mono text-gray-500 uppercase tracking-widest text-center mb-1">Interactive Tutor Commands</p>
        
        <div className="grid grid-cols-1 gap-1.5">
          {/* Hint Command */}
          <button
            onClick={() => handleQuickAction('hint')}
            disabled={loading}
            className="w-full flex items-center justify-between text-left px-3 py-2 bg-[#111827] hover:bg-[#151D2F] border border-gray-800 hover:border-yellow-500/20 rounded-lg text-[11px] text-gray-300 hover:text-white transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
          >
            <div className="flex items-center space-x-2">
              <Lightbulb className="h-3.5 w-3.5 text-yellow-500" />
              <span>Ask for a conceptual hint</span>
            </div>
            <span className="text-[9px] text-gray-500 font-mono uppercase bg-[#080B12] px-1 rounded">HINT</span>
          </button>

          {/* Error Explanation Command */}
          <button
            onClick={() => handleQuickAction('explain_error')}
            disabled={loading || !queryError}
            className={`w-full flex items-center justify-between text-left px-3 py-2 bg-[#111827] border rounded-lg text-[11px] transition-all cursor-pointer ${
              queryError 
                ? 'hover:bg-[#151D2F] border-gray-800 hover:border-rose-500/20 text-gray-300 hover:text-white' 
                : 'border-transparent text-gray-600 cursor-not-allowed opacity-40'
            }`}
          >
            <div className="flex items-center space-x-2">
              <AlertCircle className={`h-3.5 w-3.5 ${queryError ? 'text-rose-500' : 'text-gray-600'}`} />
              <span>Explain execution query error</span>
            </div>
            <span className="text-[9px] text-gray-500 font-mono uppercase bg-[#080B12] px-1 rounded">ERROR</span>
          </button>

          {/* Optimization Command */}
          <button
            onClick={() => handleQuickAction('optimize')}
            disabled={loading || !isSolved}
            className={`w-full flex items-center justify-between text-left px-3 py-2 bg-[#111827] border rounded-lg text-[11px] transition-all cursor-pointer ${
              isSolved 
                ? 'hover:bg-[#151D2F] border-gray-800 hover:border-emerald-500/20 text-gray-300 hover:text-white' 
                : 'border-transparent text-gray-600 cursor-not-allowed opacity-40'
            }`}
          >
            <div className="flex items-center space-x-2">
              <CheckCircle className={`h-3.5 w-3.5 ${isSolved ? 'text-emerald-500' : 'text-gray-600'}`} />
              <span>Analyze correctly solved query</span>
            </div>
            <span className="text-[9px] text-gray-500 font-mono uppercase bg-[#080B12] px-1 rounded">REVIEW</span>
          </button>
        </div>
      </div>
    </div>
  );
}
