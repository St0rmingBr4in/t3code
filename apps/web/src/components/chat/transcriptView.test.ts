import { describe, expect, it } from "vite-plus/test";

import { opensByDefault, workEntryIsOpen } from "./transcriptView";

describe("opensByDefault", () => {
  it("opens nothing in normal, thinking only in thinking, everything in verbose", () => {
    expect(opensByDefault("normal", "thinking")).toBe(false);
    expect(opensByDefault("thinking", "thinking")).toBe(true);
    expect(opensByDefault("thinking", "row")).toBe(false);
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
