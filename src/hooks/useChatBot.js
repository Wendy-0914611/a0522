import { useState, useCallback, useEffect } from 'react';

// Preset chatbot reply database (Traditional Chinese)
const FAQ_ANSWERS = {
  products: {
    keywords: ['產品', '服務', '功能', '軟體', '系統', '商品', '有哪些'],
    reply: '【AI 核心回覆】\n本平台提供以下尖端科技服務：\n1. 💻 **量子核心虛擬主機 (Quantum Cloud)**：提供超高算力與秒級冷部署。\n2. 🤖 **AI 語意客服引擎 (Neural-Text v4)**：即您目前正在體驗的智能交談系統，支援自定義知識庫。\n3. 🔒 **零信任安全架構 (Zero-Trust Security)**：軍規級區塊鏈加密通道，防禦所有惡意滲透。\n\n如需進一步評估，請點選「價格方案」或輸入「方案」查詢。',
    confidence: 98
  },
  pricing: {
    keywords: ['價格', '收費', '方案', '便宜', '多少錢', '付費', '訂閱'],
    reply: '【計費節點回覆】\n我們的訂閱方案分為以下三種維度：\n1. 🟢 **奈米方案 (Nano)**：免費體驗。支援單一 AI 代理，每月 1,000 次對話額度。\n2. 🔵 **微米方案 (Micro)**：$49 / 月。支援 5 個 AI 代理，算力加速 200%，具備基礎報表分析。\n3. 🟣 **極限矩陣方案 (Matrix)**：$299 / 月。無限制 AI 代理，軍規加密，動態算力擴充與專屬工程師支援。\n\n所有方案均提供 7 天免費試用。',
    confidence: 96
  },
  tech_support: {
    keywords: ['技術', '支援', '問題', '壞了', '出錯', '錯誤', '故障', '不能用', 'bug'],
    reply: '【診斷系統回覆】\n偵測到潛在技術障礙。請嘗試以下步驟排除：\n1. 檢查您的 API 憑證 (API Key) 是否處於作用中 (Active)。\n2. 確認您的網路安全通道 (TLS 1.3) 未被防火牆攔截。\n3. 在本聊天對話框輸入 `/status` 指令，進行硬體端點健康診斷。\n\n若問題持續，請輸入「聯絡專員」或點選下方按鈕，系統將為您建立工單傳送至支援終端。',
    confidence: 95
  },
  contact: {
    keywords: ['聯絡', '客服', '專員', '電話', '信箱', '聯絡人', '找人', '人工', 'Email'],
    reply: '【通訊模組回覆】\n正在為您建立外部連線管道...\n您可以透過以下方式與人類調度專員取得聯繫：\n*   📨 **安全電郵**：support@cybernet.ai\n*   📞 **語音熱線**：0800-888-888 (UTC+8 09:00 - 18:00)\n*   📡 **傳真終端**：02-2777-8888\n\n已為您記錄此連線請求，目前專員忙碌中，建議您可在對話框輸入您的具體問題，由 AI 先行運算診斷。',
    confidence: 97
  },
  hours: {
    keywords: ['時間', '營業時間', '上班', '假日', '幾點', '營業'],
    reply: '【時空常數回覆】\n*   **AI 核心代理**：24小時 / 365天 全天候在線運作，永不停歇。\n*   **人工服務節點**：週一至週五 09:00 - 18:00 (例假日與國定假日休息)。\n\n非人工服務時間若有緊急事件，請點選「技術支援」，我們會有值班工程師進行緊急排除。',
    confidence: 99
  },
  refund: {
    keywords: ['退貨', '換貨', '退款', '不買了', '退訂'],
    reply: '【協議回覆】\n根據《銀河消費者權益法規》，數位合約部署後，在 7 日內若未有大規模 API 呼叫，均可申請全額退款：\n1. 請至您的個人控制台點選「終止合約」。\n2. 系統將會自動釋放節點，退款將在 3-5 個工作天內原路退回您的支付終端（信用卡/加密錢包）。\n\n如有爭議，可輸入「聯絡專員」由人工審查介入。',
    confidence: 94
  },
  greetings: {
    keywords: ['嗨', '你好', '哈囉', 'hello', 'hi', '您好', '有人在嗎'],
    reply: '【握手協議完成】\n您好！我是 NEURAL-NET-v4 智能客服助理。系統已成功與您的瀏覽器建立安全通道。請告訴我您今天需要什麼協助？',
    confidence: 98
  }
};

const BOT_TYPES = {
  standard: { name: '核心 AI 客服', desc: '綜合服務智能代理 (General Bot)', version: 'v4.8.2', status: 'ACTIVE', load: 12 },
  tech: { name: '量子技術專家', desc: '硬體與技術障礙排除 (Tech Expert)', version: 'v2.1.0-alpha', status: 'LOAD_BALANCING', load: 45 },
  billing: { name: '合約與帳務助手', desc: '方案計費與退款審核 (Billing Bot)', version: 'v3.5.5', status: 'STANDBY', load: 8 }
};

const FALLBACK_ANSWERS = [
  '【語意演算中】已收到您的詢問。根據深度學習模型，本系統建議您可以使用側邊欄快速導覽，或詳細描述問題的錯誤代碼，以便進行神經網路精準比對。',
  '【數據中心回應】本提問已寫入臨時資料庫。請確認是否要查詢「產品服務」或「計費方案」？您也可以點擊下方快速回覆按鈕進行引導。',
  '【分析報告】系統檢測到輸入字詞包含未分類語意。如果是有關系統異常，建議輸入「技術支援」；若要詢問售後事宜，可輸入「退款」或「聯絡專員」。',
  '【加密信號】安全通道內偵測到外部詢問。為了能更好地協助您，您可以使用 `/help` 查看內建的終端控制指令，或者直接輸入您的需求。',
  '【算力平衡】核心 CPU 正在排程運算您的要求。您可以嘗試更換問法，例如：「如何收費？」或「有什麼產品？」，以便我們能提供更切合的解答。'
];

export function useChatBot() {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [botType, setBotType] = useState('standard');
  const [stats, setStats] = useState({
    confidence: 100,
    latency: 32,
    activeNodes: 14,
    tokenUsage: 1240,
    sessionsCount: 1
  });
  const [logs, setLogs] = useState([]);

  // Add system terminal log helper
  const addLog = useCallback((text, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [
      ...prev.slice(-49), // Keep last 50 logs
      { id: Date.now() + Math.random(), text, type, timestamp }
    ]);
  }, []);

  // Initialize welcome message and first system logs
  useEffect(() => {
    addLog('SYS: Initialize Neural Network Core...', 'info');
    addLog('SYS: Secure connection established via TLS 1.3', 'success');
    addLog(`SYS: Agent cluster loaded (${BOT_TYPES[botType].name})`, 'info');
    
    // Add default welcome message
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: `【AI 系統已連線】您好，我是 ${BOT_TYPES[botType].name}，專門負責 ${BOT_TYPES[botType].desc}。

系統已為您開啟專屬安全通道。請告訴我您有什麼問題，或者點選下方的快捷按鈕進行諮詢！`,
        timestamp: new Date(),
        typing: false
      }
    ]);
  }, [botType, addLog]);

  // Handle message analysis and generating replies
  const handleBotResponse = useCallback((userText) => {
    setIsTyping(true);
    addLog(`AI: Analyzing query chunk: "${userText.substring(0, 10)}${userText.length > 10 ? '...' : ''}"`, 'info');

    // Simulate response delay based on text length (to make it feel real)
    const delay = Math.max(800, Math.min(2000, userText.length * 30));

    // Update state to simulate network activity
    setStats(prev => ({
      ...prev,
      activeNodes: Math.floor(Math.random() * 8) + 12,
      tokenUsage: prev.tokenUsage + Math.floor(userText.length * 1.5)
    }));

    setTimeout(() => {
      let replyText = '';
      let confidence = 50;
      let logType = 'info';

      // 1. Handle commands
      if (userText.startsWith('/')) {
        const cmd = userText.toLowerCase().trim();
        logType = 'warning';
        confidence = 100;
        
        if (cmd === '/help') {
          replyText = `【系統指令選單】
以下為內建控制台指令：
*   \`/help\` - 顯示此說明列表
*   \`/status\` - 進行 AI 晶片與算力節點健康診斷
*   \`/clear\` - 清空聊天紀錄與記憶暫存區
*   \`/theme\` - 切換介面色彩核心機制
*   \`/ping\` - 測試核心回應速度`;
          addLog('SYS: Command execution successful: /help', 'success');
        } else if (cmd === '/status') {
          replyText = `【核心健康狀態診斷】
*   **模組代理**: ${BOT_TYPES[botType].name} (${BOT_TYPES[botType].version})
*   **負載狀態**: ${BOT_TYPES[botType].status} (CPU: ${BOT_TYPES[botType].load}%)
*   **主機溫度**: 42.8°C (超導液冷系統運作正常)
*   **安全防護**: 防火牆 Active / 阻斷率 100%
*   **連線協定**: WebSocket over TLS 1.3
*   **可用節點**: ${stats.activeNodes} / 24`;
          addLog('SYS: Command execution successful: /status', 'success');
        } else if (cmd === '/clear') {
          setMessages([
            {
              id: 'cleared-welcome',
              sender: 'system',
              text: '【記憶體已釋放】對話紀錄已清除完畢，安全防護連線已重啟。',
              timestamp: new Date()
            }
          ]);
          setIsTyping(false);
          addLog('SYS: Conversation log cache cleared successfully.', 'warning');
          return;
        } else if (cmd === '/ping') {
          const lat = Math.floor(Math.random() * 15) + 10;
          replyText = `【PONG】
連線回應時間: **${lat}ms**。
封包傳輸率: 100% (4/4 成功)。`;
          addLog(`SYS: Ping test complete, latency: ${lat}ms`, 'success');
        } else if (cmd === '/theme') {
          replyText = `【主題更換通知】
本系統目前強制運作於「科技感太空暗色系模式」，以維持超導光路晶片最佳視覺對比。無須更改主題。`;
          addLog('SYS: Color engine override denied. Theme optimized.', 'info');
        } else {
          replyText = `【錯誤】未知的系統指令: "${cmd}"。
輸入 \`/help\` 取得可用指令列表。`;
          addLog(`SYS: Invalid Command error: ${cmd}`, 'error');
        }
      } 
      // 2. Keyword FAQ Matching
      else {
        let matched = null;
        for (const key in FAQ_ANSWERS) {
          const item = FAQ_ANSWERS[key];
          const hasKeyword = item.keywords.some(kw => userText.toLowerCase().includes(kw));
          if (hasKeyword) {
            matched = item;
            break;
          }
        }

        if (matched) {
          replyText = matched.reply;
          confidence = matched.confidence;
          addLog(`AI: Semantic match found (Confidence: ${confidence}%)`, 'success');
        } else {
          // 3. Fallback to generic AI answer
          const randomIdx = Math.floor(Math.random() * FALLBACK_ANSWERS.length);
          replyText = FALLBACK_ANSWERS[randomIdx];
          confidence = Math.floor(Math.random() * 20) + 65; // 65% - 85%
          addLog(`AI: Keyword match failed. Fallback to LLM neural generator. (Confidence: ${confidence}%)`, 'warning');
        }
      }

      // Add bot message
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          sender: 'bot',
          text: replyText,
          timestamp: new Date(),
          typing: false
        }
      ]);
      
      // Update statistics
      setStats(prev => ({
        ...prev,
        confidence: confidence,
        latency: delay,
        tokenUsage: prev.tokenUsage + Math.floor(replyText.length * 1.8)
      }));

      setIsTyping(false);
      addLog('AI: Message response rendered and transmitted.', 'success');

    }, delay);

  }, [botType, addLog, stats.activeNodes]);

  // Send message API
  const sendMessage = useCallback((text) => {
    if (!text || text.trim() === '') return;

    const userMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text,
      timestamp: new Date(),
      typing: false
    };

    setMessages((prev) => [...prev, userMessage]);
    addLog(`USER: Sent package. Content: "${text.substring(0, 15)}"`, 'info');

    handleBotResponse(text);
  }, [handleBotResponse, addLog]);

  // Quick reply click
  const sendQuickReply = useCallback((text) => {
    sendMessage(text);
  }, [sendMessage]);

  return {
    messages,
    isTyping,
    sendMessage,
    sendQuickReply,
    stats,
    logs,
    addLog,
    botType,
    setBotType,
    botInfo: BOT_TYPES[botType],
    allBots: BOT_TYPES
  };
}
