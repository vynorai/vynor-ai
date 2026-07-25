export default function ChatInput() {
  return (
    <div className="w-full max-w-3xl px-6 pb-8">
      <div className="flex items-center rounded-2xl border border-white/10 bg-[#17171C] p-3 shadow-lg">

        <input
          type="text"
          placeholder="Message Vynor AI..."
          className="flex-1 bg-transparent px-4 text-white placeholder:text-gray-500 outline-none"
        />

        <button className="rounded-xl bg-blue-600 px-5 py-3 font-medium transition hover:bg-blue-700">
          Send
        </button>

      </div>

      <p className="mt-3 text-center text-xs text-gray-500">
        Vynor AI can make mistakes. Verify important information.
      </p>
    </div>
  );
}