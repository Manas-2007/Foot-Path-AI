
export default function Hero({ Icon, theme }) {
  const isDark = theme === "dark";

  const heading = isDark ? "text-white" : "text-[#17152A]";
  const muted = isDark ? "text-slate-400" : "text-slate-600";

  const features = [
    {
      icon: "layers",
      label: "Damage segmentation",
      mobileLabel: "Damage mapping",
    },
    {
      icon: "accessibility",
      label: "Accessibility assessment",
      mobileLabel: "Accessibility",
    },
    {
      icon: "shield",
      label: "Visual safety review",
      mobileLabel: "Safety review",
    },
  ];

  const steps = [
    ["01", "Upload", "Select image"],
    ["02", "Analyse", "Run AI model"],
    ["03", "Review", "View insights"],
  ];

  return (
    <section
      id="top"
      className="hero-section relative isolate overflow-hidden pb-14 pt-12 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-16"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className={`absolute -left-40 -top-32 h-[380px] w-[380px] rounded-full blur-[130px] sm:h-[460px] sm:w-[460px] ${
            isDark ? "bg-violet-700/20" : "bg-violet-300/35"
          }`}
        />

        <div
          className={`absolute -right-40 top-10 h-[400px] w-[400px] rounded-full blur-[130px] sm:h-[480px] sm:w-[480px] ${
            isDark ? "bg-indigo-700/15" : "bg-indigo-300/25"
          }`}
        />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(${isDark ? "#fff" : "#64748b"} 1px, transparent 1px), linear-gradient(90deg, ${isDark ? "#fff" : "#64748b"} 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
            maskImage: "linear-gradient(to bottom, black, transparent 85%)",
          }}
        />
      </div>

      {/* Animations */}
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }

        @keyframes heroScan {
          0% { transform: translateY(0); opacity: 0; }
          15% { opacity: .9; }
          85% { opacity: .9; }
          100% { transform: translateY(100px); opacity: 0; }
        }

        @keyframes heroPulse {
          0%, 100% { opacity: .4; transform: scale(.97); }
          50% { opacity: .8; transform: scale(1.03); }
        }

        @keyframes heroReveal {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .hero-float {
          animation: heroFloat 6s ease-in-out infinite;
        }

        .hero-scan {
          animation: heroScan 4s ease-in-out infinite;
        }

        .hero-pulse {
          animation: heroPulse 5s ease-in-out infinite;
        }

        .hero-reveal {
          animation: heroReveal .7s ease-out both;
        }

        /* MOBILE ONLY: balanced layout */
        @media (max-width: 639px) {

          .hero-section {
            padding-top: 28px !important;
            padding-bottom: 32px !important;
          }

          /* Remove duplicate horizontal padding */
          .hero-container {
            padding-left: 0 !important;
            padding-right: 0 !important;
            gap: 25px !important;
          }

          /* Hero content */
          .hero-copy {
            width: 100%;
            text-align: left;
          }

          .hero-eyebrow {
            margin-bottom: 19px !important;
            max-width: 100%;
            gap: 8px !important;
            padding-top: 6px !important;
            padding-bottom: 6px !important;
            padding-left: 9px !important;
            padding-right: 12px !important;
          }

          .hero-eyebrow span {
            font-size: 10px !important;
            letter-spacing: .09em !important;
          }

          /* Responsive heading */
          .hero-title {
            max-width: 100% !important;
            font-size: clamp(33px, 8.5vw, 38px) !important;
            line-height: 1.13 !important;
            letter-spacing: -.045em !important;
            overflow-wrap: normal;
          }

          /* Supporting description */
          .hero-description {
            margin-top: 16px !important;
            max-width: 100% !important;
            font-size: 14px !important;
            line-height: 1.75 !important;
          }

          /* Side-by-side CTAs on suitable phones */
          .hero-actions {
            display: grid !important;
            grid-template-columns: 1fr 1fr;
            gap: 10px !important;
            margin-top: 23px !important;
          }

          .hero-actions a {
            width: 100%;
            min-width: 0;
            min-height: 48px !important;
            gap: 7px !important;
            padding-left: 9px !important;
            padding-right: 9px !important;
            font-size: 12px !important;
            white-space: nowrap;
          }

          .hero-actions a svg {
            width: 15px;
            height: 15px;
            flex-shrink: 0;
          }

          /* Compact assessment feature cards */
          .hero-features {
            margin-top: 25px !important;
            padding-top: 19px !important;
          }

          .hero-features > p {
            margin-bottom: 12px !important;
            font-size: 10px !important;
            letter-spacing: .13em !important;
          }

          .hero-feature-list {
            display: grid !important;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 7px !important;
          }

          .hero-feature {
            min-width: 0;
            min-height: 84px;
            flex-direction: column;
            align-items: flex-start !important;
            justify-content: center;
            gap: 8px !important;
            padding: 10px !important;
            border: 1px solid ${isDark
              ? "rgba(255,255,255,.08)"
              : "rgba(124,58,237,.12)"};
            border-radius: 12px;
            background: ${isDark
              ? "rgba(255,255,255,.025)"
              : "rgba(255,255,255,.75)"};
          }

          .hero-feature-icon {
            width: 28px !important;
            height: 28px !important;
            border-radius: 8px !important;
          }

          .hero-feature-label {
            display: block;
            font-size: 11px !important;
            line-height: 1.35 !important;
            white-space: normal;
            overflow-wrap: anywhere;
          }

          .hero-feature-desktop {
            display: none !important;
          }

          .hero-feature-mobile {
            display: inline !important;
          }

          /* Illustration width */
          .hero-visual {
            width: 100%;
            max-width: none !important;
            margin: 0 !important;
          }

          .hero-visual-panel {
            padding: 11px !important;
            border-radius: 20px !important;
            box-shadow: 0 15px 45px rgba(0,0,0,.10) !important;
          }

          .hero-visual-header {
            margin-bottom: 12px !important;
          }

          .hero-visual-title {
            font-size: 13px !important;
          }

          .hero-visual-subtitle {
            font-size: 11px !important;
          }

          /* Illustration canvas */
          .hero-canvas {
            min-height: 190px !important;
            border-radius: 15px !important;
          }

          .hero-canvas svg {
            max-width: 100% !important;
            max-height: 215px;
          }

          .hero-canvas-label {
            max-width: calc(100% - 16px);
            padding: 6px 8px !important;
            gap: 5px !important;
          }

          .hero-canvas-label span {
            font-size: 9px !important;
          }

          /* Workflow cards */
          .hero-steps {
            margin-top: 11px !important;
            gap: 7px !important;
          }

          .hero-step {
            padding: 9px !important;
            border-radius: 10px !important;
          }

          .hero-step p:first-of-type {
            font-size: 11px !important;
          }

          .hero-step p:last-of-type {
            font-size: 10px !important;
            line-height: 1.4 !important;
          }

          .hero-caption {
            margin-top: 11px !important;
            font-size: 10px !important;
            line-height: 1.5 !important;
          }
        }

        /* Very narrow phones */
        @media (max-width: 380px) {
          .hero-actions {
            grid-template-columns: 1fr;
          }

          .hero-actions a {
            font-size: 13px !important;
          }

          .hero-feature {
            padding: 8px !important;
          }

          .hero-feature-label {
            font-size: 10px !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-float,
          .hero-scan,
          .hero-pulse,
          .hero-reveal {
            animation: none !important;
          }
        }
      `}</style>

      <div className="hero-container relative mx-auto grid max-w-[1500px] items-center gap-10 px-0 sm:gap-12 sm:px-6 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:px-10 xl:gap-14">

        {/* LEFT: HERO CONTENT */}
        <div className="hero-copy hero-reveal relative z-10 min-w-0">

          {/* Eyebrow */}
          <div
            className={`hero-eyebrow mb-6 inline-flex items-center gap-2.5 rounded-full border py-2 pl-2.5 pr-3.5 ${
              isDark
                ? "border-violet-400/20 bg-violet-400/[0.06] text-violet-200"
                : "border-violet-200 bg-white/80 text-violet-700 shadow-sm"
            }`}
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-500/15">
              <Icon name="sparkles" size={15} />
            </span>

            <span className="text-[11px] font-medium uppercase tracking-[0.12em] sm:text-xs sm:tracking-[0.15em]">
              AI-powered urban intelligence
            </span>

            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
          </div>

          {/* Main heading */}
          <h1
            className={`hero-title max-w-3xl text-[38px] font-medium leading-[1.16] tracking-[-0.045em] sm:text-[48px] sm:leading-[1.13] lg:text-[56px] xl:text-[60px] ${heading}`}
          >
            Rethinking the
            <span className="block">way cities care for</span>
            <span className="block bg-gradient-to-r from-violet-500 via-fuchsia-400 to-indigo-500 bg-clip-text pb-1 text-transparent">
              their footpaths.
            </span>
          </h1>

          {/* Description */}
          <p
            className={`hero-description mt-5 max-w-[570px] text-sm leading-7 sm:mt-6 sm:text-[15px] sm:leading-8 lg:text-base ${muted}`}
          >
            Bringing computer vision to pedestrian infrastructure. Analyse
            visible footpath damage, assess accessibility and turn street-level
            imagery into meaningful insights for safer urban environments.
          </p>

          {/* CTA buttons */}
          <div className="hero-actions mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <a
              href="#upload"
              className="group relative inline-flex min-h-[49px] items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 px-6 text-sm font-medium text-white shadow-[0_8px_28px_rgba(124,58,237,.23)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(124,58,237,.38)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

              <Icon name="image" size={18} />
              <span className="relative">Start assessment</span>
              <Icon name="arrow" size={16} />
            </a>

            <a
              href="#analysis"
              className={`inline-flex min-h-[49px] items-center justify-center gap-2.5 rounded-xl border px-6 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 ${
                isDark
                  ? "border-white/10 bg-white/[0.035] text-slate-300 hover:border-violet-400/30 hover:bg-white/[0.07] hover:text-white"
                  : "border-slate-200 bg-white/80 text-slate-700 hover:border-violet-300 hover:text-violet-700"
              }`}
            >
              Explore the process
              <Icon name="arrow" size={15} />
            </a>
          </div>

          {/* Feature strip */}
          <div
            className={`hero-features mt-9 border-t pt-6 sm:mt-10 ${
              isDark ? "border-white/[0.08]" : "border-slate-200"
            }`}
          >
            <p
              className={`mb-4 text-[11px] font-medium uppercase tracking-[0.15em] ${
                isDark ? "text-slate-500" : "text-slate-400"
              }`}
            >
              Three assessment areas
            </p>

            <div className="hero-feature-list flex flex-wrap gap-x-5 gap-y-3 sm:gap-x-6">
              {features.map((feature) => (
                <div
                  key={feature.label}
                  className="hero-feature flex items-center gap-2.5"
                >
                  <span className="hero-feature-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-500">
                    <Icon name={feature.icon} size={17} />
                  </span>

                  <span className={`hero-feature-label text-xs font-medium sm:text-[13px] ${muted}`}>
                    <span className="hero-feature-desktop">
                      {feature.label}
                    </span>

                    <span className="hero-feature-mobile hidden">
                      {feature.mobileLabel}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: VISUAL ILLUSTRATION */}
        <div
          className="hero-visual hero-reveal relative mx-auto w-full max-w-[540px] lg:max-w-none"
          style={{ animationDelay: ".12s" }}
        >
          <div className="pointer-events-none absolute -inset-8 rounded-full bg-violet-500/[0.09] blur-[85px]" />

          {/* Floating top card */}
          <div
            className={`hero-float absolute -left-2 top-[17%] z-20 hidden items-center gap-3 rounded-xl border px-3.5 py-3 shadow-2xl backdrop-blur-xl sm:flex lg:-left-5 ${
              isDark
                ? "border-white/10 bg-[#111629]/95"
                : "border-slate-200 bg-white/95"
            }`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10 text-violet-500">
              <Icon name="layers" size={19} />
            </span>

            <span>
              <span className={`block text-xs font-medium ${heading}`}>
                Image segmentation
              </span>
              <span className={`mt-1 block text-[11px] ${muted}`}>
                Pixel-level visual analysis
              </span>
            </span>
          </div>

          {/* Floating bottom card */}
          <div
            className={`hero-float absolute -right-2 bottom-[21%] z-20 hidden items-center gap-3 rounded-xl border px-3.5 py-3 shadow-2xl backdrop-blur-xl sm:flex lg:-right-5 ${
              isDark
                ? "border-white/10 bg-[#111629]/95"
                : "border-slate-200 bg-white/95"
            }`}
            style={{ animationDelay: "1.7s" }}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-500">
              <Icon name="shield" size={19} />
            </span>

            <span>
              <span className={`block text-xs font-medium ${heading}`}>
                Visual assessment
              </span>
              <span className={`mt-1 block text-[11px] ${muted}`}>
                Evidence-based review
              </span>
            </span>
          </div>

          {/* Main illustration panel */}
          <div
            className={`hero-visual-panel relative overflow-hidden rounded-[25px] border p-3 shadow-[0_25px_80px_rgba(0,0,0,.13)] transition-all duration-500 hover:-translate-y-1 sm:rounded-[28px] sm:p-5 ${
              isDark
                ? "border-white/[0.10] bg-gradient-to-br from-[#19172f] via-[#111426] to-[#101426]"
                : "border-slate-200 bg-gradient-to-br from-white via-violet-50/70 to-indigo-50 shadow-[0_25px_80px_rgba(99,102,241,.10)]"
            }`}
          >
            {/* Panel header */}
            <div className="hero-visual-header relative z-10 mb-4 flex items-center justify-between gap-3 px-1 sm:mb-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-900/20">
                  <Icon name="walk" size={21} />
                </div>

                <div className="min-w-0">
                  <p className={`hero-visual-title text-sm font-medium ${heading}`}>
                    FootPathAI Vision
                  </p>
                  <p className={`hero-visual-subtitle mt-1 text-xs ${muted}`}>
                    Computer vision workspace
                  </p>
                </div>
              </div>

              <span
                className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-medium tracking-wider ${
                  isDark
                    ? "border-violet-400/20 bg-violet-400/[0.07] text-violet-300"
                    : "border-violet-200 bg-violet-50 text-violet-700"
                }`}
              >
                PREVIEW
              </span>
            </div>

            {/* Illustration canvas */}
            <div
              className={`hero-canvas relative overflow-hidden rounded-[19px] border ${
                isDark
                  ? "border-white/[0.08] bg-[#090D1B]"
                  : "border-violet-100 bg-[#F7F5FF]"
              }`}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  backgroundImage: `linear-gradient(${
                    isDark
                      ? "rgba(167,139,250,.18)"
                      : "rgba(124,58,237,.12)"
                  } 1px, transparent 1px), linear-gradient(90deg, ${
                    isDark
                      ? "rgba(167,139,250,.18)"
                      : "rgba(124,58,237,.12)"
                  } 1px, transparent 1px)`,
                  backgroundSize: "28px 28px",
                }}
              />

              <div className="relative flex min-h-[230px] items-center justify-center sm:min-h-[285px] lg:min-h-[300px]">
                <div className="hero-pulse absolute h-[190px] w-[190px] rounded-full border border-violet-400/20 sm:h-[235px] sm:w-[235px]" />

                <div className="absolute h-[150px] w-[150px] rounded-full border border-dashed border-indigo-400/25 sm:h-[190px] sm:w-[190px]" />

                <svg
                  viewBox="0 0 460 310"
                  className="relative z-10 h-full w-full max-w-[400px] sm:max-w-[430px]"
                  fill="none"
                  role="img"
                  aria-label="Illustrative pedestrian footpath computer vision concept"
                >
                  <defs>
                    <linearGradient id="heroPathGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#A78BFA" stopOpacity=".52" />
                      <stop offset="100%" stopColor="#6366F1" stopOpacity=".06" />
                    </linearGradient>

                    <linearGradient id="heroBuildingGradient" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity=".34" />
                      <stop offset="100%" stopColor="#6366F1" stopOpacity=".05" />
                    </linearGradient>

                    <linearGradient id="heroScanGradient">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
                      <stop offset="50%" stopColor="#C4B5FD" stopOpacity=".9" />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* City buildings */}
                  <path
                    d="M0 75 L65 38 L112 68 L112 220 L0 260 Z"
                    fill="url(#heroBuildingGradient)"
                    stroke="#A78BFA"
                    strokeOpacity=".3"
                  />

                  <path
                    d="M348 67 L405 35 L460 66 L460 260 L348 220 Z"
                    fill="url(#heroBuildingGradient)"
                    stroke="#818CF8"
                    strokeOpacity=".3"
                  />

                  {/* Windows */}
                  <g stroke="#A78BFA" strokeOpacity=".35">
                    <path d="M20 94l20-11m-20 32 20-11m20-21 20-11m-20 43 20-11" />
                    <path d="M385 91l21 12m-21 25 21 12m20-39 21 12" />
                  </g>

                  {/* Footpath */}
                  <path
                    d="M76 310 L169 90 L291 90 L384 310 Z"
                    fill="url(#heroPathGradient)"
                    stroke="#A78BFA"
                    strokeOpacity=".5"
                    strokeWidth="1.5"
                  />

                  <path
                    d="M143 310 L194 108 L266 108 L317 310 Z"
                    fill="#8B5CF6"
                    fillOpacity=".11"
                    stroke="#A78BFA"
                    strokeOpacity=".5"
                  />

                  {/* Tile pattern */}
                  <g stroke="#C4B5FD" strokeOpacity=".32">
                    <path d="M184 153H276 M173 197H287 M158 244H302" />
                    <path d="M211 108L161 310 M230 108V310 M249 108L299 310" />
                  </g>

                  {/* Highlight */}
                  <path
                    d="M202 165L218 153L241 159L254 180L240 198L211 194Z"
                    fill="#A78BFA"
                    fillOpacity=".15"
                    stroke="#C4B5FD"
                    strokeOpacity=".8"
                    strokeDasharray="4 4"
                  />

                  {/* Animated marker */}
                  <g className="hero-float">
                    <rect
                      x="204"
                      y="139"
                      width="52"
                      height="52"
                      rx="15"
                      fill="#8B5CF6"
                      fillOpacity=".2"
                      stroke="#C4B5FD"
                      strokeOpacity=".8"
                    />

                    <path
                      d="M230 151V179M216 165H244"
                      stroke="#EDE9FE"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </g>

                  {/* Scanning effect */}
                  <g className="hero-scan">
                    <path
                      d="M95 180H365"
                      stroke="url(#heroScanGradient)"
                      strokeWidth="2"
                    />
                  </g>
                </svg>

                {/* Canvas labels */}
                <div
                  className={`hero-canvas-label absolute bottom-3 left-3 flex items-center gap-2 rounded-lg border px-3 py-2 backdrop-blur-xl ${
                    isDark
                      ? "border-white/10 bg-[#111426]/90 text-slate-300"
                      : "border-slate-200 bg-white/95 text-slate-600"
                  }`}
                >
                  <Icon name="image" size={15} />
                  <span className="text-[11px] font-medium">
                    Urban footpath imagery
                  </span>
                </div>

                <div
                  className={`hero-canvas-label absolute right-3 top-3 flex items-center gap-2 rounded-lg border px-3 py-2 backdrop-blur-xl ${
                    isDark
                      ? "border-violet-400/20 bg-violet-500/10 text-violet-200"
                      : "border-violet-200 bg-white/95 text-violet-700"
                  }`}
                >
                  <Icon name="sparkles" size={14} />
                  <span className="text-[11px] font-medium">
                    Vision workflow
                  </span>
                </div>
              </div>
            </div>

            {/* Workflow cards */}
            <div className="hero-steps mt-4 grid grid-cols-3 gap-2 sm:mt-5 sm:gap-3">
              {steps.map(([number, title, description]) => (
                <div
                  key={number}
                  className={`hero-step rounded-xl border p-3 transition-all duration-300 hover:-translate-y-1 sm:p-3.5 ${
                    isDark
                      ? "border-white/[0.07] bg-white/[0.025] hover:bg-white/[0.055]"
                      : "border-slate-200 bg-white/85 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium tracking-wider text-violet-500">
                      {number}
                    </span>

                    <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                  </div>

                  <p className={`mt-2 text-xs font-medium sm:text-[13px] ${heading}`}>
                    {title}
                  </p>

                  <p className={`mt-1 text-[11px] leading-5 ${muted}`}>
                    {description}
                  </p>
                </div>
              ))}
            </div>

            <p className={`hero-caption mt-4 text-center text-[11px] ${muted}`}>
              Illustrative interface · Actual AI results appear after analysis
            </p>
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      <div
        className={`pointer-events-none absolute bottom-0 left-0 right-0 h-px ${
          isDark
            ? "bg-gradient-to-r from-transparent via-white/10 to-transparent"
            : "bg-gradient-to-r from-transparent via-slate-200 to-transparent"
        }`}
      />
    </section>
  );
}
