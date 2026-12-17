
function PreviewCard({
  Icon,
  theme,
  title,
  label,
  description,
  preview,
  icon,
  className = "",
  imageAlt = "Footpath analysis output",
  isLoading = false,
}) {
  const isDark = theme === "dark";

  return (
    <div className={`min-w-0 ${className}`}>
      {/* Preview canvas */}
      <div
        className={`group relative flex aspect-[4/3] min-h-[200px] items-center justify-center overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 sm:min-h-[240px] ${
          isDark
            ? "border-white/10 bg-[#0A0E1D] hover:border-violet-400/30"
            : "border-slate-200 bg-slate-50 hover:border-violet-300"
        }`}
      >
        {preview ? (
          <img
            src={preview}
            alt={imageAlt}
            className="absolute inset-0 h-full w-full object-contain p-2"
            loading="lazy"
          />
        ) : (
          <>
            {/* Subtle grid background */}
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(139,92,246,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,.18) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />

            {/* Empty output state */}
            <div className="relative z-10 flex flex-col items-center justify-center px-4 py-5 text-center">
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${
                  isDark
                    ? "border-white/10 bg-white/[0.05] text-violet-300"
                    : "border-slate-200 bg-white text-violet-600 shadow-sm"
                }`}
              >
                <Icon
                  name={isLoading ? "scan" : icon}
                  size={24}
                  className={isLoading ? "animate-pulse" : ""}
                />
              </div>

              <p
                className={`mt-3 text-sm font-medium ${
                  isDark ? "text-slate-300" : "text-slate-700"
                }`}
              >
                {isLoading ? "Processing image" : "Awaiting output"}
              </p>

              <p
                className={`mt-1 text-xs ${
                  isDark ? "text-slate-500" : "text-slate-400"
                }`}
              >
                {isLoading
                  ? "AI analysis is in progress"
                  : "Available after successful analysis"}
              </p>
            </div>
          </>
        )}

        {/* Output label */}
        <div
          className={`absolute left-3 top-3 z-20 rounded-lg border px-3 py-1.5 text-[10px] font-medium sm:text-[11px] ${
            isDark
              ? "border-white/10 bg-[#111629]/95 text-slate-300"
              : "border-slate-200 bg-white/95 text-slate-600"
          }`}
        >
          {label}
        </div>

        {/* Pending / processing badge */}
        {!preview && (
          <div
            className={`absolute bottom-3 right-3 z-20 flex items-center gap-2 rounded-full border px-2.5 py-1.5 ${
              isDark
                ? "border-amber-400/15 bg-[#171528] text-amber-300"
                : "border-amber-200 bg-white text-amber-700"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isLoading
                  ? "animate-pulse bg-violet-400"
                  : "bg-amber-400"
              }`}
            />

            <span className="text-[10px] font-medium sm:text-[11px]">
              {isLoading ? "Processing" : "Pending"}
            </span>
          </div>
        )}
      </div>

      {/* Preview information */}
      <div className="mt-3 min-w-0 sm:mt-4">
        <h4
          className={`text-sm font-semibold leading-5 sm:text-base ${
            isDark ? "text-slate-200" : "text-slate-800"
          }`}
        >
          {title}
        </h4>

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


function ScoreCard({
  Icon,
  theme,
  title,
  icon,
  description,
  accent,
  scoreData,
}) {
  const isDark = theme === "dark";

  const score = scoreData?.score;
  const coverage = scoreData?.coverage_pct;

  const hasScore =
    typeof score === "number" && Number.isFinite(score);

  const styles = {
    violet: isDark
      ? "border-violet-400/20 bg-violet-500/[0.06] text-violet-300"
      : "border-violet-200 bg-violet-50 text-violet-700",

    blue: isDark
      ? "border-blue-400/20 bg-blue-500/[0.06] text-blue-300"
      : "border-blue-200 bg-blue-50 text-blue-700",
  };

  const statusClasses = hasScore
    ? isDark
      ? "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-300"
      : "border-emerald-200 bg-emerald-50 text-emerald-700"
    : isDark
      ? "border-amber-400/20 bg-amber-400/[0.06] text-amber-300"
      : "border-amber-200 bg-amber-50 text-amber-700";

  return (
    <div
      className={`group min-w-0 rounded-xl border p-3.5 transition-all duration-300 hover:-translate-y-1 sm:rounded-2xl sm:p-6 ${
        isDark
          ? "border-white/[0.09] bg-[#111629] hover:border-white/20"
          : "border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,.035)] hover:border-violet-200 hover:shadow-lg"
      }`}
    >
      {/* Card header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl border sm:h-12 sm:w-12 ${styles[accent]}`}
        >
          <Icon name={icon} size={21} />
        </div>

        <span
          className={`flex items-center gap-1.5 rounded-full border px-2 py-1 text-[9px] font-medium sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[11px] ${statusClasses}`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              hasScore ? "bg-emerald-400" : "bg-amber-400"
            }`}
          />
          {hasScore ? "Computed" : "Not assessable"}
        </span>
      </div>

      {/* Score title */}
      <h3
        className={`mt-5 text-[13px] font-medium leading-5 sm:mt-6 sm:text-base ${
          isDark ? "text-slate-200" : "text-slate-800"
        }`}
      >
        {title}
      </h3>

      {/* Score value */}
      <div className="mt-3 flex flex-wrap items-baseline gap-1.5 sm:gap-2">
        <span
          className={`text-[28px] font-semibold tracking-tight sm:text-[42px] ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          {hasScore ? score.toFixed(1) : "Not assessable"}
        </span>

        {hasScore && (
          <span
            className={`text-xs sm:text-sm ${
              isDark ? "text-slate-500" : "text-slate-400"
            }`}
          >
            / 100
          </span>
        )}
      </div>

      {/* Score progress track */}
      <div
        className={`mt-4 h-1.5 overflow-hidden rounded-full sm:mt-5 sm:h-2 ${
          isDark ? "bg-white/[0.07]" : "bg-slate-100"
        }`}
      >
        <div
          className={`h-full rounded-full transition-all duration-700 ${
            accent === "blue" ? "bg-blue-500" : "bg-violet-500"
          }`}
          style={{
            width: hasScore
              ? `${Math.min(100, Math.max(0, score))}%`
              : "0%",
          }}
        />
      </div>

      {/* Coverage information */}
      {typeof coverage === "number" && (
        <p
          className={`mt-2 text-[10px] sm:text-xs ${
            isDark ? "text-slate-500" : "text-slate-400"
          }`}
        >
          Factor coverage: {coverage.toFixed(1)}%
        </p>
      )}

      {/* Description */}
      <p
        className={`mt-3 text-[11px] leading-5 sm:mt-4 sm:text-[13px] sm:leading-6 ${
          isDark ? "text-slate-500" : "text-slate-500"
        }`}
      >
        {description}
      </p>
    </div>
  );
}


export default function ResultsSection({
  Icon,
  theme,
  preview,
  analysis,
  isAnalyzing = false,
  onDownloadReport,
}) {
  const isDark = theme === "dark";

  const heading = isDark ? "text-white" : "text-slate-900";
  const secondary = isDark ? "text-slate-400" : "text-slate-500";

  const panel = isDark
    ? "border-white/[0.09] bg-[#101426]"
    : "border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.04)]";

  const segmentation = analysis?.segmentation;
  const scores = analysis?.scores;
  const severity = analysis?.severity;

  const recommendations = Array.isArray(analysis?.recommendations)
    ? analysis.recommendations
    : [];

  const damagedPct = segmentation?.damaged_region_pct;

  const hasDamagePercentage =
    typeof damagedPct === "number" && Number.isFinite(damagedPct);

  const hasAnalysis = analysis?.success === true;

  const severityLabel = severity?.severity || "Not assessed";

  const severityClasses = {
    Low: isDark
      ? "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-300"
      : "border-emerald-200 bg-emerald-50 text-emerald-700",

    Medium: isDark
      ? "border-amber-400/20 bg-amber-400/[0.06] text-amber-300"
      : "border-amber-200 bg-amber-50 text-amber-700",

    High: isDark
      ? "border-rose-400/20 bg-rose-400/[0.06] text-rose-300"
      : "border-rose-200 bg-rose-50 text-rose-700",

    "Not assessable": isDark
      ? "border-white/10 bg-white/[0.03] text-slate-400"
      : "border-slate-200 bg-slate-50 text-slate-500",
  };

  const priorityClasses = (priority) => {
    if (priority === "High priority") {
      return isDark
        ? "border-rose-400/20 bg-rose-400/[0.06] text-rose-300"
        : "border-rose-200 bg-rose-50 text-rose-700";
    }

    if (priority === "Moderate priority") {
      return isDark
        ? "border-amber-400/20 bg-amber-400/[0.06] text-amber-300"
        : "border-amber-200 bg-amber-50 text-amber-700";
    }

    if (priority === "Assessment limitation") {
      return isDark
        ? "border-slate-400/20 bg-slate-400/[0.06] text-slate-300"
        : "border-slate-200 bg-slate-100 text-slate-600";
    }

    return isDark
      ? "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-300"
      : "border-emerald-200 bg-emerald-50 text-emerald-700";
  };

  const sectionTitle = (icon, title, subtitle) => (
    <div className="mb-5 flex min-w-0 items-center gap-3 sm:mb-7">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border sm:h-11 sm:w-11 ${
          isDark
            ? "border-violet-400/15 bg-violet-500/10 text-violet-300"
            : "border-violet-100 bg-violet-50 text-violet-600"
        }`}
      >
        <Icon name={icon} size={20} />
      </div>

      <div className="min-w-0">
        <h3 className={`text-sm font-semibold sm:text-lg ${heading}`}>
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
      className="scroll-mt-28 pb-12 pt-10 sm:pb-16 sm:pt-20"
    >
      <style>{`
        @keyframes resultsEntry {
          from {
            opacity: 0;
            transform: translateY(12px);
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

        {/* =====================================
            SECTION HEADER
        ===================================== */}
        <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 sm:flex-row sm:items-end">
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

            <p className={`mt-2 max-w-2xl text-sm leading-6 sm:text-[15px] sm:leading-7 ${secondary}`}>
              Explore visual evidence, footpath condition indicators and
              recommendations generated from image analysis.
            </p>
          </div>

          <span
            className={`flex w-fit items-center gap-2 rounded-full border px-3 py-2 text-[11px] font-medium sm:px-4 sm:text-xs ${
              hasAnalysis
                ? isDark
                  ? "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-300"
                  : "border-emerald-200 bg-emerald-50 text-emerald-700"
                : isAnalyzing
                  ? isDark
                    ? "border-violet-400/20 bg-violet-400/[0.06] text-violet-300"
                    : "border-violet-200 bg-violet-50 text-violet-700"
                  : isDark
                    ? "border-amber-400/20 bg-amber-400/[0.06] text-amber-300"
                    : "border-amber-200 bg-amber-50 text-amber-700"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                hasAnalysis
                  ? "bg-emerald-400"
                  : isAnalyzing
                    ? "animate-pulse bg-violet-400"
                    : "bg-amber-400"
              }`}
            />

            {hasAnalysis
              ? "Analysis completed"
              : isAnalyzing
                ? "Analysing image"
                : "Awaiting analysis"}
          </span>
        </div>


        {/* =====================================
            SEGMENTATION AND VISUALISATION
        ===================================== */}
        <div className={`rounded-[20px] border p-4 sm:rounded-[22px] sm:p-6 lg:p-7 ${panel}`}>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {sectionTitle(
              "layers",
              "Segmentation & visualisation",
              "Compare the original photograph with the AI-generated outputs."
            )}

            <span
              className={`mb-5 hidden rounded-lg border px-3 py-2 text-[11px] font-medium sm:inline-flex sm:mb-6 ${
                isDark
                  ? "border-white/10 bg-white/[0.025] text-slate-400"
                  : "border-slate-200 bg-slate-50 text-slate-500"
              }`}
            >
              {analysis?.model?.name || "Computer Vision"}
            </span>
          </div>

          {/* MOBILE: ONE COLUMN
              TABLET: TWO COLUMNS
              DESKTOP: THREE COLUMNS */}
          <div className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">

            <PreviewCard
              Icon={Icon}
              theme={theme}
              title="Original image"
              label="SOURCE IMAGE"
              icon="image"
              preview={preview}
              imageAlt="Original uploaded footpath"
              description="The uploaded footpath photograph."
            />

            <PreviewCard
              Icon={Icon}
              theme={theme}
              title="Predicted damage mask"
              label="MODEL OUTPUT"
              icon="layers"
              preview={segmentation?.mask_data_url}
              imageAlt="U-Net predicted damaged surface segmentation mask"
              isLoading={isAnalyzing}
              description={
                hasAnalysis
                  ? hasDamagePercentage
                    ? `${damagedPct.toFixed(2)}% of the visible image was segmented as damaged surface.`
                    : "Damage segmentation output generated by the U-Net model."
                  : "Damage pixels identified by the verified U-Net model."
              }
            />

            <PreviewCard
              Icon={Icon}
              theme={theme}
              title="Damage overlay"
              label="VISUAL OUTPUT"
              icon="scan"
              preview={segmentation?.overlay_data_url}
              imageAlt="Red overlay highlighting U-Net predicted damaged surface"
              isLoading={isAnalyzing}
              description="Detected damage regions highlighted on the original image."
              className="sm:col-span-2 xl:col-span-1"
            />

          </div>

          {/* Model analysis metadata */}
          {hasAnalysis && (
            <div
              className={`mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-4 text-xs ${
                isDark
                  ? "border-white/[0.07] text-slate-400"
                  : "border-slate-200 text-slate-500"
              }`}
            >
              {hasDamagePercentage && (
                <span>
                  Damaged image area:{" "}
                  <strong className={heading}>
                    {damagedPct.toFixed(2)}%
                  </strong>
                </span>
              )}

              {typeof segmentation?.mean_confidence === "number" && (
                <span>
                  Mean model confidence:{" "}
                  <strong className={heading}>
                    {(segmentation.mean_confidence * 100).toFixed(1)}%
                  </strong>
                </span>
              )}

              {analysis?.model?.device && (
                <span>
                  Processing device:{" "}
                  <strong className={heading}>
                    {analysis.model.device.toUpperCase()}
                  </strong>
                </span>
              )}
            </div>
          )}
        </div>


        {/* =====================================
            ASSESSMENT INDICATORS
        ===================================== */}
        <div className="mt-8 sm:mt-12">

          <div className="mb-5 sm:mb-6">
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

          {/* TWO COLUMNS ON MOBILE
              THREE COLUMNS ON XL DESKTOP */}
          <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">

            <ScoreCard
              Icon={Icon}
              theme={theme}
              title="Accessibility score"
              icon="accessibility"
              description="Visual assessment of footpath accessibility. Unavailable factors are excluded from the score."
              accent="violet"
              scoreData={scores?.accessibility}
            />

            <ScoreCard
              Icon={Icon}
              theme={theme}
              title="Visual safety score"
              icon="shield"
              description="Assessment of visible footpath conditions. This is not an accident probability."
              accent="blue"
              scoreData={scores?.visual_safety}
            />

            {/* DAMAGE SEVERITY */}
            <div
              className={`col-span-2 min-w-0 rounded-xl border p-4 transition-all duration-300 hover:-translate-y-1 sm:p-6 xl:col-span-1 ${
                isDark
                  ? "border-amber-400/20 bg-gradient-to-br from-amber-500/[0.07] to-[#111629]"
                  : "border-amber-200 bg-gradient-to-br from-amber-50 to-white"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border sm:h-12 sm:w-12 ${
                      isDark
                        ? "border-amber-400/20 bg-amber-400/10 text-amber-300"
                        : "border-amber-200 bg-amber-100 text-amber-700"
                    }`}
                  >
                    <Icon name="alert" size={21} />
                  </div>

                  <div>
                    <h3
                      className={`text-sm font-medium sm:text-base ${
                        isDark ? "text-slate-200" : "text-slate-800"
                      }`}
                    >
                      Damage severity
                    </h3>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full border px-3 py-1.5 text-[10px] font-medium sm:text-[11px] ${
                    hasAnalysis
                      ? severityClasses[severityLabel] ||
                        severityClasses["Not assessable"]
                      : isDark
                        ? "border-amber-400/20 bg-amber-400/[0.06] text-amber-300"
                        : "border-amber-200 bg-amber-50 text-amber-700"
                  }`}
                >
                  {hasAnalysis
                    ? severity?.is_provisional
                      ? "Provisional"
                      : severityLabel
                    : "Pending"}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 xl:mt-5 xl:block">
                <p
                  className={`text-xl font-semibold tracking-tight sm:text-2xl ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  {hasAnalysis
                    ? severityLabel
                    : "Not assessed"}
                </p>

                <div className="flex flex-wrap gap-2 xl:mt-4">
                  {["Low", "Medium", "High"].map((level) => (
                    <span
                      key={level}
                      className={`rounded-lg border px-3 py-1.5 text-[11px] font-medium sm:text-xs ${
                        hasAnalysis && severityLabel === level
                          ? severityClasses[level]
                          : isDark
                            ? "border-white/[0.08] bg-white/[0.025] text-slate-500"
                            : "border-slate-200 bg-white text-slate-400"
                      }`}
                    >
                      {level}
                    </span>
                  ))}
                </div>
              </div>

              {hasAnalysis && (
                <div className="mt-4">
                  <p
                    className={`text-xs leading-6 ${
                      isDark ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {severity?.source ||
                      "Severity method was not provided."}
                  </p>

                  {scores?.hazard_priority && (
                    <p
                      className={`mt-2 text-xs font-medium ${
                        isDark ? "text-amber-300" : "text-amber-700"
                      }`}
                    >
                      Priority: {scores.hazard_priority}
                    </p>
                  )}
                </div>
              )}

              {!hasAnalysis && (
                <p
                  className={`mt-4 hidden text-xs leading-6 xl:block ${
                    isDark ? "text-slate-500" : "text-slate-500"
                  }`}
                >
                  Severity will be shown after image analysis.
                </p>
              )}
            </div>

          </div>
        </div>


        {/* =====================================
            RECOMMENDATIONS
        ===================================== */}
        <div className={`mt-8 rounded-[20px] border p-4 sm:mt-12 sm:rounded-[22px] sm:p-7 ${panel}`}>

          {sectionTitle(
            "sparkles",
            "Recommendations & insights",
            "Maintenance suggestions based on available assessment results."
          )}

          {!hasAnalysis ? (
            <div
              className={`flex min-h-[160px] flex-col items-center justify-center rounded-xl border border-dashed px-4 py-7 text-center sm:min-h-[180px] sm:rounded-2xl sm:px-5 sm:py-8 ${
                isDark
                  ? "border-white/10 bg-[#0A0E1D]"
                  : "border-slate-200 bg-slate-50"
              }`}
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl border sm:h-14 sm:w-14 sm:rounded-2xl ${
                  isDark
                    ? "border-violet-400/15 bg-violet-500/10 text-violet-300"
                    : "border-violet-100 bg-white text-violet-600"
                }`}
              >
                <Icon
                  name="sparkles"
                  size={23}
                  className={isAnalyzing ? "animate-pulse" : ""}
                />
              </div>

              <h4 className={`text-sm font-medium sm:text-base ${heading}`}>
                {isAnalyzing
                  ? "Generating assessment insights"
                  : "Recommendations will appear here"}
              </h4>

              <p className={`mt-2 max-w-md text-xs leading-6 sm:text-sm ${secondary}`}>
                {isAnalyzing
                  ? "The AI analysis is in progress."
                  : "Complete a footpath analysis to receive suggestions based on actual model outputs and assessment logic."}
              </p>
            </div>
          ) : recommendations.length > 0 ? (
            <div className="flex flex-col gap-3">
              {recommendations.map((item, index) => (
                <div
                  key={`${item.priority}-${index}`}
                  className={`rounded-xl border p-4 sm:p-5 ${
                    isDark
                      ? "border-white/[0.08] bg-[#0A0E1D]"
                      : "border-slate-200 bg-slate-50/70"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`rounded-full border px-3 py-1.5 text-[10px] font-medium sm:text-[11px] ${priorityClasses(
                        item.priority
                      )}`}
                    >
                      {item.priority || "Recommendation"}
                    </span>

                    {typeof item.confidence === "number" && (
                      <span className={`text-[10px] sm:text-xs ${secondary}`}>
                        Model confidence:{" "}
                        {(item.confidence * 100).toFixed(1)}%
                      </span>
                    )}
                  </div>

                  {item.detected_reason && (
                    <p
                      className={`mt-3 text-xs leading-6 ${
                        isDark ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      {item.detected_reason}
                    </p>
                  )}

                  {item.recommendation && (
                    <p
                      className={`mt-2 text-sm leading-6 ${
                        isDark ? "text-slate-200" : "text-slate-800"
                      }`}
                    >
                      {item.recommendation}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className={`text-sm ${secondary}`}>
              No recommendations were returned by the analysis.
            </p>
          )}
        </div>


        {/* =====================================
            DOWNLOAD REPORT
        ===================================== */}
        <div
          className={`mt-4 flex flex-col gap-4 rounded-[20px] border p-4 sm:mt-5 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:rounded-[22px] sm:p-6 ${
            isDark
              ? "border-violet-400/15 bg-gradient-to-r from-violet-500/[0.07] to-indigo-500/[0.035]"
              : "border-violet-100 bg-gradient-to-r from-violet-50 to-indigo-50/70"
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border sm:h-12 sm:w-12 ${
                isDark
                  ? "border-violet-400/20 bg-violet-500/10 text-violet-300"
                  : "border-violet-200 bg-white text-violet-600"
              }`}
            >
              <Icon name="file" size={21} />
            </div>

            <div className="min-w-0">
              <h3 className={`text-sm font-medium sm:text-base ${heading}`}>
                Download assessment report
              </h3>

              <p className={`mt-1.5 text-xs leading-5 sm:text-[13px] ${secondary}`}>
                Export assessment images, scores and recommendations.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onDownloadReport}
            disabled={!analysis?.report?.data_base64 || isAnalyzing}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(124,58,237,.35)] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 sm:min-h-[46px] sm:w-auto"
          >
            <Icon name="download" size={17} />
            Download PDF
          </button>
        </div>


        {/* =====================================
            DISCLAIMER
        ===================================== */}
        <div
          id="about"
          className={`mt-5 flex items-start gap-3 rounded-xl border p-4 sm:mt-6 sm:p-5 ${
            isDark
              ? "border-white/[0.08] bg-white/[0.02]"
              : "border-slate-200 bg-slate-50"
          }`}
        >
          <div className="mt-0.5 shrink-0 text-violet-500">
            <Icon name="info" size={19} />
          </div>

          <div className="min-w-0">
            <p className={`text-sm font-semibold ${heading}`}>
              Understanding the assessment
            </p>

            <p className={`mt-2 text-xs leading-6 sm:text-[13px] ${secondary}`}>
              {analysis?.disclaimer ||
                "This application provides image-based visual assessments only. It does not determine accident probabilities, exact physical dimensions, structural integrity or legal accessibility certification. Factors that cannot be evaluated from the available image will be marked as not assessable."}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
