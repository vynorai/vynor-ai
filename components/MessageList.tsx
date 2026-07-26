import ChatMessage from "./ChatMessage";

export default function MessageList() {
  return (
    <div className="flex w-full max-w-4xl flex-1 flex-col gap-5 overflow-y-auto px-6 py-6">

      <ChatMessage
        role="assistant"
        message="👋 Hello! I'm Vynor AI. How can I help you today?"
      />

      <ChatMessage
        role="user"
        message="I want to build my own AI startup."
      />

      <ChatMessage
        role="assistant"
        message="Awesome! Let's build it step by step."
      />

    </div>
  );
}