export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-80 flex-col border-r border-white/10 bg-[#0F0F14] p-5">

      {/* Logo */}
      <h1 className="text-3xl font-bold text-white">
        Vynor <span className="text-blue-500">AI</span>
      </h1>

      {/* New Chat */}
      <button className="mt-8 rounded-xl bg-blue-600 py-3 font-medium transition hover:bg-blue-700">
        + New Chat
      </button>

      {/* Chats */}
      <div className="mt-8 flex-1">

        <p className="mb-4 text-sm uppercase tracking-wider text-gray-500">
          Recent Chats
        </p>

        <div className="space-y-2">

          <button className="w-full rounded-lg bg-white/5 p-3 text-left transition hover:bg-white/10">
            🚀 Build AI Website
          </button>

          <button className="w-full rounded-lg p-3 text-left transition hover:bg-white/10">
            💻 JavaScript Help
          </button>

          <button className="w-full rounded-lg p-3 text-left transition hover:bg-white/10">
            📈 Startup Ideas
          </button>

        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 pt-4">

        <button className="w-full rounded-lg p-3 text-left transition hover:bg-white/10">
          ⚙ Settings
        </button>

        <button className="mt-2 w-full rounded-lg p-3 text-left transition hover:bg-white/10">
          👤 Profile
        </button>

      </div>

    </aside>
  );
}