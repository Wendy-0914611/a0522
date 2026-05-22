import React, { useEffect, useRef } from 'react';
import { 
  Activity, 
  Terminal as TerminalIcon, 
  Cpu, 
  Wifi, 
  Zap, 
  Lock 
} from 'lucide-react';

export default function StatsPanel({ stats, logs }) {
  const logEndRef = useRef(null);

  // Auto-scroll logs to bottom
  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Determine color based on confidence level
  const getConfidenceColor = (score) => {
    if (score >= 90) return 'var(--neon-cyan)';
    if (score >= 75) return 'var(--neon-purple)';
    return 'var(--neon-orange)';
  };

  // Radial progress calculations
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (stats.confidence / 100) * circumference;

  return (
    <section className="cyber-panel" style={{
      width: '320px',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      borderLeft: '1px solid var(--border-cyber)',
      borderRadius: '0',
      padding: '20px',
      flexShrink: 0,
      background: 'rgba(7, 11, 25, 0.85)',
      overflowY: 'auto'
    }}>
      {/* Analytics Section */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <Activity size={18} color="var(--neon-cyan)" className="glow-cyan" />
          <span style={{ 
            fontFamily: 'var(--font-cyber)', 
            fontSize: '0.85rem', 
            letterSpacing: '0.05em',
            fontWeight: 'bold',
            color: 'var(--neon-cyan)'
          }}>AI CORE ANALYTICS</span>
        </div>

        {/* Circular Confidence Meter */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '16px',
          background: 'rgba(0, 0, 0, 0.2)',
          border: '1px solid rgba(6, 182, 212, 0.1)',
          borderRadius: '8px',
          marginBottom: '20px',
          position: 'relative'
        }}>
          <span style={{ 
            fontSize: '0.7rem', 
            color: 'var(--text-secondary)', 
            marginBottom: '8px',
            fontFamily: 'var(--font-cyber)'
          }}>語意解析自信度 / CONFIDENCE</span>
          
          <div style={{ position: 'relative', width: '120px', height: '120px' }}>
            <svg width="120" height="120" style={{ transform: 'rotate(-90deg)' }}>
              {/* Background circle */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="transparent"
                stroke="rgba(255,255,255,0.03)"
                strokeWidth="8"
              />
              {/* Glowing progress circle */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="transparent"
                stroke={getConfidenceColor(stats.confidence)}
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                style={{
                  transition: 'stroke-dashoffset 0.8s cubic-bezier(0.16, 1, 0.3, 1), stroke 0.5s ease',
                  filter: `drop-shadow(0 0 6px ${getConfidenceColor(stats.confidence)})`
                }}
              />
            </svg>
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center'
            }}>
              <span style={{
                fontFamily: 'var(--font-cyber)',
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: getConfidenceColor(stats.confidence)
              }}>
                {stats.confidence}%
              </span>
            </div>
          </div>
        </div>

        {/* System Metrics Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '10px'
        }}>
          {/* Latency */}
          <div style={metricCardStyle()}>
            <div style={metricHeaderStyle()}>
              <Zap size={12} color="var(--neon-cyan)" />
              <span>LATENCY</span>
            </div>
            <span style={metricValueStyle('var(--neon-cyan)')}>{stats.latency} ms</span>
          </div>

          {/* Active Nodes */}
          <div style={metricCardStyle()}>
            <div style={metricHeaderStyle()}>
              <Wifi size={12} color="var(--neon-green)" />
              <span>ACTIVE NODES</span>
            </div>
            <span style={metricValueStyle('var(--neon-green)')}>{stats.activeNodes} / 24</span>
          </div>

          {/* Token Usage */}
          <div style={metricCardStyle()}>
            <div style={metricHeaderStyle()}>
              <Cpu size={12} color="var(--neon-purple)" />
              <span>SYNAPSE TKN</span>
            </div>
            <span style={metricValueStyle('var(--neon-purple)')}>{stats.tokenUsage}</span>
          </div>

          {/* Security Grade */}
          <div style={metricCardStyle()}>
            <div style={metricHeaderStyle()}>
              <Lock size={12} color="#f59e0b" />
              <span>SEC GRADE</span>
            </div>
            <span style={metricValueStyle('#f59e0b')}>SECURE AAA</span>
          </div>
        </div>
      </div>

      {/* Terminal logs panel */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        minHeight: '200px',
        borderTop: '1px dashed var(--border-cyber)',
        paddingTop: '20px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <TerminalIcon size={18} color="var(--neon-purple)" className="glow-purple" />
          <span style={{ 
            fontFamily: 'var(--font-cyber)', 
            fontSize: '0.85rem', 
            letterSpacing: '0.05em',
            fontWeight: 'bold',
            color: 'var(--neon-purple)'
          }}>SYS CONSOLE LOGS</span>
        </div>

        <div style={{
          flexGrow: 1,
          background: '#040711',
          border: '1px solid rgba(168, 85, 247, 0.2)',
          borderRadius: '6px',
          padding: '10px',
          fontFamily: 'Share Tech Mono, Courier New, monospace',
          fontSize: '0.72rem',
          lineHeight: '1.4',
          overflowY: 'auto',
          maxHeight: '320px',
          boxShadow: 'inset 0 0 10px rgba(0, 0, 0, 0.8)'
        }}>
          {logs.map((log) => (
            <div key={log.id} style={{ marginBottom: '6px', wordBreak: 'break-all' }}>
              <span style={{ color: 'var(--text-muted)', marginRight: '6px' }}>[{log.timestamp}]</span>
              <span style={{ color: getLogColor(log.type) }}>{log.text}</span>
            </div>
          ))}
          <div ref={logEndRef} />
        </div>
      </div>
    </section>
  );
}

// Inline style helpers
function metricCardStyle() {
  return {
    background: 'rgba(0, 0, 0, 0.25)',
    border: '1px solid rgba(255, 255, 255, 0.03)',
    borderRadius: '6px',
    padding: '10px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  };
}

function metricHeaderStyle() {
  return {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.55rem',
    color: 'var(--text-secondary)',
    fontFamily: 'var(--font-cyber)'
  };
}

function metricValueStyle(color) {
  return {
    fontFamily: 'var(--font-cyber)',
    fontSize: '0.95rem',
    fontWeight: 'bold',
    color: color,
    textShadow: `0 0 4px ${color}44`
  };
}

function getLogColor(type) {
  switch (type) {
    case 'success': return 'var(--neon-green)';
    case 'warning': return 'var(--neon-orange)';
    case 'error': return '#ef4444';
    case 'info':
    default:
      return 'var(--neon-cyan)';
  }
}
