import Navbar from "./Navbar";
import Link from "next/link";

export default function Hero() {
  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-[#0B0B0F] text-white flex items-center justify-center px-6">
        <div className="max-w-4xl text-center">
          <div className="inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            🚀 Welcome to Vynor AI
          </div>

          <h1 className="mt-8 text-6xl font-extrabold leading-tight">
            Your Intelligent
            <span className="block bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
              AI Assistant
            </span>
          </h1>

          <p className="mt-8 text-lg leading-8 text-gray-400">
            Chat, create, search, analyze documents, generate images,
            and access multiple AI models — all in one place.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <Link
  href="/chat"
  className="rounded-xl bg-blue-600 px-8 py-4 font-semibold transition hover:bg-blue-700"
>
  Start Chat
</Link>

            <button className="rounded-xl border border-gray-700 px-8 py-4 transition hover:bg-white/5">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </>
  );
}