"use client";

// The Apply component renders a modal. It opens when the URL hash is "#apply"
// so existing CTAs (Hero, Nav) keep their href="#apply" and trigger the modal
// via hashchange — no per-button wiring needed. Form submit is intentionally
// inert until a backend is chosen.

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type SVGProps,
} from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { COUNTRIES, DEFAULT_COUNTRY, type Country } from "@/lib/countries";

const DIRECTION_KEYS = [
  "ai",
  "fintech",
  "healthtech",
  "edtech",
  "ecommerce",
  "logistics",
  "mobility",
  "saas",
  "consumer",
  "marketplace",
  "media",
  "other",
] as const;

const SALES_KEYS = [
  "preRevenue",
  "under10k",
  "tier10to50",
  "tier50to250",
  "tier250plus",
] as const;

const FOUNDER_KEYS = ["founder", "coFounder", "notAFounder"] as const;

const HEAR_KEYS = [
  "wordOfMouth",
  "socialMedia",
  "press",
  "event",
  "search",
  "other",
] as const;

export function Apply() {
  const t = useTranslations("Apply");
  const [open, setOpen] = useState(false);

  // Open/close is driven by the URL hash (#apply).
  useEffect(() => {
    const sync = () => setOpen(window.location.hash === "#apply");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const close = useCallback(() => {
    if (typeof window !== "undefined") {
      const { pathname, search } = window.location;
      window.history.replaceState(null, "", `${pathname}${search}`);
    }
    setOpen(false);
  }, []);

  // Lock body scroll + listen for ESC while open.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-title"
    >
      <button
        type="button"
        aria-label={t("close")}
        onClick={close}
        className="fixed inset-0 cursor-default bg-background/85 backdrop-blur-md"
      />
      <div className="relative mx-auto my-6 w-full max-w-4xl px-4 sm:my-12 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-background-elevated/95 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-0"
          >
            <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.15),transparent_60%)] blur-3xl" />
            <div className="absolute left-0 bottom-0 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(138,107,255,0.12),transparent_60%)] blur-3xl" />
          </div>

          <button
            type="button"
            aria-label={t("close")}
            onClick={close}
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/60 text-muted transition-colors duration-200 hover:border-accent/40 hover:text-foreground"
          >
            <CloseIcon className="h-4 w-4" />
          </button>

          <div className="relative p-6 sm:p-10 md:p-12">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <div className="flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-accent" />
                <span className="eyebrow">{t("eyebrow")}</span>
                <span className="h-px w-8 bg-accent" />
              </div>
              <h2
                id="apply-title"
                className="mt-6 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              >
                {t("headlineBefore")}{" "}
                <span className="text-gradient">{t("headlineHighlight")}</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {t("description")}
              </p>
            </div>

            <ApplyForm />
          </div>
        </div>
      </div>
    </div>
  );
}

function ApplyForm() {
  const t = useTranslations("Apply");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorKey, setErrorKey] = useState<
    "rateLimited" | "delivery" | "network" | "generic"
  >("generic");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    const formData = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        body: formData,
      });
      const data: { ok: boolean; error?: string } = await res
        .json()
        .catch(() => ({ ok: false }));

      if (!res.ok || !data.ok) {
        if (res.status === 429) setErrorKey("rateLimited");
        else if (data.error === "delivery-failed") setErrorKey("delivery");
        else setErrorKey("generic");
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setErrorKey("network");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-accent/30 bg-background/40 p-10 text-center sm:p-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 bg-accent/15 text-accent">
          <CheckIcon className="h-6 w-6" />
        </div>
        <h3 className="mt-6 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {t("successTitle")}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          {t("successMessage")}
        </p>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit}>
      {/* Honeypot — visually hidden but in the DOM. Humans skip it; bots fill
          everything, which lets the API quietly drop their submission. */}
      <input
        type="text"
        name="hp_company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-6">
        <div className="md:col-span-3">
          <Field label={t("fieldStartupName")} htmlFor="startup-name" required>
            <input
              id="startup-name"
              name="startup_name"
              type="text"
              required
              className={inputCls}
            />
          </Field>
        </div>
        <div className="md:col-span-3">
          <Field label={t("fieldPresentation")} htmlFor="presentation">
            <FileUpload id="presentation" name="presentation" />
          </Field>
        </div>

        <div className="md:col-span-6">
          <Field label={t("fieldDescription")} htmlFor="description" required>
            <textarea
              id="description"
              name="description"
              required
              rows={5}
              className={`${inputCls} resize-y`}
            />
          </Field>
        </div>

        <div className="md:col-span-2">
          <Field label={t("fieldDirection")} htmlFor="direction" required>
            <Select id="direction" name="direction" required>
              {DIRECTION_KEYS.map((k) => (
                <option key={k} value={k}>
                  {t(`directions.${k}`)}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field label={t("fieldSales")} htmlFor="sales" required>
            <Select id="sales" name="sales" required>
              {SALES_KEYS.map((k) => (
                <option key={k} value={k}>
                  {t(`sales.${k}`)}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field
            label={t("fieldTeamSize")}
            htmlFor="team-size"
            required
          >
            <NumberStepper
              id="team-size"
              name="team_size"
              initial={1}
              min={1}
            />
          </Field>
        </div>

        <div className="md:col-span-6">
          <Field label={t("fieldWebpage")} htmlFor="webpage">
            <input
              id="webpage"
              name="webpage"
              type="url"
              placeholder="https://"
              className={inputCls}
            />
          </Field>
        </div>

        <div className="md:col-span-2">
          <Field label={t("fieldFirstName")} htmlFor="first-name" required>
            <input
              id="first-name"
              name="first_name"
              type="text"
              required
              placeholder={t("placeholderFirstName")}
              className={inputCls}
            />
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field label={t("fieldLastName")} htmlFor="last-name" required>
            <input
              id="last-name"
              name="last_name"
              type="text"
              required
              placeholder={t("placeholderLastName")}
              className={inputCls}
            />
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field label={t("fieldAge")} htmlFor="age" required>
            <NumberStepper id="age" name="age" initial={25} min={16} />
          </Field>
        </div>

        <div className="md:col-span-3">
          <Field
            label={t("fieldFounderStatus")}
            htmlFor="founder-status"
            required
          >
            <Select id="founder-status" name="founder_status" required>
              {FOUNDER_KEYS.map((k) => (
                <option key={k} value={k}>
                  {t(`founder.${k}`)}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <div className="md:col-span-3">
          <Field label={t("fieldRole")} htmlFor="role" required>
            <input
              id="role"
              name="role"
              type="text"
              required
              placeholder={t("placeholderRole")}
              className={inputCls}
            />
          </Field>
        </div>

        <div className="md:col-span-2">
          <Field label={t("fieldPhone")} htmlFor="phone" required>
            <PhoneInput id="phone" name="phone" />
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field label={t("fieldEmail")} htmlFor="email" required>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder={t("placeholderEmail")}
              className={inputCls}
            />
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field label={t("fieldSocial")} htmlFor="social">
            <input
              id="social"
              name="social"
              type="text"
              placeholder={t("placeholderSocial")}
              className={inputCls}
            />
          </Field>
        </div>

        <div className="md:col-span-3">
          <Field label={t("fieldFounded")} htmlFor="founded">
            <input
              id="founded"
              name="founded"
              type="text"
              placeholder={t("placeholderFounded")}
              className={inputCls}
            />
          </Field>
        </div>
        <div className="md:col-span-3">
          <Field
            label={t("fieldReferral")}
            htmlFor="referral"
            required
          >
            <Select id="referral" name="referral" required>
              {HEAR_KEYS.map((k) => (
                <option key={k} value={k}>
                  {t(`hear.${k}`)}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="md:col-span-6">
          <Field
            label={t("fieldRequest")}
            htmlFor="request"
            required
          >
            <textarea
              id="request"
              name="request"
              required
              rows={6}
              className={`${inputCls} resize-y`}
            />
          </Field>
        </div>
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="mt-8 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
        >
          {t(`error.${errorKey}`)}
        </div>
      )}

      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted sm:max-w-md">{t("disclaimer")}</p>
        <Button size="lg" type="submit" disabled={submitting}>
          {submitting ? t("submitting") : t("submit")}
        </Button>
      </div>
    </form>
  );
}

function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

const inputCls =
  "block w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/60 transition-colors duration-200 focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/30";

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted"
      >
        {label}
        {required && <span className="ml-1 text-accent">*</span>}
      </label>
      {children}
    </div>
  );
}

function Select({
  id,
  name,
  required,
  children,
}: {
  id: string;
  name: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  const t = useTranslations("Apply");
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        required={required}
        defaultValue=""
        className={`${inputCls} appearance-none pr-10`}
      >
        <option value="" disabled>
          {t("selectPlaceholder")}
        </option>
        {children}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
    </div>
  );
}

function NumberStepper({
  id,
  name,
  initial,
  min = 0,
  max = 9999,
}: {
  id: string;
  name: string;
  initial: number;
  min?: number;
  max?: number;
}) {
  const t = useTranslations("Apply");
  const [value, setValue] = useState(initial);
  const dec = () => setValue((v) => Math.max(min, v - 1));
  const inc = () => setValue((v) => Math.min(max, v + 1));

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={dec}
        aria-label={t("decrease")}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border bg-background text-lg text-muted transition-colors duration-200 hover:border-accent/40 hover:text-foreground"
      >
        −
      </button>
      <input
        id={id}
        name={name}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        onChange={(e) => {
          const next = Number(e.target.value);
          if (Number.isFinite(next)) {
            setValue(Math.min(max, Math.max(min, next)));
          }
        }}
        className={`${inputCls} text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
      />
      <button
        type="button"
        onClick={inc}
        aria-label={t("increase")}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border bg-background text-lg text-muted transition-colors duration-200 hover:border-accent/40 hover:text-foreground"
      >
        +
      </button>
    </div>
  );
}

function PhoneInput({ id, name }: { id: string; name: string }) {
  const t = useTranslations("Apply");
  const [country, setCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    searchRef.current?.focus();
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dial.includes(q) ||
        c.iso.toLowerCase().includes(q),
    );
  }, [search]);

  return (
    <div ref={wrapperRef} className="relative">
      <div className="flex items-stretch gap-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="listbox"
          aria-expanded={open}
          className="flex shrink-0 items-center gap-2 rounded-2xl border border-border bg-background px-4 text-sm text-foreground transition-colors duration-200 hover:border-accent/40"
        >
          <span aria-hidden className="text-base leading-none">
            {country.flag}
          </span>
          <span className="font-medium">+{country.dial}</span>
          <ChevronDownIcon
            className={`h-3.5 w-3.5 text-muted transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
        <input type="hidden" name={`${name}_dial`} value={country.dial} />
        <input type="hidden" name={`${name}_iso`} value={country.iso} />
        <input
          id={id}
          name={name}
          type="tel"
          required
          placeholder={t("placeholderPhone")}
          className={inputCls}
        />
      </div>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 top-full z-20 mt-2 w-[min(18rem,calc(100vw-3rem))] overflow-hidden rounded-2xl border border-border bg-background-elevated/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl"
        >
          <div className="border-b border-border p-2">
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("phoneSearch")}
              className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted/60 focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
          </div>
          <ul className="max-h-64 overflow-y-auto py-1">
            {filtered.length === 0 && (
              <li className="px-4 py-3 text-center text-xs text-muted">
                {t("phoneNoResults")}
              </li>
            )}
            {filtered.map((c) => {
              const active = c.iso === country.iso;
              return (
                <li key={c.iso}>
                  <button
                    type="button"
                    onClick={() => {
                      setCountry(c);
                      setSearch("");
                      setOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors duration-150 ${
                      active
                        ? "bg-accent/15 text-foreground"
                        : "text-muted hover:bg-background-elevated hover:text-foreground"
                    }`}
                  >
                    <span aria-hidden className="text-base leading-none">
                      {c.flag}
                    </span>
                    <span className="flex-1 truncate">{c.name}</span>
                    <span className="text-xs text-muted">+{c.dial}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

function FileUpload({ id, name }: { id: string; name: string }) {
  const t = useTranslations("Apply");
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="inline-flex h-12 items-center gap-2 rounded-2xl border border-accent/40 bg-accent/10 px-5 text-sm font-medium text-foreground transition-all duration-200 hover:border-accent hover:bg-accent/20"
      >
        <UploadIcon className="h-4 w-4" />
        {fileName ? t("fileChange") : t("fileAdd")}
      </button>
      <span className="truncate text-xs text-muted">
        {fileName ?? t("fileHint")}
      </span>
      <input
        ref={inputRef}
        id={id}
        name={name}
        type="file"
        accept=".pdf,.ppt,.pptx,.key"
        className="sr-only"
        onChange={(e) => {
          const f = e.target.files?.[0];
          setFileName(f ? f.name : null);
        }}
      />
    </div>
  );
}

function ChevronDownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function UploadIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  );
}

function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
