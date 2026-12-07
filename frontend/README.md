# 🤖 AI Assistant Chat Application

Modern, responsive React-based chat interface for interacting with local AI models (Llama 3.1).

## 📋 Features

### Core Functionality
- ✨ **Clean, Dark-Mode UI** - Modern chat interface with professional styling
- 💬 **Multi-Chat Support** - Create and manage multiple conversations
- 💾 **Persistent Storage** - Chats saved to localStorage automatically
- 🔖 **Save Chats** - Mark important chats as saved for permanent storage
- 🗑️ **Delete Chats** - Remove unsaved chats from the sidebar
- ⌨️ **Keyboard Support** - Send messages with Enter, new line with Shift+Enter
- 🔄 **Real-time Updates** - Auto-scroll to latest messages
- 📊 **Info Panel** - Live stats (model info, message count, chat count, server status)
- ⏰ **Message Timestamps** - See when each message was sent
- ❌ **Error Handling** - Graceful error management with user feedback
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile devices
- 🧪 **Comprehensive Tests** - 13 passing test cases

### Storage Behavior
- **Saved Chats** (with 💾 button): Persist across page refreshes using localStorage
- **Unsaved Chats** (shows "Kaydedilmedi" badge): Can be deleted, cleared on page reload
- **Automatic Backups**: All active chats backed up to localStorage
- **Custom Names**: Save chats with custom names for easy identification
## 🚀 Quick Start


### Prerequisites
- Node.js 14+ and npm
- Backend API running on `http://localhost:8000/chat`

### Installation

```bash
npm install
```

### Configuration

Create a `.env` file (or copy from `.env.example`):

```env
REACT_APP_API_URL=http://localhost:8000
```

### Development

```bash
npm start
```

Opens [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
```

## 🧪 Testing

Run the test suite:

```bash
npm test -- --watchAll=false
```

**Test Coverage:**
- ✅ 13 passing tests
- Component rendering (sidebar, chat area, info panel)
- User interactions (typing, sending, chat switching)
- Storage persistence and retrieval
- Error handling and API connectivity
- Chat lifecycle (create, save, delete)
- Loading and disabled states

## 📁 Project Structure

```
src/
├── App.js           # Main component with chat logic & state
├── App.css          # Comprehensive styling (responsive design)
├── App.test.js      # 13 comprehensive test cases
├── index.js         # React entry point
├── index.css        # Global styles
└── setupTests.js    # Jest configuration & mocks
```

## 🎨 UI Components

### Sidebar
- Chat list with hover actions (save/delete)
- "New Chat" button
- Unsaved chat indicator
- Context menu (right-click)
- Chat item count

### Chat Area
- Header with chat info and action buttons
- Error banner for API errors
- Message list with timestamps
- Auto-scroll on new messages
- Input area with Send button

### Info Panel
- Live message counter
- Current model info
- Server status indicator
- Total chat count

## 🔌 API Integration

The app communicates with a backend API:

**Endpoint:** `POST /chat`
**Request:** `{ "text": "user message" }`
**Response:** `{ "reply": "ai response" }`

## 💾 Local Storage

**Keys Used:**
- `ai-assistant-chats` - Stores all chat metadata (id, title, saved status, timestamps)
- `ai-assistant-messages` - Stores message history for each chat

**Data Structure:**
```javascript
// Chats
[
  { id: 1234567890, title: "My Chat", saved: true, createdAt: 1234567890, savedAt: 1234567891 },
  { id: 1234567891, title: "Yeni Sohbet", saved: false, createdAt: 1234567891 }
]

// Messages
{
  1234567890: [
    { role: "user", text: "Merhaba", timestamp: 1234567892 },
    { role: "ai", text: "Merhaba!", timestamp: 1234567893 }
  ]
}
```

## 🐛 Error Handling

- Network errors display in red banner
- Invalid API responses are caught gracefully
- User messages are preserved on error
- Server status visible in info panel

## 📱 Responsive Breakpoints

- **Desktop** (>1024px): Full 3-panel layout (sidebar, chat, info)
- **Tablet** (768-1024px): Adjusted panel widths
- **Mobile** (<768px): Horizontal sidebar, bottom info panel

## 🛠️ Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Runs app in development mode |
| `npm test` | Launches test runner |
| `npm run build` | Builds app for production |
| `npm run eject` | Ejects from Create React App (irreversible) |

## 📦 Dependencies

- **react** 19.2.7
- **react-dom** 19.2.7
- **react-scripts** 5.0.1
- **@testing-library/react** 16.3.2

## ✅ Development Status

- [x] UI/UX Refactoring with CSS modules
- [x] Component Architecture (Sidebar, ChatArea, InfoPanel)
- [x] Error Handling & User Feedback
- [x] Loading States with animations
- [x] Comprehensive Test Suite (13/13 passing)
- [x] Responsive Design (mobile, tablet, desktop)
- [x] **Chat Persistence with localStorage**
- [x] **Save/Delete Chat Functionality**
- [x] **Message Timestamps**
- [x] **Production Build** (67.65 kB gzipped)

### Coming Soon
- [ ] Theme Switching (dark/light mode)
- [ ] Message Markdown/Code Support
- [ ] Search Chat History
- [ ] Export Chats
- [ ] Chat Folders/Organization

## 💬 Usage Tips

### Creating a Chat
1. Click **"+ Yeni Sohbet"** button in sidebar
2. Start typing and send messages
3. Chat is automatically saved to localStorage

### Saving a Chat
1. Click **"💾 Kaydet"** button in chat header
2. Enter a custom name for the chat
3. Chat will persist permanently (even after page refresh)

### Deleting a Chat
1. Click **"🗑️ Sil"** button in chat header or
2. Hover on chat in sidebar and click ✕ button
3. Confirm deletion

### Chat Status
- **No Badge**: Chat is saved ✓
- **"Kaydedilmedi"**: Unsaved chat (will disappear on page reload)

## 🔒 Security & Privacy

- No sensitive data stored in localStorage
- Environment-based API URL configuration
- Client-side only (no server-side chat storage)
- Clear localStorage data anytime in browser DevTools

## 📊 Build Information

```
✅ Production Build Successful

File Sizes:
- JavaScript: ~67 kB (gzipped)
- CSS: ~1.85 kB (gzipped)
- Additional: ~1.76 kB (chunk files)

Status: Ready for deployment
Hosting: Static file server (nginx, Apache, etc.)
```

## 📄 License

This project is part of the AI Assistant suite.

---

**Last Updated:** 2026-06-12
**Version:** 2.0.0 (With Persistence)
**Status:** ✅ Production Ready
