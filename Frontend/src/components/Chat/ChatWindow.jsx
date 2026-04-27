// ChatWindow.jsx
// Section 3 — Right chat window: header, messages, input

import { useState, useRef, useEffect } from "react";
import { sendMessage, getMessages, transformMessages, enhanceMessage } from "../../api/messageApi"; // adjust path
import { sendSocketMessage, subscribeToGroup, connectSocket } from "../../services/socket"


export default function ChatWindow({ chat }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showAiMenu, setShowAiMenu] = useState(false);
  const [loadingAi, setLoadingAi] = useState(false);
  const [socketReady, setSocketReady] = useState(false);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom on new messages
  // useEffect(() => {
  //   bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  // }, [messages]);


  useEffect(() => {
    if (!chat?.id) return;

    let unsubscribe = null;

    const initChat = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        const currentUserId = Number(user?.userId);

        // Load old messages
        const data = await getMessages(chat.id);

        const formatted = data.map((msg) => ({
          id: msg.messageId,
          sender:
            Number(msg.senderId) === currentUserId
              ? "me"
              : "other",

          text: msg.content,

          time: new Date(msg.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),

          name: msg.senderName,
        }));

        setMessages(formatted);

        // Connect websocket
        const token = localStorage.getItem("token");

        connectSocket(token, () => {
          setSocketReady(true);

          unsubscribe = subscribeToGroup(chat.id, (msg) => {
            const liveMsg = {
              id: msg.messageId,

              sender:
                Number(msg.senderId) === currentUserId
                  ? "me"
                  : "other",

              text: msg.content,

              time: new Date(msg.createdAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),

              name: msg.senderName,
            };

            setMessages((prev) => [...prev, liveMsg]);
          });
        });

      } catch (err) {
        console.error(err);
      }
    };

    initChat();

    return () => {
      unsubscribe?.unsubscribe?.();
    };

  }, [chat]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || !chat?.id) return;

    if (!socketReady) {
      console.warn("Socket still connecting...");
      return;
    }

    sendSocketMessage({
      groupId: chat.id,
      content: trimmed,
      messageType: "TEXT",
    });

    setInput("");
    inputRef.current?.focus();
  };


  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleAiAction = async (tone) => {
    if (!input.trim()) return;

    try {
      setLoadingAi(true);

      const res = await enhanceMessage({
        text: input,
        tone,
      });

      setInput(res.data.enhancedText); // replace input
      setShowAiMenu(false);

    } catch (err) {
      console.error("AI error", err);
    } finally {
      setLoadingAi(false);
    }
  };

  // Empty state
  if (!chat) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-[#f9fafb] text-center px-8">
        <div className="w-16 h-16 rounded-2xl bg-[#2563eb]/10 flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-[#2563eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 16c0 1.1-.9 2-2 2H7l-4 4V6a2 2 0 012-2h14a2 2 0 012 2v10z" />
          </svg>
        </div>
        <h3 className="text-base font-semibold text-gray-700 mb-1">No conversation selected</h3>
        <p className="text-sm text-gray-400">Pick a chat from the list to start messaging</p>
      </div>
    );
  }

  const isGroup = chat?.type === "group";

  return (
    <div className="flex-1 flex flex-col bg-[#f9fafb] min-h-screen">

      {/* ── Chat Header ── */}
      <header className="flex items-center justify-between px-5 py-3.5 bg-white border-b border-gray-100 shadow-sm">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className={`relative w-10 h-10 rounded-full bg-linear-to-br ${chat.avatarColor || "from-blue-400 to-blue-600"} flex items-center justify-center text-white text-sm font-semibold shadow-sm`}>
            {isGroup ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
              </svg>
            ) : (
              chat.avatar
            )}
            {!isGroup && chat.online && (
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-white rounded-full" />
            )}
          </div>

          {/* Name & status */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 leading-tight">{chat.name}</h3>
            <p className="text-xs text-gray-400">
              {isGroup ? "Group · 8 members" : chat.online ? "Online" : "Offline"}
            </p>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-1">
          <HeaderIconBtn label="Voice call">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
          </HeaderIconBtn>
          <HeaderIconBtn label="Video call">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
          </HeaderIconBtn>
          <HeaderIconBtn label="More options">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
          </HeaderIconBtn>
        </div>
      </header>

      {/* ── Messages Area ── */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-3">
        {messages.map((msg, i) => {
          const isMe = msg.sender === "me";
          const showName = !isMe && isGroup;
          const prevMsg = messages[i - 1];
          const showAvatar = !isMe && (i === 0 || prevMsg?.sender !== "other");

          return (
            <div
              key={msg.id}
              className={`flex items-end gap-2 ${isMe ? "flex-row-reverse" : "flex-row"}`}
            >
              {/* Avatar for other side (group only or DM) */}
              {!isMe ? (
                <div className={`w-7 h-7 shrink-0 rounded-full bg-linear-to-br ${chat.avatarColor || "from-blue-400 to-blue-600"} flex items-center justify-center text-white text-[10px] font-semibold ${showAvatar ? "opacity-100" : "opacity-0"}`}>
                  {chat.avatar}
                </div>
              ) : null}

              <div className={`flex flex-col gap-1 max-w-xs lg:max-w-md ${isMe ? "items-end" : "items-start"}`}>
                {showName && (
                  <span className="text-[11px] font-medium text-gray-500 px-1">{msg.name}</span>
                )}
                <div
                  className={`
                    px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm
                    ${isMe
                      ? "bg-[#2563eb] text-white rounded-br-sm"
                      : "bg-white text-gray-800 border border-gray-100 rounded-bl-sm"
                    }
                  `}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-gray-400 px-1">{msg.time}</span>
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-end gap-2">
            <div className={`w-7 h-7 shrink-0 rounded-full bg-linear-to-br ${chat.avatarColor || "from-blue-400 to-blue-600"} flex items-center justify-center text-white text-[10px] font-semibold`}>
              {chat.avatar}
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
              <div className="flex gap-1 items-center h-4">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ── Message Input ── */}
      <div className="px-4 py-3 bg-white border-t border-gray-100 relative">
        
        {/* AI Dropdown HERE */}
        {showAiMenu && (
          <div className="absolute bottom-16 left-4 bg-white border border-gray-200 rounded-xl shadow-lg p-2 w-48 z-50">
            {[
              "Formal",
              "Friendly",
              "Professional",
              "Shorten",
              "Expand",
              "Fix Grammar",
            ].map((option) => (
              <button
                key={option}
                onClick={() => handleAiAction(option)}
                className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-gray-100"
              >
                {option}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-end gap-2 bg-gray-50 border border-gray-200 rounded-2xl px-3 py-2 focus-within:ring-2 focus-within:ring-[#2563eb]/30 focus-within:border-[#2563eb] transition-all duration-150">
          {/* Emoji button */}
          <button className="shrink-0 text-gray-400 hover:text-[#2563eb] transition-colors mb-1" title="Emoji">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
            </svg>
          </button>

          {/* Text input */}
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            className="flex-1 bg-transparent text-sm text-gray-800 placeholder-gray-400 resize-none focus:outline-none py-0.5 max-h-28 leading-relaxed"
            style={{ minHeight: "24px" }}
          />

          {/* Attachment button */}
          <button className="shrink-0 text-gray-400 hover:text-[#2563eb] transition-colors mb-1" title="Attach file">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32m.009-.01l-.01.01m5.699-9.941l-7.81 7.81a1.5 1.5 0 002.112 2.13" />
            </svg>
          </button>

          {/* AI Assist Button */}
          <button
            onClick={() => setShowAiMenu((prev) => !prev)}
            className="shrink-0 text-gray-400 hover:text-purple-600 transition-colors mb-1"
            title="AI Assist"
          >
            ✨
          </button>

          {/* Send button */}
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            title="Send"
            className={`shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-150 mb-0.5
              ${input.trim()
                ? "bg-[#2563eb] text-white shadow-md hover:bg-blue-700 active:scale-95"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }
            `}
          >
            <svg className="w-4 h-4 translate-x-0.5 -translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          </button>
        </div>

        <p className="text-center text-[10px] text-gray-300 mt-2">
          Press <kbd className="font-mono bg-gray-100 text-gray-400 px-1 py-0.5 rounded text-[9px]">Enter</kbd> to send · <kbd className="font-mono bg-gray-100 text-gray-400 px-1 py-0.5 rounded text-[9px]">Shift+Enter</kbd> for new line
        </p>
      </div>
    </div>
  );
}

function HeaderIconBtn({ children, label }) {
  return (
    <button
      title={label}
      className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-[#2563eb] hover:bg-gray-50 transition-all duration-150"
    >
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        {children}
      </svg>
    </button>
  );
}
