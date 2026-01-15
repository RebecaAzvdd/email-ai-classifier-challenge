export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold">
          <span>Email Ai Classifier</span>
        </div>
        <button className="bg-primary text-black px-4 py-2 rounded-md font-medium hover:opacity-90">
          Get Started
        </button>
      </div>
    </header>
  );
}
