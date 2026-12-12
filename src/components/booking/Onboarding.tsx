"use client";
// The onboarding conversation that opens from every booking CTA (backend/FRONTEND_API.md §2–8):
//   mobile → WhatsApp code → concern category → name (fat loss only, optional) → three consents
//   → pay the consultation fee (Razorpay) → call now / pick a time → phone / video → booked.
// It reads like a chat: each answered question stays on screen with the answer as a bubble, and
// the next question arrives underneath. The API decides where a returning visitor resumes
// (`next_action`), so nothing about the customer's state is tracked here beyond this session.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  api, ApiError, asksName, clearTokens, getTokens, istDay, istTime, prettyPhone, rupees, setTokens,
  type CheckoutOrder, type Consultation, type ConsultOptions, type IntakeConfig, type Me, type Option,
} from "@/lib/api";
import { loadRazorpay, type RazorpayResponse } from "@/lib/razorpay";
import {
  CategoryCards, CodeField, Consents, Icon, KindChoice, ModeChoice, NameField, PayCard, PhoneField,
  Spinner, TimePicker, phoneDigits,
} from "./steps";
import { useBooking } from "./BookingProvider";
import s from "./Onboarding.module.css";

type Step =
  | "loading" | "phone" | "code" | "category" | "name" | "consents" | "pay" | "confirming"
  | "kind" | "time" | "mode" | "booked" | "holding";

/** One answered exchange in the conversation. */
type Turn = { step: Step; eyebrow?: string; note?: string; q: string; hint?: string; a: string };

const greeting = () => {
  const h = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", hourCycle: "h23" }).format(new Date()));
  return h < 5 ? "Good evening" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
};

const sendErrorCopy = (e: ApiError) => {
  if (e.code === "rate_limited" && e.retryAfter) {
    return e.retryAfter > 60
      ? `Too many attempts. Please try again in ${Math.ceil(e.retryAfter / 60)} minutes.`
      : `Please wait ${e.retryAfter}s before requesting another code.`;
  }
  if (e.code === "otp_send_failed") return "We couldn't send the code on WhatsApp. Check that this number uses WhatsApp, then try again in a minute.";
  return e.message;
};

const utm = () => {
  const out: Record<string, string> = {};
  new URLSearchParams(location.search).forEach((v, k) => { if (/^utm_(source|medium|campaign|term|content)$/.test(k) && v) out[k] = v.slice(0, 120); });
  return out;
};

export function Onboarding({ open, onClose, setModal, onProgress }: {
  open: boolean;
  onClose: () => void;
  /** Razorpay draws its own window, which can't sit above a modal dialog: step out of modal mode while it's open. */
  setModal: (modal: boolean) => void;
  onProgress: (label: string, fraction: number) => void;
}) {
  const [step, setStep] = useState<Step>("loading");
  const [log, setLog] = useState<Turn[]>([]);
  const [note, setNote] = useState<{ eyebrow?: string; note?: string }>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [err, setErr] = useState<{ message: string; field?: string; code?: string } | null>(null);

  const [phone, setPhone] = useState("");          // as typed
  const [wait, setWait] = useState(0);              // 429 countdown on the phone step
  const [resendIn, setResendIn] = useState(0);
  const [expiresIn, setExpiresIn] = useState(0);
  const [codeDead, setCodeDead] = useState(false);
  const [codeReset, setCodeReset] = useState(0);

  const [config, setConfig] = useState<IntakeConfig | null>(null);
  const [category, setCategory] = useState<Option | null>(null);
  const [name, setName] = useState<string | null>(null);
  const [me, setMe] = useState<Me | null>(null);
  const [options, setOptions] = useState<ConsultOptions | null>(null);
  const [kind, setKind] = useState<"instant" | "scheduled">("instant");
  const [slot, setSlot] = useState<string | null>(null);
  const [booking, setBooking] = useState<Consultation | null>(null);
  const [fresh, setFresh] = useState(false);     // booked in this visit: the WhatsApp confirmation is on its way

  const body = useRef<HTMLDivElement>(null);
  const live = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  /* ---- Moving through the conversation ---------------------------------------------------- */
  const askName = !!category && asksName(config, category.key);

  /** Record the current question with its answer, then ask the next one. */
  const answer = useCallback((a: string, next: Step, nextNote: { eyebrow?: string; note?: string } = {}) => {
    setLog((l) => [...l, { step, ...note, ...QUESTION(step), a }]);
    setNote(nextNote);
    setErr(null);
    setStep(next);
  }, [step, note]);

  /** Go back to an earlier question (change number, change category). */
  const rewind = (i: number) => {
    const t = log[i];
    setLog(log.slice(0, i));
    setNote({ eyebrow: t.eyebrow, note: t.note });
    setErr(null);
    setStep(t.step);
  };

  /** Where the API says this customer is (after sign-in, and when a signed-in visitor opens the flow). */
  const route = useCallback((m: Me, from: "verify" | "resume") => {
    setMe(m);
    const welcome = from === "resume" ? "Welcome back. Let's pick up where you left off." : undefined;
    const go = (next: Step, n?: string) => {
      if (from === "verify") answer("Verified", next, { note: n });
      else { setNote({ eyebrow: greeting(), note: n ?? welcome }); setStep(next); }
    };
    switch (m.next_action) {
      case "submit_intake": go("category", from === "verify" ? "You're verified. A few quick questions and you're ready to book." : undefined); break;
      case "pay_consultation": go("pay", from === "verify" ? "Welcome back. Your details are saved." : undefined); break;
      case "book_consultation":
        go("kind", m.consultation?.status === "NO_ANSWER"
          ? "We tried to call you but couldn't get through. Choose a new time and we'll call again."
          : from === "verify" ? "Welcome back. Your consultation is paid for." : undefined);
        break;
      case "await_consultation": setBooking(m.consultation); setFresh(false); go("booked", from === "resume" ? "Welcome back. Here is your booking." : undefined); break;
      default: go("holding", from === "resume" ? "Welcome back." : undefined);
    }
  }, [answer]);

  /* ---- Opening ---------------------------------------------------------------------------- */
  useEffect(() => {
    if (!open) return;
    // Public and cheap: fetch the intake options while the visitor types their number.
    if (!config) api<IntakeConfig>("GET", "/intake/config", undefined, false).then(setConfig).catch(() => {});
    if (started.current && step !== "booked" && step !== "holding") return;
    started.current = true;
    setLog([]);
    setErr(null);
    if (!getTokens()) {
      setNote({ eyebrow: greeting(), note: "Let's set up your private consultation. It takes about two minutes." });
      setStep("phone");
      return;
    }
    setStep("loading");
    api<Me>("GET", "/me")
      .then((m) => route(m, "resume"))
      .catch(() => {
        setNote({ eyebrow: greeting(), note: "Let's set up your private consultation. It takes about two minutes." });
        setStep("phone");
      });
  }, [open]);

  /* ---- Timers ----------------------------------------------------------------------------- */
  useEffect(() => {
    if (!wait && !resendIn && !expiresIn) return;
    const t = setInterval(() => {
      setWait((n) => Math.max(0, n - 1));
      setResendIn((n) => Math.max(0, n - 1));
      setExpiresIn((n) => Math.max(0, n - 1));
    }, 1000);
    return () => clearInterval(t);
  }, [wait > 0, resendIn > 0, expiresIn > 0]);

  /* ---- Steps ------------------------------------------------------------------------------ */
  const sendCode = async (raw: string, resend = false) => {
    setBusy(resend ? "resend" : "phone");
    setErr(null);
    try {
      const r = await api<{ expires_in: number; resend_after: number }>("POST", "/auth/otp/send", { phone: raw }, false);
      setPhone(raw);
      setResendIn(r.resend_after);
      setExpiresIn(r.expires_in);
      setCodeDead(false);
      setCodeReset((n) => n + 1);
      if (!resend) answer(prettyPhone("+91" + phoneDigits(raw)), "code");
    } catch (e) {
      const ae = e as ApiError;
      if (ae.code === "rate_limited" && ae.retryAfter) (resend ? setResendIn : setWait)(ae.retryAfter);
      setErr({ message: sendErrorCopy(ae), field: ae.field, code: ae.code });
    } finally {
      setBusy(null);
    }
  };

  const verify = async (code: string) => {
    setBusy("code");
    setErr(null);
    try {
      const r = await api<{ access_token: string; refresh_token: string; is_new_user: boolean; user: Me }>(
        "POST", "/auth/otp/verify", { phone, code, ...utm() }, false,
      );
      setTokens(r);
      setExpiresIn(0);
      setResendIn(0);
      route(r.user, "verify");
    } catch (e) {
      const ae = e as ApiError;
      if (ae.code === "otp_locked" || ae.code === "otp_expired") { setCodeDead(true); setResendIn(0); }
      setCodeReset((n) => n + 1);
      setErr({ message: ae.code === "otp_locked" ? "Too many attempts. Request a new code." : ae.message, code: ae.code });
    } finally {
      setBusy(null);
    }
  };

  const pickCategory = (o: Option) => {
    setCategory(o);
    const nameFirst = asksName(config, o.key);
    answer(o.label, nameFirst ? "name" : "consents", {
      note: nameFirst ? "Good choice. A plan that fits your routine starts with a short call." : "Thank you. Everything you share stays private.",
    });
  };

  // Opened from a program page (or a program's button): that program is already chosen, so the
  // category question answers itself the first time it comes up. "Change" still lets him pick.
  const { program } = useBooking();
  const preset = program === "sexual-health" ? "sexual_health" : program === "weight-loss" ? "fat_loss" : null;
  useEffect(() => {
    if (step !== "category" || !config || category || !preset) return;
    const o = config.concern_categories.find((c) => c.key === preset);
    if (o) pickCategory(o);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, config, preset]);

  const giveName = (n: string | null) => {
    setName(n);
    answer(n ?? "Skip", "consents", { note: n ? `Nice to meet you, ${n}.` : "No problem." });
  };

  const submitIntake = async () => {
    if (!config || !category) return;
    setBusy("intake");
    setErr(null);
    try {
      const m = await api<Me>("POST", "/intake", {
        concern_category: category.key,
        ...(askName && name ? { name } : {}),
        // Every consent the form showed (and the visitor ticked), keyed as the config names them.
        ...Object.fromEntries(config.consents.map((c) => [c.key, true])),
        policy_version: config.consent_policy_version,
      });
      setMe(m);
      answer("I agree", m.next_action === "pay_consultation" ? "pay" : "holding", { note: "Thank you. One last thing before you book." });
    } catch (e) {
      const ae = e as ApiError;
      if (ae.field === "policy_version") {
        // The consent text changed while the form was open: show the new text.
        api<IntakeConfig>("GET", "/intake/config", undefined, false).then(setConfig).catch(() => {});
        setErr({ message: "Our consent text was just updated. Please read it again and confirm." });
      } else setErr({ message: ae.message, field: ae.field, code: ae.code });
    } finally {
      setBusy(null);
    }
  };

  // Price and bookable times. The list moves with the clock, so it is fetched when needed.
  const loadOptions = useCallback(async () => {
    try { setOptions(await api<ConsultOptions>("GET", "/consultations/options")); }
    catch (e) { setErr({ message: (e as ApiError).message }); }
  }, []);
  useEffect(() => {
    if (step === "pay" || step === "kind" || (step === "time" && !options)) loadOptions();
  }, [step]);

  const pollMe = async () => {
    for (let i = 0; i < 20; i++) {
      try {
        const m = await api<Me>("GET", "/me");
        if (m.next_action !== "pay_consultation") return paid(m.next_action);
      } catch { /* keep trying */ }
      await new Promise((r) => setTimeout(r, 3000));
    }
    setStep("pay");
    setErr({ message: "We're confirming your payment. You'll get a WhatsApp as soon as it's done." });
  };
  const paid = (next: string) => {
    setStep("pay");
    if (next === "book_consultation") answer(`Paid ${options ? rupees(options.price_paise) : ""}`.trim(), "kind", { note: "Payment received. Thank you." });
    else answer("Paid", "holding");
  };

  const pay = async () => {
    setBusy("pay");
    setErr(null);
    let order: CheckoutOrder;
    try {
      order = await api<CheckoutOrder>("POST", "/payments/consultation");
    } catch (e) {
      const ae = e as ApiError;
      setBusy(null);
      if (ae.code === "consultation_already_paid") return paid("book_consultation");
      if (ae.code === "intake_required") { setNote({ note: "We need a couple of answers first." }); setStep("category"); return; }
      setErr({ message: ae.code === "payment_provider_error" ? "Couldn't start the payment. Please try again." : ae.message });
      return;
    }
    let Razorpay;
    try { Razorpay = await loadRazorpay(); } catch {
      setBusy(null);
      setErr({ message: "Couldn't load the payment window. Check your connection and try again." });
      return;
    }
    setModal(false);
    const rzp = new Razorpay({
      key: order.key_id,
      order_id: order.order_id,
      amount: order.amount_paise,
      currency: order.currency,
      name: order.name,
      description: order.description,
      prefill: order.prefill,
      theme: { color: "#0E2A2D" },
      handler: async (response: RazorpayResponse) => {
        setModal(true);
        setBusy(null);
        setStep("confirming");
        try {
          const v = await api<{ status: string; next_action: string }>("POST", "/payments/verify", response);
          if (v.status === "PAID") return paid(v.next_action);
        } catch { /* fall through to polling: the webhook is the source of truth */ }
        pollMe();
      },
      modal: { ondismiss: () => { setModal(true); setBusy(null); } },
    });
    rzp.on("payment.failed", () => setErr({ message: "The payment didn't go through. You can try again." }));
    rzp.open();
  };

  const pickKind = (k: "instant" | "scheduled") => {
    setKind(k);
    answer(k === "instant" ? "Call me now" : "Pick a time", k === "instant" ? "mode" : "time", {
      note: k === "instant" ? "We'll call you shortly." : undefined,
    });
  };
  const pickTime = (iso: string) => {
    setSlot(iso);
    answer(`${istDay(iso)} · ${istTime(iso)}`, "mode", { note: "That works." });
  };
  const book = async (m: Option) => {
    setBusy(m.key);
    setErr(null);
    try {
      const c = await api<Consultation>("POST", "/consultations",
        kind === "instant" ? { kind, mode: m.key } : { kind, mode: m.key, preferred_at: slot });
      setBooking(c);
      setFresh(true);
      answer(m.label, "booked");
    } catch (e) {
      const ae = e as ApiError;
      if (ae.code === "consultation_active") {
        try { const c = await api<Consultation | null>("GET", "/consultations/current"); if (c) { setBooking(c); answer(m.label, "booked"); return; } } catch { /* show the error */ }
      }
      if (ae.code === "payment_required") { setStep("pay"); setNote({ note: ae.message }); return; }
      if (ae.code === "instant_unavailable" || ae.field === "preferred_at") {
        // Times move with the clock: refresh them and go back to choosing.
        await loadOptions();
        setStep(ae.code === "instant_unavailable" ? "kind" : "time");
        setLog((l) => l.slice(0, -1));
        setNote({ note: ae.message });
        return;
      }
      setErr({ message: ae.message });
    } finally {
      setBusy(null);
    }
  };

  /* ---- Progress, scrolling, focus --------------------------------------------------------- */
  const order: Step[] = ["phone", "code", "category", ...(askName ? (["name"] as Step[]) : []), "consents", "pay", "kind"];
  const at = (x: Step): number =>
    x === "confirming" ? order.indexOf("pay") : x === "time" || x === "mode" ? order.indexOf("kind") : order.indexOf(x);
  useEffect(() => {
    if (step === "booked") onProgress("Booked", 1);
    else if (step === "loading" || step === "holding") onProgress("", 0);
    else onProgress(`Step ${at(step) + 1} of ${order.length} · About 2 minutes`, (at(step) + 0.5) / order.length);
  }, [step, order.length]);

  useLayoutEffect(() => {
    const b = body.current;
    if (!b || !open) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Bring the new question into view: the transcript scrolls up like a chat.
    const last = b.querySelector<HTMLElement>("[data-current]");
    if (last) {
      const top = last.offsetTop - 24;
      if (top > b.scrollTop) b.scrollTo({ top, behavior: reduce || log.length === 0 ? "auto" : "smooth" });
    }
    const t = setTimeout(() => b.querySelector<HTMLElement>("[data-current] [data-autofocus]:not(:disabled)")?.focus({ preventScroll: true }), reduce ? 0 : 420);
    return () => clearTimeout(t);
  }, [step, open, log.length]);

  /* ---- Render ----------------------------------------------------------------------------- */
  const q = QUESTION(step, { phone, me, booking, options });
  const turns = log.map((t, i) => {
    const editable =
      ((t.step === "category" || t.step === "name") && (step === "name" || step === "consents") && busy !== "intake");
    return (
      <section key={i} className={s.turn} aria-label={t.q}>
        {t.eyebrow && <p className={s.eyebrow}>{t.eyebrow}</p>}
        {t.note && <p className={s.note}>{t.note}</p>}
        <h3 className={`heading ${s.q} ${s.qPast}`}>{t.q}</h3>
        <p className={s.bubbleRow}>
          {editable && (
            <button type="button" className={s.edit} onClick={() => rewind(i)}>
              Change
            </button>
          )}
          <span className={s.bubble}><Icon name="check" className={s.bubbleIcon} />{t.a}</span>
        </p>
      </section>
    );
  });

  return (
    <div ref={body} className={s.body} data-lenis-prevent>
      <div ref={live} className={s.log} role="log" aria-live="polite" aria-relevant="additions">
        {turns}
        {step === "loading" ? (
          <div className={s.loading} data-current><Spinner /><span className="sr-only">Loading</span></div>
        ) : (
          <section key={`${step}-${log.length}`} className={`${s.turn} ${s.current}`} data-current aria-label={q.q}>
            {note.eyebrow && <p className={s.eyebrow}>{note.eyebrow}</p>}
            {note.note && <p className={s.note}>{note.note}</p>}
            <h3 className={`heading ${s.q}`}>{q.q}</h3>
            {q.hint && <p className={s.hint}>{q.hint}</p>}
            {step === "phone" && (
              <PhoneField initial={phone} busy={busy === "phone"} error={err?.message} wait={wait} onSubmit={(raw) => sendCode(raw)} />
            )}
            {step === "code" && (
              <CodeField
                busy={busy === "code" || busy === "resend"}
                error={err?.message}
                dead={codeDead}
                resendIn={resendIn}
                expiresIn={expiresIn}
                resetKey={codeReset}
                onSubmit={verify}
                onResend={() => sendCode(phone, true)}
                onChangeNumber={() => rewind(log.length - 1)}
              />
            )}
            {step === "category" && (config
              ? <CategoryCards options={config.concern_categories} onPick={pickCategory} />
              : <Retry onRetry={() => api<IntakeConfig>("GET", "/intake/config", undefined, false).then(setConfig).catch(() => setErr({ message: "Something went wrong. Please try again." }))} error={err?.message} />)}
            {step === "name" && <NameField max={config?.name_max_chars ?? 120} busy={false} onSubmit={giveName} />}
            {step === "consents" && config && (
              <Consents items={config.consents} busy={busy === "intake"} error={err ?? undefined} onSubmit={submitIntake} />
            )}
            {step === "pay" && <PayCard price={options ? rupees(options.price_paise) : null} busy={busy === "pay"} error={err?.message} onPay={pay} />}
            {step === "confirming" && <div className={`${s.answer} ${s.confirming}`}><Spinner /> Confirming your payment…</div>}
            {step === "kind" && (options ? <KindChoice options={options} onPick={pickKind} /> : <Retry onRetry={loadOptions} error={err?.message} />)}
            {step === "time" && (options ? <TimePicker options={options} onPick={pickTime} /> : <Retry onRetry={loadOptions} error={err?.message} />)}
            {step === "mode" && (
              <ModeChoice
                modes={config?.consult_modes ?? [{ key: "phone", label: "Phone call" }, { key: "video", label: "Video call" }]}
                preferred={options?.default_mode}
                busy={busy}
                error={err?.message}
                onPick={book}
              />
            )}
            {step === "booked" && booking && <Booked c={booking} fresh={fresh} phone={me?.phone ?? ""} sla={options?.instant_sla_minutes ?? 30} onDone={onClose} />}
            {step === "holding" && (
              <div className={s.answer}>
                <button type="button" className={s.primary} onClick={onClose} data-autofocus><span>Close</span><Icon name="arrow" /></button>
                <SignOut onDone={() => { started.current = false; clearTokens(); setStep("loading"); onClose(); }} />
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}

/* ---- Copy for each question --------------------------------------------------------------- */
function QUESTION(step: Step, ctx: { phone?: string; me?: Me | null; booking?: Consultation | null; options?: ConsultOptions | null } = {}): { q: string; hint?: string } {
  switch (step) {
    case "phone": return { q: "What's your mobile number?", hint: "We'll send a code on WhatsApp." };
    case "code": return { q: "Enter the 6-digit code", hint: ctx.phone ? `We sent it to WhatsApp on ${prettyPhone("+91" + phoneDigits(ctx.phone))}.` : "We sent it to you on WhatsApp." };
    case "category": return { q: "What can we help with?", hint: "Your answers are handled privately." };
    case "name": return { q: "What should we call you?", hint: "Optional." };
    case "consents": return { q: "Before we continue", hint: "Please read and confirm each one." };
    case "pay": return { q: "Your consultation", hint: "Pay once to book your call with a MaxMen expert." };
    case "confirming": return { q: "Your consultation" };
    case "kind": return { q: "When should we call?" };
    case "time": return { q: "Pick a time" };
    case "mode": return { q: "Phone or video?", hint: "Whichever feels easier. Video is on Google Meet." };
    case "booked": return { q: "You're all set." };
    case "holding": return { q: "Thank you.", hint: "Our team will contact you on WhatsApp shortly." };
    default: return { q: "" };
  }
}

function Booked({ c, fresh, phone, sla, onDone }: { c: Consultation; fresh: boolean; phone: string; sla: number; onDone: () => void }) {
  const when = `${istDay(c.due_at)} at ${istTime(c.due_at)}`;
  const text =
    c.kind === "instant"
      ? c.mode === "video"
        ? `We'll start your Google Meet call within ${sla} minutes. The link comes on WhatsApp.`
        : `We'll call you on ${prettyPhone(phone)} within ${sla} minutes.`
      : c.mode === "video"
        ? `Your video call is on ${when}.`
        : `We'll call you on ${prettyPhone(phone)} on ${when}.`;
  return (
    <div className={s.answer}>
      <div className={s.booked}>
        <span className={s.bookedIcon}><Icon name={c.mode === "video" ? "video" : "phone"} /></span>
        <div>
          <p className={s.bookedText}>{text}</p>
          {c.mode === "video" && c.kind === "scheduled" && !c.meet_link && <p className={s.meta}>Your Google Meet link will be sent on WhatsApp.</p>}
          {fresh && <p className={s.meta}>A confirmation is on its way to WhatsApp.</p>}
        </div>
      </div>
      <div className={s.actions}>
        {c.mode === "video" && c.meet_link && (
          <a className={s.primary} href={c.meet_link} target="_blank" rel="noopener noreferrer"><span>Join with Google Meet</span><Icon name="arrow" /></a>
        )}
        <button type="button" className={c.mode === "video" && c.meet_link ? s.pill : s.primary} onClick={onDone} data-autofocus>
          <span>Done</span>{!(c.mode === "video" && c.meet_link) && <Icon name="arrow" />}
        </button>
      </div>
    </div>
  );
}

function Retry({ onRetry, error }: { onRetry: () => void; error?: string }) {
  return (
    <div className={s.answer}>
      {error ? <p className={s.error} role="alert">{error}</p> : <div className={s.loadingInline}><Spinner /></div>}
      {error && <button type="button" className={s.pill} onClick={onRetry}>Try again</button>}
    </div>
  );
}

function SignOut({ onDone }: { onDone: () => void }) {
  const [busy, setBusy] = useState(false);
  return (
    <button type="button" className={s.link} disabled={busy} onClick={async () => {
      setBusy(true);
      try { await api("POST", "/auth/logout"); } catch { /* sign out locally regardless */ }
      onDone();
    }}>
      Not you? Sign out
    </button>
  );
}
