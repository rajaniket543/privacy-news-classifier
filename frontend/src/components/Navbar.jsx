function Navbar({ theme, toggleTheme }) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/20 bg-white/60 glass dark:border-white/10 dark:bg-slate-950/45">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent dark:text-cyan-300">
            Privacy First NLP
          </p>
          <h1 className="text-lg font-semibold text-ink dark:text-white">
            News Classification System
          </h1>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-full border border-slate-200/80 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-accent hover:text-accent dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
