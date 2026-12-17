
import Navbar from "./Navbar";
import Hero from "./Hero";
import UploadSection from "./UploadSection";
import ResultsSection from "./ResultsSection";

function Icon({ name, size = 20, className = "" }) {
  const paths = {
    walk: (
      <>
        <circle cx="13" cy="4" r="2" />
        <path d="m12 7-3 5 4 3 1 6m-5-9-4 4m7-4 4 2 2 5" />
      </>
    ),

    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </>
    ),

    moon: (
      <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
    ),

    menu: (
      <path d="M4 7h16M4 12h16M4 17h16" />
    ),

    close: (
      <path d="m18 6-12 12M6 6l12 12" />
    ),

    plus: (
      <path d="M12 5v14M5 12h14" />
    ),

    sparkles: (
      <>
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
        <path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z" />
      </>
    ),

    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </>
    ),

    accessibility: (
      <>
        <circle cx="12" cy="4" r="2" />
        <path d="M5 8h14M12 8v5l-3 7m3-7 5 7m-8-7-4 5" />
      </>
    ),

    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),

    upload: (
      <>
        <path d="M12 16V4m-5 5 5-5 5 5" />
        <path d="M20 16v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3" />
      </>
    ),

    image: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </>
    ),

    info: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4m0-4h.01" />
      </>
    ),

    check: (
      <path d="m5 12 4 4L19 6" />
    ),

    scan: (
      <>
        <path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3M4 12h16" />
      </>
    ),

    arrow: (
      <path d="M5 12h14m-7-7 7 7-7 7" />
    ),

    alert: (
      <>
        <path d="m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.1l-8-14a2 2 0 0 0-3.4 0Z" />
        <path d="M12 9v4m0 4h.01" />
      </>
    ),

    file: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
        <path d="M14 2v6h6M8 13h8m-8 4h8" />
      </>
    ),

    download: (
      <>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <path d="m7 10 5 5 5-5m-5 5V3" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {paths[name] || paths.info}
    </svg>
  );
}

export default function FootPathDashboard({
  theme,
  onToggleTheme,

  file,
  preview,
  message,
  messageType,

  isAnalyzing,
  analysis,

  onDownloadReport,
  onFileChange,
  onRemove,
  onAnalyze,
}) {
  const isDark = theme === "dark";

  return (
    <div
      className={`relative min-h-screen w-full overflow-x-clip transition-colors duration-300 ${
        isDark
          ? "bg-[#080B16] text-slate-100"
          : "bg-[#F6F7FB] text-slate-800"
      }`}
    >

      {/* Background effects */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className={`absolute -left-40 -top-36 h-[420px] w-[420px] rounded-full blur-[130px] ${
            isDark
              ? "bg-violet-800/15"
              : "bg-violet-300/25"
          }`}
        />

        <div
          className={`absolute -right-40 top-[38%] h-[420px] w-[420px] rounded-full blur-[130px] ${
            isDark
              ? "bg-indigo-800/10"
              : "bg-indigo-200/30"
          }`}
        />
      </div>

      {/* CENTRAL SECTION SPACING CONTROL */}
      <style>{`
        /*
          Centralized vertical spacing.
          Controls all major dashboard sections.
        */

        #top {
          padding-top: clamp(2rem, 3.5vw, 3rem) !important;
          padding-bottom: clamp(2rem, 3vw, 2.75rem) !important;
        }

        #upload {
          padding-top: clamp(1.75rem, 2.5vw, 2.5rem) !important;
          padding-bottom: 0.75rem !important;
        }

        #analysis {
          padding-top: clamp(1.5rem, 2.5vw, 2.25rem) !important;
          padding-bottom: clamp(2rem, 3vw, 2.75rem) !important;
        }

        @media (max-width: 640px) {
          #top {
            padding-top: 2rem !important;
            padding-bottom: 2rem !important;
          }

          #upload {
            padding-top: 1.5rem !important;
            padding-bottom: 0.5rem !important;
          }

          #analysis {
            padding-top: 1.5rem !important;
            padding-bottom: 2rem !important;
          }
        }
      `}</style>

      {/* Main application */}
      <div className="relative min-h-screen w-full">

        {/* Navbar */}
        <Navbar
          Icon={Icon}
          theme={theme}
          onToggleTheme={onToggleTheme}
        />

        {/* Dashboard sections */}
        <main className="mx-auto w-full max-w-[1500px] px-4 pb-8 sm:px-6 sm:pb-10 lg:px-10">

          <Hero
            Icon={Icon}
            theme={theme}
          />

          <UploadSection
            Icon={Icon}
            theme={theme}
            file={file}
            preview={preview}
            message={message}
            messageType={messageType}
            isAnalyzing={isAnalyzing}
            onFileChange={onFileChange}
            onRemove={onRemove}
            onAnalyze={onAnalyze}
          />

          <ResultsSection
            Icon={Icon}
            theme={theme}
            preview={preview}
            analysis={analysis}
            isAnalyzing={isAnalyzing}
            onDownloadReport={onDownloadReport}
          />

        </main>

        {/* Footer */}
        <footer
          className={`relative border-t py-6 sm:py-7 ${
            isDark
              ? "border-white/[0.07]"
              : "border-slate-200"
          }`}
        >
          <div className="mx-auto flex w-full max-w-[1500px] flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-10">

            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white">
                <Icon name="walk" size={18} />
              </span>

              <div>
                <p
                  className={`text-sm font-semibold ${
                    isDark
                      ? "text-slate-300"
                      : "text-slate-700"
                  }`}
                >
                  FootPathAI
                </p>

                <p
                  className={`mt-0.5 text-xs ${
                    isDark
                      ? "text-slate-600"
                      : "text-slate-400"
                  }`}
                >
                  Urban Accessibility Framework
                </p>
              </div>
            </div>

            <p
              className={`text-xs ${
                isDark
                  ? "text-slate-500"
                  : "text-slate-400"
              }`}
            >
              Image-based visual assessment
            </p>

          </div>
        </footer>
      </div>
    </div>
  );
}
