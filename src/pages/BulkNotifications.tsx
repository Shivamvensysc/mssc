import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  Clock,
  Eye,
  FileSpreadsheet,
  FileWarning,
  IdCard,
  Layers,
  Loader2,
  Mail,
  MessageSquare,
  Send,
  ShieldAlert,
  UploadCloud,
  X,
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "https://i559t43u8a.execute-api.ap-south-1.amazonaws.com/api/v1"
).replace(/\/+$/, "");

// API Gateway rejects requests above 10 MB
const MAX_FILE_BYTES = 10 * 1024 * 1024;

const NOTIFICATION_TYPES = [
  { value: "draft", label: "Draft application", hint: "Application saved as draft", icon: Clock },
  { value: "sponsorship_invalid", label: "Invalid sponsorship", hint: "Sponsorship needs correction", icon: FileWarning },
  { value: "crr_missing", label: "CRR missing", hint: "CRR detail not provided", icon: IdCard },
  { value: "both_pending", label: "Both pending", hint: "Two items still pending", icon: Layers },
  { value: "final_reminder", label: "Final reminder", hint: "Last call to candidates", icon: Bell },
] as const;

type NotificationType = (typeof NOTIFICATION_TYPES)[number]["value"];
type Channels = "email" | "sms" | "both";

interface BulkResult {
  batchId?: string;
  enqueued?: number;
  byType?: Record<string, unknown>;
  skippedRows?: unknown;
  [key: string]: unknown;
}

interface Outcome {
  dryRun: boolean;
  message: string;
  data: BulkResult;
}

const humanize = (key: string) =>
  key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ")
    .replace(/^./, (c) => c.toUpperCase());

// Renders any API value (number, string or nested object) as readable text
const describe = (value: unknown): string => {
  if (value === null || value === undefined) return "-";
  if (Array.isArray(value)) return value.map(describe).join(", ");
  if (typeof value === "object") {
    return Object.entries(value as Record<string, unknown>)
      .map(([k, v]) => `${humanize(k)}: ${describe(v)}`)
      .join(" · ");
  }
  return String(value);
};

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

export default function BulkNotifications() {
  const [type, setType] = useState<NotificationType>("draft");
  const [useEmail, setUseEmail] = useState(true);
  const [useSms, setUseSms] = useState(true);
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState<"preview" | "send" | null>(null);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [error, setError] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const inFlight = useRef(false);

  const channels: Channels | null =
    useEmail && useSms ? "both" : useEmail ? "email" : useSms ? "sms" : null;

  const selectedType = NOTIFICATION_TYPES.find((t) => t.value === type)!;
  const canPreview = Boolean(file && channels) && !loading;
  // Live send is unlocked only by a successful dry run of the current selection
  const previewCount = outcome?.dryRun ? outcome.data.enqueued : undefined;
  const canSend = Boolean(outcome?.dryRun) && previewCount !== 0 && canPreview;

  // Any change to the inputs makes the previous preview stale
  const resetOutcome = () => {
    setOutcome(null);
    setError("");
  };

  const pickFile = (picked: File | undefined) => {
    if (!picked || loading) return;
    if (!picked.name.toLowerCase().endsWith(".xlsx")) {
      toast.error("Please choose an .xlsx file");
      return;
    }
    if (picked.size > MAX_FILE_BYTES) {
      toast.error("File is larger than 10 MB. Please split it into smaller files.");
      return;
    }
    setFile(picked);
    resetOutcome();
  };

  const removeFile = () => {
    setFile(null);
    resetOutcome();
    if (inputRef.current) inputRef.current.value = "";
  };

  const submit = async (dryRun: boolean) => {
    if (!file || !channels || inFlight.current) return;

    const token =
      localStorage.getItem("adminIdToken") || localStorage.getItem("adminAccessToken");
    if (!token) {
      window.location.replace("/admin-login");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", type);
    formData.append("channels", channels);
    formData.append("dryRun", String(dryRun));

    inFlight.current = true;
    setLoading(dryRun ? "preview" : "send");
    setError("");
    setOutcome(null);

    try {
      // Content-Type is left unset so the browser adds the multipart boundary
      const res = await fetch(`${BASE_URL}/notifications/bulk`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (res.status === 401) {
        ["adminAccessToken", "adminIdToken", "adminRefreshToken"].forEach((k) =>
          localStorage.removeItem(k)
        );
        window.location.replace("/admin-login");
        return;
      }

      const body = await res.json().catch(() => null);

      if (!res.ok || !body?.success) {
        const fallback =
          res.status === 403
            ? "Your account is not allowed to send notifications."
            : `Request failed (${res.status})`;
        let message = body?.message || fallback;
        if (!dryRun && res.status >= 500) {
          message += " Some messages may already be queued. Check before sending again.";
        }
        setError(message);
        toast.error(message);
        return;
      }

      setOutcome({ dryRun, message: body.message || "", data: body.data || {} });
      toast.success(dryRun ? "Preview ready" : "Notifications queued");
    } catch (err) {
      console.error("Bulk notification error:", err);
      const message = dryRun
        ? "Could not reach the server. Check your connection and try again."
        : "No response from the server. Messages may already be queued, so check before sending again.";
      setError(message);
      toast.error(message);
    } finally {
      inFlight.current = false;
      setLoading(null);
    }
  };

  useEffect(() => {
    if (outcome || error) {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [outcome, error]);

  useEffect(() => {
    if (!showConfirm) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setShowConfirm(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [showConfirm]);

  const channelLabel =
    channels === "both" ? "Email + SMS" : channels === "email" ? "Email" : channels === "sms" ? "SMS" : "None";

  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6 pb-4">
      {/* HERO */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0076b6] to-[#004d78] text-white p-5 sm:p-7 shadow-sm">
        <div className="absolute -right-10 -top-14 h-48 w-48 rounded-full bg-white/10" aria-hidden="true" />
        <div className="absolute right-24 -bottom-16 h-32 w-32 rounded-full bg-white/5" aria-hidden="true" />
        <div className="relative flex items-start gap-4">
          <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15">
            <Send className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Bulk Notifications</h1>
            <p className="mt-1 text-sm text-blue-100">
              Upload an Excel sheet, preview who will be notified, then send by email and SMS.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6 items-start">
        {/* FORM */}
        <div className="xl:col-span-2 space-y-4 sm:space-y-6 min-w-0">
          <Section step={1} title="Choose reminder type">
            <div role="radiogroup" aria-label="Reminder type" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {NOTIFICATION_TYPES.map(({ value, label, hint, icon: Icon }) => {
                const active = type === value;
                return (
                  <label
                    key={value}
                    className={`relative flex items-start gap-3 rounded-xl border p-3.5 cursor-pointer transition-all focus-within:ring-2 focus-within:ring-[#0076b6] ${
                      active
                        ? "border-[#0076b6] bg-[#f0f7fb] shadow-sm"
                        : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="notificationType"
                      value={value}
                      checked={active}
                      disabled={!!loading}
                      onChange={() => {
                        setType(value);
                        resetOutcome();
                      }}
                      className="sr-only"
                    />
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        active ? "bg-[#0076b6] text-white" : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 pr-4">
                      <span className="block text-sm font-semibold text-slate-800">{label}</span>
                      <span className="block text-xs text-slate-500 mt-0.5">{hint}</span>
                    </span>
                    {active && <CheckCircle2 className="absolute top-2.5 right-2.5 h-4 w-4 text-[#0076b6]" />}
                  </label>
                );
              })}
            </div>
          </Section>

          <Section step={2} title="Select channels">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ChannelOption
                label="Email"
                icon={<Mail className="h-5 w-5" />}
                checked={useEmail}
                disabled={!!loading}
                onChange={(v) => {
                  setUseEmail(v);
                  resetOutcome();
                }}
              />
              <ChannelOption
                label="SMS"
                icon={<MessageSquare className="h-5 w-5" />}
                checked={useSms}
                disabled={!!loading}
                onChange={(v) => {
                  setUseSms(v);
                  resetOutcome();
                }}
              />
            </div>
            {!channels && <p className="mt-3 text-sm text-rose-600">Select at least one channel.</p>}
          </Section>

          <Section step={3} title="Upload Excel file">
            <input
              ref={inputRef}
              type="file"
              accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              className="hidden"
              onChange={(e) => {
                pickFile(e.target.files?.[0]);
                e.target.value = ""; // allow re-selecting the same file
              }}
            />

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                pickFile(e.dataTransfer.files?.[0]);
              }}
            >
              {file ? (
                <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                  <FileSpreadsheet className="h-9 w-9 shrink-0 text-emerald-600" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-800" title={file.name}>
                      {file.name}
                    </p>
                    <p className="text-xs text-slate-500">{formatSize(file.size)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    disabled={!!loading}
                    className="text-sm font-medium text-[#0076b6] hover:underline disabled:opacity-50"
                  >
                    Change
                  </button>
                  <button
                    type="button"
                    onClick={removeFile}
                    disabled={!!loading}
                    aria-label="Remove file"
                    className="rounded-md p-1.5 text-slate-500 hover:bg-white hover:text-rose-600 disabled:opacity-50"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className={`w-full rounded-xl border-2 border-dashed px-4 py-8 sm:py-10 text-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#0076b6] ${
                    isDragging
                      ? "border-[#0076b6] bg-[#f0f7fb]"
                      : "border-slate-300 hover:border-[#0076b6] hover:bg-slate-50"
                  }`}
                >
                  <UploadCloud className="mx-auto h-10 w-10 text-[#0076b6]" />
                  <span className="mt-3 block text-sm font-semibold text-slate-800">
                    Click to browse or drag and drop
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">.xlsx only, up to 10 MB</span>
                </button>
              )}
            </div>
          </Section>
        </div>

        {/* SUMMARY + ACTIONS */}
        <aside className="xl:sticky xl:top-0 space-y-4 min-w-0">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
            <h2 className="text-base font-semibold text-slate-800">Summary</h2>
            <dl className="mt-3 space-y-2.5 text-sm">
              <SummaryRow label="Type" value={selectedType.label} />
              <SummaryRow label="Channels" value={channelLabel} />
              <SummaryRow label="File" value={file?.name || "Not selected"} />
            </dl>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => submit(true)}
                disabled={!canPreview}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#0076b6] px-5 py-3 text-sm font-semibold text-[#0076b6] hover:bg-[#f0f7fb] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading === "preview" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Eye className="h-4 w-4" />}
                {loading === "preview" ? "Checking..." : "Dry Run (Preview)"}
              </button>
              <button
                type="button"
                onClick={() => setShowConfirm(true)}
                disabled={!canSend}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0076b6] px-5 py-3 text-sm font-semibold text-white hover:bg-[#005f92] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading === "send" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {loading === "send" ? "Sending..." : "Send Live"}
              </button>
              {!outcome && (
                <p className="text-center text-xs text-slate-500">Run a dry run first to enable Send Live.</p>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* RESULT */}
      <div ref={resultRef} aria-live="polite">
        {error && (
          <div className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            <ShieldAlert className="h-5 w-5 shrink-0" />
            <p className="break-words min-w-0">{error}</p>
          </div>
        )}
        {outcome && <ResultPanel outcome={outcome} />}
      </div>

      {/* CONFIRM MODAL */}
      {showConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-3 sm:p-4"
          onClick={() => setShowConfirm(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md max-h-full overflow-y-auto rounded-2xl bg-white p-5 sm:p-6 shadow-xl"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 id="confirm-title" className="text-base font-semibold text-slate-900">
                  Send notifications now?
                </h3>
                <p className="mt-1 text-sm text-slate-600 break-words">
                  <strong>{selectedType.label}</strong> by <strong>{channelLabel}</strong>
                  {previewCount !== undefined && (
                    <>
                      , <strong>{previewCount}</strong> to be queued
                    </>
                  )}
                  , from {file?.name}. This cannot be undone.
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
              <button
                type="button"
                autoFocus
                onClick={() => setShowConfirm(false)}
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowConfirm(false);
                  submit(false);
                }}
                className="rounded-lg bg-[#0076b6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#005f92]"
              >
                Yes, send
              </button>
            </div>
          </div>
        </div>
      )}

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Helper Components
// ---------------------------------------------------------------------------

function Section({ step, title, children }: { step: number; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0076b6] text-xs font-bold text-white">
          {step}
        </span>
        <h2 className="text-base font-semibold text-slate-800">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function ChannelOption({
  label,
  icon,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  icon: React.ReactNode;
  checked: boolean;
  disabled: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label
      className={`flex items-center gap-3 rounded-xl border p-4 cursor-pointer transition-colors ${
        checked ? "border-[#0076b6] bg-[#f0f7fb]" : "border-slate-200 hover:bg-slate-50"
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 accent-[#0076b6]"
      />
      <span className={checked ? "text-[#0076b6]" : "text-slate-400"}>{icon}</span>
      <span className="text-sm font-semibold text-slate-800">{label}</span>
    </label>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className="text-slate-500">{label}</dt>
      <dd className="min-w-0 break-all text-right font-medium text-slate-800">{value}</dd>
    </div>
  );
}

function ResultPanel({ outcome }: { outcome: Outcome }) {
  const { dryRun, message, data } = outcome;
  const { batchId, enqueued, byType, skippedRows, ...extra } = data;

  const skippedList = Array.isArray(skippedRows) ? skippedRows : [];
  const skippedCount = Array.isArray(skippedRows)
    ? skippedRows.length
    : typeof skippedRows === "number"
      ? skippedRows
      : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className={`flex items-start gap-3 p-4 sm:p-5 border-b ${dryRun ? "bg-amber-50 border-amber-200" : "bg-emerald-50 border-emerald-200"}`}>
        {dryRun ? (
          <Eye className="h-5 w-5 shrink-0 text-amber-700" />
        ) : (
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
        )}
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-slate-800">
            {dryRun ? "Dry run preview (nothing sent)" : "Notifications queued"}
          </h3>
          {message && <p className="text-sm text-slate-600 break-words">{message}</p>}
          {batchId && <p className="mt-1 text-xs text-slate-500 break-all">Batch ID: {batchId}</p>}
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-5">
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <Stat label={dryRun ? "Would be queued" : "Enqueued"} value={enqueued ?? "-"} tone="text-emerald-600" />
          <Stat label="Skipped rows" value={skippedCount} tone={skippedCount ? "text-rose-600" : "text-slate-800"} />
        </div>

        {byType && Object.keys(byType).length > 0 && (
          <div>
            <h4 className="mb-2 text-xs font-bold uppercase tracking-widest text-slate-500">By type</h4>
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200">
              {Object.entries(byType).map(([key, value]) => (
                <li key={key} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm">
                  <span className="text-slate-600">
                    {NOTIFICATION_TYPES.find((t) => t.value === key)?.label || humanize(key)}
                  </span>
                  <span className="font-semibold text-slate-800 break-words min-w-0">{describe(value)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {skippedList.length > 0 && (
          <div>
            <h4 className="mb-2 text-xs font-bold uppercase tracking-widest text-slate-500">Skipped row details</h4>
            <ul className="max-h-72 overflow-y-auto divide-y divide-slate-100 rounded-xl border border-rose-200">
              {skippedList.map((row, i) => (
                <li key={i} className="px-4 py-2.5 text-sm text-slate-700 break-words">
                  {describe(row)}
                </li>
              ))}
            </ul>
          </div>
        )}

        {Object.keys(extra).length > 0 && (
          <dl className="space-y-1.5 text-sm">
            {Object.entries(extra).map(([key, value]) => (
              <div key={key} className="flex flex-wrap gap-x-2">
                <dt className="text-slate-500">{humanize(key)}:</dt>
                <dd className="min-w-0 break-words text-slate-700">{describe(value)}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: number | string; tone: string }) {
  return (
    <div className="rounded-xl border border-slate-200 p-4">
      <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">{label}</p>
      <p className={`mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight ${tone}`}>{value}</p>
    </div>
  );
}