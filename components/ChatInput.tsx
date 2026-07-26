"use client";

import { useState } from "react";

type Props = {
  onSend: (message: string) => void;
};

export default function ChatInput({ onSend }: Props) {
  const [text, setText] = useState("");

  function handleSend() {
    if (!text.trim()) return;

    onSend(text);
    setText("");
  }

  return (
    <div className="w-full px-6 pb-8 pt-4">
      <div className="mx-auto flex max-w-4xl items-center rounded-2xl border border-white/10 bg-[#17171C] p-3">

        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSend();
          }}
          placeholder="Message Vynor AI..."
          className="flex-1 bg-transparent px-4 text-white outline-none placeholder:text-gray-500"
        />

        <button
          onClick={handleSend}
          className="rounded-xl bg-blue-600 px-5 py-3 hover:bg-blue-700"
        >
          Send
        </button>

      </div>

      <p className="mt-3 text-center text-xs text-gray-500">
        Vynor AI can make mistakes. Verify important information.
      </p>
    </div>
  );
}