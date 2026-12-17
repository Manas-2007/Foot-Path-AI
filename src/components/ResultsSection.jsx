
function PreviewCard({ Icon, theme, title, label, description, preview, icon }) {
  const isDark = theme === "dark";

  return (
    <div className="min-w-0">
      <div
        className={`group relative flex aspect-[4/3] min-h-[220px] items-center justify-center overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 sm:min-h-[240px] ${
          isDark
            ? "border-white/10 bg-[#0A0E1D] hover:border-violet-400/30"
            : "border-slate-200 bg-slate-50 hover:border-violet-300"
        }`}
      >
        {preview ? (
          <img
            src={preview}
            alt="Original uploaded footpath"
            className="h-full w-full object-contain"
          />
        ) : (
          <>
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(139,92,246,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,.18) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />

            <div className="relative z-10 flex max-w-[260px] flex-col items-center px-5 py-6 text-center">
              <div
                className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border ${
                  isDark
                    ? "border-white/10 bg-white/[0.05] text-slate-400"
                    : "border-slate-200 bg-white text-slate-400 shadow-sm"
                }`}
              >
                <Icon name={icon} size={24} />
              </div>

              <p
                className={`text-sm font-medium ${
                  isDark ? "text-slate-200" : "text-slate-800"
                }`}
              >
                {title}
              </p>

              <p
                className={`mt-2 text-xs leading-6 ${
                  isDark ? "text-slate-500" : "text-slate-500"
                }`}
              >
                {description}
              </p>
            </div>
          </>
        )}

        <div
          className={`absolute left-3 top-3 rounded-lg border px-3 py-1.5 text-[11px] font-medium backdrop-blur-xl ${
            isDark
              ? "border-white/10 bg-[#111629]/90 text-slate-300"
              : "border-slate-200 bg-white/95 text-slate-600"
          }`}
        >
          {label}
        </div>

        {!preview && (
          <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-amber-400/10 px-2.5 py-1">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="text-[11px] font-medium text-amber-500">
              Pending
            </span>
          </div>
        )}
      </div>

      <div className="mt-4">
        <p
          className={`text-sm font-semibold sm:text-base ${
            isDark ? "text-slate-200" : "text-slate-800"
          }`}
        >
          {title}
        </p>

        <p
          className={`mt-1.5 text-xs leading-6 sm:text-[13px] ${
            isDark ? "text-slate-500" : "text-slate-500"
          }`}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

function ScoreCard({ Icon, theme, title, icon, description, accent }) {
  const isDark = theme === "dark";

  const styles = {
    violet: isDark
      ? "border-violet-400/20 bg-violet-500/[0.06] text-violet-300"
      : "border-violet-200 bg-violet-50 text-violet-700",

    blue: isDark
      ? "border-blue-400/20 bg-blue-500/[0.06] text-blue-300"
      : "border-blue-200 bg-blue-50 text-blue-700",
  };

  return (
    <div
      className={`group rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 sm:p-6 ${
        isDark
          ? "border-white/[0.09] bg-[#111629] hover:border-white/20"
          : "border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,.035)] hover:border-violet-200 hover:shadow-lg"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl border ${styles[accent]}`}
        >
          <Icon name={icon} size={23} />
        </div>

        <span
          className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium ${
            isDark
              ? "border-amber-400/20 bg-amber-400/[0.06] text-amber-300"
              : "border-amber-200 bg-amber-50 text-amber-700"
          }`}
        >
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          Pending
        </span>
      </div>

      <h3
        className={`mt-6 text-[15px] font-medium sm:text-base ${
          isDark ? "text-slate-200" : "text-slate-800"
        }`}
      >
        {title}
      </h3>

      <div className="mt-3 flex items-baseline gap-2">
        <span
          className={`text-4xl font-semibold tracking-tight sm:text-[42px] ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          —
        </span>

        <span
          className={`text-sm ${
            isDark ? "text-slate-500" : "text-slate-400"
          }`}
        >
          / 100
        </span>
      </div>

      <div
        className={`mt-5 h-2 overflow-hidden rounded-full ${
          isDark ? "bg-white/[0.07]" : "bg-slate-100"
        }`}
      >
        <div className="h-full w-0 rounded-full bg-violet-500" />
      </div>

      <p
        className={`mt-4 text-xs leading-6 sm:text-[13px] ${
          isDark ? "text-slate-500" : "text-slate-500"
        }`}
      >
        {description}
      </p>
    </div>
  );
}

export default function ResultsSection({ Icon, theme, preview }) {
  const isDark = theme === "dark";

  const heading = isDark ? "text-white" : "text-slate-900";
  const secondary = isDark ? "text-slate-400" : "text-slate-500";

  const panel = isDark
    ? "border-white/[0.09] bg-[#101426]"
    : "border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.04)]";

  const renderSectionTitle = (icon, title, subtitle) => (
    <div className="mb-6 flex items-center gap-3 sm:mb-7">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
          isDark
            ? "border-violet-400/15 bg-violet-500/10 text-violet-300"
            : "border-violet-100 bg-violet-50 text-violet-600"
        }`}
      >
        <Icon name={icon} size={21} />
      </div>

      <div className="min-w-0">
        <h3 className={`text-base font-semibold sm:text-lg ${heading}`}>
          {title}
        </h3>
        <p className={`mt-1 text-xs leading-5 sm:text-[13px] ${secondary}`}>
          {subtitle}
        </p>
      </div>
    </div>
  );

  return (
    <section
      id="analysis"
      className="scroll-mt-28 pb-12 pt-16 sm:pb-16 sm:pt-20"
    >
      <style>{`
        @keyframes resultsEntry {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .results-entry {
          animation: resultsEntry .6s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .results-entry {
            animation: none !important;
          }
        }
      `}</style>

      <div className="results-entry">

        {/* Main heading */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-violet-500" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.17em] text-violet-500 sm:text-xs">
                Assessment workspace
              </p>
            </div>

            <h2
              className={`text-[25px] font-semibold tracking-tight sm:text-3xl lg:text-[34px] ${heading}`}
            >
              Analysis results
            </h2>

            <p className={`mt-2 max-w-2xl text-sm leading-7 sm:text-[15px] ${secondary}`}>
              Explore visual evidence, footpath condition indicators and
              recommendations generated from image analysis.
            </p>
          </div>

          <span
            className={`flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium ${
              isDark
                ? "border-amber-400/20 bg-amber-400/[0.06] text-amber-300"
                : "border-amber-200 bg-amber-50 text-amber-700"
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            Awaiting analysis
          </span>
        </div>

        {/* Segmentation */}
        <div className={`rounded-[22px] border p-4 sm:p-6 lg:p-7 ${panel}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            {renderSectionTitle(
              "layers",
              "Segmentation & visualisation",
              "Compare the original photograph with the AI-generated outputs."
            )}

            <span
              className={`mb-6 rounded-lg border px-3 py-2 text-[11px] font-medium ${
                isDark
                  ? "border-white/10 bg-white/[0.025] text-slate-400"
                  : "border-slate-200 bg-slate-50 text-slate-500"
              }`}
            >
              Computer Vision
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
            <PreviewCard
              Icon={Icon}
              theme={theme}
              title="Original image"
              label="SOURCE IMAGE"
              icon="image"
              preview={preview}
              description="The uploaded footpath photograph."
            />

            <PreviewCard
              Icon={Icon}
              theme={theme}
              title="Predicted damage mask"
              label="MODEL OUTPUT"
              icon="layers"
              description="Damage pixels identified by the verified U-Net model."
            />

            <PreviewCard
              Icon={Icon}
              theme={theme}
              title="Damage overlay"
              label="VISUAL OUTPUT"
              icon="scan"
              description="Detected damage regions highlighted on the original image."
            />
          </div>
        </div>

        {/* Assessment cards */}
        <div className="mt-10 sm:mt-12">
          <div className="mb-6">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.17em] text-violet-500 sm:text-xs">
              Assessment indicators
            </p>

            <h3 className={`text-xl font-semibold sm:text-2xl ${heading}`}>
              Footpath condition overview
            </h3>

            <p className={`mt-2 text-sm leading-6 ${secondary}`}>
              Visual assessment scores and damage classification.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <ScoreCard
              Icon={Icon}
              theme={theme}
              title="Accessibility score"
              icon="accessibility"
              description="Image-based visual assessment of footpath accessibility."
              accent="violet"
            />

            <ScoreCard
              Icon={Icon}
              theme={theme}
              title="Visual safety score"
              icon="shield"
              description="Assessment of visible footpath damage and conditions."
              accent="blue"
            />

            {/* Severity classification */}
            <div
              className={`rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 sm:p-6 ${
                isDark
                  ? "border-amber-400/20 bg-gradient-to-br from-amber-500/[0.07] to-[#111629]"
                  : "border-amber-200 bg-gradient-to-br from-amber-50 to-white"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
                    isDark
                      ? "border-amber-400/20 bg-amber-400/10 text-amber-300"
                      : "border-amber-200 bg-amber-100 text-amber-700"
                  }`}
                >
                  <Icon name="alert" size={23} />
                </div>

                <span
                  className={`rounded-full border px-3 py-1.5 text-[11px] font-medium ${
                    isDark
                      ? "border-amber-400/20 bg-amber-400/[0.06] text-amber-300"
                      : "border-amber-200 bg-amber-50 text-amber-700"
                  }`}
                >
                  Pending
                </span>
              </div>

              <h3
                className={`mt-6 text-[15px] font-medium sm:text-base ${
                  isDark ? "text-slate-200" : "text-slate-800"
                }`}
              >
                Damage severity
              </h3>

              <p
                className={`mt-4 text-2xl font-semibold tracking-tight ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                Not assessed
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {["Low", "Medium", "High"].map((level) => (
                  <span
                    key={level}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                      isDark
                        ? "border-white/[0.08] bg-white/[0.025] text-slate-500"
                        : "border-slate-200 bg-white text-slate-400"
                    }`}
                  >
                    {level}
                  </span>
                ))}
              </div>

              <p
                className={`mt-5 text-xs leading-6 ${
                  isDark ? "text-slate-500" : "text-slate-500"
                }`}
              >
                Categorised using available damage assessment evidence.
              </p>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className={`mt-10 rounded-[22px] border p-5 sm:mt-12 sm:p-7 ${panel}`}>
          {renderSectionTitle(
            "sparkles",
            "Recommendations & insights",
            "Maintenance suggestions based on available assessment results."
          )}

          <div
            className={`flex min-h-[180px] flex-col items-center justify-center rounded-2xl border border-dashed px-5 py-8 text-center ${
              isDark
                ? "border-white/10 bg-[#0A0E1D]"
                : "border-slate-200 bg-slate-50"
            }`}
          >
            <div
              className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border ${
                isDark
                  ? "border-violet-400/15 bg-violet-500/10 text-violet-300"
                  : "border-violet-100 bg-white text-violet-600"
              }`}
            >
              <Icon name="sparkles" size={24} />
            </div>

            <h4 className={`text-base font-medium ${heading}`}>
              Recommendations will appear here
            </h4>

            <p className={`mt-2 max-w-md text-sm leading-6 ${secondary}`}>
              Complete a footpath analysis to receive evidence-based
              suggestions using actual model outputs and existing scoring logic.
            </p>
          </div>
        </div>

        {/* Download report */}
        <div
          className={`mt-5 flex flex-col gap-5 rounded-[22px] border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 ${
            isDark
              ? "border-violet-400/15 bg-gradient-to-r from-violet-500/[0.07] to-indigo-500/[0.035]"
              : "border-violet-100 bg-gradient-to-r from-violet-50 to-indigo-50/70"
          }`}
        >
          <div className="flex items-center gap-4">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
                isDark
                  ? "border-violet-400/20 bg-violet-500/10 text-violet-300"
                  : "border-violet-200 bg-white text-violet-600"
              }`}
            >
              <Icon name="file" size={23} />
            </div>

            <div>
              <h3 className={`text-base font-medium ${heading}`}>
                Download assessment report
              </h3>

              <p className={`mt-1.5 text-xs leading-6 sm:text-[13px] ${secondary}`}>
                Export assessment images, scores and recommendations.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled
            className="inline-flex min-h-[46px] w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 text-sm font-medium text-white opacity-50 sm:w-auto"
          >
            <Icon name="download" size={17} />
            Download PDF
          </button>
        </div>

        {/* Disclaimer */}
        <div
          id="about"
          className={`mt-6 flex items-start gap-3 rounded-xl border p-4 sm:p-5 ${
            isDark
              ? "border-white/[0.08] bg-white/[0.02]"
              : "border-slate-200 bg-slate-50"
          }`}
        >
          <div className="mt-0.5 shrink-0 text-violet-500">
            <Icon name="info" size={19} />
          </div>

          <div>
            <p className={`text-sm font-semibold ${heading}`}>
              Understanding the assessment
            </p>

            <p className={`mt-2 text-xs leading-6 sm:text-[13px] ${secondary}`}>
              This application provides image-based visual assessments only.
              It does not determine accident probabilities, exact physical
              dimensions, structural integrity or legal accessibility
              certification. Factors that cannot be evaluated from the
              available image will be marked as not assessable.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
