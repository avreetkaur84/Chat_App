// ChatApp.jsx
// Root layout — composes Sidebar + ChatList + ChatWindow

import { useState } from "react";
import Sidebar from "./Sidebar";
import ChatList from "./ChatList";
import ChatWindow from "./ChatWindow";

export default function ChatApp() {
  const [activeTab, setActiveTab] = useState("chats");
  const [selectedChat, setSelectedChat] = useState(null);

  return (
    <div className="flex h-screen overflow-hidden bg-[#f9fafb] font-sans">
      {/* Section 1 — Left Sidebar */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Section 2 — Chat List (Middle Panel) */}
      <ChatList
        selectedChatId={selectedChat?.id}
        onSelectChat={setSelectedChat}
        onNewGroup={() => alert("New group chat modal coming soon!")}
      />

      {/* Section 3 — Chat Window (Right Panel) */}
      <ChatWindow chat={selectedChat} />
    </div>
  );
}
