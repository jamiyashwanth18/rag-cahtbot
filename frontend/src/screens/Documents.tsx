// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataTable } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Label, Badge, Separator, Stat, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { X, FileText, Trash, Upload, AlertCircle, CheckCircle } = Icons;

const ALLOWED = ["pdf", "docx", "txt", "md"];
const MAX_MB = 25;
const FORMAT_WORD = { pdf: "pdf", docx: "word", txt: "plain text", md: "markdown" };

const START_DOCS = [
  { id: "d-1041", name: "nerc-cip-005-remote-access-standard.pdf", format: "pdf", status: "indexed", version: 2, uploaded_by: "Dana Whitfield", upload_date: "2026-12-05", passages: 214, sections: ["3.1 remote access controls", "4.4 vendor electronic access", "6.2 evidence retention"] },
  { id: "d-1040", name: "employee-handbook-2027.docx", format: "docx", status: "processing", version: 1, uploaded_by: "Marcus Ebert", upload_date: "2026-12-08", passages: 0, sections: [] },
  { id: "d-1038", name: "outage-response-playbook.md", format: "md", status: "indexed", version: 3, uploaded_by: "Priya Raman", upload_date: "2026-11-30", passages: 96, sections: ["storm readiness", "crew dispatch thresholds", "customer notice templates"] },
  { id: "d-1036", name: "substation-access-log-2026-q3.pdf", format: "pdf", status: "failed", version: 1, uploaded_by: "Dana Whitfield", upload_date: "2026-11-28", passages: 0, failure_reason: "no extractable text. the pages are scanned images, and this version does not run ocr.", sections: [] },
  { id: "d-1033", name: "vendor-contract-northgrid-2026.pdf", format: "pdf", status: "indexed", version: 1, uploaded_by: "Louise Gagnon", upload_date: "2026-11-21", passages: 142, sections: ["schedule b: service levels", "11. termination", "appendix: rate table"] },
  { id: "d-1030", name: "winter-storm-safety-bulletin.txt", format: "txt", status: "indexed", version: 1, uploaded_by: "Marcus Ebert", upload_date: "2026-11-17", passages: 18, sections: ["ice loading limits", "crew rest rules"] },
  { id: "d-1028", name: "ferc-order-2023-summary.pdf", format: "pdf", status: "indexed", version: 2, uploaded_by: "Priya Raman", upload_date: "2026-11-09", passages: 73, sections: ["interconnection queue reform", "study deadlines"] },
  { id: "d-1026", name: "pension-plan-amendment-q4.docx", format: "docx", status: "queued", version: 1, uploaded_by: "Louise Gagnon", upload_date: "2026-12-09", passages: 0, sections: [] },
];

const COLUMNS = [
  { key: "name", label: "Document" },
  { key: "status", label: "Status" },
  { key: "formatLabel", label: "Format" },
  { key: "versionLabel", label: "Version" },
  { key: "uploaded_by", label: "Added by" },
  { key: "upload_date", label: "Uploaded" },
];

export default function Screen() {
  const navigate = useNavigate();
  const ink = brand.primaryColor;
  const cream = brand.backgroundColor;
  const accent = brand.accentColor;
  const soft = "color-mix(in srgb, " + ink + " 6%, " + cream + ")";
  const panel = "color-mix(in srgb, " + ink + " 9%, " + cream + ")";
  const line = "color-mix(in srgb, " + ink + " 14%, transparent)";
  const quiet = "color-mix(in srgb, " + ink + " 78%, " + cream + ")";
  const flag = "color-mix(in srgb, " + accent + " 26%, " + cream + ")";

  const [docs, setDocs] = React.useState(START_DOCS);
  const [selectedId, setSelectedId] = React.useState("d-1036");
  const [tableState, setTableState] = React.useState("ready");
  const [uploadError, setUploadError] = React.useState(null);
  const [dragging, setDragging] = React.useState(false);
  const [notice, setNotice] = React.useState("");
  const [confirming, setConfirming] = React.useState(false);
  const [employeeView, setEmployeeView] = React.useState(false);
  const [checked, setChecked] = React.useState("status last checked 11 minutes ago");

  const pickRef = React.useRef(null);
  const replaceRef = React.useRef(null);
  const keepRef = React.useRef(null);
  const timers = React.useRef([]);

  React.useEffect(function () {
    return function () { timers.current.forEach(clearTimeout); };
  }, []);

  React.useEffect(function () {
    if (confirming && keepRef.current) keepRef.current.focus();
  }, [confirming]);

  const later = function (ms, fn) { timers.current.push(setTimeout(fn, ms)); };

  const selected = docs.find(function (d) { return d.id === selectedId; }) || null;

  const finishIndexing = function (id) {
    later(2300, function () {
      setDocs(function (list) {
        return list.map(function (d) {
          return d.id === id
            ? Object.assign({}, d, { status: "indexed", passages: d.passages > 0 ? d.passages : 40 + (d.name.length * 3), sections: d.sections.length ? d.sections : ["1. overview", "2. scope"] })
            : d;
        });
      });
    });
  };

  const accept = function (file) {
    if (!file) return;
    const ext = (file.name.split(".").pop() || "").toLowerCase();
    if (ALLOWED.indexOf(ext) === -1) {
      setUploadError({ file: file.name, message: "we cannot read ." + ext + " files. upload pdf, word (.docx), plain text or markdown. scanned-image documents are not read either: there is no ocr in this version." });
      return;
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setUploadError({ file: file.name, message: "that file is over " + MAX_MB + " mb. split it, or ask the platform team to raise the limit." });
      return;
    }
    setUploadError(null);
    const scanned = /scan|photo/i.test(file.name);
    const id = "d-" + (1042 + docs.length);
    const row = {
      id: id,
      name: file.name.toLowerCase(),
      format: ext,
      status: scanned ? "failed" : "queued",
      version: 1,
      uploaded_by: "Dana Whitfield",
      upload_date: "2026-12-09",
      passages: 0,
      sections: [],
      fresh: true,
      failure_reason: scanned ? "no extractable text. the pages are scanned images, and this version does not run ocr." : undefined,
    };
    setDocs([row].concat(docs));
    setSelectedId(id);
    setConfirming(false);
    if (scanned) {
      setNotice(row.name + " was stored but could not be read. see the reason on the right.");
    } else {
      setNotice(row.name + " is stored in s3 and queued for extraction.");
      later(700, function () {
        setDocs(function (l) { return l.map(function (d) { return d.id === id ? Object.assign({}, d, { status: "processing" }) : d; }); });
      });
      finishIndexing(id);
    }
  };

  const replace = function (file) {
    if (!selected || !file) return;
    const ext = (file.name.split(".").pop() || "").toLowerCase();
    if (ALLOWED.indexOf(ext) === -1) {
      setUploadError({ file: file.name, message: "we cannot read ." + ext + " files. replace with pdf, word (.docx), plain text or markdown." });
      return;
    }
    setUploadError(null);
    const id = selected.id;
    setDocs(docs.map(function (d) {
      return d.id === id ? Object.assign({}, d, { name: file.name.toLowerCase(), format: ext, version: d.version + 1, status: "processing", passages: 0, sections: [], failure_reason: undefined, upload_date: "2026-12-09", uploaded_by: "Dana Whitfield" }) : d;
    }));
    setNotice("replacing " + selected.name + ". the old passages are removed before the new ones are indexed.");
    finishIndexing(id);
  };

  const reindex = function (doc) {
    setDocs(docs.map(function (d) { return d.id === doc.id ? Object.assign({}, d, { status: "processing", failure_reason: undefined }) : d; }));
    setNotice("reindexing " + doc.name + ": re-extracting, re-chunking and re-embedding on this server.");
    finishIndexing(doc.id);
  };

  const remove = function (doc) {
    setDocs(docs.filter(function (d) { return d.id !== doc.id; }));
    setSelectedId(null);
    setConfirming(false);
    setNotice(doc.name + " is deleted. its passages are no longer retrieved or cited in chat.");
  };

  const refresh = function () {
    setTableState("loading");
    later(900, function () { setTableState("ready"); setChecked("status checked just now"); });
  };

  const rows = docs.map(function (d) {
    return {
      id: d.id,
      name: d.name,
      status: d.status,
      formatLabel: FORMAT_WORD[d.format] || d.format,
      versionLabel: "v" + d.version,
      uploaded_by: d.uploaded_by,
      upload_date: d.upload_date,
    };
  });

  const count = function (s) { return docs.filter(function (d) { return d.status === s; }).length; };
  const passageTotal = docs.reduce(function (n, d) { return n + d.passages; }, 0);

  const headingFont = { fontFamily: brand.fontHeading };
  const focusable = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
  const focusStyle = { outlineColor: accent };
  const primaryBtn = { backgroundColor: ink, color: cream, borderRadius: "999px", outlineColor: accent };
  const quietBtn = { backgroundColor: "transparent", color: ink, border: "1px solid " + line, borderRadius: "999px", outlineColor: accent };

  const statusTint = function (s) {
    if (s === "indexed") return { backgroundColor: "color-mix(in srgb, " + ink + " 12%, " + cream + ")" };
    if (s === "failed") return { backgroundColor: flag };
    return { backgroundColor: "color-mix(in srgb, " + ink + " 5%, " + cream + ")", border: "1px solid " + line };
  };

  return (
    <div className="min-h-full px-5 py-8 sm:px-8 lg:px-10" style={{ backgroundColor: cream, color: ink, fontFamily: brand.fontBody }}>
      <style>{`
        @keyframes atriumRise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .atrium-rise { animation: atriumRise 260ms ease-out both; }
        @media (prefers-reduced-motion: reduce) { .atrium-rise { animation: none; } * { transition-duration: 1ms !important; } }
      `}</style>

      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <h1 className="text-4xl italic" style={headingFont}>Documents</h1>
            <p className="mt-3 text-base leading-relaxed" style={{ color: quiet }}>
              the shared corpus behind every answer in chat. admins add, replace, reindex and remove what staff can ask about.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <p className="text-xs" style={{ color: quiet }}>{checked}</p>
            <Button type="button" onClick={refresh} className={"h-11 px-5 text-sm " + focusable} style={quietBtn}>Refresh status</Button>
            <Button
              type="button"
              aria-pressed={employeeView}
              onClick={function () { setEmployeeView(!employeeView); setConfirming(false); }}
              className={"h-11 px-5 text-sm " + focusable}
              style={quietBtn}
            >
              {employeeView ? "Back to admin view" : "Preview employee view"}
            </Button>
          </div>
        </header>

        <div aria-live="polite" className="mt-6">
          {notice ? (
            <div className="atrium-rise flex items-start gap-3 px-6 py-4" style={{ backgroundColor: soft, borderRadius: "24px" }}>
              <CheckCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
              <p className="flex-1 text-sm leading-relaxed">{notice}</p>
              <button type="button" aria-label="Dismiss this message" onClick={function () { setNotice(""); }} className={"rounded-full p-2 " + focusable} style={focusStyle}>
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>

        {employeeView ? (
          <section className="atrium-rise mx-auto mt-10 max-w-2xl px-8 py-12 text-center" style={{ backgroundColor: soft, borderRadius: "200px 200px 24px 24px" }}>
            <h2 className="text-2xl italic" style={headingFont}>Document management is for admins</h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed" style={{ color: quiet }}>
              as a regular employee you can ask the knowledge base anything and keep your own history, but uploading, replacing, deleting and reindexing stay with the admins. dana whitfield and priya raman look after this corpus. ask them in the knowledge-base channel and they will add your file.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button type="button" onClick={function () { navigate("chat"); }} className={"h-12 px-7 text-sm " + focusable} style={primaryBtn}>Go to chat</Button>
              <Button type="button" onClick={function () { setEmployeeView(false); }} className={"h-12 px-7 text-sm " + focusable} style={quietBtn}>Back to admin view</Button>
            </div>
          </section>
        ) : (
          <React.Fragment>
            <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden sm:grid-cols-4" style={{ backgroundColor: line, borderRadius: "24px", fontVariantNumeric: "tabular-nums" }}>
              <div style={{ backgroundColor: soft }} className="px-6 py-5"><Stat label="indexed" value={String(count("indexed"))} hint="searchable now" /></div>
              <div style={{ backgroundColor: soft }} className="px-6 py-5"><Stat label="in processing" value={String(count("queued") + count("processing"))} hint="queued or embedding" /></div>
              <div style={{ backgroundColor: soft }} className="px-6 py-5"><Stat label="failed" value={String(count("failed"))} hint="needs a replacement" /></div>
              <div style={{ backgroundColor: soft }} className="px-6 py-5"><Stat label="passages" value={passageTotal.toLocaleString("en-CA")} hint="stored in pgvector" /></div>
            </div>

            <section
              className="mt-10 px-6 pb-10 pt-12 text-center sm:px-12"
              style={{ backgroundColor: panel, borderRadius: "220px 220px 24px 24px", transition: "background-color 150ms ease", outline: dragging ? "2px dashed " + accent : "none", outlineOffset: "-10px" }}
              onDragOver={function (e) { e.preventDefault(); setDragging(true); }}
              onDragLeave={function () { setDragging(false); }}
              onDrop={function (e) { e.preventDefault(); setDragging(false); accept(e.dataTransfer.files && e.dataTransfer.files[0]); }}
            >
              <h2 className="text-2xl italic" style={headingFont}>Add to the knowledge base</h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed" style={{ color: quiet }}>
                drop a file here, or choose one. we extract the text, split it into passages and embed them on this server. nothing is sent to an outside embedding service.
              </p>
              <div className="mt-7 flex flex-col items-center gap-3">
                <Button type="button" onClick={function () { pickRef.current && pickRef.current.click(); }} className={"h-14 px-10 text-base " + focusable} style={primaryBtn}>
                  <Upload size={18} aria-hidden="true" className="mr-2 inline" />Choose a file
                </Button>
                <p className="text-xs" style={{ color: quiet }}>pdf, word (.docx), plain text and markdown, up to {MAX_MB} mb. scanned images are not read: no ocr in this version.</p>
              </div>
              <Label htmlFor="doc-upload" className="sr-only">Upload a document</Label>
              <input id="doc-upload" ref={pickRef} type="file" className="sr-only" onChange={function (e) { accept(e.target.files && e.target.files[0]); e.target.value = ""; }} />
              {uploadError ? (
                <div role="alert" className="atrium-rise mx-auto mt-6 flex max-w-lg items-start gap-3 px-5 py-4 text-left" style={{ backgroundColor: flag, borderRadius: "20px" }}>
                  <AlertCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
                  <p className="text-sm leading-relaxed"><span className="font-semibold">{uploadError.file}</span> was not added. {uploadError.message}</p>
                </div>
              ) : null}
            </section>

            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              <section className="lg:col-span-2">
                <h2 className="text-xl italic" style={headingFont}>In the knowledge base</h2>
                <p className="mt-2 text-sm" style={{ color: quiet }}>pick a row to see its passages and the actions you can take.</p>
                <div className="mt-5" style={{ fontVariantNumeric: "tabular-nums" }}>
                  <DataTable
                    columns={COLUMNS}
                    rows={rows}
                    searchKeys={["name", "uploaded_by"]}
                    filterKey="status"
                    pageSize={8}
                    state={docs.length === 0 ? "empty" : tableState}
                    emptyText="nothing is indexed yet. upload a policy, playbook or bulletin and staff can ask about it in chat."
                    onRowClick={function (r) { setSelectedId(r.id); setConfirming(false); }}
                  />
                </div>
              </section>

              <aside aria-label="Document details">
                {selected ? (
                  <div className="atrium-rise px-7 py-8" style={{ backgroundColor: soft, borderRadius: "24px" }}>
                    <div className="flex items-start gap-3">
                      <FileText size={20} aria-hidden="true" className="mt-1 shrink-0" />
                      <div className="min-w-0">
                        <h2 className="break-words text-lg italic leading-snug" style={headingFont}>{selected.name}</h2>
                        <p className="mt-1 text-xs" style={{ color: quiet }}>{selected.id} · stored in s3, ca-central</p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <Badge className="px-3 py-1 text-xs" style={Object.assign({ borderRadius: "999px", color: ink }, statusTint(selected.status))}>
                        {selected.status === "failed" ? <AlertCircle size={13} aria-hidden="true" className="mr-1 inline" /> : null}
                        {selected.status}
                      </Badge>
                      <Badge className="px-3 py-1 text-xs" style={{ borderRadius: "999px", color: ink, border: "1px solid " + line, backgroundColor: "transparent" }}>v{selected.version}</Badge>
                      <Badge className="px-3 py-1 text-xs" style={{ borderRadius: "999px", color: ink, border: "1px solid " + line, backgroundColor: "transparent" }}>{FORMAT_WORD[selected.format]}</Badge>
                    </div>

                    <dl className="mt-6 space-y-3 text-sm" style={{ fontVariantNumeric: "tabular-nums" }}>
                      <div className="flex justify-between gap-4"><dt style={{ color: quiet }}>added by</dt><dd>{selected.uploaded_by}</dd></div>
                      <div className="flex justify-between gap-4"><dt style={{ color: quiet }}>uploaded</dt><dd>{selected.upload_date}</dd></div>
                      <div className="flex justify-between gap-4"><dt style={{ color: quiet }}>passages</dt><dd>{selected.passages > 0 ? selected.passages.toLocaleString("en-CA") : "none yet"}</dd></div>
                    </dl>

                    {selected.status === "failed" ? (
                      <p className="mt-6 px-5 py-4 text-sm leading-relaxed" style={{ backgroundColor: flag, borderRadius: "20px" }}>
                        <AlertCircle size={15} aria-hidden="true" className="mr-2 inline" />{selected.failure_reason}
                      </p>
                    ) : null}

                    {selected.status === "processing" || selected.status === "queued" ? (
                      <div className="mt-6 px-5 py-4 text-sm leading-relaxed" style={{ backgroundColor: "color-mix(in srgb, " + ink + " 5%, " + cream + ")", borderRadius: "20px" }}>
                        <p>{selected.status === "queued" ? "waiting its turn in the extraction queue." : "extracting text, chunking and embedding on the server."}</p>
                        <div className="mt-3 h-1.5 w-full overflow-hidden" style={{ backgroundColor: line, borderRadius: "999px" }}>
                          <div className="h-full" style={{ width: selected.status === "queued" ? "18%" : "64%", backgroundColor: accent, borderRadius: "999px", transition: "width 600ms ease" }} />
                        </div>
                      </div>
                    ) : null}

                    {selected.sections.length ? (
                      <div className="mt-6">
                        <h3 className="text-sm font-semibold">sections cited in chat</h3>
                        <ul className="mt-3 space-y-2 text-sm" style={{ color: quiet }}>
                          {selected.sections.map(function (s) { return <li key={s} className="leading-relaxed">{s}</li>; })}
                        </ul>
                      </div>
                    ) : null}

                    <div style={{ marginTop: "24px", marginBottom: "24px" }}><Separator /></div>

                    <Label htmlFor="doc-replace" className="sr-only">Replace this document with a new file</Label>
                    <input id="doc-replace" ref={replaceRef} type="file" className="sr-only" onChange={function (e) { replace(e.target.files && e.target.files[0]); e.target.value = ""; }} />

                    {confirming ? (
                      <div
                        className="atrium-rise px-5 py-5"
                        style={{ backgroundColor: flag, borderRadius: "20px" }}
                        onKeyDown={function (e) { if (e.key === "Escape") setConfirming(false); }}
                      >
                        <p className="text-sm leading-relaxed">
                          delete {selected.name} and its {selected.passages > 0 ? selected.passages.toLocaleString("en-CA") + " indexed passages" : "queued passages"}? answers will stop citing it straight away.
                        </p>
                        <div className="mt-4 flex gap-3">
                          <Button type="button" onClick={function () { remove(selected); }} className={"h-11 px-5 text-sm " + focusable} style={primaryBtn}>Yes, delete it</Button>
                          <Button type="button" ref={keepRef} onClick={function () { setConfirming(false); }} className={"h-11 px-5 text-sm " + focusable} style={quietBtn}>Keep it</Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-3">
                        <Button type="button" onClick={function () { replaceRef.current && replaceRef.current.click(); }} className={"h-11 px-5 text-sm " + focusable} style={primaryBtn}>
                          <Upload size={15} aria-hidden="true" className="mr-2 inline" />Replace file
                        </Button>
                        <Button
                          type="button"
                          disabled={selected.status === "processing" || selected.status === "queued"}
                          onClick={function () { reindex(selected); }}
                          className={"h-11 px-5 text-sm disabled:opacity-50 " + focusable}
                          style={quietBtn}
                        >
                          Reindex
                        </Button>
                        <Button type="button" onClick={function () { setConfirming(true); }} className={"h-11 px-5 text-sm " + focusable} style={quietBtn}>
                          <Trash size={15} aria-hidden="true" className="mr-2 inline" />Delete
                        </Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <Empty
                    title="Pick a document"
                    description="choose a row on the left to see its version, its passages and the sections chat cites from it."
                  />
                )}
              </aside>
            </div>
          </React.Fragment>
        )}

        <p className="mt-12 text-xs leading-relaxed" style={{ color: quiet }}>
          uploads, replacements, deletions and reindexing are written to the access log.{" "}
          <button type="button" onClick={function () { navigate("system-security"); }} className={"underline underline-offset-4 " + focusable} style={focusStyle}>
            review them in system &amp; security
          </button>
        </p>
      </div>
    </div>
  );
}
