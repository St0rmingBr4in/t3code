import { describe, expect, it } from "vite-plus/test";

import {
  isOpen,
  opensByDefault,
  toggledSet,
  withDefaultOpen,
  workEntryIsOpen,
} from "./transcriptView";

describe("opensByDefault", () => {
  it("opens nothing in normal, thinking only in thinking, everything in verbose", () => {
    expect(opensByDefault("normal", "thinking")).toBe(false);
    expect(opensByDefault("thinking", "thinking")).toBe(true);
    expect(opensByDefault("thinking", "row")).toBe(false);
    expect(opensByDefault("thinking", "fold")).toBe(false);
    expect(opensByDefault("verbose", "fold")).toBe(true);
    expect(opensByDefault("verbose", "row")).toBe(true);
  });
});

describe("workEntryIsOpen", () => {
  const state = { expandedEntries: new Set(["opened"]), collapsedEntries: new Set(["closed"]) };

  it("keeps the user's own choice over the view", () => {
    expect(workEntryIsOpen(state, "normal", { id: "opened" })).toBe(true);
    expect(workEntryIsOpen(state, "verbose", { id: "closed" })).toBe(false);
  });

  it("opens thinking in thinking and every row in verbose", () => {
    expect(workEntryIsOpen(state, "thinking", { id: "a", itemType: "reasoning" })).toBe(true);
    expect(workEntryIsOpen(state, "thinking", { id: "a", itemType: "command_execution" })).toBe(
      false,
    );
    expect(workEntryIsOpen(state, "verbose", { id: "a", itemType: "command_execution" })).toBe(
      true,
    );
    expect(workEntryIsOpen(state, "normal", { id: "a", itemType: "reasoning" })).toBe(false);
  });
});

describe("withDefaultOpen", () => {
  it("keeps the opened set when the view opens nothing", () => {
    const opened = new Set(["a"]);
    expect(withDefaultOpen(opened, new Set(), ["b"], false)).toBe(opened);
  });

  it("opens every candidate the user did not close", () => {
    const result = withDefaultOpen(new Set(["a"]), new Set(["c"]), ["a", "b", "c"], true);
    expect([...result].toSorted()).toEqual(["a", "b"]);
  });
});

describe("toggledSet", () => {
  it("returns the same set when nothing changes", () => {
    const set = new Set(["a"]);
    expect(toggledSet(set, "a", true)).toBe(set);
    expect([...toggledSet(set, "a", false)]).toEqual([]);
  });
});

describe("isOpen", () => {
  it("lets the user's choice win over the default", () => {
    expect(isOpen(new Set(["a"]), new Set(), false, "a")).toBe(true);
    expect(isOpen(new Set(), new Set(["a"]), true, "a")).toBe(false);
    expect(isOpen(new Set(), new Set(), true, "a")).toBe(true);
    expect(isOpen(new Set(), new Set(), false, "a")).toBe(false);
  });
});
