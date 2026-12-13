"use client";
// The answer controls of the onboarding chat: one per question. Each is self-contained and calls
// back with the answer; the conversation (Onboarding.tsx) owns the API calls and the order.
import Image from "next/image";
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { istTime, type ConsultOptions, type IntakeConfig, type Option } from "@/lib/api";
import s from "./Onboarding.module.css";

/* ---- Icons ---------------------------------------------------------------------------------- */
const I = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="m5 12.5 4.2 4.2L19 7" />,
  phone: <path d="M6.6 3.8h2.6l1.4 4-2 1.4a12 12 0 0 0 6.2 6.2l1.4-2 4 1.4v2.6a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.6 6a2 2 0 0 1 2-2.2Z" />,
  video: <><rect x="3" y="6.5" width="12.5" height="11" rx="2.6" /><path d="m15.5 10.6 5-3v8.8l-5-3" /></>,
  now: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  cal: <><rect x="3.5" y="5" width="17" height="15.5" rx="3" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
};
export function Icon({ name, className }: { name: keyof typeof I; className?: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className ?? s.icon}>{I[name]}</svg>;
}

export function Spinner() {
  return <span className={s.spinner} aria-hidden="true" />;
}

/** The round Ember send button that sits inside a field. */
function Send({ busy, disabled, label }: { busy?: boolean; disabled?: boolean; label: string }) {
  return (
    <button type="submit" className={s.send} disabled={disabled || busy} aria-label={label}>
      {busy ? <Spinner /> : <Icon name="arrow" />}
    </button>
  );
}

export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return <p id={id} className={s.error} role="alert">{children}</p>;
}

/* ---- Phone ---------------------------------------------------------------------------------- */
/** Accepts what people type (spaces, +91, a leading 0) and checks it's an Indian mobile number. */
export const phoneDigits = (raw: string) => {
  let d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return d;
};
export const isMobile = (raw: string) => /^[6-9]\d{9}$/.test(phoneDigits(raw));

export function PhoneField({ initial, busy, error, wait, onSubmit }: {
  initial: string; busy: boolean; error?: string; wait: number; onSubmit: (raw: string) => void;
}) {
  const [v, setV] = useState(initial);
  const [touched, setTouched] = useState(false);
  // Terms: ticked once already if they come back to change the number.
  const [terms, setTerms] = useState(!!initial);
  const errId = useId();
  const valid = isMobile(v);
  const shownError = error ?? (touched && v && !valid ? "Enter a 10-digit Indian mobile number." : undefined);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (valid && terms && !wait) onSubmit(v);
  };
  return (
    <form className={s.answer} onSubmit={submit} noValidate>
      <div className={s.field} data-invalid={shownError ? "" : undefined}>
        <span className={s.prefix} aria-hidden="true">+91</span>
        <input
          className={s.input}
          data-autofocus
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          aria-label="Mobile number"
          aria-invalid={!!shownError}
          aria-describedby={shownError ? errId : undefined}
          placeholder="98765 43210"
          value={v}
          maxLength={16}
          onChange={(e) => setV(e.target.value)}
          onBlur={() => setTouched(true)}
        />
        <Send busy={busy} disabled={!valid || !terms || wait > 0} label="Send code" />
      </div>
      {shownError && <FieldError id={errId}>{shownError}</FieldError>}
      {wait > 0 && !shownError && <p className={s.meta}>You can request a code in {wait}s.</p>}
      <label className={s.terms} data-on={terms ? "" : undefined}>
        <input type="checkbox" className={s.box} checked={terms} onChange={(e) => setTerms(e.target.checked)} />
        <span className={s.termsTick} aria-hidden="true"><Icon name="check" /></span>
        {/* The policies open in a new tab so the booking flow isn't lost. */}
        <span>I agree to the <a href="/terms" target="_blank" rel="noopener">Terms and Conditions</a> and <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a>.</span>
      </label>
    </form>
  );
}

/* ---- One-time code -------------------------------------------------------------------------- */
const mmss = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;

export function CodeField({ busy, error, dead, resendIn, expiresIn, onSubmit, onResend, onChangeNumber, resetKey }: {
  busy: boolean; error?: string; dead: boolean; resendIn: number; expiresIn: number;
  onSubmit: (code: string) => void; onResend: () => void; onChangeNumber: () => void; resetKey: number;
}) {
  const [v, setV] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  const errId = useId();
  // A wrong code clears the boxes (resetKey changes with every failed attempt).
  useEffect(() => { setV(""); ref.current?.focus({ preventScroll: true }); }, [resetKey]);
  const set = (raw: string) => {
    const d = raw.replace(/\D/g, "").slice(0, 6);
    setV(d);
    if (d.length === 6 && !busy && !dead) onSubmit(d);
  };
  return (
    <form className={s.answer} onSubmit={(e) => { e.preventDefault(); if (v.length === 6) onSubmit(v); }} noValidate>
      <label className={s.code} data-invalid={error ? "" : undefined} data-busy={busy ? "" : undefined}>
        <input
          ref={ref}
          className={s.codeInput}
          data-autofocus
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="\d{6}"
          maxLength={6}
          aria-label="6-digit code"
          aria-invalid={!!error}
          aria-describedby={error ? errId : undefined}
          value={v}
          disabled={dead}
          onChange={(e) => set(e.target.value)}
        />
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className={s.cell} data-filled={v[i] ? "" : undefined} data-caret={i === Math.min(v.length, 5) ? "" : undefined} aria-hidden="true">
            {v[i] ?? ""}
          </span>
        ))}
        {busy && <span className={s.codeBusy}><Spinner /></span>}
      </label>
      {error && <FieldError id={errId}>{error}</FieldError>}
      <div className={s.codeMeta}>
        <span className={s.meta}>{dead ? "Request a new code to continue." : expiresIn > 0 ? `Code expires in ${mmss(expiresIn)}` : "This code has expired."}</span>
        <span className={s.links}>
          <button type="button" className={s.link} onClick={onChangeNumber}>Change number</button>
          <button type="button" className={s.link} onClick={onResend} disabled={resendIn > 0 || busy}>
            {resendIn > 0 ? `Resend in ${resendIn}s` : "Send a new code"}
          </button>
        </span>
      </div>
    </form>
  );
}

/* ---- Concern category cards ----------------------------------------------------------------- */
// Photographs for the categories we know; any category the API adds later gets a quiet tint.
const ART: Record<string, { src: string; pos: string }> = {
  sexual_health: { src: "/photos/programs/embrace-back.webp", pos: "50% 30%" },
  fat_loss: { src: "/photos/programs/man-sweat.webp", pos: "50% 28%" },
};

export function CategoryCards({ options, onPick }: { options: Option[]; onPick: (o: Option) => void }) {
  return (
    <ul className={`${s.answer} ${s.cards}`} role="list">
      {options.map((o, i) => {
        const art = ART[o.key];
        return (
          <li key={o.key}>
            <button type="button" className={s.card} onClick={() => onPick(o)} {...(i === 0 ? { "data-autofocus": "" } : {})}>
              {art ? (
                <Image src={art.src} alt="" fill loading="eager" sizes="(min-width: 768px) 300px, 45vw" className={s.cardImg} style={{ objectPosition: art.pos }} />
              ) : (
                <span className={s.cardTint} aria-hidden="true" />
              )}
              <span className={s.cardLabel}>{o.label}</span>
              <span className={s.cardGo} aria-hidden="true"><Icon name="arrow" /></span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/* ---- Name (fat loss only) ------------------------------------------------------------------- */
export function NameField({ max, busy, onSubmit }: { max: number; busy: boolean; onSubmit: (name: string | null) => void }) {
  const [v, setV] = useState("");
  return (
    <form className={s.answer} onSubmit={(e) => { e.preventDefault(); onSubmit(v.trim() || null); }} noValidate>
      <div className={s.field}>
        <input
          className={s.input}
          data-autofocus
          type="text"
          autoComplete="given-name"
          aria-label="Your name"
          placeholder="Your first name"
          maxLength={max}
          value={v}
          onChange={(e) => setV(e.target.value)}
        />
        <Send busy={busy} disabled={!v.trim()} label="Continue" />
      </div>
      <div className={s.pills}>
        <button type="button" className={s.pill} onClick={() => onSubmit(null)}>Skip</button>
      </div>
    </form>
  );
}

/* ---- Consents ------------------------------------------------------------------------------- */
export function Consents({ items, busy, error, onSubmit }: {
  items: IntakeConfig["consents"]; busy: boolean; error?: { message: string; field?: string }; onSubmit: () => void;
}) {
  const [on, setOn] = useState<Record<string, boolean>>({});
  const all = items.every((c) => !c.required || on[c.key]);
  return (
    <form className={s.answer} onSubmit={(e) => { e.preventDefault(); if (all) onSubmit(); }} noValidate>
      <ul className={s.consents} role="list">
        {items.map((c, i) => (
          <li key={c.key}>
            <label className={s.consent} data-on={on[c.key] ? "" : undefined}>
              <input
                type="checkbox"
                className={s.box}
                checked={!!on[c.key]}
                required={c.required}
                onChange={(e) => setOn((p) => ({ ...p, [c.key]: e.target.checked }))}
                {...(i === 0 ? { "data-autofocus": "" } : {})}
              />
              <span className={s.tick} aria-hidden="true"><Icon name="check" /></span>
              <span className={s.consentText}>{c.label}</span>
            </label>
            {error?.field === c.key && <FieldError>{error.message}</FieldError>}
          </li>
        ))}
      </ul>
      {error && !items.some((c) => c.key === error.field) && <FieldError>{error.message}</FieldError>}
      <button type="submit" className={s.primary} disabled={!all || busy}>
        <span>{busy ? "Saving…" : "I agree, continue"}</span>
        {busy ? <Spinner /> : <Icon name="arrow" />}
      </button>
    </form>
  );
}

/* ---- Payment -------------------------------------------------------------------------------- */
export function PayCard({ price, busy, error, onPay }: { price: string | null; busy: boolean; error?: string; onPay: () => void }) {
  return (
    <div className={s.answer}>
      <div className={s.bill}>
        <div className={s.billRow}>
          <span>
            <span className={s.billTitle}>Private consultation</span>
            <span className={s.billSub}>15-minute call · phone or video</span>
          </span>
          <span className={s.billPrice}>{price ?? "…"}</span>
        </div>
        <ul className={s.billList} role="list">
          <li><Icon name="check" className={s.miniIcon} />A MaxMen expert listens and suggests a plan</li>
          <li><Icon name="check" className={s.miniIcon} />Book right after paying: now or later</li>
          <li><Icon name="check" className={s.miniIcon} />Secure payment by Razorpay</li>
        </ul>
      </div>
      {error && <FieldError>{error}</FieldError>}
      <button type="button" className={s.primary} data-autofocus onClick={onPay} disabled={busy}>
        <span>{busy ? "Opening payment…" : price ? `Pay ${price}` : "Pay consultation fee"}</span>
        {busy ? <Spinner /> : <Icon name="arrow" />}
      </button>
    </div>
  );
}

/* ---- Booking: call now / pick a time -------------------------------------------------------- */
export function KindChoice({ options, onPick }: { options: ConsultOptions; onPick: (k: "instant" | "scheduled") => void }) {
  return (
    <div className={s.answer}>
      <div className={s.choices}>
        <button type="button" className={s.choice} onClick={() => onPick("instant")} disabled={!options.instant_available} data-autofocus>
          <span className={s.choiceIcon}><Icon name="now" /></span>
          <span className={s.choiceCopy}>
            <span className={s.choiceTitle}>Call me now</span>
            <span className={s.choiceText}>
              {options.instant_available
                ? `A MaxMen expert will call you within ${options.instant_sla_minutes} minutes.`
                : options.instant_unavailable_reason ?? "Not available right now."}
            </span>
          </span>
        </button>
        <button type="button" className={s.choice} onClick={() => onPick("scheduled")} {...(!options.instant_available ? { "data-autofocus": "" } : {})}>
          <span className={s.choiceIcon}><Icon name="cal" /></span>
          <span className={s.choiceCopy}>
            <span className={s.choiceTitle}>Pick a time</span>
            <span className={s.choiceText}>A 15-minute call at a time that suits you.</span>
          </span>
        </button>
      </div>
    </div>
  );
}

const hourIST = (iso: string) => Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", hourCycle: "h23" }).format(new Date(iso)));
const PARTS: { label: string; test: (h: number) => boolean }[] = [
  { label: "Morning", test: (h) => h < 12 },
  { label: "Afternoon", test: (h) => h >= 12 && h < 17 },
  { label: "Evening", test: (h) => h >= 17 && h < 21 },
  { label: "Night", test: (h) => h >= 21 },
];

export function TimePicker({ options, onPick }: { options: ConsultOptions; onPick: (iso: string) => void }) {
  const days = options.days.filter((d) => d.times.length);
  const [day, setDay] = useState(0);
  const d = days[Math.min(day, days.length - 1)];
  const groups = useMemo(
    () => (d ? PARTS.map((p) => ({ label: p.label, times: d.times.filter((t) => p.test(hourIST(t))) })).filter((g) => g.times.length) : []),
    [d],
  );
  if (!d) return <p className={`${s.answer} ${s.meta}`}>No times are open right now. Please try again in a little while.</p>;
  return (
    <div className={s.answer}>
      <div className={s.days} role="tablist" aria-label="Day">
        {days.map((x, i) => (
          <button key={x.date} type="button" role="tab" aria-selected={i === day} className={s.day} onClick={() => setDay(i)} {...(i === 0 ? { "data-autofocus": "" } : {})}>
            {x.label}
          </button>
        ))}
      </div>
      <div className={s.times} role="tabpanel" aria-label={d.label}>
        {groups.map((g) => (
          <div key={g.label} className={s.timeGroup}>
            <p className={s.timeLabel}>{g.label}</p>
            <div className={s.chips}>
              {g.times.map((t) => (
                <button key={t} type="button" className={s.chip} onClick={() => onPick(t)}>{istTime(t)}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className={s.meta}>Times are in IST.</p>
    </div>
  );
}

/* ---- Booking: phone or video ---------------------------------------------------------------- */
export function ModeChoice({ modes, preferred, busy, error, onPick }: {
  modes: Option[]; preferred?: string; busy: string | null; error?: string; onPick: (o: Option) => void;
}) {
  return (
    <div className={s.answer}>
      <div className={s.pills}>
        {modes.map((m) => (
          <button
            key={m.key}
            type="button"
            className={s.pill}
            onClick={() => onPick(m)}
            disabled={!!busy}
            data-busy={busy === m.key ? "" : undefined}
            {...(m.key === preferred ? { "data-autofocus": "" } : {})}
          >
            {busy === m.key ? <Spinner /> : <Icon name={m.key === "video" ? "video" : "phone"} className={s.pillIcon} />}
            {m.label}
          </button>
        ))}
      </div>
      {error && <FieldError>{error}</FieldError>}
    </div>
  );
}
