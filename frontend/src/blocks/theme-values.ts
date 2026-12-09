import type { SlotTheme } from "./types";

export const slotTheme: SlotTheme = {
  "AuthForm": {
    "error": "text-xs text-red-600",
    "field": "flex flex-col gap-2",
    "form": "mt-10 flex flex-col gap-6",
    "input": "w-full rounded-full bg-[var(--brand-bg)] px-5 py-3 text-sm text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] shadow-sm outline-none transition hover:bg-[var(--brand-hover)] focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "label": "text-xs lowercase tracking-wide text-[var(--brand-fg-muted)]",
    "link": "text-sm lowercase text-[var(--brand-fg-muted)] underline underline-offset-4 transition hover:text-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "notice": "mt-6 rounded-[var(--brand-radius)] bg-[var(--brand-primary)]/5 px-5 py-4 text-center text-xs lowercase text-[var(--brand-fg-muted)]",
    "root": "mx-auto w-full max-w-md rounded-t-[50%] rounded-b-[var(--brand-radius)] bg-[var(--brand-surface)] px-10 pt-16 pb-10 shadow-md font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "sso": "mt-8 flex flex-col gap-3",
    "ssoButton": "w-full rounded-full bg-[var(--brand-primary)]/5 px-6 py-3 text-sm lowercase text-[var(--brand-fg)] shadow-sm transition hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "submit": "w-full rounded-full bg-[var(--brand-accent)] px-6 py-3 text-sm lowercase text-[var(--brand-surface)] shadow-sm transition hover:bg-[var(--brand-hover)] hover:text-[var(--brand-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    "title": "text-center text-3xl italic font-[family-name:var(--brand-font-heading)] text-[var(--brand-primary)]"
  },
  "DataForm": {
    "actions": "flex flex-wrap items-center justify-end gap-4 pt-4",
    "checkbox": "h-5 w-5 rounded-full bg-[var(--brand-bg)] text-[var(--brand-accent)] shadow-sm transition hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "error": "text-xs text-red-600",
    "field": "flex flex-col gap-2",
    "input": "w-full rounded-full bg-[var(--brand-bg)] px-5 py-3 text-sm text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] shadow-sm outline-none transition hover:bg-[var(--brand-hover)] focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "label": "text-xs lowercase tracking-wide text-[var(--brand-fg-muted)]",
    "notice": "rounded-[var(--brand-radius)] bg-[var(--brand-primary)]/5 px-5 py-4 text-xs lowercase text-[var(--brand-fg-muted)]",
    "root": "w-full rounded-[var(--brand-radius)] bg-[var(--brand-surface)] p-10 shadow-sm font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)] flex flex-col gap-8",
    "select": "w-full rounded-full bg-[var(--brand-bg)] px-5 py-3 text-sm text-[var(--brand-fg)] shadow-sm outline-none transition hover:bg-[var(--brand-hover)] focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "submit": "rounded-full bg-[var(--brand-accent)] px-8 py-3 text-sm lowercase text-[var(--brand-surface)] shadow-sm transition hover:bg-[var(--brand-hover)] hover:text-[var(--brand-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    "textarea": "w-full min-h-32 rounded-[var(--brand-radius)] bg-[var(--brand-bg)] px-5 py-4 text-sm text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] shadow-sm outline-none transition hover:bg-[var(--brand-hover)] focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
  },
  "DataList": {
    "action": "rounded-full bg-[var(--brand-accent)] px-5 py-2 text-xs lowercase text-[var(--brand-surface)] shadow-sm transition hover:bg-[var(--brand-hover)] hover:text-[var(--brand-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]",
    "badge": "rounded-full bg-[var(--brand-primary)]/10 px-3 py-1 text-xs lowercase text-[var(--brand-fg)]",
    "empty": "py-16 text-center text-sm lowercase text-[var(--brand-fg-muted)]",
    "error": "py-8 text-center text-sm text-red-600",
    "image": "h-16 w-16 shrink-0 rounded-full object-cover shadow-sm",
    "item": "flex items-center gap-5 rounded-[var(--brand-radius)] bg-[var(--brand-bg)] p-5 shadow-sm transition cursor-pointer hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "itemMeta": "ml-auto text-xs lowercase text-[var(--brand-fg-muted)]",
    "itemSubtitle": "text-sm lowercase text-[var(--brand-fg-muted)]",
    "itemTitle": "text-lg italic font-[family-name:var(--brand-font-heading)] text-[var(--brand-primary)]",
    "list": "mt-6 flex flex-col gap-4",
    "root": "w-full rounded-[var(--brand-radius)] bg-[var(--brand-surface)] p-8 shadow-sm font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "search": "w-full rounded-full bg-[var(--brand-bg)] px-5 py-3 text-sm text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] shadow-sm outline-none transition hover:bg-[var(--brand-hover)] focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "skeleton": "h-20 w-full animate-pulse rounded-[var(--brand-radius)] bg-[var(--brand-primary)]/10"
  },
  "DataTable": {
    "cell": "px-6 py-4 text-[var(--brand-fg)] first:rounded-l-[var(--brand-radius)] last:rounded-r-[var(--brand-radius)]",
    "empty": "px-6 py-16 text-center text-sm lowercase text-[var(--brand-fg-muted)]",
    "error": "px-6 py-8 text-center text-sm text-red-600",
    "filter": "rounded-full bg-[var(--brand-bg)] px-5 py-3 text-sm lowercase text-[var(--brand-fg)] shadow-sm outline-none transition hover:bg-[var(--brand-hover)] focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "head": "bg-[var(--brand-primary)]/5",
    "headCell": "px-6 py-4 text-xs lowercase tracking-wide text-[var(--brand-fg-muted)] font-[family-name:var(--brand-font-heading)] first:rounded-l-full last:rounded-r-full",
    "pageButton": "rounded-full bg-[var(--brand-bg)] px-4 py-2 text-sm text-[var(--brand-fg)] shadow-sm transition hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] disabled:opacity-40",
    "pagination": "flex items-center justify-end gap-3 pt-6",
    "root": "w-full rounded-[var(--brand-radius)] bg-[var(--brand-surface)] p-6 shadow-sm font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "row": "bg-[var(--brand-bg)] shadow-sm transition cursor-pointer hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "search": "flex-1 min-w-56 rounded-full bg-[var(--brand-bg)] px-5 py-3 text-sm text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] shadow-sm outline-none transition hover:bg-[var(--brand-hover)] focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "skeleton": "h-12 w-full animate-pulse rounded-[var(--brand-radius)] bg-[var(--brand-primary)]/10",
    "table": "w-full border-separate border-spacing-y-2 text-left text-sm",
    "toolbar": "flex flex-wrap items-center gap-4 pb-6"
  }
};
