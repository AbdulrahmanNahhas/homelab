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

const { HOMELAB: project, HOMELAB_TOOLS: groups, HOMELAB_REVIEW: review,
  HOMELAB_SUBSCRIPTIONS: subscriptions } = context.window;
ids(project.sections, "sections");
ids(project.devices, "devices");
ids(project.next, "checklist tasks");
for (const task of project.next) assert.ok(task.title && Object.hasOwn(project.checklistGroups, task.status), `Invalid checklist task: ${task.id}`);
ids(review.topics, "review topics");
assert.match(review.checked, /^\d{4}-\d{2}-\d{2}$/);
ids(subscriptions.plans, "subscriptions");
assert.match(subscriptions.checked, /^\d{4}-\d{2}-\d{2}$/);
assert.ok(subscriptions.currentTotal && subscriptions.candidate.title && subscriptions.candidate.price && subscriptions.candidate.text);
for (const link of subscriptions.candidate.sources) {
  assert.ok(link.label);
  source(link.url);
}
for (const plan of subscriptions.plans) {
  assert.ok(plan.title && plan.price && plan.recommendation && plan.facts.length && plan.groups.length);
  unique(plan.groups.flatMap(({ rows }) => rows.map(([name]) => name)), `${plan.title} model rows`);
  for (const { title, rows } of plan.groups) {
    assert.ok(title && rows.length);
    for (const row of rows) {
      assert.equal(row.length, plan.columns.length, `${plan.title}: ${row[0]}`);
      assert.ok(row.every((cell) => typeof cell === "string" && cell.trim()), `${plan.title}: ${row[0]}`);
    }
  }
  for (const link of plan.sources) {
    assert.ok(link.label);
    source(link.url);
  }
}

const tools = groups.flatMap(({ items }) => items);
const statuses = context.window.HOMELAB_TOOL_STATUSES;
unique(tools.map(([name]) => name.toLowerCase()), "tool names");
for (const [name, description, url, status = "Open"] of tools) {
  assert.ok(name && (description || status === "Declined"), `Missing description: ${name}`);
  if (url) source(url);
  assert.ok(Object.hasOwn(statuses, status), `Unknown status for ${name}: ${status}`);
}
for (const status of context.window.HOMELAB_TOOL_SHORTLIST) assert.ok(Object.hasOwn(statuses, status));
const toolByName = new Map(tools.map((tool) => [tool[0], tool]));

for (const topic of review.topics) {
  assert.ok(topic.title && topic.verdict && topic.summary);
  if (topic.shortlist) {
    unique(topic.shortlist.map(({ title }) => title), `${topic.title} shortlist groups`);
    for (const { title, items } of topic.shortlist) {
      unique(items, `${title} shortlist entries`);
      for (const name of items) {
        const tool = toolByName.get(name);
        assert.ok(tool, `Missing catalog entry: ${name}`);
        const [, description, url, status, technology] = tool;
        assert.ok(description && url && technology && ["Trial", "Blocked", "Selected"].includes(status),
          `Incomplete shortlist card: ${name}`);
      }
    }
    continue;
  }
  assert.ok(topic.findings.length);
  assert.ok(topic.comparison.length && topic.comparison.every(({ rows }) => rows.length &&
    rows.every((row) => row.length === 3 && row.every(Boolean))));
  for (const finding of topic.findings) {
    assert.ok(finding.title && finding.text);
    for (const link of finding.sources ?? []) {
      assert.ok(link.label);
      source(link.url);
    }
  }
}

console.log(`Checked assets, ${review.topics.length} review topics, ${subscriptions.plans.length} subscription catalogs, and ${tools.length} tools.`);
