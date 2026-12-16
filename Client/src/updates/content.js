// Each published Markdown file contains a title, date, category, summary and plain Markdown paragraphs.
const files = import.meta.glob("./*.md", { eager: true, query: "?raw", import: "default" });
export const categories = ["Announcements", "Data releases", "Research & Collaboration", "Platform updates"];
export const updates = Object.entries(files).flatMap(([path, raw]) => {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return [];
  const meta = Object.fromEntries(match[1].split(/\r?\n/).map(line => {
    const i = line.indexOf(":");
    return i < 0 ? ["", ""] : [line.slice(0,i).trim(), line.slice(i+1).trim()];
  }));
  if (!meta.title || !meta.summary || !/^\d{4}-\d{2}-\d{2}$/.test(meta.date || "") || !categories.includes(meta.category) || meta.draft === "true") return [];
  return [{ ...meta, slug: path.split("/").pop().replace(/\.md$/, ""), body: match[2].trim() }];
}).sort((a,b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
export const formatDate = date => new Intl.DateTimeFormat("en", {year:"numeric",month:"short",day:"numeric",timeZone:"UTC"}).format(new Date(date+"T00:00:00Z"));
