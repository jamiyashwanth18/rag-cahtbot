// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

const PRODUCT = "RAG CAHTBOT";
const SCREEN = "Sign In";
const tint = (pct) => `color-mix(in srgb, ${brand.primaryColor} ${pct}%, ${brand.backgroundColor})`;

// why the person is looking at this screen again (US-002: sign-out or idle expiry)
const RETURN_REASON = {
  label: "session expired",
  detail: "you were idle for 30 minutes, so the session closed. sign in again to reopen your chat history.",
};

export default function Screen() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState("");
  const [done, setDone] = React.useState(false);
  const pill = { borderRadius: 999, border: 0, backgroundColor: tint(8), color: brand.primaryColor };
  const ring = { "--tw-ring-color": brand.primaryColor, "--tw-ring-offset-color": tint(6) };
  const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

  const startSso = (e) => {
    e.preventDefault();
    const value = email.trim();
    if (!value || value.indexOf("@") < 1 || value.endsWith("@")) {
      setError("enter the work email you use for microsoft 365, such as first.last@company.com");
      return;
    }
    setError("");
    setDone(true);
  };

  return (
    <div className="flex min-h-screen flex-col" style={{ color: brand.primaryColor, fontFamily: brand.fontBody }}>
      <header className="px-10 py-5" style={{ backgroundColor: tint(10) }}>
        <p className="text-lg italic" style={{ fontFamily: brand.fontHeading }}>{PRODUCT}</p>
      </header>

      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <main className="w-full max-w-md px-9 pb-9 pt-16 text-center" style={{ backgroundColor: tint(6), borderRadius: "170px 170px 24px 24px" }}>
          <h1 className="text-3xl italic" style={{ fontFamily: brand.fontHeading }}>{SCREEN}</h1>
          <p className="mt-2 text-sm lowercase" style={{ color: brand.neutralColor }}>
            staff only. ask the knowledge base with your work account.
          </p>

          {done ? (
            <div role="status" className="mt-10">
              <p className="flex items-center justify-center gap-2 text-xl italic" style={{ fontFamily: brand.fontHeading }}>
                <Icons.CheckCircle className="h-5 w-5" aria-hidden="true" />
                signed in
              </p>
              <p className="mt-2 break-words text-sm lowercase" style={{ color: brand.neutralColor }}>
                entra id confirmed {email.trim().toLowerCase()}
              </p>
              <button
                type="button"
                onClick={() => navigate("chat")}
                className={`mt-6 h-12 w-full text-sm font-semibold transition-opacity hover:opacity-90 ${focus}`}
                style={{ ...ring, borderRadius: 999, backgroundColor: brand.accentColor, color: brand.backgroundColor }}
              >
                Open the chat
              </button>
            </div>
          ) : (
            <React.Fragment>
              <p
                className="mt-6 flex items-start gap-3 px-5 py-3 text-left text-xs lowercase leading-relaxed"
                style={{ borderRadius: 24, backgroundColor: tint(10) }}
              >
                <Icons.Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  <span className="font-semibold">{RETURN_REASON.label}.</span>{" "}
                  <span style={{ color: brand.neutralColor }}>{RETURN_REASON.detail}</span>
                </span>
              </p>

              <form className="mt-8 space-y-4 text-left" onSubmit={startSso}>
                <div className="space-y-1">
                  <label htmlFor="at-email" className="block pl-4 text-xs lowercase" style={{ color: brand.neutralColor }}>work email</label>
                  <input
                    id="at-email"
                    type="email"
                    autoComplete="username"
                    required
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); if (error) setError(""); }}
                    aria-invalid={error ? "true" : undefined}
                    aria-describedby={error ? "at-email-error" : "at-email-hint"}
                    className={`h-12 w-full px-5 text-sm outline-none ${focus}`}
                    style={{ ...pill, ...ring }}
                  />
                  {error ? (
                    <p id="at-email-error" className="flex items-start gap-2 pl-4 pt-1 text-xs lowercase" style={{ color: brand.primaryColor }}>
                      <Icons.AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{error}</span>
                    </p>
                  ) : (
                    <p id="at-email-hint" className="pl-4 pt-1 text-xs lowercase" style={{ color: brand.neutralColor }}>
                      we hand you to microsoft entra id. no password is typed here.
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className={`h-12 w-full text-sm font-semibold transition-opacity hover:opacity-90 ${focus}`}
                  style={{ ...ring, borderRadius: 999, backgroundColor: brand.accentColor, color: brand.backgroundColor }}
                >
                  Continue with Microsoft Entra ID
                </button>
              </form>
            </React.Fragment>
          )}

          <p className="mt-7 text-xs lowercase leading-relaxed" style={{ color: brand.neutralColor }}>
            there is no sign-up. accounts come from the{" "}
            <span className="italic" style={{ color: brand.primaryColor, fontFamily: brand.fontHeading }}>organisation directory</span>.
            if sign-in is refused, ask the service desk to check your account is active.
          </p>
        </main>
      </div>
    </div>
  );
}
