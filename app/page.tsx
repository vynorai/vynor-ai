import Hero from "@/components/Hero";
import ChatInput from "@/components/ChatInput";
import PromptCards from "@/components/PromptCards";

export default function ChatPage() {
  return (
    <div className="flex h-screen bg-[#0B0B0F] text-white">

      {/* Sidebar */}
      <aside className="w-72 border-r border-white/10 p-5">
        <h1 className="text-2xl font-bold">
          Vynor <span className="text-blue-500">AI</span>
        </h1>

        <button className="mt-8 w-full rounded-xl bg-blue-600 py-3 hover:bg-blue-700 transition">
          + New Chat
        </button>

        <div className="mt-8 text-gray-400">
          <p>Today's Chats</p>

          <div className="mt-4 space-y-3">
            <div className="rounded-lg bg-white/5 p-3">
              Build AI Website
            </div>

            <div className="rounded-lg bg-white/5 p-3">
              Python Help
            </div>

            <div className="rounded-lg bg-white/5 p-3">
              Business Ideas
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex flex-1 flex-col items-center justify-center gap-8">

  <h1 className="text-5xl font-bold">
    Welcome to Vynor AI
  </h1>

  <p className="text-gray-400">
    What can I help you with today?
  </p>

  <PromptCards />

  <ChatInput />

</main>

    </div>
  );
}