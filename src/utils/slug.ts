/** Heading text to an anchor id. The remark plugin that sets the ids and the outline that links to them both use it. */
export const slugify = (text: string): string => text
  .toLowerCase()
  .replace(/[`*_]/g, "")
  .replace(/&/g, " and ")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");

/** Makes ids unique by suffixing repeats, in document order. */
export const uniqueSlugger = () => {
  const seen = new Map<string, number>();
  return (text: string) => {
    const base = slugify(text) || "section";
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count ? `${base}-${count}` : base;
  };
};

export type OutlineItem = { id: string; text: string; };

/** The `##` headings of an MDX body, outside code fences, with the ids the remark plugin gives them. */
export const outlineFromMarkdown = (raw: string): OutlineItem[] => {
  const slug = uniqueSlugger();
  let inFence = false;
  const items: OutlineItem[] = [];
  raw.split("\n").forEach((line) => {
    if (line.trimStart().startsWith("```")) inFence = !inFence;
    const match = !inFence && /^##\s+(.+?)\s*$/.exec(line);
    if (match) {
      const text = match[1].replace(/[`*_]/g, "");
      items.push({
        id: slug(match[1]),
        text 
      });
    }
  });
  return items;
};
