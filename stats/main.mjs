import { writeFileSync } from "node:fs";
import { collect } from "./github.mjs";
import { activity, languages } from "./render.mjs";

const data = await collect();
const left = activity(data);
const right = languages(data);

const summary = `# GitHub Stats

These cards use the [GitHub GraphQL API](https://docs.github.com/en/graphql). The [refresh workflow](https://github.com/hoanghamhok/hoanghamhok/actions/workflows/profile-stats.yml) runs on demand and only commits changes when the displayed values change.

| Metric | Count | Scope |
| --- | ---: | --- |
| Public repositories | ${data.stats.repos} | All public repositories I own, including forks and this profile. |
| Commits | ${data.stats.commits} | Commits attributed to my GitHub account on the default branches of my public repositories, excluding forks. |
| Pull requests | ${data.stats.pullRequests} | Public pull requests I opened across GitHub, in any state. |
| Releases | ${data.stats.releases} | Releases in my public repositories, excluding forks. |
| Stars earned | ${data.stats.stars} | Stars on my public repositories, excluding forks. |

## Top Languages

GitHub reports language usage in bytes. The chart covers ${data.projects} public projects and excludes forks and this profile. GitHub counts Jupyter Notebook separately from Python.

| Language | Share of bytes |
| --- | ---: |
${data.languages.map(({ name, percent }) => "| " + name.replaceAll("|", "&#124;") + " | " + percent.toFixed(1) + "% |").join("\n")}

The longest bar represents the most common language. Each percentage uses the total bytes across all languages. Other combines languages outside the top five.
`;

for (const [file, value] of [
  ["../assets/github-stats.svg", left],
  ["../assets/top-languages.svg", right],
  ["README.md", summary],
])
  writeFileSync(new URL(file, import.meta.url), value);

console.log("Refreshed public metrics for", data.stats.repos, "repositories.");
