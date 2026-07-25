export default function Hero() {
  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center">

        <h1 className="text-6xl font-bold">
          Vynor <span className="text-blue-500">AI</span>
        </h1>

        <p className="mt-6 text-gray-400 text-xl">
          The Future of Artificial Intelligence
        </p>

        <button className="mt-10 px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition">
          Get Started
        </button>

      </div>
    </section>
  );
}