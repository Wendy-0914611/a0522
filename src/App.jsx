import React from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import StatsPanel from './components/StatsPanel';
import { useChatBot } from './hooks/useChatBot';

export default function App() {
  const {
    messages,
    isTyping,
    sendMessage,
    sendQuickReply,
    stats,
    logs,
    addLog,
    botType,
    setBotType,
    botInfo,
    allBots
  } = useChatBot();

  const handleClearChat = () => {
    sendMessage('/clear');
  };

  return (
    <main style={{
      display: 'flex',
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
      position: 'relative',
      background: 'var(--bg-space)'
    }}>
      {/* Sidebar Panel (Left) */}
      <Sidebar 
        botType={botType}
        setBotType={setBotType}
        allBots={allBots}
        stats={stats}
        onClearChat={handleClearChat}
        onAddLog={addLog}
      />

      {/* Main Conversation Dock (Middle) */}
      <ChatWindow 
        messages={messages}
        isTyping={isTyping}
        sendMessage={sendMessage}
        sendQuickReply={sendQuickReply}
        botInfo={botInfo}
      />

      {/* Diagnostic Analytics & Console (Right) */}
      <StatsPanel 
        stats={stats}
        logs={logs}
      />
    </main>
  );
}
