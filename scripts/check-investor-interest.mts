#!/usr/bin/env node --experimental-strip-types
/**
 * check-investor-interest.mts — assert-based self-check for the enquiry route's
 * fallbacks. Run: node --experimental-strip-types scripts/check-investor-interest.mts
 *
 * No framework and no network: fetch is stubbed, so nothing reaches Supabase,
 * FormSubmit or Resend. With each email provider it proves that:
 *   - a lead is still emailed when the database insert fails, throws or times
 *     out, with the right alert in the subject;
 *   - the insert and the email each run under a timeout of 1 to 15 s;
 *   - the visitor sees an error only when the database and the email both fail;
 *   - only the columns the privacy page accounts for are stored.
 */
import { register } from "node:module";
import { NextRequest } from "next/server.js";

// next has no "exports" map, so plain Node can't resolve the route's
// `import … from "next/server"`; point it at the file, then load the route.
register(
  "data:text/javascript," +
    encodeURIComponent(
      'export async function resolve(s, c, n) { return n(s === "next/server" ? "next/server.js" : s, c); }',
    ),
);
const { POST } = await import("../src/app/api/investor-interest/route.ts");

/** The privacy page's field table (COLLECTED_FIELDS in legal.ts) plus the fixed source label. */
const STORED = "accredited,amount_usd,email,full_name,investor_type,phone,source";

type Mode = "ok" | "error" | "throw" | "timeout";
let insert: Mode = "ok";
let email: Mode = "ok";
let insertSignal: AbortSignal | null | undefined;
let insertColumns = "";
let emailSignals: (AbortSignal | null | undefined)[] = [];
let subjects: string[] = []; // subjects of the notification emails that reached the provider

// Spy on AbortSignal.timeout to record every timeout the route sets. The
// insert's is always created first (the email waits for the insert). In
// "timeout" mode the matching one comes back already fired, instead of
// waiting 10 s for a real timer.
const realTimeout = AbortSignal.timeout.bind(AbortSignal);
let timeouts: { ms: number; signal: AbortSignal }[] = [];
AbortSignal.timeout = (ms: number) => {
  const signal =
    (timeouts.length === 0 ? insert : email) === "timeout"
      ? AbortSignal.abort(new DOMException("The operation was aborted due to timeout", "TimeoutError"))
      : realTimeout(ms);
  timeouts.push({ ms, signal });
  return signal;
};
// Long enough to finish, short enough that insert + email stay inside the
// route's maxDuration of 30 s.
const timed = (s: AbortSignal | null | undefined) =>
  timeouts.some((t) => t.signal === s && t.ms >= 1_000 && t.ms <= 15_000);

/** What fetch does once the request is under way, for the throwing modes. */
function interrupt(mode: Mode, signal: AbortSignal | null | undefined) {
  if (mode === "throw") throw new TypeError("fetch failed"); // what undici throws on a network failure
  if (mode === "timeout") {
    signal?.throwIfAborted(); // what fetch does once its signal has fired
    throw new Error("the timeout signal never fired");
  }
}

globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
  const url = input instanceof Request ? input.url : String(input);
  if (url.includes("/rest/v1/investor_interest")) {
    insertSignal = init?.signal;
    insertColumns = Object.keys(JSON.parse(String(init?.body))).sort().join();
    interrupt(insert, init?.signal);
    return new Response(insert === "ok" ? "" : "project paused", { status: insert === "ok" ? 201 : 503 });
  }
  const formsubmit = url.startsWith("https://formsubmit.co/");
  if (formsubmit || url.startsWith("https://api.resend.com/")) {
    emailSignals.push(init?.signal);
    interrupt(email, init?.signal);
    const body = JSON.parse(String(init?.body)) as { _subject?: string; subject?: string };
    subjects.push(body._subject ?? body.subject ?? "");
    // FormSubmit reports a refusal as HTTP 200 with success:"false"; Resend uses a 4xx.
    if (formsubmit) return Response.json({ success: email === "ok" ? "true" : "false", message: "stub" });
    return email === "ok" ? Response.json({ id: "stub" }) : Response.json({ message: "stub" }, { status: 422 });
  }
  throw new Error(`unexpected fetch in check: ${url}`);
}) as typeof fetch;

let ip = 0; // a fresh client IP per request, so the per-IP throttle never kicks in
async function submit(extra: Record<string, unknown> = {}) {
  subjects = [];
  emailSignals = [];
  timeouts = [];
  insertSignal = undefined;
  insertColumns = "";
  const req = new NextRequest("http://localhost/api/investor-interest", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": `10.0.0.${++ip}` },
    body: JSON.stringify({
      fullName: "Test Person",
      email: "test@example.com",
      phone: "+1 555 0100",
      amountUsd: 25000,
      investorType: "individual",
      accredited: "unsure",
      company: "",
      message: "free text the form never sends", // a scripted client's extra field must not be stored
      ...extra,
    }),
  });
  try {
    const res = await POST(req);
    return { status: res.status, ok: ((await res.json()) as { ok: boolean }).ok, threw: false };
  } catch {
    return { status: 0, ok: false, threw: true };
  }
}

const report = console.error.bind(console);
let failures = 0;
const ok = (cond: boolean, msg: string, seen?: unknown) => {
  if (cond) console.log("ok  -", msg);
  else { report("FAIL:", msg, seen === undefined ? "" : JSON.stringify(seen)); failures++; }
};
console.error = () => {}; // the route logs every failure on purpose; keep the output readable

// insert, email, expected status, alert expected in the subject ("" = none; null = not checked), what it proves
const CASES: [Mode, Mode, number, string | null, string][] = [
  ["ok", "ok", 200, "", "stored + emailed → ok, no alert"],
  ["ok", "error", 200, null, "stored, email refused → still ok (the row is the record)"],
  ["ok", "throw", 200, null, "stored, email throws → still ok"],
  ["ok", "timeout", 200, null, "stored, email times out → still ok"],
  ["error", "ok", 200, "DB WRITE FAILED", "insert returns 503 → ok, lead emailed as failed"],
  ["throw", "ok", 200, "DB WRITE NOT CONFIRMED", "insert throws → ok, lead emailed as not confirmed"],
  ["timeout", "ok", 200, "DB WRITE NOT CONFIRMED", "insert times out → ok, lead emailed as not confirmed"],
  ["throw", "error", 502, null, "insert throws, email refused → 502, the visitor is told to email us"],
  ["timeout", "timeout", 502, null, "insert and email both time out → 502"],
];

for (const provider of ["FormSubmit", "Resend"]) {
  if (provider === "Resend") process.env.RESEND_API_KEY = "re_check_stub"; // read by the route on every call
  else delete process.env.RESEND_API_KEY;
  for (const [i, e, status, alert, what] of CASES) {
    insert = i;
    email = e;
    const r = await submit();
    const subjectOk =
      alert === null ||
      (subjects.length === 1 && (alert ? subjects[0].includes(alert) : !subjects[0].includes("DB WRITE")));
    ok(
      !r.threw && r.status === status && r.ok === (status === 200) && subjectOk &&
        timed(insertSignal) && emailSignals.length === 1 && emailSignals.every(timed) &&
        insertColumns === STORED,
      `${provider}: ${what}`,
      { ...r, subjects, timeouts: timeouts.map((t) => t.ms), insertColumns },
    );
  }
}

delete process.env.RESEND_API_KEY;
insert = "ok";
email = "ok";
const r = await submit({ company: "Acme" });
ok(r.status === 200 && r.ok && insertSignal === undefined && emailSignals.length === 0,
  "anti-spam field filled → silently dropped, nothing stored or sent", r);

console.error = report;
if (failures) { report(`\n${failures} check(s) failed`); process.exit(1); }
console.log("\nall checks passed");
