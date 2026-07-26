import Sidebar from "@/components/Sidebar";
import ChatInput from "@/components/ChatInput";
import MessageList from "@/components/MessageList";

export default function ChatPage() {
  return (
    <div className="flex h-screen bg-[#0B0B0F] text-white">
      <Sidebar />

      <main className="flex flex-1 flex-col">
        <MessageList />
        <ChatInput />
      </main>
    </div>
  );
}