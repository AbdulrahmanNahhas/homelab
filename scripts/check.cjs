// Dependency-free structural check. Run from any directory: node scripts/check.cjs
const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");

const root = join(__dirname, "..");
const read = (file) => readFileSync(join(root, file), "utf8");
const html = read("index.html");
const context = vm.createContext({ window: {} });

for (const [, file] of html.matchAll(/(?:src|href)="((?:assets|data)\/[^"#]+)"/g)) {
  assert.ok(existsSync(join(root, file)), `Missing page asset: ${file}`);
  if (!file.endsWith(".js")) continue;
  const script = new vm.Script(read(file), { filename: file });
  if (file.startsWith("data/")) script.runInContext(context);
}

function unique(values, name) {
  assert.ok(values.length > 0, `Empty ${name}`);
  assert.equal(new Set(values).size, values.length, `Duplicate ${name}`);
}

function ids(records, name) {
  const keys = records.map(({ id }) => id);
  unique(keys, name);
  for (const id of keys) assert.match(id, /^[a-z0-9-]+$/, `Invalid ID in ${name}`);
}

function source(url) {
  assert.ok(["https:", "http:"].includes(new URL(url).protocol), `Unsupported source: ${url}`);
}

const { HOMELAB: project, HOMELAB_TOOLS: groups, HOMELAB_REVIEW: review } = context.window;
ids(project.sections, "sections");
ids(project.devices, "devices");
ids(project.next, "checklist groups");
ids(project.next.flatMap(({ tasks }) => tasks), "checklist tasks");
ids(review.topics, "review topics");
assert.match(review.checked, /^\d{4}-\d{2}-\d{2}$/);

for (const topic of review.topics) {
  assert.ok(topic.title && topic.summary && topic.findings.length);
  for (const finding of topic.findings) {
    assert.ok(finding.title && finding.text);
    for (const link of finding.sources ?? []) {
      assert.ok(link.label);
      source(link.url);
    }
  }
}

const tools = groups.flatMap(({ items }) => items);
unique(tools.map(([name]) => name.toLowerCase()), "tool names");
for (const [name, description, url, status = "Open"] of tools) {
  assert.ok(name && description);
  if (url) source(url);
  assert.ok(context.window.HOMELAB_TOOL_STATUSES.includes(status), `Unknown status for ${name}: ${status}`);
}
console.log(`Checked assets, ${review.topics.length} review topics, and ${tools.length} catalog entries.`);
