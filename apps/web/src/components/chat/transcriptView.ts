import type { TranscriptView } from "@t3tools/contracts/settings";

/** A timeline disclosure: a thinking row, a tool or command row, or a fold of several rows. */
export type TranscriptDisclosure = "thinking" | "row" | "fold";

export function opensByDefault(view: TranscriptView, disclosure: TranscriptDisclosure): boolean {
  if (view === "verbose") return true;
  return view === "thinking" && disclosure === "thinking";
}

/** Open when the user opened it, or when the view opens it by default and the user did not close it. */
export function isOpen<T>(
  opened: ReadonlySet<T>,
  closed: ReadonlySet<T>,
  openByDefault: boolean,
  id: T,
): boolean {
  return opened.has(id) || (openByDefault && !closed.has(id));
}

export function workEntryIsOpen(
  state: {
    readonly expandedEntries: ReadonlySet<string>;
    readonly collapsedEntries: ReadonlySet<string>;
  },
  view: TranscriptView,
  entry: { readonly id: string; readonly itemType?: string | undefined },
): boolean {
  return isOpen(
    state.expandedEntries,
    state.collapsedEntries,
    opensByDefault(view, entry.itemType === "reasoning" ? "thinking" : "row"),
    entry.id,
  );
}

/** Records a row the user opened or closed, so the view's default no longer decides it. */
export function setEntryOpen(
  state: { readonly expandedEntries: Set<string>; readonly collapsedEntries: Set<string> },
  id: string,
  open: boolean,
): void {
  if (open) {
    state.expandedEntries.add(id);
    state.collapsedEntries.delete(id);
  } else {
    state.expandedEntries.delete(id);
    state.collapsedEntries.add(id);
  }
}

/** Open ids are the user's explicit opens plus, when the view opens this kind, every id they did not close. */
export function withDefaultOpen<T>(
  opened: ReadonlySet<T>,
  closed: ReadonlySet<T>,
  candidates: Iterable<T>,
  openByDefault: boolean,
): ReadonlySet<T> {
  if (!openByDefault) return opened;
  let result: Set<T> | null = null;
  for (const id of candidates) {
    if (opened.has(id) || closed.has(id)) continue;
    result ??= new Set(opened);
    result.add(id);
  }
  return result ?? opened;
}

/** The set with `id` present or absent; the same set when nothing changes, so state updates bail out. */
export function toggledSet<T>(set: ReadonlySet<T>, id: T, present: boolean): ReadonlySet<T> {
  if (set.has(id) === present) return set;
  const next = new Set(set);
  if (present) next.add(id);
  else next.delete(id);
  return next;
}
