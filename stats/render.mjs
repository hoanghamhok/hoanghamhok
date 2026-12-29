import { icon, panorama, title } from "./art.mjs";

const colors = ["#75d6ff", "#ffc174", "#b79cee", "#7ce1bb", "#ff8a87", "#8fa8c5"];
const fields = [
  ["repos", "Public repositories", "#ffcd72"],
  ["commits", "Commits", "#70e7c0"],
  ["pullRequests", "Pull requests", "#bfabfc"],
  ["releases", "Releases", "#fa8871"],
  ["stars", "Stars earned", "#ffcd72"],
];
const escape = (value) =>
  String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
function text(x, y, value, color = "#e0ebf7", size = 15, side = "start") {
  return (
    '<text x="' +
    x +
    '" y="' +
    y +
    '" font-size="' +
    size +
    '" fill="' +
    color +
    '" text-anchor="' +
    side +
    '" font-weight="' +
    (side === "end" ? 700 : 500) +
    '">' +
    escape(value) +
    "</text>"
  );
}
function card(kind, name, sprite, description, rows) {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="248" viewBox="-2 -3 400 248" role="img" aria-labelledby="title desc">',
    '<title id="title">' + name + "</title>",
    '<desc id="desc">' + escape(description) + "</desc>",
    '<defs><clipPath id="frame"><rect width="396" height="242" rx="8"/></clipPath></defs>',
    '<g clip-path="url(#frame)">',
    '<rect width="396" height="242" fill="#152338"/>',
    '<g shape-rendering="crispEdges">',
    panorama(kind),
    icon(sprite, 18, 16),
    title(name.toUpperCase(), 63, 23),
    "</g>",
    '<g font-family="Consolas, Liberation Mono, Menlo, monospace">',
    rows.join("\n"),
    "</g></g>",
    '<rect x=".5" y=".5" width="395" height="241" rx="8" fill="none" stroke="#3a5069"/>',
    "</svg>",
    "",
  ].join("\n");
}

export function activity(data) {
  const summary = fields.map(([key, label]) => label + " " + data.stats[key]).join(", ");
  const rows = fields.map(([key, label, color], i) => {
    const y = 88 + i * 32;
    const number = data.stats[key].toLocaleString("en-US");
    const start = 66 + label.length * 9,
      end = 365 - number.length * 10;
    return [
      icon(key, 20, y - 14, 1.65),
      text(54, y, label),
      end > start
        ? '<path d="M' +
          start +
          " " +
          (y - 3) +
          "H" +
          end +
          '" stroke="#445973" stroke-dasharray="2 5" stroke-width="2"/>'
        : "",
      text(375, y, number, color, 17, "end"),
    ].join("\n");
  });
  return card("stats", "GitHub Stats", "trophy", summary, rows);
}

export function languages(data) {
  const maximum = data.languages[0].percent;
  const summary = data.languages.map((l) => l.name + " " + l.percent.toFixed(1) + "%").join(", ");
  const rows = data.languages.map(({ name, percent }, i) => {
    const y = 85 + i * 27;
    const color = colors[i];
    const bars = Math.max(1, Math.round((21 * percent) / maximum));
    const font = Math.min(14.5, 235 / name.length);
    return [
      '<rect x="18" y="' + (y - 9) + '" width="9" height="9" fill="' + color + '"/>',
      text(36, y, name, "#e0ebf7", font),
      '<path d="M192 ' + (y - 4) + 'h126" stroke="#2b4058" stroke-dasharray="5 1" stroke-width="10"/>',
      '<path d="M192 ' +
        (y - 4) +
        "h" +
        bars * 6 +
        '" stroke="' +
        color +
        '" stroke-dasharray="5 1" stroke-width="10"/>',
      text(377, y, percent.toFixed(1) + "%", color, 14, "end"),
    ].join("\n");
  });
  return card("code", "Top Languages", "computer", summary, rows);
}
