import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { adjacentPosts, loadPosts, parsePost, readingMinutes } from "@/lib/posts";

const file = (fm: Record<string, unknown>, body = "Hello world.") => {
  const lines = Object.entries(fm).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}: ${JSON.stringify(v)}`);
  return `---\n${lines.join("\n")}\n---\n${body}\n`;
};
const ok = { title: "A post", description: "About a post.", date: "2026-01-02" };

describe("parsePost", () => {
  it("returns validated frontmatter and the slug from the file name", () => {
    const post = parsePost("my-post.mdx", file(ok, "Body text."));
    expect(post).toMatchObject({ slug: "my-post", title: "A post", description: "About a post.", date: "2026-01-02", draft: false });
    expect(post.content.trim()).toBe("Body text.");
  });

  it("accepts an unquoted YAML date", () => {
    const raw = `---\ntitle: T\ndescription: D\ndate: 2026-03-04\n---\nx`;
    expect(parsePost("p.mdx", raw).date).toBe("2026-03-04");
  });

  it("rejects a file with no frontmatter block, or one that is not key: value lines", () => {
    expect(() => parsePost("p.mdx", "Just text.")).toThrow(/p\.mdx.*frontmatter/);
    expect(() => parsePost("p.mdx", "---\n- a\n- b\n---\nx")).toThrow(/p\.mdx.*frontmatter/);
    expect(() => parsePost("p.mdx", "---\n---\nx")).toThrow(/p\.mdx.*title/);
  });

  it("reads Windows line endings and keeps the body after the block", () => {
    const raw = "---\r\ntitle: T\r\ndescription: D\r\ndate: 2026-03-04\r\n---\r\nBody --- here\r\n";
    const post = parsePost("p.mdx", raw);
    expect(post.title).toBe("T");
    expect(post.content).toBe("Body --- here\r\n");
  });

  it("keeps an unquoted date as the text that was written", () => {
    const raw = (d: string) => `---\ntitle: T\ndescription: D\ndate: ${d}\n---\nx`;
    expect(parsePost("p.mdx", raw("2026-03-04")).date).toBe("2026-03-04");
    expect(() => parsePost("p.mdx", raw("2026-02-30"))).toThrow(/p\.mdx.*date.*real date/);
    expect(() => parsePost("p.mdx", raw("2026-13-01"))).toThrow(/p\.mdx.*date/);
  });

  it.each(["My Post.mdx", "a.b.mdx", "Upper.mdx", "-lead.mdx", "dou--ble.mdx"])("rejects the file name %s as a slug", (name) => {
    expect(() => parsePost(name, file(ok))).toThrow(new RegExp(`${name.replace(/\./g, "\\.")}.*file name`));
  });

  it("accepts hyphenated lowercase file names", () => {
    expect(parsePost("static-export-2.mdx", file(ok)).slug).toBe("static-export-2");
  });

  it.each([
    ["title", { ...ok, title: "" }],
    ["description", { ...ok, description: undefined }],
    ["date", { ...ok, date: "2026-13-40" }],
    ["date", { ...ok, date: "yesterday" }],
    ["draft", { ...ok, draft: "yes" }],
  ])("rejects a bad %s and names the file", (field, fm) => {
    expect(() => parsePost("bad.mdx", file(fm))).toThrow(new RegExp(`bad\\.mdx.*${field}`));
  });
});

describe("loadPosts", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "posts-"));
  beforeAll(() => {
    fs.writeFileSync(path.join(dir, "old.mdx"), file({ ...ok, title: "Old", date: "2026-01-01" }));
    fs.writeFileSync(path.join(dir, "new.mdx"), file({ ...ok, title: "New", date: "2026-02-01" }));
    fs.writeFileSync(path.join(dir, "wip.mdx"), file({ ...ok, title: "Wip", date: "2026-03-01", draft: true }));
    fs.writeFileSync(path.join(dir, "notes.txt"), "ignored");
  });
  afterAll(() => fs.rmSync(dir, { recursive: true, force: true }));

  it("excludes drafts and non-mdx files, newest first", () => {
    expect(loadPosts(dir).map(p => p.slug)).toEqual(["new", "old"]);
  });

  it("rejects two posts with the same slug", () => {
    const d2 = fs.mkdtempSync(path.join(os.tmpdir(), "posts-"));
    fs.writeFileSync(path.join(d2, "a.mdx"), file(ok));
    fs.writeFileSync(path.join(d2, "a.md"), file(ok));
    expect(() => loadPosts(d2)).toThrow(/duplicate/i);
    fs.rmSync(d2, { recursive: true, force: true });
  });

  it("finds the neighbours of a post", () => {
    const posts = loadPosts(dir);
    expect(adjacentPosts(posts, "new")).toEqual({ newer: undefined, older: posts[1] });
    expect(adjacentPosts(posts, "old")).toEqual({ newer: posts[0], older: undefined });
  });
});

describe("readingMinutes", () => {
  it("rounds up at 200 words per minute, at least 1", () => {
    expect(readingMinutes("word ".repeat(10))).toBe(1);
    expect(readingMinutes("word ".repeat(401))).toBe(3);
  });
});

describe("the real content/posts folder", () => {
  it("parses, has at least one published post and no draft", () => {
    const posts = loadPosts();
    expect(posts.length).toBeGreaterThan(0);
    expect(posts.every(p => !p.draft)).toBe(true);
  });
});
