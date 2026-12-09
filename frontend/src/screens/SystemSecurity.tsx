// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataTable, DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Label, Switch, Badge, Tabs, Stat } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, X, AlertCircle, CheckCircle } = Icons;

const INK = brand.primaryColor;
const ACCENT = brand.accentColor;
const CANVAS = brand.backgroundColor;

const tint = (a) => {
  const h = INK.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};
const SOFT = tint(0.8);
const LINE = tint(0.12);

const SERVICES = [
  {
    id: "s3",
    name: "Amazon S3",
    detail: "bucket kb-documents-prod, uploaded source files",
    region: "us-east-2 · Ohio",
    state: "verified",
    checked: "today 06:00",
  },
  {
    id: "pg",
    name: "PostgreSQL 16 with pgvector",
    detail: "cluster kb-vectors-prod, passages and embeddings",
    region: "us-east-2 · Ohio",
    state: "verified",
    checked: "today 06:00",
  },
  {
    id: "emb",
    name: "Embedding model, bge-small",
    detail: "runs on the application server, no passage text leaves the host",
    region: "us-east-2 · Ohio",
    state: "verified",
    checked: "today 06:00",
  },
  {
    id: "aoai",
    name: "Azure OpenAI",
    detail: "deployment kb-answers, answer generation",
    region: "East US 2 · Virginia",
    state: "stale",
    checked: "03 dec 2026, probe timed out today at 04:12",
  },
];

const SECRETS = [
  {
    id: "sec-aoai",
    title: "Azure OpenAI api key",
    subtitle: "key vault kb-prod, referenced in config as <azure-openai-api-key>",
    meta: "rotated 18 nov 2026 · 90-day cycle",
    badge: "protected",
  },
  {
    id: "sec-pg",
    title: "PostgreSQL connection string",
    subtitle: "key vault kb-prod, referenced in config as <database-password>",
    meta: "rotated 02 nov 2026 · 90-day cycle",
    badge: "protected",
  },
  {
    id: "sec-s3",
    title: "Amazon S3 upload key",
    subtitle: "key vault kb-prod, referenced in config as <s3-secret-access-key>",
    meta: "rotated 27 oct 2026 · 90-day cycle",
    badge: "protected",
  },
  {
    id: "sec-entra",
    title: "Microsoft Entra ID client secret",
    subtitle: "key vault kb-prod, referenced in config as <entra-client-secret>",
    meta: "expires 02 feb 2027, 55 days left",
    badge: "renew soon",
  },
];

const LOG_COLUMNS = [
  { key: "when", label: "When" },
  { key: "who", label: "Who" },
  { key: "action", label: "Action" },
  { key: "detail", label: "Detail" },
  { key: "ip", label: "Source IP" },
];

const LOG_ROWS = [
  { id: 1, when: "09 dec 2026 09:14", who: "Rhea Castellanos", action: "signed in", detail: "Entra ID single sign-on", ip: "10.14.6.22" },
  { id: 2, when: "09 dec 2026 08:52", who: "Tomás Oliveira", action: "upload", detail: "Switchyard Access Procedure v4.pdf", ip: "10.14.7.3" },
  { id: 3, when: "09 dec 2026 08:47", who: "Marin Kovač", action: "access denied", detail: "POST /documents, regular user role", ip: "10.14.9.51" },
  { id: 4, when: "08 dec 2026 17:30", who: "Rhea Castellanos", action: "delete", detail: "Vendor Remote Access 2023.docx", ip: "10.14.6.22" },
  { id: 5, when: "08 dec 2026 16:05", who: "no session", action: "access denied", detail: "GET /conversations, unauthenticated", ip: "203.0.113.44" },
  { id: 6, when: "08 dec 2026 11:19", who: "Delia Ferreira", action: "reindex", detail: "CIP-004 Training Notes.md", ip: "10.14.6.88" },
  { id: 7, when: "08 dec 2026 09:02", who: "Ivan Brzić", action: "signed in", detail: "Entra ID single sign-on", ip: "10.14.8.17" },
  { id: 8, when: "07 dec 2026 18:44", who: "Delia Ferreira", action: "signed out", detail: "session revoked, token hash cleared", ip: "10.14.6.88" },
];

const CSS = `
@keyframes atrium-rise{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.atrium-rise{animation:atrium-rise .28s ease-out both}
.atrium-screen :focus-visible{outline:2px solid ${INK};outline-offset:2px}
@media (prefers-reduced-motion: reduce){.atrium-rise{animation:none}}
`;

export default function Screen() {
  const navigate = useNavigate();
  const [tab, setTab] = React.useState("residency");
  const [services, setServices] = React.useState(SERVICES);
  const [check, setCheck] = React.useState("idle");
  const [checkedAt, setCheckedAt] = React.useState("today 06:00");
  const [secrets, setSecrets] = React.useState(SECRETS);
  const [notice, setNotice] = React.useState(null);
  const [confirmSecret, setConfirmSecret] = React.useState(null);
  const [rows, setRows] = React.useState(LOG_ROWS);
  const timer = React.useRef(null);
  const confirmRef = React.useRef(null);

  React.useEffect(() => () => clearTimeout(timer.current), []);
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setNotice(null);
        setConfirmSecret(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  React.useEffect(() => {
    if (confirmSecret && confirmRef.current) confirmRef.current.focus();
  }, [confirmSecret]);

  const addLog = (action, detail) =>
    setRows((prev) => [
      { id: "n" + Date.now(), when: "just now", who: "Rhea Castellanos", action, detail, ip: "10.14.6.22" },
      ...prev,
    ]);

  const runCheck = () => {
    if (check === "checking") return;
    setCheck("checking");
    setNotice(null);
    timer.current = setTimeout(() => {
      setServices((list) => list.map((s) => ({ ...s, state: "verified", checked: "just now" })));
      setCheckedAt("just now");
      setCheck("done");
      addLog("region check", "s3, postgresql, embedding host, azure openai");
    }, 900);
  };

  const onSecretAction = (key, item) => {
    if (key === "show") {
      setConfirmSecret(null);
      setNotice({
        kind: "denied",
        title: "values are never shown here",
        body:
          "the " +
          item.title.toLowerCase() +
          " is read from key vault when the service starts. it is not rendered in this screen, in the application logs or in a chat answer. in config, reference the name, not the value. the platform team can issue a short-lived value against a change record.",
      });
    } else {
      setNotice(null);
      setConfirmSecret(item);
    }
  };

  const confirmRotation = () => {
    const item = confirmSecret;
    setSecrets((list) =>
      list.map((s) =>
        s.id === item.id ? { ...s, badge: "rotation queued", meta: "rotation requested 09 dec 2026 09:40, platform team notified" } : s
      )
    );
    addLog("secret rotation", item.title.toLowerCase() + ", rotation requested");
    setConfirmSecret(null);
    setNotice({
      kind: "ok",
      title: "rotation requested",
      body: "the " + item.title.toLowerCase() + " is queued for rotation. the new value lands in key vault and never passes through this screen.",
    });
  };

  const stale = services.filter((s) => s.state === "stale").length;

  const badgeStyle = (strong) => ({
    backgroundColor: strong ? tint(0.14) : tint(0.07),
    color: INK,
    border: "1px solid " + LINE,
  });

  const panel = { backgroundColor: tint(0.06), borderRadius: brand.radius };

  return (
    <div
      className="atrium-screen mx-auto w-full max-w-5xl px-5 pb-16 pt-8 sm:px-8"
      style={{ fontFamily: brand.fontBody, color: INK, backgroundColor: CANVAS, fontVariantNumeric: "tabular-nums" }}
    >
      <style>{CSS}</style>

      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl italic sm:text-4xl" style={{ fontFamily: brand.fontHeading }}>
            System and security
          </h1>
          <p className="mt-2 max-w-xl text-base leading-relaxed" style={{ color: SOFT }}>
            where the knowledge base lives, how its keys are held, and who touched it.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm" style={{ color: SOFT }}>
            Rhea Castellanos · admin
          </span>
          <Button variant="ghost" className="rounded-full" onClick={() => navigate("documents")}>
            Documents
          </Button>
        </div>
      </header>

      <div className="mt-8">
        <Tabs
          tabs={[
            { key: "residency", label: "Data residency" },
            { key: "secrets", label: "Secrets" },
            { key: "access", label: "Access log" },
          ]}
          active={tab}
          onChange={setTab}
        />
      </div>

      {tab === "residency" ? (
        <section aria-labelledby="residency-h" className="mt-8">
          <div
            className="atrium-rise px-5 pb-7 pt-12 sm:px-10 sm:pb-9 sm:pt-16"
            style={{ ...panel, backgroundColor: tint(0.07), borderRadius: "50% 50% 24px 24px / 120px 120px 24px 24px" }}
          >
            <div className="mx-auto max-w-md text-center">
              <span
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm"
                style={{ backgroundColor: CANVAS, color: INK }}
              >
                <Check size={14} aria-hidden="true" style={{ color: ACCENT }} />
                north america only
              </span>
              <h2 id="residency-h" className="mt-4 text-2xl italic leading-snug" style={{ fontFamily: brand.fontHeading }}>
                {stale === 0 ? "All four services confirmed in region" : "Three of four services confirmed today"}
              </h2>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: SOFT }}>
                documents, embeddings and answer generation stay inside us-east-2 and east us 2.
              </p>
            </div>

            <ul role="list" className="mt-8">
              {services.map((s, i) => (
                <li
                  key={s.id}
                  className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  style={i === 0 ? undefined : { borderTop: "1px solid " + LINE }}
                >
                  <div className="min-w-0">
                    <p className="text-base font-semibold">{s.name}</p>
                    <p className="mt-1 text-sm leading-relaxed" style={{ color: SOFT }}>
                      {s.detail}
                    </p>
                    <p className="mt-1 text-sm" style={{ color: SOFT }}>
                      checked {s.checked}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="text-sm">{s.region}</span>
                    <Badge className="rounded-full px-3 py-1 text-sm" style={badgeStyle(s.state === "stale")}>
                      {s.state === "verified" ? "in region" : "stale check"}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between" style={{ borderTop: "1px solid " + LINE }}>
              <p className="text-sm leading-relaxed" style={{ color: SOFT }}>
                {check === "checking"
                  ? "asking each service which region answered…"
                  : stale > 0
                  ? "azure openai last answered on 03 dec. the region has not changed, the probe did."
                  : "last checked " + checkedAt + ", every probe answered from a north american region."}
              </p>
              <Button
                className="rounded-full px-6"
                style={{ backgroundColor: INK, color: CANVAS, opacity: check === "checking" ? 0.7 : 1 }}
                onClick={runCheck}
                disabled={check === "checking"}
              >
                {check === "checking" ? "Checking regions…" : "Re-check regions"}
              </Button>
            </div>
          </div>

          {check === "done" ? (
            <p role="status" className="atrium-rise mt-4 rounded-full px-5 py-3 text-sm" style={{ backgroundColor: tint(0.1) }}>
              <Check size={14} aria-hidden="true" className="mr-2 inline" />
              all four services answered from north america. the check is written to the access log.
            </p>
          ) : null}
        </section>
      ) : null}

      {tab === "secrets" ? (
        <section aria-labelledby="secrets-h" className="mt-8">
          <h2 id="secrets-h" className="text-2xl italic" style={{ fontFamily: brand.fontHeading }}>
            Keys and secrets
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-relaxed" style={{ color: SOFT }}>
            every secret is held in key vault and read at start-up. none is stored in plain text, printed to a log, or
            returned in a chat answer.
          </p>

          {notice ? (
            <div
              role="status"
              className="atrium-rise mt-6 flex items-start gap-4 p-5"
              style={{ ...panel, backgroundColor: notice.kind === "denied" ? tint(0.12) : tint(0.07) }}
            >
              {notice.kind === "denied" ? (
                <AlertCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
              ) : (
                <CheckCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
              )}
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{notice.title}</p>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: SOFT }}>
                  {notice.body}
                </p>
              </div>
              <Button variant="ghost" size="sm" className="rounded-full" aria-label="Dismiss this message" onClick={() => setNotice(null)}>
                <X size={16} aria-hidden="true" />
              </Button>
            </div>
          ) : null}

          {confirmSecret ? (
            <div role="alertdialog" aria-label="Confirm secret rotation" className="atrium-rise mt-6 p-5" style={{ ...panel, backgroundColor: tint(0.12) }}>
              <p className="font-semibold">Request rotation of the {confirmSecret.title.toLowerCase()}?</p>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed" style={{ color: SOFT }}>
                answers keep working on the current value until the new one is in key vault. the request is recorded in the
                access log with your name.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button ref={confirmRef} className="rounded-full px-6" style={{ backgroundColor: INK, color: CANVAS }} onClick={confirmRotation}>
                  Request rotation
                </Button>
                <Button variant="ghost" className="rounded-full" onClick={() => setConfirmSecret(null)}>
                  Keep current key
                </Button>
              </div>
            </div>
          ) : null}

          <div className="mt-6">
            <DataList
              items={secrets}
              layout="rows"
              actions={[
                { key: "show", label: "Show value" },
                { key: "rotate", label: "Request rotation" },
              ]}
              onAction={onSecretAction}
            />
          </div>

          <div className="mt-6 flex items-center justify-between gap-6 p-5" style={panel}>
            <div className="min-w-0">
              <Label htmlFor="redact" className="text-base font-semibold">
                Redact secrets in application logs
              </Label>
              <p className="mt-1 text-sm leading-relaxed" style={{ color: SOFT }}>
                enforced in the platform. turning it off needs a change record, not a switch.
              </p>
            </div>
            <Switch
              id="redact"
              checked
              onChange={() =>
                setNotice({
                  kind: "denied",
                  title: "redaction stays on",
                  body:
                    "log redaction is part of the approved security baseline, so it cannot be changed from this screen. raise a change record with the platform team if an exception is genuinely needed.",
                })
              }
            />
          </div>
        </section>
      ) : null}

      {tab === "access" ? (
        <section aria-labelledby="access-h" className="mt-8">
          <h2 id="access-h" className="text-2xl italic" style={{ fontFamily: brand.fontHeading }}>
            Access log
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-relaxed" style={{ color: SOFT }}>
            chat, history and documents all sit behind single sign-on. a request without a valid session is refused before
            it reaches the knowledge base, and the refusal is recorded here.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="p-5" style={panel}>
              <Stat label="sign-ins today" value="24" hint="all through Entra ID" />
            </div>
            <div className="p-5" style={panel}>
              <Stat label="requests refused, 7 days" value="38" hint="no session or expired session" />
            </div>
            <div className="p-5" style={panel}>
              <Stat label="document actions, 7 days" value="11" hint="upload, replace, delete, reindex" />
            </div>
          </div>

          <div className="mt-6">
            <DataTable
              columns={LOG_COLUMNS}
              rows={rows}
              searchKeys={["who", "action", "detail", "ip"]}
              filterKey="action"
              pageSize={8}
              state="ready"
              emptyText="nothing matches that search. try a name, an action such as reindex, or a source ip."
            />
          </div>

          <p className="mt-4 text-sm leading-relaxed" style={{ color: SOFT }}>
            entries are written once. no one can edit or remove them, admins included.
          </p>
        </section>
      ) : null}
    </div>
  );
}
