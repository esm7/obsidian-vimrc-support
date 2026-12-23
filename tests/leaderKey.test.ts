import { parseLeaderDirective, substituteLeader } from "utils/leaderKey";
import { describe, test, expect } from "vitest";

describe("parseLeaderDirective", () => {
  test.each([
    ['let mapleader = ","', ","],
    ["let mapleader = ','", ","],
    ['LET MapLeader=";"', ";"],
    ['let mapleader = "<Space>"', "<Space>"],
  ])("parses %s", (line, expected) => {
    expect(parseLeaderDirective(line)).toBe(expected);
  });

  test.each([
    ['let mapleader = " "', "<Space>"],
    ["let mapleader = ' '", "<Space>"],
    ['let mapleader = "  "', "<Space><Space>"],
  ])("converts literal spaces to <Space> in %s", (line, expected) => {
    expect(parseLeaderDirective(line)).toBe(expected);
  });

  test.each(["nmap <leader>w :w<CR>", 'let foo = " "', 'let mapleader = ""'])(
    "ignores %s",
    (line) => {
      expect(parseLeaderDirective(line)).toBeNull();
    }
  );
});

describe("substituteLeader", () => {
  test("replaces every <leader>, ignoring case", () => {
    expect(substituteLeader("nmap <Leader>a <LEADER>b", ",")).toBe("nmap ,a ,b");
  });

  test("leaves non-mapping commands alone", () => {
    const line = "exmap foo obcommand <leader>";
    expect(substituteLeader(line, ",")).toBe(line);
  });

  test("keeps the mapped keys in one argument when the leader is a space", () => {
    const leader = parseLeaderDirective('let mapleader = " "');
    const line = substituteLeader("nmap <leader>w :obcommand editor:save-file<CR>", leader);
    expect(line).toBe("nmap <Space>w :obcommand editor:save-file<CR>");
  });
});
