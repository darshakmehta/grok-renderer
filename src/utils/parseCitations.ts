/**
 * parseCitations.ts
 *
 * Regex-based parser for XML-like <citation ...> tags that might appear in Grok output.
 * It extracts numeric ids (examples supported:
 *   <citation citation_id="1"></citation>
 *   <citation id="2"/>
 *   <citation citation_id='3'>some text</citation>
 * ) and replaces them with HTML superscript markers like <sup ...>[1]</sup>
 *
 * Returns an object with:
 * - text: processed text where tags have been replaced
 * - citations: unique, sorted numeric ids found
 * - error?: string (if parsing failed)
 */

export type ParseResult = {
  text: string;
  citations: number[];
  error?: string;
};

export function parseCitations(raw: string): ParseResult {
  // If there's nothing to parse, return early
  if (!raw || raw.trim() === '') {
    return { text: raw, citations: [] };
  }

  // Regex to find <citation ...> ... </citation> or self-closing <citation .../>
  // We try to capture numeric id in attributes: citation_id="1" or id="1"
  const tagRegex =
    /<\s*citation\b([^>]*)>(.*?)<\/\s*citation\s*>|<\s*citation\b([^>]*)\/\s*>/gis;

  const citationsSet = new Set<number>();
  let match;
  let result = raw;
  const replacements: { original: string; replacement: string }[] = [];

  // Iterate all matches
  while ((match = tagRegex.exec(raw)) !== null) {
    // match groups:
    // match[1] => attributes for non-self-closing
    // match[2] => inner text for non-self-closing
    // match[3] => attributes for self-closing
    const attrs = match[1] ?? match[3] ?? '';
    const original = match[0];

    // Find numeric id in attributes. accept citation_id or id
    const idMatch = /(?:citation_id|id)\s*=\s*["']?(\d+)["']?/i.exec(attrs);
    if (!idMatch) {
      // skip replacements if no numeric id; we'll just remove the tag and leave inner text
      const innerText = match[2] ?? '';
      replacements.push({ original, replacement: innerText });
      continue;
    }

    const id = Number(idMatch[1]);
    if (Number.isNaN(id)) {
      replacements.push({ original, replacement: match[2] ?? '' });
      continue;
    }

    // register id
    citationsSet.add(id);

    // create superscript replacement
    const supHtml = `<sup class="grok-sup-tooltip text-xs align-super text-blue-600 hover:underline cursor-pointer">[${id}]</sup>`;
    replacements.push({ original, replacement: supHtml });
  }

  // Apply replacements safely (avoid double replace by scanning original matches)
  for (const { original, replacement } of replacements) {
    result = result.replace(original, replacement);
  }

  // Basic validation: check for unclosed <citation or stray tags
  const openTagCount = (raw.match(/<\s*citation\b/gi) || []).length;
  const closeTagCount = (raw.match(/<\/\s*citation\s*>/gi) || []).length;
  const selfClosingCount = (raw.match(/<\s*citation\b[^>]*\/\s*>/gi) || [])
    .length;

  if (openTagCount !== closeTagCount + selfClosingCount) {
    return {
      text: raw,
      citations: [],
      error:
        'Invalid input format: citation tags appear to be malformed or mismatched. Please check your input.',
    };
  }

  const citations = Array.from(citationsSet).sort((a, b) => a - b);
  return { text: result, citations };
}
