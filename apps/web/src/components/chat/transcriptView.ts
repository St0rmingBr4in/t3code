import type { TranscriptView } from "@t3tools/contracts/settings";

/** A timeline disclosure: a thinking row, or a tool or command row. */
export type TranscriptDisclosure = "thinking" | "row";

export function opensByDefault(view: TranscriptView, disclosure: TranscriptDisclosure): boolean {
  if (view === "verbose") return true;
  return view === "thinking" && disclosure === "thinking";
}

/** Whether a work row shows open: the user opened it, or the view opens it and the user did not close it. */
export function workEntryIsOpen(
  state: {
    readonly expandedEntries: ReadonlySet<string>;
    readonly collapsedEntries: ReadonlySet<string>;
  },
  view: TranscriptView,
  entry: { readonly id: string; readonly itemType?: string | undefined },
): boolean {
  if (state.expandedEntries.has(entry.id)) return true;
  return (
    opensByDefault(view, entry.itemType === "reasoning" ? "thinking" : "row") &&
    !state.collapsedEntries.has(entry.id)
  );
}
