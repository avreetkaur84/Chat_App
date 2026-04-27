// ChatList.jsx
// Section 2 — Middle panel: search bar, new group button, chat list

import { useState, useEffect } from "react";
import NewGroupButton from "./ChatList/NewGroupButton";
import { createDirectGroup, getMyChats, getContacts} from "../../api/groupApi.js";
import { transformChats } from "../../utils/TransformChats.js";


export default function ChatList({ selectedChatId, onSelectChat, onNewGroup }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); 
  const [chats, setChats] = useState([]);
  const [showContacts, setShowContacts] = useState(false);
  const [contacts, setContacts] = useState([]);

  const handleDirectGroup = async () => {
    try {
      setShowContacts(true);

      const users = await getContacts();
      setContacts(users);

    } catch (err) {
      console.error(err);
    }
  };

  const handleSelectContact = async (user) => {
    try {
      const data = await createDirectGroup(user.id);

      console.log("Group created or fetched:", data);

      setShowContacts(false);

      const updated = await getMyChats();
      setChats(transformChats(updated));

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const data = await getMyChats();
        const formatted = transformChats(data);
        setChats(formatted);
      } catch (err) {
        console.error(err);
      }
    };

    fetchChats();
  }, []);

  const filtered = chats.filter((chat) => {
    const matchesSearch = chat.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" || chat.type === filter;

    return matchesSearch && matchesFilter;
  });


  return (
    <div className="flex flex-col w-72 min-h-screen bg-white border-r border-gray-100 shadow-sm">
      {/* Header */}
      <div className="px-4 pt-5 pb-3 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 tracking-tight">
            Messages
          </h2>

          {/* New Group Chat Button */}
          <NewGroupButton
            onDirectGroup={handleDirectGroup}
            onMultiGroup={() => console.log("Open multi-member flow")}
          />
        </div>

        {/* Search Box */}
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803 7.5 7.5 0 0015.803 15.803z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search conversations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2563eb]/30 focus:border-[#2563eb] transition-all duration-150"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-1 p-1 bg-gray-100 rounded-lg">
          {["all", "direct", "group"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`
                flex-1 py-1 text-xs font-medium rounded-md capitalize transition-all duration-150
                ${filter === tab
                  ? "bg-white text-[#2563eb] shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
                }
              `}
            >
              {tab === "all" ? "All" : tab === "direct" ? "Direct" : "Groups"}
            </button>
          ))}
        </div>
      </div>

      {/* Chat List OR Contact Selector */}
      {showContacts ? (
        <div className="flex-1 overflow-y-auto px-2 pb-4">
          <h3 className="text-sm font-semibold text-gray-700 px-3 py-2">
            Select Contact
          </h3>

          {contacts.map((user) => (
            <button
              key={user.id}
              onClick={() => handleSelectContact(user)}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100"
            >
              {user.name}
            </button>
          ))}

          <button
            onClick={() => setShowContacts(false)}
            className="mt-2 text-xs text-gray-500 px-3"
          >
            Cancel
          </button>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto px-2 pb-4 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-gray-400 text-sm gap-2">
              {/* keep your empty state */}
              <span>No conversations found</span>
            </div>
          ) : (
            filtered.map((chat) => (
              <ChatItem
                key={chat.id}
                chat={chat}
                isSelected={selectedChatId === chat.id}
                onClick={() => onSelectChat?.(chat)}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}

function ChatItem({ chat, isSelected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all duration-150 group
        ${isSelected
          ? "bg-[#2563eb]/8 border border-[#2563eb]/20"
          : "hover:bg-gray-50 border border-transparent"
        }
      `}
    >
      {/* Avatar */}
      <div className="relative shrink-0">
        <div
          className={`w-11 h-11 rounded-full bg-linear-to-br ${chat.avatarColor} flex items-center justify-center text-white text-sm font-semibold shadow-sm`}
        >
          {chat.type === "group" ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
            </svg>
          ) : (
            chat.avatar
          )}
        </div>

        {/* Online indicator (only for direct chats) */}
        {chat.type === "direct" && chat.online && (
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full" />
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-1">
          <span className={`text-sm font-semibold truncate ${isSelected ? "text-[#2563eb]" : "text-gray-900"}`}>
            {chat.name}
          </span>
          <span className="text-[11px] text-gray-400 shrink-0">{chat.time}</span>
        </div>
        <div className="flex items-center justify-between gap-1 mt-0.5">
          <p className="text-xs text-gray-500 truncate">{chat.lastMessage}</p>
          {chat.unread > 0 && (
            <span className="shrink-0 min-w-4.5 h-4.5 px-1 bg-[#2563eb] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {chat.unread}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
