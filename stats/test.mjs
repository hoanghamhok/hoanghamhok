import { test } from "node:test";
import assert from "node:assert/strict";
import { collect, shares, summarize } from "./github.mjs";
import { activity, languages } from "./render.mjs";

function repository(name, size, overrides = {}) {
  return {
    name,
    isPrivate: false,
    isFork: false,
    stargazerCount: 3,
    releases: { totalCount: 2 },
    defaultBranchRef: { target: { history: { totalCount: 8 } } },
    languages: { totalSize: size, edges: [{ size, node: { name: "Python" } }] },
    ...overrides,
  };
}

test("counts owned forks but excludes their activity and excludes profile bytes", () => {
  const result = summarize(
    [
      repository("fork", 999, { isFork: true }),
      repository("hoanghamhok", 777),
      repository("example", 40),
      repository("empty", 0, { defaultBranchRef: null }),
    ],
    4,
  );
  assert.deepEqual(result.stats, { repos: 4, stars: 9, releases: 6, commits: 16, pullRequests: 4 });
  assert.equal(result.projects, 2);
  assert.deepEqual(result.languages, [{ name: "Python", percent: 100 }]);
});

test("follows pages without double-counting and keeps GitHub account attribution", async () => {
  let calls = 0;
  const result = await collect(async (document, variables) => {
    calls++;
    if (calls === 1) return { user: { id: "test-user" }, search: { issueCount: 1 } };
    assert.equal(variables.author, "test-user");
    assert.equal(variables.cursor, calls === 2 ? null : "next");
    return {
      user: {
        repositories: {
          totalCount: 2,
          nodes: [repository("project" + calls, 15)],
          pageInfo: { hasNextPage: calls === 2, endCursor: "next" },
        },
      },
    };
  });
  assert.equal(calls, 3);
  assert.equal(result.stats.commits, 16);
});

test("incomplete, empty or private results never replace the last good cards", async () => {
  const bad = repository("private", 12, { isPrivate: true });
  assert.throws(() => summarize([bad], 0));
  assert.throws(() => summarize([repository("empty", 0)], 0));
  const partial = repository("partial", 100);
  partial.languages.totalSize++;
  assert.throws(() => summarize([partial], 0));
  await assert.rejects(
    collect(async (d) =>
      d.includes("Overview")
        ? { user: { id: "x" }, search: { issueCount: 2 } }
        : { user: { repositories: { totalCount: 1, nodes: [], pageInfo: { hasNextPage: false } } } },
    ),
  );
});

test("sorts by bytes, groups the tail, and balances rounding to 100 percent", () => {
  const entries = [..."abcdefg"].map((name) => [name, 10]);
  const rows = shares(new Map(entries.reverse()));
  assert.deepEqual(
    rows.map((r) => r.name),
    ["a", "b", "c", "d", "e", "Other"],
  );
  assert.equal(
    rows.reduce((sum, row) => sum + Math.round(row.percent * 10), 0),
    1000,
  );
  assert.equal(rows[5].percent, 28.5);
});

test("the card marks up names safely and reports all five metrics", () => {
  const data = summarize([repository("demo", 30)], 2);
  data.languages[0].name = "A&B <C>";
  assert.ok(languages(data).includes("A&amp;B &lt;C&gt;"));
  assert.match(
    activity(data),
    /Public repositories 1, Commits 8, Pull requests 2, Releases 2, Stars earned 3/,
  );
});
