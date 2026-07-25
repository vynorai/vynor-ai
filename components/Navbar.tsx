export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0B0B0F]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold">
          Vynor <span className="text-blue-500">AI</span>
        </h1>

        {/* Navigation */}
        <div className="hidden gap-8 text-gray-300 md:flex">
          <a href="#" className="hover:text-white transition">
            Features
          </a>

          <a href="#" className="hover:text-white transition">
            Pricing
          </a>

          <a href="#" className="hover:text-white transition">
            Docs
          </a>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3">

          <button className="rounded-lg px-4 py-2 text-gray-300 hover:text-white transition">
            Login
          </button>

          <button className="rounded-lg bg-blue-600 px-5 py-2 font-medium hover:bg-blue-700 transition">
            Get Started
          </button>

        </div>

      </div>
    </nav>
  );
}