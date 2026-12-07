import { useState, useRef, useEffect } from "react";
import "./App.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

// LocalStorage keys
const CHATS_STORAGE_KEY = "ai-assistant-chats";
const MESSAGES_STORAGE_KEY = "ai-assistant-messages";

function Sidebar({ chats, activeChat, onSelectChat, onNewChat, onDeleteChat, onSaveChat }) {
  const [contextMenu, setContextMenu] = useState(null);
  const [hoveredChat, setHoveredChat] = useState(null);

  const handleContextMenu = (e, chatId) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY, chatId });
  };

  useEffect(() => {
    const handleClickOutside = () => setContextMenu(null);
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="sidebar-title">🤖 AI Assistant</span>
      </div>
      <button className="new-chat-btn" onClick={onNewChat}>
        + Yeni Sohbet
      </button>
      <nav className="chats-list">
        {chats.length === 0 ? (
          <div className="empty-chats">Henüz sohbet yok</div>
        ) : (
          chats.map((chat) => (
            <div
              key={chat.id}
              className={`chat-item ${activeChat === chat.id ? "active" : ""} ${!chat.saved ? "unsaved" : ""}`}
              onClick={() => onSelectChat(chat.id)}
              onContextMenu={(e) => handleContextMenu(e, chat.id)}
              onMouseEnter={() => setHoveredChat(chat.id)}
              onMouseLeave={() => setHoveredChat(null)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && onSelectChat(chat.id)}
              title={chat.title}
            >
              <span className="chat-item-title">💬 {chat.title}</span>
              {hoveredChat === chat.id && (
                <div className="chat-item-actions">
                  {!chat.saved && (
                    <button
                      className="chat-action-btn save-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSaveChat(chat.id);
                      }}
                      title="Sohbeti kaydet"
                    >
                      ✓
                    </button>
                  )}
                  <button
                    className="chat-action-btn delete-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteChat(chat.id);
                    }}
                    title="Sohbeti sil"
                  >
                    ✕
                  </button>
                </div>
              )}
              {!chat.saved && <span className="unsaved-badge">Kaydedilmedi</span>}
            </div>
          ))
        )}
      </nav>
      <div className="sidebar-footer">Llama 3.1 • Lokal</div>

      {/* Context Menu */}
      {contextMenu && (
        <div
          className="context-menu"
          style={{ top: contextMenu.y, left: contextMenu.x }}
        >
          {!chats.find((c) => c.id === contextMenu.chatId)?.saved && (
            <button
              className="context-menu-item"
              onClick={() => {
                onSaveChat(contextMenu.chatId);
                setContextMenu(null);
              }}
            >
              ✓ Kaydet
            </button>
          )}
          <button
            className="context-menu-item delete"
            onClick={() => {
              onDeleteChat(contextMenu.chatId);
              setContextMenu(null);
            }}
          >
            ✕ Sil
          </button>
        </div>
      )}
    </aside>
  );
}

function ChatHeader({ chatId, chatTitle, isSaved, onSaveChat, onDeleteChat }) {
  return (
    <header className="chat-header">
      <div className="chat-header-content">
        <div>
          <h1>Sohbet #{chatId}</h1>
          {chatTitle && <p className="chat-title-display">{chatTitle}</p>}
        </div>
        <div className="chat-header-actions">
          {!isSaved && (
            <button className="header-action-btn save-btn" onClick={onSaveChat} title="Sohbeti kaydet">
              💾 Kaydet
            </button>
          )}
          {isSaved && <span className="saved-badge">✓ Kaydedildi</span>}
          <button className="header-action-btn delete-btn" onClick={onDeleteChat} title="Sohbeti sil">
            🗑️ Sil
          </button>
        </div>
      </div>
    </header>
  );
}

function InfoPanel({ messageCount, isLoading, chatCount }) {
  return (
    <aside className="info-panel">
      <h3 className="info-title">Bilgi Paneli</h3>
      <div className="info-card">
        <span className="info-label">MODEL</span>
        <span className="info-value">Llama 3.1 8B</span>
      </div>
      <div className="info-card">
        <span className="info-label">MESAJ SAYISI</span>
        <span className="info-value highlight">{messageCount}</span>
      </div>
      <div className="info-card">
        <span className="info-label">DURUM</span>
        <span className={`info-value ${isLoading ? "loading" : "ready"}`}>
          {isLoading ? "⏳ İşleniyor" : "✅ Hazır"}
        </span>
      </div>
      <div className="info-card">
        <span className="info-label">SOHBET SAYISI</span>
        <span className="info-value highlight">{chatCount}</span>
      </div>
      <div className="info-card">
        <span className="info-label">SUNUCU</span>
        <span className="info-value small">localhost:8000</span>
      </div>
    </aside>
  );
}

function MessageList({ messages, loading, bottomRef }) {
  return (
    <div className="messages-container">
      {messages.length === 0 && (
        <div className="empty-state">
          <h2>Merhaba! 👋</h2>
          <p>Sana nasıl yardımcı olabilirim?</p>
        </div>
      )}
      {messages.map((msg, idx) => (
        <div
          key={idx}
          className={`message ${msg.role}`}
        >
          {msg.timestamp && (
            <span className="message-time">
              {new Date(msg.timestamp).toLocaleTimeString("tr-TR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          )}
          <div className={`message-content ${msg.role}`}>
            {msg.text}
          </div>
        </div>
      ))}
      {loading && (
        <div className="message ai">
          <div className="message-content ai loading-animation">
            <span></span><span></span><span></span>
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}

function ChatInput({ input, onInputChange, onSendMessage, isLoading }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSendMessage();
    }
  };

  return (
    <div className="input-area">
      <textarea
        value={input}
        onChange={onInputChange}
        onKeyDown={handleKeyDown}
        placeholder="Mesajını yaz... (Gönderim için Enter, Yeni satır için Shift+Enter)"
        className="chat-input"
        disabled={isLoading}
        rows={1}
      />
      <button
        onClick={onSendMessage}
        disabled={isLoading || !input.trim()}
        className="send-btn"
      >
        {isLoading ? "⏳" : "➤"}
      </button>
    </div>
  );
}

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const bottomRef = useRef(null);
  const [chatHistory, setChatHistory] = useState({});

  // Load data from localStorage
  useEffect(() => {
    const savedChats = localStorage.getItem(CHATS_STORAGE_KEY);
    const savedMessages = localStorage.getItem(MESSAGES_STORAGE_KEY);

    let hasChats = false;

    if (savedChats) {
      try {
        const chatsData = JSON.parse(savedChats);
        setChats(chatsData);
        if (chatsData.length > 0) {
          setActiveChat(chatsData[0].id);
          hasChats = true;
        }
      } catch (e) {
        console.error("Error parsing saved chats:", e);
      }
    }

    if (savedMessages) {
      try {
        const messagesData = JSON.parse(savedMessages);
        setChatHistory(messagesData);
      } catch (e) {
        console.error("Error parsing saved messages:", e);
      }
    }

    // Initialize with empty chat if no saved data
    if (!hasChats) {
      const initialChat = { id: Date.now(), title: "Yeni Sohbet", saved: false, createdAt: Date.now() };
      setChats([initialChat]);
      setActiveChat(initialChat.id);
    }
  }, []);

  // Load messages for active chat
  useEffect(() => {
    if (activeChat && chatHistory[activeChat]) {
      setMessages(chatHistory[activeChat]);
    } else {
      setMessages([]);
    }
    setError(null);
  }, [activeChat]);

  // Save only saved chats to localStorage
  useEffect(() => {
    const savedChats = chats.filter((c) => c.saved);
    if (savedChats.length > 0) {
      localStorage.setItem(CHATS_STORAGE_KEY, JSON.stringify(savedChats));
    } else {
      localStorage.removeItem(CHATS_STORAGE_KEY);
    }
  }, [chats]);

  // Save messages to localStorage (only for saved chats)
  useEffect(() => {
    const savedChatIds = chats.filter((c) => c.saved).map((c) => c.id);
    const savedMessages = {};
    
    savedChatIds.forEach((id) => {
      if (chatHistory[id]) {
        savedMessages[id] = chatHistory[id];
      }
    });

    if (Object.keys(savedMessages).length > 0) {
      localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(savedMessages));
    } else {
      localStorage.removeItem(MESSAGES_STORAGE_KEY);
    }
  }, [chatHistory, chats]);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Update chat history when messages change
  useEffect(() => {
    if (activeChat) {
      setChatHistory((prev) => ({ ...prev, [activeChat]: messages }));
    }
  }, [messages, activeChat]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input, timestamp: Date.now() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });

      if (!response.ok) {
        throw new Error(`Sunucu hatası: ${response.status}`);
      }

      const data = await response.json();
      if (!data.reply) {
        throw new Error("Geçersiz sunucu yanıtı");
      }

      setMessages((prev) => [...prev, { role: "ai", text: data.reply, timestamp: Date.now() }]);
    } catch (err) {
      setError(err.message || "Mesaj gönderilirken hata oluştu");
      setMessages((prev) =>
        prev.filter((m) => m !== userMsg)
      );
    } finally {
      setLoading(false);
    }
  };

  const handleNewChat = () => {
    const newId = Date.now();
    const newChat = { id: newId, title: "Yeni Sohbet", saved: false, createdAt: Date.now() };
    setChats((prev) => [...prev, newChat]);
    setActiveChat(newId);
    setChatHistory((prev) => ({ ...prev, [newId]: [] }));
  };

  const handleDeleteChat = (chatId) => {
    // eslint-disable-next-line no-restricted-globals
    if (confirm("Bu sohbeti silmek istediğinizden emin misiniz?")) {
      setChats((prev) => prev.filter((c) => c.id !== chatId));
      setChatHistory((prev) => {
        const newHistory = { ...prev };
        delete newHistory[chatId];
        return newHistory;
      });

      if (activeChat === chatId) {
        const remainingChats = chats.filter((c) => c.id !== chatId);
        if (remainingChats.length > 0) {
          setActiveChat(remainingChats[0].id);
        } else {
          handleNewChat();
        }
      }
    }
  };

  const handleSaveChat = (chatId) => {
    const currentChat = chats.find((c) => c.id === chatId);
    const title = prompt(
      "Sohbet adı nedir?",
      currentChat?.title || "Sohbet"
    );
    
    // If user cancels, title will be null
    if (title !== null && title.trim()) {
      setChats((prev) =>
        prev.map((c) =>
          c.id === chatId ? { ...c, title: title.trim(), saved: true, savedAt: Date.now() } : c
        )
      );
    }
  };

  const handleSelectChat = (chatId) => {
    setActiveChat(chatId);
  };

  const currentChat = chats.find((c) => c.id === activeChat);

  return (
    <div className="app-container">
      <Sidebar
        chats={chats}
        activeChat={activeChat}
        onSelectChat={handleSelectChat}
        onNewChat={handleNewChat}
        onDeleteChat={handleDeleteChat}
        onSaveChat={handleSaveChat}
      />

      <main className="chat-area">
        {currentChat && (
          <ChatHeader
            chatId={activeChat}
            chatTitle={currentChat.title}
            isSaved={currentChat.saved}
            onSaveChat={() => handleSaveChat(activeChat)}
            onDeleteChat={() => handleDeleteChat(activeChat)}
          />
        )}

        {error && <div className="error-banner">{error}</div>}

        <MessageList
          messages={messages}
          loading={loading}
          bottomRef={bottomRef}
        />

        <ChatInput
          input={input}
          onInputChange={(e) => setInput(e.target.value)}
          onSendMessage={sendMessage}
          isLoading={loading}
        />
      </main>

      <InfoPanel
        messageCount={messages.length}
        isLoading={loading}
        chatCount={chats.length}
      />
    </div>
  );
}

export default App;