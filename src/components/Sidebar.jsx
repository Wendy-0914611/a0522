import React from 'react';
import { 
  Bot, 
  Cpu, 
  Layers, 
  Settings, 
  Database, 
  Trash2, 
  ShieldAlert,
  Shield, 
  RefreshCw,
  Terminal
} from 'lucide-react';

export default function Sidebar({ 
  botType, 
  setBotType, 
  allBots, 
  stats, 
  onClearChat,
  onAddLog
}) {
  return (
    <aside className="cyber-panel" style={{
      width: '280px',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      borderRight: '1px solid var(--border-cyber)',
      borderRadius: '0',
      padding: '20px',
      flexShrink: 0,
      background: 'rgba(7, 11, 25, 0.85)'
    }}>
      {/* Brand Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '24px',
        paddingBottom: '16px',
        borderBottom: '1px dashed var(--border-cyber)'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--neon-cyan), var(--neon-purple))',
          padding: '8px',
          borderRadius: '8px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 0 15px rgba(0, 242, 254, 0.4)'
        }}>
          <Bot size={22} color="#070b19" strokeWidth={2.5} />
        </div>
        <div>
          <h2 className="glow-cyan" style={{
            fontFamily: 'var(--font-cyber)',
            fontSize: '1.2rem',
            fontWeight: '900',
            letterSpacing: '0.05em',
            background: 'linear-gradient(90deg, #00f2fe, #a855f7)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>CYBER-BOT</h2>
          <span className="terminal-text" style={{ fontSize: '0.65rem', opacity: 0.8 }}>
            AI TERMINAL CORE
          </span>
        </div>
      </div>

      {/* Main Nav Links */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '24px' }}>
        <div className="terminal-text" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase' }}>
          系統導覽 / Navigation
        </div>
        
        <button style={navItemStyle(true)}>
          <Layers size={16} />
          <span>對話主控制台</span>
        </button>
        <button style={navItemStyle(false)} onClick={() => {
          onAddLog('SYS: Opened Knowledge Base simulation.', 'info');
          alert('【模擬提示】知識庫系統已就緒，本地向量資料庫載入中...');
        }}>
          <Database size={16} />
          <span>知識庫 (Vector DB)</span>
        </button>
        <button style={navItemStyle(false)} onClick={() => {
          onAddLog('SYS: Settings module requested.', 'warning');
          alert('【系統設定】此模組受限於 root 權限，目前唯讀。');
        }}>
          <Settings size={16} />
          <span>系統核心設定</span>
        </button>
      </div>

      {/* Bot Selector Panel */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px', flexGrow: 1, overflowY: 'auto' }}>
        <div className="terminal-text" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase' }}>
          代理切換 / Select Agent
        </div>

        {Object.entries(allBots).map(([key, bot]) => {
          const isSelected = botType === key;
          return (
            <div 
              key={key}
              onClick={() => {
                if (!isSelected) {
                  setBotType(key);
                  onAddLog(`SYS: Switched neural worker to agent [${bot.name}]`, 'warning');
                }
              }}
              style={{
                padding: '12px',
                borderRadius: '6px',
                background: isSelected ? 'rgba(6, 182, 212, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                border: isSelected ? '1px solid var(--neon-cyan)' : '1px solid rgba(255, 255, 255, 0.05)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: isSelected ? '0 0 10px rgba(0, 242, 254, 0.1)' : 'none'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <span style={{ 
                  fontSize: '0.85rem', 
                  fontWeight: '600',
                  color: isSelected ? 'var(--neon-cyan)' : 'var(--text-primary)'
                }}>{bot.name}</span>
                <span className={bot.status === 'ACTIVE' ? 'status-dot-active' : 'status-dot-pulse'} />
              </div>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>{bot.desc}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-cyber)' }}>
                <span>VER: {bot.version}</span>
                <span>CPU: {bot.load}%</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Hardware Monitoring & Diagnostics */}
      <div style={{
        background: 'rgba(0, 0, 0, 0.25)',
        border: '1px solid rgba(6, 182, 212, 0.1)',
        borderRadius: '6px',
        padding: '12px',
        marginBottom: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
          <Cpu size={14} className="glow-cyan" color="var(--neon-cyan)" />
          <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-cyber)', color: 'var(--neon-cyan)', fontWeight: '600' }}>
            TELEMETRY DIAGNOSTICS
          </span>
        </div>

        {/* CPU Progress Bar */}
        <div style={{ marginBottom: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-cyber)', marginBottom: '3px' }}>
            <span>NEURAL CPU LOAD</span>
            <span>{allBots[botType].load}%</span>
          </div>
          <div style={{ height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{ 
              width: `${allBots[botType].load}%`, 
              height: '100%', 
              background: 'linear-gradient(90deg, var(--neon-cyan), var(--neon-purple))',
              boxShadow: '0 0 8px var(--neon-cyan)'
            }} />
          </div>
        </div>

        {/* Memory Progress Bar */}
        <div style={{ marginBottom: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-cyber)', marginBottom: '3px' }}>
            <span>RAM UTILIZATION</span>
            <span>64.2%</span>
          </div>
          <div style={{ height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{ 
              width: '64.2%', 
              height: '100%', 
              background: 'var(--neon-purple)',
              boxShadow: '0 0 8px var(--neon-purple)'
            }} />
          </div>
        </div>

        {/* Secure connection status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.65rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-cyber)' }}>
          <Shield size={12} color="var(--neon-green)" />
          <span>TUNNEL: SECURE (TLS 1.3)</span>
        </div>
      </div>

      {/* Clear Cache Button */}
      <button 
        onClick={onClearChat}
        className="cyber-btn-purple"
        style={{
          width: '100%',
          justifyContent: 'center',
          padding: '10px'
        }}
      >
        <Trash2 size={14} />
        <span>清除快取 / RESET MEMORY</span>
      </button>
    </aside>
  );
}

// Inline helper for nav items
function navItemStyle(active) {
  return {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    width: '100%',
    padding: '8px 12px',
    borderRadius: '4px',
    background: active ? 'rgba(6, 182, 212, 0.05)' : 'transparent',
    border: 'none',
    color: active ? 'var(--neon-cyan)' : 'var(--text-secondary)',
    cursor: 'pointer',
    textAlign: 'left',
    fontSize: '0.8rem',
    fontWeight: '500',
    borderLeft: active ? '2px solid var(--neon-cyan)' : '2px solid transparent',
    transition: 'all 0.2s ease'
  };
}
