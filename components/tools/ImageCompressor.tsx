"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Image compressor — runs entirely in the browser with the Canvas API.
 * The chosen image is never uploaded, sent, or stored anywhere.
 */

type OutputFormat = "image/jpeg" | "image/webp" | "image/png";

const FORMAT_LABELS: Record<OutputFormat, string> = {
  "image/jpeg": "JPEG — smallest for photos",
  "image/webp": "WebP — small, modern browsers",
  "image/png": "PNG — lossless, larger files",
};

// Browser canvases have hard limits; very tall or huge images can come
// back blank if these are exceeded, so cap the output dimensions.
const MAX_CANVAS_HEIGHT = 16384;
const MAX_CANVAS_AREA = 16_700_000; // ~16.7 megapixels

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ImageCompressor() {
  const [fileName, setFileName] = useState("");
  const [originalSize, setOriginalSize] = useState(0);
  const [originalDims, setOriginalDims] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [resultUrl, setResultUrl] = useState("");
  const [resultSize, setResultSize] = useState(0);
  const [resultDims, setResultDims] = useState("");
  const [quality, setQuality] = useState(80);
  const [maxWidth, setMaxWidth] = useState(1920);
  const [format, setFormat] = useState<OutputFormat>("image/jpeg");
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [capped, setCapped] = useState(false);
  const [dragging, setDragging] = useState(false);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const encodeSeq = useRef(0);
  const loadSeq = useRef(0);
  const settingsRef = useRef({ quality, maxWidth, format });
  settingsRef.current = { quality, maxWidth, format };
  const urlsRef = useRef({ previewUrl, resultUrl });
  urlsRef.current = { previewUrl, resultUrl };
  const [resultFormat, setResultFormat] = useState<OutputFormat>("image/jpeg");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (urlsRef.current.previewUrl) URL.revokeObjectURL(urlsRef.current.previewUrl);
      if (urlsRef.current.resultUrl) URL.revokeObjectURL(urlsRef.current.resultUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Drop any previous result so a stale image can never be downloaded
  // while a new file or new settings are being processed. Bumping the
  // encode sequence also discards any encode still in flight.
  function clearResult() {
    encodeSeq.current++;
    setResultUrl((old) => {
      if (old) URL.revokeObjectURL(old);
      return "";
    });
    setResultSize(0);
    setResultDims("");
    setCapped(false);
  }

  function compress() {
    const img = imageRef.current;
    if (!img) { setProcessing(false); return; }
    // Read the latest settings, not the ones captured when the file
    // was picked (settings may change while a large image loads).
    const { quality, maxWidth, format } = settingsRef.current;
    clearResult();
    setProcessing(true);
    const seq = ++encodeSeq.current;
    const widthScale = Math.min(1, maxWidth / img.naturalWidth);
    const scale = Math.min(
      widthScale,
      MAX_CANVAS_HEIGHT / img.naturalHeight,
      Math.sqrt(MAX_CANVAS_AREA / (img.naturalWidth * img.naturalHeight)),
    );
    setCapped(scale < widthScale);
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setProcessing(false);
      setError("Your browser could not process this image.");
      return;
    }
    if (format === "image/jpeg") {
      // JPEG has no transparency — flatten onto white instead of black.
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, width, height);
    }
    ctx.drawImage(img, 0, 0, width, height);
    canvas.toBlob(
      (blob) => {
        if (seq !== encodeSeq.current) return; // a newer encode superseded this one
        setProcessing(false);
        if (!blob) {
          setError("Compression failed — try a different format.");
          return;
        }
        setError("");
        setResultUrl((old) => {
          if (old) URL.revokeObjectURL(old);
          return URL.createObjectURL(blob);
        });
        setResultSize(blob.size);
        setResultDims(`${width} × ${height}px`);
        // Some browsers silently fall back (e.g. WebP -> PNG); trust blob.type.
        if (blob.type === "image/jpeg" || blob.type === "image/webp" || blob.type === "image/png") {
          setResultFormat(blob.type);
        }
      },
      format,
      format === "image/png" ? undefined : quality / 100,
    );
  }

  // Re-compress whenever the settings change and an image is loaded,
  // debounced so dragging the quality slider does not encode on every
  // step. The stale result is cleared straight away, before the wait.
  useEffect(() => {
    if (!imageRef.current) return;
    clearResult();
    setProcessing(true);
    const timer = setTimeout(compress, 200);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quality, maxWidth, format]);

  function loadFile(file: File | undefined) {
    if (!file) return;
    // Any new attempt — valid or not — invalidates the old result and
    // any still-loading previous file, so the previous image can
    // never be shown or downloaded by mistake.
    loadSeq.current++;
    clearResult();
    setProcessing(false);
    const clearPreview = () => {
      imageRef.current = null;
      setPreviewUrl((old) => {
        if (old) URL.revokeObjectURL(old);
        return "";
      });
      setFileName("");
      setOriginalSize(0);
      setOriginalDims("");
    };
    if (!file.type.startsWith("image/")) {
      clearPreview();
      setError("That file is not an image. Choose a JPG, PNG, WebP, or similar.");
      return;
    }
    if (file.type === "image/svg+xml") {
      clearPreview();
      setError("SVG files are vector graphics with no fixed pixel size, so there is nothing to compress here. Export a JPG or PNG version first.");
      return;
    }
    if (file.size > 30 * 1024 * 1024) {
      clearPreview();
      setError("That file is over 30 MB — too large to process safely in a browser tab. Resize or shrink it first, then try again.");
      return;
    }
    const seq = ++loadSeq.current;
    // Clear the previous image now, not on load: while a large new
    // file decodes, a settings change must not re-encode (and offer
    // for download) the old image.
    clearPreview();
    setError("");
    setProcessing(true);
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      if (seq !== loadSeq.current) { URL.revokeObjectURL(url); return; }
      if (img.naturalWidth * img.naturalHeight > 60_000_000) {
        URL.revokeObjectURL(url);
        clearPreview();
        setProcessing(false);
        setError("That image is over 60 megapixels — too large to process safely in a browser tab. Resize it first, then try again.");
        return;
      }
      imageRef.current = img;
      setFileName(file.name);
      setOriginalSize(file.size);
      setOriginalDims(`${img.naturalWidth} × ${img.naturalHeight}px`);
      setPreviewUrl((old) => {
        if (old) URL.revokeObjectURL(old);
        return url;
      });
      compress();
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      if (seq !== loadSeq.current) return;
      clearPreview();
      setProcessing(false);
      setError("That image could not be read. Try a JPG or PNG instead. (HEIC photos from iPhones need converting to JPG first.)");
    };
    img.src = url;
  }

  const saving =
    originalSize > 0 && resultSize > 0
      ? Math.round((1 - resultSize / originalSize) * 1000) / 10
      : null;
  const downloadName = fileName
    ? `${fileName.replace(/\.[^.]+$/, "")}-compressed.${
        resultFormat === "image/jpeg" ? "jpg" : resultFormat.split("/")[1]
      }`
    : "compressed.jpg";

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        aria-label="Choose an image to compress, or drop one here"
        onClick={() => fileInputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          loadFile(e.dataTransfer.files?.[0]);
        }}
        className={`cursor-pointer rounded-3xl border-2 border-dashed px-6 py-10 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
          dragging
            ? "border-blue-600 bg-blue-50"
            : "border-slate-300 bg-[#FAFBFD] hover:border-blue-400 hover:bg-blue-50/50"
        }`}
      >
        <p className="font-display text-xl font-black text-[#111827]">
          {fileName ? "Choose a different image" : "Drop an image here"}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          or tap to browse — JPG, PNG, WebP and most other formats work (up to 30 MB).
          <br />
          Animated GIFs and WebPs keep only their first frame. Your image never leaves this tab: there is no upload.
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => { loadFile(e.target.files?.[0]); e.target.value = ""; }}
        />
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
          {error}
        </p>
      )}

      {processing && !previewUrl && (
        <p className="mt-4 text-sm font-semibold text-slate-600" aria-live="polite">Processing…</p>
      )}

      {previewUrl && (
        <>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            <label className="block">
              <span className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-blue-700">
                Quality — {quality}%
              </span>
              <input
                type="range"
                min={10}
                max={100}
                value={quality}
                disabled={format === "image/png"}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="mt-2 w-full accent-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:opacity-40"
              />
              <span className="mt-1 block text-[13px] text-slate-500">
                {format === "image/png"
                  ? "PNG is lossless, so quality does not apply."
                  : "80% is a good balance for most photos."}
              </span>
            </label>
            <label className="block">
              <span className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-blue-700">
                Max width
              </span>
              <select
                value={maxWidth}
                onChange={(e) => setMaxWidth(Number(e.target.value))}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <option value={3840}>3840px — keep large</option>
                <option value={1920}>1920px — full HD</option>
                <option value={1280}>1280px — web &amp; email</option>
                <option value={800}>800px — small &amp; fast</option>
              </select>
              <span className="mt-1 block text-[13px] text-slate-500">
                Smaller images are never enlarged.
              </span>
            </label>
            <label className="block">
              <span className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-blue-700">
                Output format
              </span>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as OutputFormat)}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {(Object.keys(FORMAT_LABELS) as OutputFormat[]).map((f) => (
                  <option key={f} value={f}>
                    {FORMAT_LABELS[f]}
                  </option>
                ))}
              </select>
              <span className="mt-1 block text-[13px] text-slate-500">
                JPEG flattens transparency onto white.
              </span>
            </label>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-3xl ring-1 ring-slate-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={previewUrl} alt="Your original image" className="max-h-64 w-full bg-[#FAFBFD] object-contain" />
              <figcaption className="bg-white px-4 py-3 text-sm">
                <span className="font-bold text-[#111827]">Original</span>{" "}
                <span className="text-slate-600">
                  — {formatBytes(originalSize)} · {originalDims}
                </span>
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-3xl ring-1 ring-slate-200">
              {processing ? (
                <div className="flex min-h-40 items-center justify-center bg-[#FAFBFD] px-4 py-10 text-sm font-semibold text-slate-600" aria-live="polite">
                  Processing…
                </div>
              ) : resultUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={resultUrl} alt="Compressed preview" className="max-h-64 w-full bg-[#FAFBFD] object-contain" />
              ) : (
                <div className="flex min-h-40 items-center justify-center bg-[#FAFBFD] px-4 py-10 text-sm text-slate-500">
                  No compressed image yet.
                </div>
              )}
              <figcaption className="bg-white px-4 py-3 text-sm">
                <span className="font-bold text-[#111827]">Compressed</span>{" "}
                <span className="text-slate-600">
                  {processing
                    ? "— processing…"
                    : resultUrl
                      ? <>— {formatBytes(resultSize)} · {resultDims}
                          {saving !== null &&
                            (resultSize < originalSize
                              ? ` · ${saving}% smaller`
                              : " · no saving at these settings — try lower quality or width")}
                        </>
                      : "— nothing to download yet"}
                </span>
                {capped && !processing && resultUrl && (
                  <span className="mt-1 block text-[13px] leading-relaxed text-slate-500">
                    Output size was capped to stay within browser canvas limits (at most {MAX_CANVAS_HEIGHT.toLocaleString()}px tall and about 16.7 megapixels), so this image was scaled down more than the max-width setting alone would suggest.
                  </span>
                )}
              </figcaption>
            </figure>
          </div>

          {resultUrl && !processing && (
            <a
              href={resultUrl}
              download={downloadName}
              className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#111827] px-6 py-3 text-sm font-bold text-white shadow-md shadow-slate-900/15 transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Download compressed image
              <span aria-hidden="true">↓</span>
            </a>
          )}
        </>
      )}
    </div>
  );
}
