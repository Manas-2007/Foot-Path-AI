
import { useEffect, useState } from "react";

const navItems = [
  { label: "Overview", href: "#top" },
  { label: "Upload Image", href: "#upload" },
  { label: "Analysis", href: "#analysis" },
  { label: "About", href: "#about" },
];

export default function Navbar({ Icon, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#top");

  const isDark = theme === "dark";

  const closeMenu = () => setMenuOpen(false);

  // Lock background scrolling and support Escape key.
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeMenu();
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) closeMenu();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  // Detect active page section.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio
          );

        if (visible[0]) {
          setActiveLink(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.2, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const headerTheme = isDark
    ? "border-white/[0.07] bg-[#080B16]/95"
    : "border-slate-200 bg-white";

  const primaryText = isDark ? "text-white" : "text-slate-900";

  const navSurface = isDark
    ? "border-white/[0.08] bg-white/[0.035]"
    : "border-slate-200 bg-slate-50";

  const themeButton = isDark
    ? "border-white/10 bg-white/[0.045] text-slate-300 hover:bg-white/10"
    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50";

  const mobilePanel = isDark
    ? "border-white/[0.08] bg-[#0B0F1D]"
    : "border-slate-200 bg-white";

  const selectLink = (href) => {
    setActiveLink(href);
    closeMenu();
  };

  return (
    <>
      {/* NAVBAR */}
      <header
        className={`sticky top-0 z-[100] w-full border-b transition-colors duration-200 ${headerTheme}`}
      >
        {/* Accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

        <div className="mx-auto flex h-[70px] max-w-[1500px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:px-6 lg:px-10">

          {/* BRAND */}
          <a
            href="#top"
            onClick={() => selectLink("#top")}
            aria-label="FootPathAI home"
            className="group flex shrink-0 items-center gap-2.5 sm:gap-3"
          >
            <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-violet-500 via-purple-600 to-indigo-700 text-white shadow-[0_4px_18px_rgba(124,58,237,.25)] transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11 sm:rounded-[14px]">
              <span className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent" />
              <Icon name="walk" size={22} />
            </span>

            <span className="flex min-w-0 flex-col">
              <span className={`text-[19px] font-semibold leading-tight tracking-[-0.6px] sm:text-[22px] ${primaryText}`}>
                FootPath<span className="text-violet-500">AI</span>
              </span>

              <span
                className={`mt-1 hidden text-[9px] font-medium tracking-[0.18em] min-[360px]:block sm:text-[10px] ${
                  isDark ? "text-slate-500" : "text-slate-400"
                }`}
              >
                SMART URBAN ACCESSIBILITY
              </span>
            </span>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Main navigation"
            className={`hidden items-center gap-1 rounded-full border p-1 lg:flex ${navSurface}`}
          >
            {navItems.map((item) => {
              const active = activeLink === item.href;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveLink(item.href)}
                  aria-current={active ? "location" : undefined}
                  className={`relative rounded-full px-4 py-2.5 text-[13px] font-medium transition-colors duration-200 xl:px-5 xl:text-sm ${
                    active
                      ? isDark
                        ? "bg-white/[0.09] text-white"
                        : "bg-white text-violet-700 shadow-sm"
                      : isDark
                        ? "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                        : "text-slate-600 hover:bg-white hover:text-slate-950"
                  }`}
                >
                  {item.label}

                  <span
                    className={`absolute bottom-1 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-violet-500 transition-all duration-200 ${
                      active ? "w-5" : "w-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* RIGHT ACTIONS */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">

            
{/* THEME TOGGLE */}
<button
  type="button"
  onClick={onToggleTheme}
  aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
  title={`Switch to ${isDark ? "light" : "dark"} theme`}
  className={`group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full border transition-all duration-300 hover:border-violet-400/40 hover:-translate-y-0.5 md:h-11 md:w-auto md:px-3 ${
    isDark
      ? "border-white/10 bg-white/[0.045] text-slate-300 hover:bg-white/10"
      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
  }`}
>
  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-500/10 text-violet-500 transition-transform duration-300 group-hover:rotate-45">
    <Icon name={isDark ? "sun" : "moon"} size={17} />
  </span>

  {/* Text appears only on medium and larger screens */}
  <span className="hidden whitespace-nowrap text-xs font-medium md:inline">
    {isDark ? "Light mode" : "Dark mode"}
  </span>
</button>


            {/* Desktop CTA */}
            <a
              href="#upload"
              onClick={() => setActiveLink("#upload")}
              className="hidden h-10 items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-5 text-[13px] font-medium text-white shadow-[0_4px_18px_rgba(124,58,237,.2)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(124,58,237,.35)] xl:inline-flex"
            >
              Start assessment
              <Icon name="arrow" size={16} />
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors duration-200 hover:border-violet-400/50 hover:text-violet-500 sm:h-11 sm:w-11 lg:hidden ${
                isDark
                  ? "border-white/10 bg-white/[0.04] text-slate-200"
                  : "border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              <span
                className={`transition-transform duration-200 ${
                  menuOpen ? "rotate-90" : "rotate-0"
                }`}
              >
                <Icon name={menuOpen ? "close" : "menu"} size={20} />
              </span>
            </button>
          </div>
        </div>

        {/* MOBILE DRAWER */}
        <div
          id="mobile-navigation"
          aria-hidden={!menuOpen}
          className={`absolute left-0 right-0 top-full z-[110] overflow-y-auto border-b shadow-xl shadow-black/10 lg:hidden ${mobilePanel}`}
          style={{
            maxHeight: "calc(100dvh - 70px)",
            opacity: menuOpen ? 1 : 0,
            visibility: menuOpen ? "visible" : "hidden",
            transform: menuOpen ? "translateY(0)" : "translateY(-8px)",
            pointerEvents: menuOpen ? "auto" : "none",
            transition:
              "opacity 180ms ease, transform 180ms ease, visibility 0s",
          }}
        >
          <div className="mx-auto max-w-[1500px] px-5 pb-6 pt-5 sm:px-8">

            {/* Drawer heading */}
            <div className="mb-4 flex items-center justify-between">
              <span
                className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                  isDark ? "text-slate-500" : "text-slate-400"
                }`}
              >
                Explore FootPathAI
              </span>

              <span className="flex items-center gap-2 text-[11px] font-medium text-violet-500">
                <span className="h-2 w-2 rounded-full bg-violet-500" />
                URBAN ACCESSIBILITY
              </span>
            </div>

            {/* Mobile navigation links */}
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col"
            >
              {navItems.map((item) => {
                const active = activeLink === item.href;

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => selectLink(item.href)}
                    tabIndex={menuOpen ? 0 : -1}
                    className={`group flex min-h-[52px] items-center justify-between border-b text-[15px] font-medium transition-colors duration-200 sm:min-h-[56px] sm:text-base ${
                      active
                        ? isDark
                          ? "border-violet-400/20 text-violet-300"
                          : "border-violet-100 text-violet-700"
                        : isDark
                          ? "border-white/[0.06] text-slate-300 hover:text-white"
                          : "border-slate-100 text-slate-700 hover:text-violet-600"
                    }`}
                  >
                    {item.label}

                    <Icon
                      name="arrow"
                      size={17}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </a>
                );
              })}
            </nav>

            {/* Mobile CTA */}
            <a
              href="#upload"
              onClick={() => selectLink("#upload")}
              tabIndex={menuOpen ? 0 : -1}
              className="mt-5 flex min-h-[50px] w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 text-sm font-medium text-white shadow-lg shadow-violet-900/15 transition-colors duration-200 hover:brightness-110"
            >
              Start footpath assessment
              <Icon name="arrow" size={17} />
            </a>

            <p
              className={`mt-5 text-center text-[11px] tracking-wider ${
                isDark ? "text-slate-600" : "text-slate-400"
              }`}
            >
              AI-POWERED URBAN ACCESSIBILITY
            </p>
          </div>
        </div>
      </header>

      {/* MOBILE BACKDROP - outside header */}
      {menuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMenu}
          className="fixed inset-x-0 bottom-0 top-[70px] z-[90] bg-black/35 sm:top-[76px] lg:hidden"
        />
      )}
    </>
  );
}
