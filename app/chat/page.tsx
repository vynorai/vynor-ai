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

  async function sendMessage(text: string) {
  if (!text.trim()) return;

  // User message
  setMessages((prev) => [
    ...prev,
    {
      role: "user",
      message: text,
    },
  ]);

  setIsTyping(true);

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: text,
      }),
    });

    const data = await res.json();

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        message: data.reply,
      },
    ]);
  } catch (error) {
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        message: "❌ Failed to connect with Gemini.",
      },
    ]);
  }

  setIsTyping(false);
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