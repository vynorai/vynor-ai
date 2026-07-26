"use client";

import { useState } from "react";

import Sidebar from "@/components/Sidebar";
import ChatInput from "@/components/ChatInput";
import MessageList from "@/components/MessageList";

type Message = {
  role: "user" | "assistant";
  message: string;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      message: "👋 Hello! I'm Vynor AI. How can I help you today?",
    },
  ]);

  const [isTyping, setIsTyping] = useState(false);

  function sendMessage(text: string) {
  if (!text.trim()) return;

  setMessages((prev) => [
    ...prev,
    {
      role: "user",
      message: text,
    },
  ]);

  setIsTyping(true);

  setTimeout(() => {
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        message: "🤖 This is a demo AI reply. Soon I'll connect with OpenAI/Gemini.",
      },
    ]);

    setIsTyping(false);
  }, 1500);
}

  return (
    <div className="flex h-screen bg-[#0B0B0F] text-white">
      <Sidebar />

      <main className="flex flex-1 flex-col">
  <div className="flex-1 overflow-y-auto">
    <MessageList
      messages={messages}
      isTyping={isTyping}
    />
  </div>

  <div className="border-t border-white/10 bg-[#0B0B0F]">
    <ChatInput onSend={sendMessage} />
  </div>
</main>
    </div>
  );
}