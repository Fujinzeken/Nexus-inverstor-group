"use client";

// Field structure mirrors the client's existing AloqaVentures application
// form (aloqaventures.uz/en/application). Form is UI-only for now —
// submit handler is intentionally inert. Wire to a real backend (server
// action or external service) when the client picks one.

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type SVGProps,
} from "react";
import { Button } from "@/components/ui/Button";
import { COUNTRIES, DEFAULT_COUNTRY, type Country } from "@/lib/countries";

const DIRECTIONS = [
  "AI / Machine Learning",
  "FinTech",
  "HealthTech",
  "EdTech",
  "E-commerce",
  "Logistics",
  "Mobility / Transport",
  "SaaS / Enterprise",
  "Consumer",
  "Marketplace",
  "Media / Entertainment",
  "Other",
];

const SALES_RANGES = [
  "Pre-revenue",
  "< $10k / month",
  "$10k – $50k / month",
  "$50k – $250k / month",
  "$250k+ / month",
];

const FOUNDER_OPTIONS = ["Founder", "Co-founder", "Not a founder"];

const HEAR_OPTIONS = [
  "Word of mouth",
  "Social media",
  "Press / article",
  "Event",
  "Search engine",
  "Other",
];

export function Apply() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    // Intentionally inert until backend is wired.
    e.preventDefault();
  };

  return (
    <section
      id="apply"
      className="relative overflow-hidden border-t border-border py-24 lg:py-32"
    >
      {/* Ambient backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,182,255,0.10),transparent_60%)] blur-3xl" />
        <div className="absolute left-0 bottom-0 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(138,107,255,0.10),transparent_60%)] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-accent" />
            <span className="eyebrow">Apply</span>
            <span className="h-px w-8 bg-accent" />
          </div>
          <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Pitch the <span className="text-gradient">Nexus Club</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Founders building category-defining companies — tell us what
            you&apos;re working on. Our team reviews every application and
            responds within two weeks.
          </p>
        </div>

        {/* Form card */}
        <div className="mt-16">
          <form
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-3xl border border-border bg-background-elevated/40 p-8 backdrop-blur-sm sm:p-12"
          >
            <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-6">
              {/* Row 1: Startup name + Attach a presentation */}
              <div className="sm:col-span-3">
                <Field label="Startup name" htmlFor="startup-name" required>
                  <input
                    id="startup-name"
                    name="startup_name"
                    type="text"
                    required
                    className={inputCls}
                  />
                </Field>
              </div>
              <div className="sm:col-span-3">
                <Field label="Attach a presentation" htmlFor="presentation">
                  <FileUpload id="presentation" name="presentation" />
                </Field>
              </div>

              {/* Row 2: Startup description (full width) */}
              <div className="sm:col-span-6">
                <Field
                  label="Startup description"
                  htmlFor="description"
                  required
                >
                  <textarea
                    id="description"
                    name="description"
                    required
                    rows={5}
                    className={`${inputCls} resize-y`}
                  />
                </Field>
              </div>

              {/* Row 3: Direction + Sales + Team size */}
              <div className="sm:col-span-2">
                <Field label="Direction" htmlFor="direction" required>
                  <Select id="direction" name="direction" required>
                    {DIRECTIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Startup sales" htmlFor="sales" required>
                  <Select id="sales" name="sales" required>
                    {SALES_RANGES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field
                  label="How many people in your team?"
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

              {/* Row 4: Product webpage (full width) */}
              <div className="sm:col-span-6">
                <Field label="Product webpage" htmlFor="webpage">
                  <input
                    id="webpage"
                    name="webpage"
                    type="url"
                    placeholder="https://"
                    className={inputCls}
                  />
                </Field>
              </div>

              {/* Row 5: First name + Last name + Age */}
              <div className="sm:col-span-2">
                <Field label="Your first name" htmlFor="first-name" required>
                  <input
                    id="first-name"
                    name="first_name"
                    type="text"
                    required
                    placeholder="John"
                    className={inputCls}
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Your last name" htmlFor="last-name" required>
                  <input
                    id="last-name"
                    name="last_name"
                    type="text"
                    required
                    placeholder="Smith"
                    className={inputCls}
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Your age" htmlFor="age" required>
                  <NumberStepper id="age" name="age" initial={25} min={16} />
                </Field>
              </div>

              {/* Row 6: Founder/co-founder + Role in team */}
              <div className="sm:col-span-3">
                <Field
                  label="Are you the founder/co-founder?"
                  htmlFor="founder-status"
                  required
                >
                  <Select id="founder-status" name="founder_status" required>
                    {FOUNDER_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>
              <div className="sm:col-span-3">
                <Field label="Role in team" htmlFor="role" required>
                  <input
                    id="role"
                    name="role"
                    type="text"
                    required
                    placeholder="CEO, CTO, Employee, etc."
                    className={inputCls}
                  />
                </Field>
              </div>

              {/* Row 7: Phone + Email + Social */}
              <div className="sm:col-span-2">
                <Field label="Your phone number" htmlFor="phone" required>
                  <PhoneInput id="phone" name="phone" />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Your email" htmlFor="email" required>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="john@doe.com"
                    className={inputCls}
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Social media" htmlFor="social">
                  <input
                    id="social"
                    name="social"
                    type="text"
                    placeholder="Telegram, WhatsApp, etc."
                    className={inputCls}
                  />
                </Field>
              </div>

              {/* Row 8: Founded date + How did you hear */}
              <div className="sm:col-span-3">
                <Field label="Founded date" htmlFor="founded">
                  <input
                    id="founded"
                    name="founded"
                    type="text"
                    placeholder="Jan 2020"
                    className={inputCls}
                  />
                </Field>
              </div>
              <div className="sm:col-span-3">
                <Field
                  label="How did you hear about us?"
                  htmlFor="referral"
                  required
                >
                  <Select id="referral" name="referral" required>
                    {HEAR_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>

              {/* Row 9: Resource request (full width) */}
              <div className="sm:col-span-6">
                <Field
                  label="Describe your resource request in more detail"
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

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted sm:max-w-md">
                We review every application. By submitting you agree to be
                contacted by the Nexus Club team.
              </p>
              <Button size="lg" type="submit">
                Submit application
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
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
          Choose…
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
  const [value, setValue] = useState(initial);
  const dec = () => setValue((v) => Math.max(min, v - 1));
  const inc = () => setValue((v) => Math.min(max, v + 1));

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={dec}
        aria-label="Decrease"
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
        aria-label="Increase"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border bg-background text-lg text-muted transition-colors duration-200 hover:border-accent/40 hover:text-foreground"
      >
        +
      </button>
    </div>
  );
}

function PhoneInput({ id, name }: { id: string; name: string }) {
  const [country, setCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // Click outside or Escape closes the dropdown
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
    // Focus the search input when the dropdown opens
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
        {/* Hidden field carries the dial code for form submission */}
        <input type="hidden" name={`${name}_dial`} value={country.dial} />
        <input type="hidden" name={`${name}_iso`} value={country.iso} />
        <input
          id={id}
          name={name}
          type="tel"
          required
          placeholder="00 000 00 00"
          className={inputCls}
        />
      </div>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 top-full z-20 mt-2 w-72 overflow-hidden rounded-2xl border border-border bg-background-elevated/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl"
        >
          <div className="border-b border-border p-2">
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search country or code…"
              className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted/60 focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
          </div>
          <ul className="max-h-64 overflow-y-auto py-1">
            {filtered.length === 0 && (
              <li className="px-4 py-3 text-center text-xs text-muted">
                No countries found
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
        {fileName ? "Change file" : "Add file"}
      </button>
      <span className="truncate text-xs text-muted">
        {fileName ?? "PDF, PPT, or Keynote up to 25 MB"}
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
