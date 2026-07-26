import ChatMessage from "./ChatMessage";

type Message = {
  role: "user" | "assistant";
  message: string;
};

type Props = {
  messages: Message[];
  isTyping: boolean;
};

export default function MessageList({
  messages,
  isTyping,
}: Props) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-8">
      {messages.map((msg, index) => (
        <ChatMessage
          key={index}
          role={msg.role}
          message={msg.message}
        />
      ))}

      {isTyping && (
        <ChatMessage
          role="assistant"
          message="🤖 Vynor AI is typing..."
        />
      )}
    </div>
  );
}