import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "bun:test";

const STYLES_DIR = join(import.meta.dir, "..", "client", "src", "styles");
const THEMES = ["dark", "light", "vice"] as const;
type Theme = (typeof THEMES)[number];
const TOKEN_FILES = ["tokens.css", "diff.css", "search.css"] as const;

function parseThemeTokens(css: string, theme: Theme): Record<string, string> {
  const escaped = theme.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const blockRe = new RegExp(`:root\\[data-theme="${escaped}"\\]\\s*\\{([^}]*)\\}`, "g");
  const out: Record<string, string> = {};
  for (const match of css.matchAll(blockRe)) {
    const body = match[1] ?? "";
    for (const decl of body.matchAll(/(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})\b/g)) {
      out[decl[1]!] = decl[2]!.toLowerCase();
    }
  }
  return out;
}

function loadThemeMap(): Record<Theme, Record<string, string>> {
  const combined = TOKEN_FILES.map((file) => readFileSync(join(STYLES_DIR, file), "utf8")).join("\n");
  return {
    dark: parseThemeTokens(combined, "dark"),
    light: parseThemeTokens(combined, "light"),
    vice: parseThemeTokens(combined, "vice"),
  };
}

function relativeLuminance(hex: string): number {
  const n = Number.parseInt(hex.slice(1), 16);
  const channels = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0]! + 0.7152 * channels[1]! + 0.0722 * channels[2]!;
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const themes = loadThemeMap();

describe("theme token parity and WCAG contrast", () => {
  test("defines the exact same 37 tokens for dark, light, and vice", () => {
    const darkKeys = Object.keys(themes.dark).sort();
    expect(darkKeys.length).toBe(37);
    for (const theme of THEMES) {
      expect(Object.keys(themes[theme]).sort()).toEqual(darkKeys);
    }
  });

  for (const theme of THEMES) {
    test(`${theme} theme keeps core text, diff, badge, and cursor contrast readable`, () => {
      const t = themes[theme];
      const corePairs: Array<[string, string, number]> = [
        ["--text", "--bg", 7.0],
        ["--text", "--surface", 7.0],
        ["--text", "--surface-2", 7.0],
        ["--muted", "--bg", 4.5],
        ["--muted", "--surface", 4.5],
        ["--accent", "--bg", 4.5],
        ["--accent", "--surface", 4.5],
        ["--cursor", "--bg", 4.1],
        ["--cursor", "--add-bg", 4.1],
        ["--cursor", "--del-bg", 4.1],
        ["--text", "--add-bg", 4.5],
        ["--text", "--del-bg", 4.5],
        ["--add-text", "--add-bg", 4.5],
        ["--del-text", "--del-bg", 4.5],
        ["--mod-badge-text", "--mod-badge-bg", 4.5],
        ["--ren-badge-text", "--ren-badge-bg", 4.5],
        ["--text", "--match-bg", 4.5],
        ["--text", "--match-active-bg", 3.5],
      ];
      for (const [fg, bg, min] of corePairs) {
        const ratio = contrastRatio(t[fg]!, t[bg]!);
        expect(ratio, `${theme}: ${fg} (${t[fg]}) on ${bg} (${t[bg]}) = ${ratio.toFixed(2)}:1 < ${min}`).toBeGreaterThanOrEqual(min);
      }
    });
  }

  test("vice theme passes WCAG AA across on-accent and all 9 syntax tokens on base, add, and del rows", () => {
    const t = themes.vice;
    expect(contrastRatio(t["--on-accent"]!, t["--accent"]!)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(t["--on-accent"]!, t["--accent-hover"]!)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(t["--dim"]!, t["--bg"]!)).toBeGreaterThanOrEqual(3.5);
    expect(contrastRatio(t["--dim"]!, t["--surface"]!)).toBeGreaterThanOrEqual(3.5);
    expect(contrastRatio(t["--text"]!, t["--match-active-bg"]!)).toBeGreaterThanOrEqual(4.5);

    const syntaxTokens = [
      "--syn-keyword",
      "--syn-string",
      "--syn-number",
      "--syn-comment",
      "--syn-func",
      "--syn-attr",
      "--syn-type",
      "--syn-tag",
      "--syn-meta",
    ];
    for (const syn of syntaxTokens) {
      for (const bg of ["--bg", "--add-bg", "--del-bg"]) {
        const ratio = contrastRatio(t[syn]!, t[bg]!);
        expect(ratio, `vice: ${syn} (${t[syn]}) on ${bg} (${t[bg]}) = ${ratio.toFixed(2)}:1 < 4.5`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
});
