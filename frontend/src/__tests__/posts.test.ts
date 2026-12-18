import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { adjacentPosts, headingsOf, loadPosts, parsePost, postsByTag, readingMinutes, tagsOf } from "@/lib/posts";

const file = (fm: Record<string, unknown>, body = "Hello world.") => {
  const lines = Object.entries(fm).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}: ${JSON.stringify(v)}`);
  return `---\n${lines.join("\n")}\n---\n${body}\n`;
};
const ok = { title: "A post", description: "About a post.", date: "2026-01-02", tags: ["design", "meta"] };

describe("parsePost", () => {
  it("returns validated frontmatter and the slug from the file name", () => {
    const post = parsePost("my-post.mdx", file(ok, "Body text."));
    expect(post).toMatchObject({ slug: "my-post", title: "A post", description: "About a post.", date: "2026-01-02", tags: ["design", "meta"], draft: false });
    expect(post.content.trim()).toBe("Body text.");
  });

  it("accepts an unquoted YAML date", () => {
    const raw = `---\ntitle: T\ndescription: D\ndate: 2026-03-04\ntags: [a]\n---\nx`;
    expect(parsePost("p.mdx", raw).date).toBe("2026-03-04");
  });

  it.each([
    ["title", { ...ok, title: "" }],
    ["description", { ...ok, description: undefined }],
    ["date", { ...ok, date: "2026-13-40" }],
    ["date", { ...ok, date: "yesterday" }],
    ["tags", { ...ok, tags: "design" }],
    ["tags", { ...ok, tags: ["Not A Slug"] }],
    ["draft", { ...ok, draft: "yes" }],
  ])("rejects a bad %s and names the file", (field, fm) => {
    expect(() => parsePost("bad.mdx", file(fm))).toThrow(new RegExp(`bad\\.mdx.*${field}`));
  });
});

describe("loadPosts", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "posts-"));
  beforeAll(() => {
    fs.writeFileSync(path.join(dir, "old.mdx"), file({ ...ok, title: "Old", date: "2026-01-01", tags: ["meta"] }));
    fs.writeFileSync(path.join(dir, "new.mdx"), file({ ...ok, title: "New", date: "2026-02-01", tags: ["design"] }));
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

  it("derives tags, tag pages and neighbours", () => {
    const posts = loadPosts(dir);
    expect(tagsOf(posts)).toEqual(["design", "meta"]);
    expect(postsByTag(posts, "meta").map(p => p.slug)).toEqual(["old"]);
    expect(adjacentPosts(posts, "new")).toEqual({ newer: undefined, older: posts[1] });
    expect(adjacentPosts(posts, "old")).toEqual({ newer: posts[0], older: undefined });
  });
});

describe("headingsOf", () => {
  it("lists h2 headings with slug ids, skips code fences and h3", () => {
    const md = "## Start here\n\n### Not this\n\n```sh\n## a comment\n```\n\n## Start here\n";
    expect(headingsOf(md)).toEqual([{ id: "start-here", text: "Start here" }, { id: "start-here-1", text: "Start here" }]);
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
