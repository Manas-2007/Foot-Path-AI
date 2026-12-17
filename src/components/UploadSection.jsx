
import { useRef, useState } from "react";

export default function UploadSection({
  Icon,
  theme,
  file,
  preview,
  message,
  onFileChange,
  onRemove,
  onAnalyze,
}) {
  const inputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);

  const isDark = theme === "dark";

  const heading = isDark ? "text-white" : "text-slate-900";
  const secondary = isDark ? "text-slate-400" : "text-slate-500";

  const panel = isDark
    ? "border-white/[0.09] bg-[#101426]"
    : "border-slate-200 bg-white shadow-[0_15px_50px_rgba(15,23,42,0.04)]";

  const guidelines = [
    {
      number: "01",
      title: "Clear photograph",
      description: "Use a sharp, well-lit RGB footpath image.",
    },
    {
      number: "02",
      title: "Visible walking surface",
      description: "Keep the pedestrian pathway clearly in frame.",
    },
    {
      number: "03",
      title: "Capture visible damage",
      description: "Include cracks, broken tiles or uneven surfaces where present.",
    },
    {
      number: "04",
      title: "Avoid image distortion",
      description: "Avoid heavy blur, glare and extreme shadows.",
    },
  ];

  const openFilePicker = () => {
    inputRef.current?.click();
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragActive(false);
    onFileChange(event.dataTransfer.files?.[0]);
  };

  const handleFileInput = (event) => {
    onFileChange(event.target.files?.[0]);
    event.target.value = "";
  };

  return (
    <section
      id="upload"
      className="scroll-mt-28 pb-10 pt-16 sm:pb-12 sm:pt-20"
    >
      <style>{`
        @keyframes uploadGlow {
          0%, 100% { opacity: .35; }
          50% { opacity: .8; }
        }

        @keyframes uploadEntrance {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .upload-glow {
          animation: uploadGlow 3.5s ease-in-out infinite;
        }

        .upload-entrance {
          animation: uploadEntrance .65s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .upload-glow,
          .upload-entrance {
            animation: none !important;
          }
        }
      `}</style>

      <div className="upload-entrance">

        {/* SECTION HEADER */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end sm:mb-8">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-violet-500" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.17em] text-violet-500 sm:text-xs">
                Image assessment
              </p>
            </div>

            <h2
              className={`text-[25px] font-semibold tracking-tight leading-tight sm:text-[30px] lg:text-[34px] ${heading}`}
            >
              Upload your footpath image
            </h2>

            <p
              className={`mt-2 max-w-2xl text-sm leading-7 sm:text-[15px] ${secondary}`}
            >
              Select a photograph to begin the visual assessment of footpath
              damage, accessibility and pedestrian safety.
            </p>
          </div>

          <div
            className={`flex w-fit items-center gap-2 rounded-full border px-4 py-2.5 ${
              isDark
                ? "border-white/10 bg-white/[0.025] text-slate-400"
                : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            <Icon name="image" size={16} />
            <span className="text-xs font-medium sm:text-[13px]">
              JPG · JPEG · PNG · Max 15 MB
            </span>
          </div>
        </div>

        {/* MAIN UPLOAD PANEL */}
        <div className={`overflow-hidden rounded-[24px] border ${panel}`}>
          <div className="grid lg:grid-cols-[1.45fr_0.75fr]">

            {/* LEFT: UPLOAD AREA */}
            <div className="min-w-0 p-3 sm:p-5 lg:p-6">
              <div
                onDrop={handleDrop}
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setDragActive(false);
                  }
                }}
                className={`group relative flex min-h-[310px] flex-col items-center justify-center overflow-hidden rounded-[19px] border border-dashed p-5 text-center transition-all duration-300 sm:min-h-[360px] sm:p-7 ${
                  dragActive
                    ? "scale-[0.99] border-violet-400 bg-violet-500/10"
                    : isDark
                      ? "border-violet-300/25 bg-[#0A0E1D] hover:border-violet-300/50 hover:bg-violet-500/[0.035]"
                      : "border-violet-200 bg-gradient-to-br from-violet-50/80 via-white to-indigo-50/60 hover:border-violet-400"
                }`}
              >

                {/* Decorative grid */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.15]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(139,92,246,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,.25) 1px, transparent 1px)",
                    backgroundSize: "30px 30px",
                    maskImage:
                      "linear-gradient(to bottom, black, transparent 90%)",
                  }}
                />

                {/* Hover glow */}
                <div
                  className={`pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-violet-500/10 blur-[65px] transition-opacity duration-300 ${
                    dragActive
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100"
                  }`}
                />

                <input
                  ref={inputRef}
                  type="file"
                  accept="image/jpeg,image/png"
                  className="hidden"
                  onChange={handleFileInput}
                  aria-label="Select footpath image"
                />

                {preview ? (
                  /* IMAGE PREVIEW */
                  <div className="relative z-10 w-full max-w-[540px]">

                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />

                        <span className="text-xs font-medium text-emerald-500 sm:text-[13px]">
                          Image selected successfully
                        </span>
                      </div>

                      <span
                        className={`rounded-lg border px-3 py-1.5 text-[11px] font-medium ${
                          isDark
                            ? "border-white/10 bg-white/[0.04] text-slate-400"
                            : "border-slate-200 bg-white text-slate-500"
                        }`}
                      >
                        IMAGE PREVIEW
                      </span>
                    </div>

                    <div
                      className={`group/preview relative overflow-hidden rounded-2xl border ${
                        isDark
                          ? "border-white/10 bg-[#070B16]"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <div className="flex min-h-[220px] max-h-[320px] items-center justify-center p-2 sm:min-h-[260px]">
                        <img
                          src={preview}
                          alt="Selected footpath image"
                          className="max-h-[300px] w-full rounded-lg object-contain"
                        />
                      </div>

                      <div className="absolute right-3 top-3 flex gap-2">
                        <button
                          type="button"
                          onClick={openFilePicker}
                          title="Replace image"
                          aria-label="Replace uploaded image"
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-black/65 text-white backdrop-blur-xl transition hover:bg-violet-600"
                        >
                          <Icon name="image" size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={onRemove}
                          title="Remove image"
                          aria-label="Remove uploaded image"
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-black/65 text-white backdrop-blur-xl transition hover:bg-rose-600"
                        >
                          <Icon name="close" size={17} />
                        </button>
                      </div>
                    </div>

                    {/* File details */}
                    <div
                      className={`mt-4 flex items-center gap-3 rounded-xl border p-3.5 text-left ${
                        isDark
                          ? "border-white/[0.07] bg-white/[0.025]"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
                        <Icon name="file" size={20} />
                      </span>

                      <div className="min-w-0 flex-1">
                        <p
                          className={`truncate text-sm font-medium ${heading}`}
                        >
                          {file?.name || "Uploaded image"}
                        </p>

                        <p className={`mt-1 text-xs ${secondary}`}>
                          {file
                            ? `${(file.size / (1024 * 1024)).toFixed(2)} MB · Image ready`
                            : "Image ready for preview"}
                        </p>
                      </div>

                      <span className="shrink-0 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[11px] font-medium text-emerald-500">
                        Ready
                      </span>
                    </div>
                  </div>
                ) : (
                  /* EMPTY UPLOAD STATE */
                  <div className="relative z-10 flex max-w-md flex-col items-center">

                    <div className="upload-glow relative mb-6">
                      <div
                        className={`flex h-[76px] w-[76px] items-center justify-center rounded-[25px] border shadow-xl transition-transform duration-500 group-hover:scale-105 ${
                          isDark
                            ? "border-violet-400/25 bg-gradient-to-br from-violet-500/20 to-indigo-500/10 text-violet-300 shadow-violet-950/20"
                            : "border-violet-200 bg-gradient-to-br from-violet-100 to-indigo-100 text-violet-600 shadow-violet-200/40"
                        }`}
                      >
                        <Icon name="upload" size={32} />
                      </div>

                      <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border border-violet-400/20 bg-violet-500 text-white shadow-lg">
                        <Icon name="plus" size={15} />
                      </span>
                    </div>

                    <h3
                      className={`text-base font-semibold leading-snug sm:text-xl ${heading}`}
                    >
                      Drop your footpath image here
                    </h3>

                    <p
                      className={`mt-3 max-w-sm text-sm leading-7 ${secondary}`}
                    >
                      Drag and drop a photograph from your device, or browse
                      your files to get started.
                    </p>

                    <button
                      type="button"
                      onClick={openFilePicker}
                      className="group mt-6 inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 text-sm font-medium text-white shadow-[0_7px_24px_rgba(124,58,237,.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(124,58,237,.35)]"
                    >
                      <Icon name="image" size={18} />
                      Browse images

                      <Icon
                        name="arrow"
                        size={15}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </button>

                    <div
                      className={`mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs ${secondary}`}
                    >
                      <span>JPG / PNG</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                      <span>Maximum 15 MB</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                      <span>One image at a time</span>
                    </div>
                  </div>
                )}

                {/* Drag overlay */}
                {dragActive && (
                  <div className="pointer-events-none absolute inset-2 z-20 flex flex-col items-center justify-center rounded-2xl border-2 border-violet-400 bg-[#15102A]/90 text-white backdrop-blur-xl">
                    <Icon name="upload" size={38} />

                    <p className="mt-4 text-base font-medium">
                      Drop image to upload
                    </p>

                    <p className="mt-2 text-sm text-violet-200">
                      Release to select your image
                    </p>
                  </div>
                )}
              </div>

              {/* Status message */}
              {message && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-4 flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm leading-6 ${
                    isDark
                      ? "border-amber-400/20 bg-amber-400/[0.06] text-amber-200"
                      : "border-amber-200 bg-amber-50 text-amber-800"
                  }`}
                >
                  <Icon name="info" size={18} />
                  <span>{message}</span>
                </div>
              )}
            </div>

            {/* RIGHT: IMAGE GUIDELINES */}
            <aside
              className={`flex flex-col border-t p-5 sm:p-7 lg:border-l lg:border-t-0 ${
                isDark
                  ? "border-white/[0.07] bg-[#0C1121]/60"
                  : "border-slate-200 bg-slate-50/60"
              }`}
            >
              {/* Guidelines heading */}
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                    isDark
                      ? "border-violet-400/15 bg-violet-500/10 text-violet-300"
                      : "border-violet-100 bg-violet-50 text-violet-600"
                  }`}
                >
                  <Icon name="info" size={20} />
                </span>

                <div>
                  <h3 className={`text-base font-semibold ${heading}`}>
                    Image guidelines
                  </h3>

                  <p className={`mt-1 text-xs ${secondary}`}>
                    Prepare your image for analysis
                  </p>
                </div>
              </div>

              {/* Guidelines list */}
              <div className="mt-7 space-y-6">
                {guidelines.map((item, index) => (
                  <div key={item.number} className="group flex gap-3.5">
                    <div className="relative flex shrink-0 flex-col items-center">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border text-xs font-medium transition-colors duration-300 ${
                          isDark
                            ? "border-violet-400/15 bg-violet-500/[0.07] text-violet-300 group-hover:bg-violet-500/20"
                            : "border-violet-200 bg-white text-violet-600 group-hover:bg-violet-50"
                        }`}
                      >
                        {item.number}
                      </span>

                      {index !== guidelines.length - 1 && (
                        <span
                          className={`absolute top-11 h-4 w-px ${
                            isDark ? "bg-white/10" : "bg-slate-200"
                          }`}
                        />
                      )}
                    </div>

                    <div className="min-w-0 pt-0.5">
                      <p
                        className={`text-sm font-medium ${heading}`}
                      >
                        {item.title}
                      </p>

                      <p
                        className={`mt-1.5 text-xs leading-6 sm:text-[13px] ${secondary}`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Information note */}
              <div
                className={`mt-8 rounded-xl border p-4 sm:mt-auto ${
                  isDark
                    ? "border-violet-400/15 bg-violet-500/[0.06]"
                    : "border-violet-100 bg-violet-50/80"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon name="sparkles" size={17} className="text-violet-500" />

                  <span
                    className={`text-sm font-medium ${
                      isDark ? "text-violet-200" : "text-violet-800"
                    }`}
                  >
                    Assessment tip
                  </span>
                </div>

                <p
                  className={`mt-2 text-xs leading-6 ${
                    isDark ? "text-violet-200/70" : "text-violet-800/80"
                  }`}
                >
                  Capture the footpath from a clear angle. A single RGB image
                  cannot confirm physical dimensions, slope or structural
                  integrity.
                </p>
              </div>
            </aside>
          </div>

          {/* BOTTOM ACTION AREA */}
          <div
            className={`flex flex-col items-stretch justify-between gap-5 border-t px-4 py-5 sm:flex-row sm:items-center sm:px-6 sm:py-6 ${
              isDark
                ? "border-white/[0.07] bg-white/[0.015]"
                : "border-slate-200 bg-slate-50/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  isDark
                    ? "bg-white/[0.05] text-slate-400"
                    : "bg-white text-slate-500 shadow-sm"
                }`}
              >
                <Icon name="shield" size={19} />
              </span>

              <div className="min-w-0">
                <p className={`text-sm font-medium ${heading}`}>
                  Ready for visual assessment?
                </p>

                <p className={`mt-1 text-xs leading-5 ${secondary}`}>
                  Real analysis will begin when the verified AI backend is connected.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onAnalyze}
              disabled={!file}
              className="group inline-flex min-h-[49px] w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 text-sm font-medium text-white shadow-[0_7px_24px_rgba(124,58,237,.2)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(124,58,237,.35)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 sm:w-auto"
            >
              <Icon name="scan" size={18} />
              Analyse footpath

              <Icon
                name="arrow"
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>

        {/* Bottom information */}
        <p className={`mt-5 text-center text-xs leading-6 ${secondary}`}>
          Supported formats: JPG, JPEG and PNG. Only one image is processed at a time.
        </p>
      </div>
    </section>
  );
}
