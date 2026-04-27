// Sidebar.jsx
// Section 1 — Narrow left sidebar with settings & profile icons

export default function Sidebar({ activeTab, onTabChange }) {
  return (
    <aside className="flex flex-col items-center justify-between w-14 min-h-screen bg-white border-r border-gray-100 shadow-sm py-5">
      {/* Top: App Logo / Brand Mark */}
      <div className="flex flex-col items-center gap-1">
        <div className="w-9 h-9 rounded-xl bg-[#2563eb] flex items-center justify-center shadow-md">
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 10h.01M12 10h.01M16 10h.01M21 16c0 1.1-.9 2-2 2H7l-4 4V6a2 2 0 012-2h14a2 2 0 012 2v10z"
            />
          </svg>
        </div>
      </div>

      {/* Middle: Nav Icons */}
      <nav className="flex flex-col items-center gap-2">
        {/* Chats */}
        <SidebarIcon
          label="Chats"
          active={activeTab === "chats"}
          onClick={() => onTabChange?.("chats")}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
          />
        </SidebarIcon>

        {/* Groups */}
        <SidebarIcon
          label="Groups"
          active={activeTab === "groups"}
          onClick={() => onTabChange?.("groups")}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
          />
        </SidebarIcon>

        {/* Divider */}
        <div className="w-6 h-px bg-gray-200 my-1" />

        {/* Settings */}
        <SidebarIcon
          label="Settings"
          active={activeTab === "settings"}
          onClick={() => onTabChange?.("settings")}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 010 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 010-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </SidebarIcon>
      </nav>

      {/* Bottom: Profile Avatar */}
      <button
        onClick={() => onTabChange?.("profile")}
        className={`
          w-9 h-9 rounded-full overflow-hidden ring-2 transition-all duration-200
          ${activeTab === "profile"
            ? "ring-[#2563eb] ring-offset-2"
            : "ring-gray-200 hover:ring-[#2563eb] hover:ring-offset-2"
          }
        `}
        title="Profile"
      >
        {/* Placeholder avatar */}
        <div className="w-full h-full bg-linear-to-br from-blue-400 to-blue-600 flex items-center justify-center">
          <svg
            className="w-5 h-5 text-white"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M7.5 6.5C7.5 8.981 9.519 11 12 11s4.5-2.019 4.5-4.5S14.481 2 12 2 7.5 4.019 7.5 6.5zM20 21h1v-1c0-3.859-3.141-7-7-7h-4c-3.86 0-7 3.141-7 7v1h17z" />
          </svg>
        </div>
      </button>
    </aside>
  );
}

// Reusable sidebar icon button
function SidebarIcon({ children, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      title={label}
      className={`
        group relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200
        ${active
          ? "bg-[#2563eb] text-white shadow-md shadow-blue-200"
          : "text-gray-400 hover:bg-gray-100 hover:text-[#2563eb]"
        }
      `}
    >
      <svg
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        {children}
      </svg>

      {/* Tooltip */}
      <span className="absolute left-full ml-2 px-2 py-1 text-xs font-medium text-white bg-gray-800 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-150 whitespace-nowrap pointer-events-none z-50">
        {label}
      </span>
    </button>
  );
}
