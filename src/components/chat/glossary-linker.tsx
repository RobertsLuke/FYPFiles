import type { GlossaryEntry } from "../../core/models";

/**
 * Build a single regex that matches any glossary term or alias.
 * Case-insensitive, word-boundary aware, longest-first.
 */
function buildGlossaryMatcher(glossary: GlossaryEntry[]): {
  regex: RegExp;
  lookup: Map<string, GlossaryEntry>;
} {
  const lookup = new Map<string, GlossaryEntry>();
  const patterns: string[] = [];

  for (const entry of glossary) {
    const allForms = [entry.term, ...(entry.aliases ?? [])];
    for (const form of allForms) {
      lookup.set(form.toLowerCase(), entry);
      patterns.push(form.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    }
  }

  // Sort longest-first so multi-word terms match before shorter substrings
  patterns.sort((a, b) => b.length - a.length);

  const regex = new RegExp(`\\b(${patterns.join("|")})\\b`, "gi");
  return { regex, lookup };
}

/**
 * Pre-process a markdown content string: replace first occurrence of each
 * glossary term with a markdown link using a `glossary:` protocol.
 *
 * e.g. "TEM" becomes "[TEM](glossary:<encoded JSON>)"
 *
 * react-markdown then parses these as links, and a custom `a` component
 * renders them as GlossaryTooltip elements.
 */
export function preprocessGlossary(
  content: string,
  glossary: GlossaryEntry[],
): string {
  if (!glossary || glossary.length === 0) return content;

  const { regex, lookup } = buildGlossaryMatcher(glossary);
  const seen = new Set<string>();

  return content.replace(regex, (matchedText) => {
    const entry = lookup.get(matchedText.toLowerCase());
    if (!entry) return matchedText;

    const termKey = entry.term.toLowerCase();
    if (seen.has(termKey)) return matchedText;
    seen.add(termKey);

    const data = encodeURIComponent(
      JSON.stringify({ term: entry.term, def: entry.definition }),
    );
    return `[${matchedText}](glossary:${data})`;
  });
}
