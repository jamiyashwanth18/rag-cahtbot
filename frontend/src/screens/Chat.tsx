// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Textarea, Label, Badge, Avatar, Separator, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Plus, Check, Menu, FileText, Clock, ArrowRight, AlertCircle } = Icons;

const USER = {
  display_name: "Priya Raghunathan",
  email: "priya.raghunathan@northline-energy.com",
  role: "employee",
};

const INDEX = { documents: 48, passages: 1284, updated: "8 dec, 16:20" };

const CONVERSATIONS = [
  { id: "c-1041", title: "Switchyard access after hours", last: "does NERC require that access record within 24 hours?", updated: "today, 9:46" },
  { id: "c-1039", title: "Storm restoration overtime", last: "how is overtime paid when a callout runs past 16 hours?", updated: "today, 8:12" },
  { id: "c-1036", title: "Vegetation trim window, Kettle River", last: "can we trim inside the osprey nesting window?", updated: "yesterday, 17:05" },
  { id: "c-1033", title: "CIP-004 training records", last: "how long do we keep a contractor's training evidence?", updated: "yesterday, 11:28" },
  { id: "c-1030", title: "Contractor badge renewal", last: "who signs off a badge renewal for a six-week crew?", updated: "5 dec, 15:40" },
  { id: "c-1026", title: "Transformer oil sampling", last: "what interval applies to a 230 kV auto-transformer?", updated: "4 dec, 10:02" },
  { id: "c-1021", title: "Field crew expense limits", last: "what is the overnight meal limit outside the region?", updated: "2 dec, 13:19" },
  { id: "c-1018", title: "Grounding mats on mobile substations", last: "is a mat required for a one-day tie-in?", updated: "1 dec, 9:55" },
];

const THREADS = {
  "c-1041": [
    { id: "m1", role: "user", content: "who can approve switchyard access outside business hours?", created_at: "9:41" },
    { id: "m2", role: "assistant", from_documents: true, created_at: "9:41",
      content: "The on-shift system operator approves entry outside 07:00 to 18:00. For a substation rated as a high-impact BES asset, a second approval from the transmission duty manager is required before the gate code is released, and the entry is logged against the work order.",
      citations: [{ document_name: "Substation Access Control Standard v4", section: "section 3.2" }, { document_name: "Emergency Operations Manual", section: "appendix B" }] },
    { id: "m3", role: "user", content: "and if the control room can't be reached?", created_at: "9:43" },
    { id: "m4", role: "assistant", from_documents: true, created_at: "9:43",
      content: "Escalate to the duty manager on the storm roster. If neither answers within 15 minutes, entry is permitted only for a life-safety or fire response, and you file an after-the-fact access record before the end of the same shift.",
      citations: [{ document_name: "Emergency Operations Manual", section: "section 7.4" }] },
    { id: "m5", role: "user", content: "does NERC require that access record within 24 hours?", created_at: "9:46" },
    { id: "m6", role: "assistant", from_documents: false, created_at: "9:46",
      content: "Nothing in your indexed documents sets that deadline. Generally, CIP-006 requires physical access logs to be retained and reviewable, and many utilities adopt a 24-hour filing rule in their own procedure, but the window itself comes from an internal standard rather than the regulation. Worth confirming with compliance before you rely on it." },
  ],
  "c-1039": [
    { id: "a1", role: "user", content: "how is overtime paid when a callout runs past 16 hours?", created_at: "8:10" },
    { id: "a2", role: "assistant", from_documents: true, created_at: "8:12",
      content: "After 16 continuous hours the crew moves to double time and an eight-hour rest period is mandatory before the next assignment. Rest hours taken before the end of the scheduled shift are paid at straight time.",
      citations: [{ document_name: "Field Crew Agreement 2026", section: "article 9.3" }] },
  ],
  "c-1036": [
    { id: "b1", role: "user", content: "can we trim inside the osprey nesting window?", created_at: "17:02" },
    { id: "b2", role: "assistant", from_documents: true, created_at: "17:05",
      content: "Trimming within 100 m of an active nest is held from 1 April to 15 August unless an environmental lead signs a conductor-clearance exception. Hazard trees threatening a line may be removed at any time with same-day notification.",
      citations: [{ document_name: "Vegetation Management Plan 2026", section: "section 5.1" }, { document_name: "Environmental Field Guide", section: "page 22" }] },
  ],
  "c-1033": [
    { id: "d1", role: "user", content: "how long do we keep a contractor's training evidence?", created_at: "11:26" },
    { id: "d2", role: "assistant", from_documents: true, created_at: "11:28",
      content: "Training evidence is retained for three years after the contractor's last access date, and the quarterly review checks that every active badge maps to a completed record.",
      citations: [{ document_name: "CIP-004 Personnel Training Procedure", section: "section 4.6" }] },
  ],
  "c-1030": [
    { id: "e1", role: "user", content: "who signs off a badge renewal for a six-week crew?", created_at: "15:38" },
    { id: "e2", role: "assistant", from_documents: true, created_at: "15:40",
      content: "The sponsoring supervisor requests the renewal and security services approves it. Anything over 30 days also needs the site manager named on the work package.",
      citations: [{ document_name: "Contractor Access Procedure", section: "section 2.4" }] },
  ],
  "c-1026": [
    { id: "f1", role: "user", content: "what interval applies to a 230 kV auto-transformer?", created_at: "10:00" },
    { id: "f2", role: "assistant", from_documents: true, created_at: "10:02",
      content: "Dissolved gas analysis every six months, full oil quality annually. A unit with a rising acetylene trend moves to quarterly sampling until two clean results in a row.",
      citations: [{ document_name: "Transformer Maintenance Standard", section: "table 3" }] },
  ],
  "c-1021": [
    { id: "g1", role: "user", content: "what is the overnight meal limit outside the region?", created_at: "13:17" },
    { id: "g2", role: "assistant", from_documents: true, created_at: "13:19",
      content: "68 CAD a day outside the service region, receipts required above 25 CAD for a single meal. Storm assignments use the restoration rate instead.",
      citations: [{ document_name: "Expense Policy 2026", section: "section 6.2" }] },
  ],
  "c-1018": [
    { id: "h1", role: "user", content: "is a grounding mat required for a one-day tie-in?", created_at: "9:52" },
    { id: "h2", role: "assistant", from_documents: false, created_at: "9:55",
      content: "Your documents cover permanent substation grounding but say nothing about mobile units on a single-day tie-in. In general practice a portable mat is used wherever an operator stands on soil near a bonded frame, and the step-and-touch calculation decides the size. Treat this as background, not as your standard." },
  ],
};

const TOPICS = [
  { match: ["access", "switchyard", "badge", "gate", "entry"],
    text: "Entry outside 07:00 to 18:00 needs the on-shift system operator's approval, plus the transmission duty manager for high-impact assets. The gate code is released only after both approvals are recorded against the work order.",
    citations: [{ document_name: "Substation Access Control Standard v4", section: "section 3.2" }] },
  { match: ["overtime", "storm", "callout", "rest", "pay"],
    text: "Double time applies after 16 continuous hours, followed by a mandatory eight-hour rest. Storm assignments also move meals to the restoration rate.",
    citations: [{ document_name: "Field Crew Agreement 2026", section: "article 9.3" }, { document_name: "Expense Policy 2026", section: "section 6.4" }] },
  { match: ["vegetation", "trim", "tree", "nest", "clearance"],
    text: "Trimming within 100 m of an active nest is held from 1 April to 15 August unless an environmental lead signs a clearance exception. Hazard trees may be removed at any time with same-day notification.",
    citations: [{ document_name: "Vegetation Management Plan 2026", section: "section 5.1" }] },
  { match: ["training", "cip", "record", "retention", "audit"],
    text: "Training evidence is kept three years past the last access date and reviewed quarterly against active badges.",
    citations: [{ document_name: "CIP-004 Personnel Training Procedure", section: "section 4.6" }] },
];

const SUGGESTIONS = [
  "what is the switching order approval chain?",
  "when does the winter storm roster start?",
  "which forms close out a hot-line hold?",
];

function tint(hex, alpha) {
  const h = String(hex).replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + alpha + ")";
}

export default function Screen() {
  const navigate = useNavigate();
  const ink = brand.primaryColor;
  const cream = brand.backgroundColor;
  const [convs, setConvs] = React.useState(CONVERSATIONS);
  const [threads, setThreads] = React.useState(THREADS);
  const [convId, setConvId] = React.useState("c-1041");
  const [draft, setDraft] = React.useState("");
  const [status, setStatus] = React.useState("idle");
  const [pending, setPending] = React.useState("");
  const [railOpen, setRailOpen] = React.useState(false);
  const [confirmOut, setConfirmOut] = React.useState(false);
  const sends = React.useRef(0);
  const failedOnce = React.useRef(false);

  const messages = threads[convId] || [];
  const current = convs.find((c) => c.id === convId);

  React.useEffect(() => {
    if (status !== "sending") return undefined;
    const t = setTimeout(() => {
      if (!failedOnce.current && sends.current >= 2) {
        failedOnce.current = true;
        setDraft(pending);
        setStatus("error");
        return;
      }
      const q = pending.toLowerCase();
      const hit = TOPICS.find((t2) => t2.match.some((w) => q.includes(w)));
      const reply = hit
        ? { id: "r" + Date.now(), role: "assistant", from_documents: true, content: hit.text, citations: hit.citations, created_at: clock() }
        : { id: "r" + Date.now(), role: "assistant", from_documents: false, created_at: clock(),
            content: "No passage in the " + INDEX.documents + " indexed documents answers this. From general knowledge: the usual practice is to follow the owning department's written procedure and confirm the detail with the named approver before acting. Nothing here is drawn from your documents." };
      setThreads((prev) => ({ ...prev, [convId]: [...(prev[convId] || []), reply] }));
      setPending("");
      setStatus("idle");
    }, 1300);
    return () => clearTimeout(t);
  }, [status, pending, convId]);

  function clock() {
    return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).toLowerCase();
  }

  function ask(text) {
    const q = String(text || "").trim();
    if (!q || status === "sending") return;
    sends.current += 1;
    const msg = { id: "u" + Date.now(), role: "user", content: q, created_at: clock() };
    setThreads((prev) => ({ ...prev, [convId]: [...(prev[convId] || []), msg] }));
    setConvs((prev) => prev.map((c) => (c.id === convId
      ? { ...c, title: c.title === "New conversation" ? q.slice(0, 44) : c.title, last: q, updated: "just now" }
      : c)));
    setDraft("");
    setPending(q);
    setStatus("sending");
  }

  function retry() {
    setDraft("");
    setStatus("sending");
  }

  function startConversation() {
    const id = "c-" + (1042 + convs.length);
    setConvs([{ id, title: "New conversation", last: "no questions yet", updated: "just now" }, ...convs]);
    setThreads((prev) => ({ ...prev, [id]: [] }));
    setConvId(id);
    setDraft("");
    setPending("");
    setStatus("idle");
    setRailOpen(false);
  }

  const items = convs.map((c) => ({
    id: c.id,
    title: c.title,
    subtitle: c.last,
    meta: c.updated,
    badge: c.id === convId ? "open" : undefined,
  }));

  const focusable = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

  return (
    <div className="min-h-full px-4 py-8 lg:px-10" style={{ backgroundColor: cream, color: ink, fontFamily: brand.fontBody }}>
      <style>{`
        @keyframes atrium-rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        @keyframes atrium-breathe { 0%,100% { opacity: .35; } 50% { opacity: .85; } }
        .atrium-rise { animation: atrium-rise .28s ease-out both; }
        .atrium-dot { animation: atrium-breathe 1.1s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .atrium-rise, .atrium-dot { animation: none; } }
      `}</style>

      <header className="mx-auto mb-8 flex max-w-6xl flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[34px] italic leading-tight" style={{ fontFamily: brand.fontHeading }}>
            Ask the knowledge base
          </h1>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed" style={{ opacity: 0.82 }}>
            every answer names the document and section it came from. when nothing in your documents fits, the answer says so.
          </p>
        </div>
        <p className="flex items-center gap-2 rounded-full px-4 py-2 text-xs" style={{ backgroundColor: tint(brand.accentColor, 0.22), fontVariantNumeric: "tabular-nums" }}>
          <Clock size={14} aria-hidden="true" />
          {INDEX.documents} documents indexed, {INDEX.passages} passages, updated {INDEX.updated}
        </p>
      </header>

      <div className="mx-auto max-w-6xl">
        <Button
          variant="secondary"
          className={"mb-4 w-full rounded-full lg:hidden " + focusable}
          style={{ outlineColor: ink }}
          aria-expanded={railOpen}
          aria-controls="conversation-rail"
          onClick={() => setRailOpen(!railOpen)}
        >
          <Menu size={16} aria-hidden="true" />
          {railOpen ? "Hide your conversations" : "Your conversations (" + convs.length + ")"}
        </Button>

        <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
          <aside id="conversation-rail" className={(railOpen ? "block " : "hidden ") + "lg:block"}>
            <div className="px-6 pb-7 pt-10" style={{ backgroundColor: tint(ink, 0.07), borderRadius: "160px 160px 24px 24px" }}>
              <h2 className="text-center text-lg italic" style={{ fontFamily: brand.fontHeading }}>Your conversations</h2>
              <p className="mt-1 text-center text-xs" style={{ opacity: 0.8 }}>saved to your account, visible only to you</p>
              <Button
                className={"mt-5 w-full rounded-full py-3 " + focusable}
                style={{ backgroundColor: ink, color: cream, outlineColor: ink }}
                onClick={startConversation}
              >
                <Plus size={16} aria-hidden="true" /> New conversation
              </Button>
            </div>

            <div className="mt-5">
              <DataList
                items={items}
                searchable
                state="ready"
                emptyText="no saved conversation uses that word. try a document name or a topic."
                onItemClick={(item) => { setConvId(item.id); setStatus("idle"); setPending(""); setRailOpen(false); }}
              />
            </div>

            <div className="mt-6 rounded-3xl px-5 py-5" style={{ backgroundColor: tint(ink, 0.06) }}>
              <div className="flex items-center gap-3">
                <Avatar name={USER.display_name} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{USER.display_name}</p>
                  <p className="truncate text-xs" style={{ opacity: 0.8 }}>{USER.email}</p>
                </div>
              </div>
              <p className="mt-3 flex items-center gap-2 text-xs">
                <Badge style={{ backgroundColor: tint(brand.accentColor, 0.25), color: ink }}>employee</Badge>
                <span style={{ opacity: 0.8 }}>chat and your own history</span>
              </p>
              <p className="mt-3 text-xs leading-relaxed" style={{ opacity: 0.8 }}>
                uploading, replacing and reindexing documents is an admin task. ask the service desk if you need admin access.
              </p>
              <Separator className="my-4" />
              {confirmOut ? (
                <div className="atrium-rise">
                  <p className="text-xs leading-relaxed" style={{ opacity: 0.85 }}>
                    sign out now? your session ends and you come back through microsoft single sign-on.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <Button
                      className={"rounded-full px-4 " + focusable}
                      style={{ backgroundColor: ink, color: cream, outlineColor: ink }}
                      onClick={() => navigate("sign-in")}
                    >
                      Sign out
                    </Button>
                    <Button variant="ghost" className={"rounded-full px-4 " + focusable} style={{ outlineColor: ink }} onClick={() => setConfirmOut(false)}>
                      Stay signed in
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <Button variant="ghost" className={"rounded-full px-4 " + focusable} style={{ outlineColor: ink }} onClick={() => setConfirmOut(true)}>
                    Sign out
                  </Button>
                  <p className="mt-2 text-xs" style={{ opacity: 0.75 }}>idle sessions close after 30 minutes.</p>
                </>
              )}
            </div>
          </aside>

          <section aria-label="Conversation" className="p-6 lg:p-8" style={{ backgroundColor: tint(ink, 0.05), borderRadius: brand.radius }}>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-2xl italic" style={{ fontFamily: brand.fontHeading }}>{current ? current.title : "Conversation"}</h2>
              <p className="text-xs" style={{ opacity: 0.8, fontVariantNumeric: "tabular-nums" }}>
                {messages.length} messages, last activity {current ? current.updated : "just now"}
              </p>
            </div>

            <div
              role="log"
              aria-live="polite"
              aria-label="Questions and answers"
              tabIndex={0}
              className={"mt-6 max-h-[520px] overflow-y-auto pr-1 " + focusable}
              style={{ outlineColor: ink }}
            >
              {messages.length === 0 ? (
                <div className="atrium-rise">
                  <Empty
                    title="A fresh thread"
                    description="nothing from your earlier conversations carries over here. ask about a policy, a standard or a field procedure, and the answer will name its source."
                  />
                  <ul className="mt-5 flex flex-wrap justify-center gap-2">
                    {SUGGESTIONS.map((s) => (
                      <li key={s}>
                        <Button
                          variant="secondary"
                          className={"rounded-full px-4 py-2 text-sm " + focusable}
                          style={{ outlineColor: ink }}
                          onClick={() => ask(s)}
                        >
                          {s}
                        </Button>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <ol className="space-y-6">
                  {messages.map((m) => (
                    <li key={m.id} className="atrium-rise">
                      {m.role === "user" ? (
                        <div className="flex flex-col items-end">
                          <p className="mb-1 pr-2 text-xs" style={{ opacity: 0.8, fontVariantNumeric: "tabular-nums" }}>you, {m.created_at}</p>
                          <p className="max-w-[85%] px-5 py-3 text-[15px] leading-relaxed" style={{ backgroundColor: tint(ink, 0.12), borderRadius: "24px 24px 6px 24px" }}>
                            {m.content}
                          </p>
                        </div>
                      ) : (
                        <div className="max-w-[92%] py-1 pl-5" style={{ borderLeft: "3px solid " + brand.accentColor }}>
                          <p className="mb-1 text-xs" style={{ opacity: 0.8, fontVariantNumeric: "tabular-nums" }}>knowledge base, {m.created_at}</p>
                          <p className="text-[15px] leading-relaxed">{m.content}</p>
                          {m.from_documents ? (
                            <div className="mt-3">
                              <p className="flex items-center gap-2 text-xs font-medium">
                                <Check size={14} aria-hidden="true" /> from your documents
                              </p>
                              <ul className="mt-2 flex flex-wrap gap-2">
                                {m.citations.map((c) => (
                                  <li key={c.document_name + c.section}>
                                    <span className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs" style={{ backgroundColor: tint(brand.accentColor, 0.22) }}>
                                      <FileText size={13} aria-hidden="true" />
                                      {c.document_name}, {c.section}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ) : (
                            <p className="mt-3 inline-flex items-start gap-2 rounded-3xl px-4 py-3 text-xs leading-relaxed" style={{ backgroundColor: tint(ink, 0.08) }}>
                              <AlertCircle size={14} aria-hidden="true" className="mt-0.5 shrink-0" />
                              <span><strong>not from your documents.</strong> general knowledge from the model, so there are no citations to check. verify before you act on it.</span>
                            </p>
                          )}
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
              )}

              {status === "sending" ? (
                <div className="mt-6 max-w-[92%] pl-5" style={{ borderLeft: "3px solid " + tint(brand.accentColor, 0.5) }} aria-label="Searching your documents">
                  <p className="flex items-center gap-2 text-xs" style={{ opacity: 0.85 }}>
                    <span className="atrium-dot inline-block h-2 w-2 rounded-full" style={{ backgroundColor: brand.accentColor }} />
                    searching <span style={{ fontVariantNumeric: "tabular-nums" }}>{INDEX.passages}</span> passages, then writing the answer
                  </p>
                  <div className="mt-3 space-y-2">
                    <div className="atrium-dot h-3 w-11/12 rounded-full" style={{ backgroundColor: tint(ink, 0.12) }} />
                    <div className="atrium-dot h-3 w-10/12 rounded-full" style={{ backgroundColor: tint(ink, 0.12) }} />
                    <div className="atrium-dot h-3 w-6/12 rounded-full" style={{ backgroundColor: tint(ink, 0.12) }} />
                  </div>
                </div>
              ) : null}

              {status === "error" ? (
                <div className="atrium-rise mt-6 rounded-3xl px-5 py-4" style={{ backgroundColor: tint(ink, 0.1) }} role="alert">
                  <p className="flex items-center gap-2 text-sm font-medium">
                    <AlertCircle size={16} aria-hidden="true" /> the answer service timed out
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed" style={{ opacity: 0.85 }}>
                    azure openai did not reply within 30 seconds. your question is still in the box below, nothing was lost.
                  </p>
                  <Button
                    className={"mt-3 rounded-full px-5 " + focusable}
                    style={{ backgroundColor: ink, color: cream, outlineColor: ink }}
                    onClick={retry}
                  >
                    Try again
                  </Button>
                </div>
              ) : null}
            </div>

            <form
              className="mt-7"
              onSubmit={(e) => { e.preventDefault(); ask(draft); }}
            >
              <Label htmlFor="question" className="text-sm font-medium">Your question</Label>
              <p className="mb-2 mt-1 text-xs" style={{ opacity: 0.8 }}>
                follow-ups keep the context of this thread. press enter to send, shift and enter for a new line.
              </p>
              <Textarea
                id="question"
                rows={3}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(draft); }
                }}
                className={"w-full resize-none px-5 py-4 text-[15px] " + focusable}
                style={{ backgroundColor: cream, borderRadius: "24px", borderColor: tint(ink, 0.15), color: ink, outlineColor: ink }}
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs" style={{ opacity: 0.8 }}>
                  retrieval covers the whole shared corpus, the same documents every colleague sees.
                </p>
                <Button
                  type="submit"
                  disabled={!draft.trim() || status === "sending"}
                  className={"rounded-full px-7 py-3 text-[15px] disabled:opacity-45 " + focusable}
                  style={{ backgroundColor: ink, color: cream, outlineColor: ink }}
                >
                  {status === "sending" ? "Sending" : "Send question"}
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
