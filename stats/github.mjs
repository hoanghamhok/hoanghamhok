// Only public, user-owned repositories are requested. All counts are cumulative.
const login = "hoanghamhok";
const endpoint = "https://api.github.com/graphql";

async function query(document, variables = {}) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is required for a live refresh.");
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
      "User-Agent": "hoanghamhok-profile",
    },
    body: JSON.stringify({ query: document, variables: { login, ...variables } }),
    signal: AbortSignal.timeout(45000),
  });
  if (!response.ok) throw new Error("GitHub API returned " + response.status);
  const { data, errors } = await response.json();
  if (errors?.length) throw new Error(errors.map((e) => e.message).join(" / "));
  if (!data?.user) throw new Error("GitHub returned no profile data.");
  return data;
}

const overview = `
  query Overview($login: String!, $search: String!) {
    user(login: $login) { id }
    search(type: ISSUE, query: $search, first: 1) { issueCount }
  }`;

const inventory = `
  query Inventory($login: String!, $author: ID!, $cursor: String) {
    user(login: $login) {
      repositories(first: 25, after: $cursor, privacy: PUBLIC, ownerAffiliations: [OWNER],
                   orderBy: {field: NAME, direction: ASC}) {
        totalCount
        pageInfo { hasNextPage endCursor }
        nodes {
          name isFork isPrivate stargazerCount
          releases(first: 1) { totalCount }
          defaultBranchRef {
            target { ... on Commit { history(first: 1, author: {id: $author}) { totalCount } } }
          }
          languages(first: 100, orderBy: {field: SIZE, direction: DESC}) {
            totalSize
            edges { size node { name } }
          }
        }
      }
    }
  }`;

export async function collect(run = query) {
  const { user, search } = await run(overview, { search: "is:public is:pr author:" + login });
  const repos = [];
  let cursor = null,
    count;
  do {
    const page = await run(inventory, { author: user.id, cursor });
    const { nodes, pageInfo, totalCount } = page.user.repositories;
    if (count !== undefined && totalCount !== count)
      throw new Error("Repository count changed during refresh.");
    count = totalCount;
    repos.push(...nodes);
    cursor = pageInfo.hasNextPage ? pageInfo.endCursor : null;
  } while (cursor);
  if (!count || repos.length !== count || new Set(repos.map((r) => r.name)).size !== count)
    throw new Error("Incomplete repository list.");
  return summarize(repos, search.issueCount);
}

export function summarize(repos, pullRequests) {
  let commits = 0,
    releases = 0,
    stars = 0,
    projects = 0;
  const bytes = new Map();
  for (const repo of repos) {
    if (repo.isPrivate !== false) throw new Error("Expected a public repository.");
    if (repo.isFork) continue;
    if (repo.defaultBranchRef) commits += repo.defaultBranchRef.target.history.totalCount;
    releases += repo.releases.totalCount;
    stars += repo.stargazerCount;
    if (repo.name.toLowerCase() === login) continue;
    projects++;
    const { edges, totalSize } = repo.languages;
    if (edges.reduce((n, e) => n + e.size, 0) !== totalSize)
      throw new Error("Incomplete language totals for " + repo.name);
    for (const { size, node } of edges) bytes.set(node.name, (bytes.get(node.name) ?? 0) + size);
  }
  const stats = { repos: repos.length, commits, pullRequests, releases, stars };
  if (!Object.values(stats).every((n) => Number.isSafeInteger(n) && n >= 0))
    throw new Error("Invalid activity counts.");
  const languages = shares(bytes);
  return { stats, languages, projects };
}

// Allocate tenths by largest remainder so the displayed shares sum to 100.0%.
export function shares(bytes) {
  const sorted = [...bytes]
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "en"));
  const total = sorted.reduce((n, [, size]) => n + size, 0);
  if (!Number.isSafeInteger(total) || !total) throw new Error("No usable language data.");
  const top = sorted.slice(0, 5);
  if (sorted.length > 5) top.push(["Other", sorted.slice(5).reduce((n, e) => n + e[1], 0)]);
  const rows = top.map(([name, size]) => ({
    name,
    tenths: Math.floor((1000 * size) / total),
    remaining: (1000 * size) % total,
  }));
  const spare = 1000 - rows.reduce((sum, row) => sum + row.tenths, 0);
  for (const row of [...rows].sort((a, b) => b.remaining - a.remaining).slice(0, spare)) row.tenths++;
  return rows.map(({ name, tenths }) => ({ name, percent: tenths / 10 }));
}
