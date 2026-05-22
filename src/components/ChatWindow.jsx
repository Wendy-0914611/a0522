import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Sparkles, AlertCircle } from 'lucide-react';

export default function ChatWindow({ 
  messages, 
  isTyping, 
  sendMessage, 
  sendQuickReply, 
  botInfo 
}) {
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef(null);

  // Auto-scroll messages to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText('');
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <section style={{
      flexGrow: 1,
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'rgba(7, 11, 25, 0.4)',
      position: 'relative'
    }}>
      {/* Grid Glow background decorator */}
      <div className="grid-bg-glow" />
      <div className="grid-bg-glow-purple" />

      {/* Chat Window Header */}
      <header className="cyber-panel" style={{
        borderRadius: '0',
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none',
        padding: '16px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(13, 20, 38, 0.8)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(168, 85, 247, 0.15)',
            border: '1px solid var(--neon-purple)',
            boxShadow: '0 0 10px rgba(168, 85, 247, 0.25)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <Bot size={20} color="var(--neon-purple)" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 style={{
                fontSize: '1rem',
                margin: 0,
                color: 'var(--text-primary)',
                fontWeight: '600'
              }}>{botInfo.name}</h1>
              <span className="status-dot-active" style={{ width: '6px', height: '6px' }} />
            </div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
              {botInfo.desc}
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ textAlign: 'right', fontFamily: 'var(--font-cyber)', fontSize: '0.65rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>VERSION:</span>{' '}
            <span style={{ color: 'var(--neon-cyan)', fontWeight: 'bold' }}>{botInfo.version}</span>
          </div>
        </div>
      </header>

      {/* Chat History Scroll Area */}
      <div style={{
        flexGrow: 1,
        overflowY: 'auto',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}>
        {messages.map((msg) => {
          if (msg.sender === 'system') {
            return (
              <div 
                key={msg.id}
                style={{
                  alignSelf: 'center',
                  background: 'rgba(249, 115, 22, 0.08)',
                  border: '1px solid rgba(249, 115, 22, 0.2)',
                  borderRadius: '4px',
                  padding: '8px 16px',
                  fontSize: '0.75rem',
                  color: 'var(--neon-orange)',
                  fontFamily: 'var(--font-cyber)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  maxWidth: '85%'
                }}
              >
                <AlertCircle size={14} />
                <span>{msg.text}</span>
              </div>
            );
          }

          const isUser = msg.sender === 'user';
          return (
            <div 
              key={msg.id}
              style={{
                display: 'flex',
                gap: '12px',
                alignSelf: isUser ? 'flex-end' : 'flex-start',
                flexDirection: isUser ? 'row-reverse' : 'row',
                maxWidth: '75%'
              }}
            >
              {/* Avatar */}
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: isUser ? 'rgba(0, 242, 254, 0.1)' : 'rgba(168, 85, 247, 0.1)',
                border: isUser ? '1px solid var(--neon-cyan)' : '1px solid var(--neon-purple)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexShrink: 0,
                boxShadow: isUser ? '0 0 6px var(--neon-cyan-glow)' : '0 0 6px var(--neon-purple-glow)'
              }}>
                {isUser ? (
                  <User size={18} color="var(--neon-cyan)" />
                ) : (
                  <Bot size={18} color="var(--neon-purple)" />
                )}
              </div>

              {/* Message Bubble Container */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: isUser ? 'flex-end' : 'flex-start' }}>
                <div 
                  className={isUser ? 'cyber-panel' : 'cyber-panel-purple'}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '12px',
                    borderTopRightRadius: isUser ? '2px' : '12px',
                    borderTopLeftRadius: isUser ? '12px' : '2px',
                    background: isUser ? 'rgba(6, 182, 212, 0.05)' : 'rgba(168, 85, 247, 0.04)',
                    boxShadow: isUser ? '0 4px 15px rgba(0, 0, 0, 0.2)' : '0 4px 15px rgba(0, 0, 0, 0.2)'
                  }}
                >
                  <p style={{
                    fontSize: '0.9rem',
                    lineHeight: '1.5',
                    color: 'var(--text-primary)',
                    whiteSpace: 'pre-wrap',
                    margin: 0
                  }}>
                    {msg.text}
                  </p>
                </div>
                {/* Message Timestamp */}
                <span style={{
                  fontSize: '0.65rem',
                  color: 'var(--text-muted)',
                  marginTop: '4px',
                  fontFamily: 'var(--font-cyber)'
                }}>
                  {formatTime(msg.timestamp)}
                </span>
              </div>
            </div>
          );
        })}

        {/* Typing indicator bubble */}
        {isTyping && (
          <div style={{
            display: 'flex',
            gap: '12px',
            alignSelf: 'flex-start',
            maxWidth: '75%'
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'rgba(168, 85, 247, 0.1)',
              border: '1px solid var(--neon-purple)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              boxShadow: '0 0 6px var(--neon-purple-glow)'
            }}>
              <Bot size={18} color="var(--neon-purple)" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div 
                className="cyber-panel-purple"
                style={{
                  padding: '12px 18px',
                  borderRadius: '12px',
                  borderTopLeftRadius: '2px',
                  background: 'rgba(168, 85, 247, 0.04)',
                  display: 'flex',
                  alignItems: 'center',
                  minHeight: '44px'
                }}
              >
                <div className="typing-dots">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '4px', fontFamily: 'var(--font-cyber)' }}>
                計算中...
              </span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Replies Action Bar */}
      <div style={{
        padding: '0 24px 8px 24px',
        display: 'flex',
        gap: '8px',
        flexWrap: 'wrap',
        zIndex: 5
      }}>
        <button className="cyber-btn" onClick={() => sendQuickReply('常見產品服務有哪些？')}>
          🚀 產品服務
        </button>
        <button className="cyber-btn" onClick={() => sendQuickReply('目前有哪些收費方案？')}>
          💎 價格方案
        </button>
        <button className="cyber-btn" onClick={() => sendQuickReply('我遇到技術問題，如何排除？')}>
          🛠️ 技術支援
        </button>
        <button className="cyber-btn" onClick={() => sendQuickReply('我想聯絡人工客服專員')}>
          📨 聯絡專員
        </button>
      </div>

      {/* Message Input Dock */}
      <footer style={{
        padding: '8px 24px 24px 24px',
        zIndex: 5
      }}>
        <form onSubmit={handleSend} style={{ display: 'flex', gap: '12px', position: 'relative' }}>
          <div style={{ position: 'relative', flexGrow: 1 }}>
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="請輸入訊息，或輸入 / 指令進行對話..."
              className="border-glow-cyan"
              style={{
                width: '100%',
                padding: '14px 20px',
                borderRadius: '8px',
                background: 'rgba(13, 20, 38, 0.75)',
                border: '1px solid var(--border-cyber)',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
                outline: 'none',
                boxShadow: 'inset 0 0 10px rgba(0,0,0,0.5)',
                fontFamily: inputText.startsWith('/') ? 'var(--font-cyber)' : 'var(--font-main)'
              }}
            />
            {inputText.startsWith('/') && (
              <div style={{
                position: 'absolute',
                right: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                color: 'var(--neon-cyan)',
                fontFamily: 'var(--font-cyber)',
                fontSize: '0.7rem',
                opacity: 0.8
              }}>
                <Sparkles size={12} />
                <span>COMMAND MODE</span>
              </div>
            )}
          </div>
          <button 
            type="submit" 
            className="cyber-btn"
            style={{
              padding: '0 24px',
              borderRadius: '8px',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Send size={16} />
            <span>傳送</span>
          </button>
        </form>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: '8px',
          fontSize: '0.7rem',
          color: 'var(--text-muted)'
        }}>
          <span>💡 提示：輸入 `/help` 取得內建系統指令，或點擊上方快捷鍵。</span>
          <span style={{ fontFamily: 'var(--font-cyber)' }}>SSL ENCRYPTED</span>
        </div>
      </footer>
    </section>
  );
}
