const prompts = [
  "🚀 Build a Next.js AI SaaS",
  "💻 Explain JavaScript closures",
  "📈 Create a business plan",
  "🎨 Generate logo ideas",
];

export default function PromptCards() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-1 gap-4 px-6 md:grid-cols-2">
      {prompts.map((prompt) => (
        <button
          key={prompt}
          className="rounded-2xl border border-white/10 bg-[#17171C] p-5 text-left transition hover:border-blue-500 hover:bg-[#1E1E26]"
        >
          <p className="text-white">{prompt}</p>
        </button>
      ))}
    </div>
  );
}