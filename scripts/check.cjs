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

const {
  HOMELAB: project,
  HOMELAB_TOOLS: groups,
  HOMELAB_LAB: lab,
  HOMELAB_INFRASTRUCTURE: infrastructure,
  HOMELAB_SUBSCRIPTIONS: subscriptions,
} = context.window;
ids(project.sections, "sections");
ids(project.devices, "devices");
ids(project.next, "checklist tasks");
for (const task of project.next)
  assert.ok(
    task.title && Object.hasOwn(project.checklistGroups, task.status),
    `Invalid checklist task: ${task.id}`,
  );
ids([...lab.topics, ...infrastructure], "Lab tabs");
ids(groups, "Stack tabs");
assert.match(lab.checked, /^\d{4}-\d{2}-\d{2}$/);
ids(subscriptions.plans, "subscriptions");
assert.match(subscriptions.checked, /^\d{4}-\d{2}-\d{2}$/);
assert.ok(
  subscriptions.currentTotal &&
    subscriptions.candidate.title &&
    subscriptions.candidate.price &&
    subscriptions.candidate.text,
);
for (const link of subscriptions.candidate.sources) {
  assert.ok(link.label);
  source(link.url);
}
for (const plan of subscriptions.plans) {
  assert.ok(
    plan.title && plan.price && plan.recommendation && plan.facts.length && plan.groups.length,
  );
  unique(
    plan.groups.flatMap(({ rows }) => rows.map(([name]) => name)),
    `${plan.title} model rows`,
  );
  for (const { title, rows } of plan.groups) {
    assert.ok(title && rows.length);
    for (const row of rows) {
      assert.equal(row.length, plan.columns.length, `${plan.title}: ${row[0]}`);
      assert.ok(
        row.every((cell) => typeof cell === "string" && cell.trim()),
        `${plan.title}: ${row[0]}`,
      );
    }
  }
  for (const link of plan.sources) {
    assert.ok(link.label);
    source(link.url);
  }
}

const schema = context.window.HOMELAB_CATALOG;
const toolFields = new Set([
  "id",
  "name",
  "description",
  "website",
  "github",
  "status",
  "decisionReason",
  "roles",
  "technology",
  "protocols",
  "license",
  "hosting",
  "platforms",
  "compatibleHarnesses",
  "providers",
  "localModels",
  "connectivity",
  "notes",
  "sources",
  "lastVerified",
]);
const text = (value) => typeof value === "string" && value.trim().length > 0;
const boolean = (value) => typeof value === "boolean";
const oneOf = (choices) => (value) => choices.includes(value);

function checkList(value, valid, field) {
  if (value === undefined) return;
  assert.ok(Array.isArray(value) && value.every(valid), `Invalid ${field}`);
  unique(value, field);
}

function checkFields(value, fields, valid, field) {
  if (value === undefined) return;
  assert.ok(value && typeof value === "object" && !Array.isArray(value), `Invalid ${field}`);
  for (const [key, entry] of Object.entries(value)) {
    assert.ok(fields.includes(key) && valid(entry, key), `Invalid ${field}.${key}`);
  }
}

function checkCatalog(categories, scope, requireSource) {
  unique(
    categories.map(({ title }) => title),
    `${scope} categories`,
  );
  for (const { title, icon, items, shortlist } of categories) {
    assert.ok(text(title) && text(icon), `Incomplete ${scope} category: ${title}`);
    assert.ok(
      shortlist === undefined || typeof shortlist === "boolean",
      `Invalid shortlist: ${title}`,
    );
    for (const item of items) {
      const { name, website, github, status, lastVerified, sources } = item;
      assert.ok(text(name), `Missing tool name: ${scope} / ${title}`);
      for (const key of Object.keys(item))
        assert.ok(toolFields.has(key), `Unknown field ${key}: ${name}`);
      assert.ok(Object.hasOwn(schema.statuses, status), `Unknown status for ${name}: ${status}`);
      assert.ok(!requireSource || website || github, `Missing public source: ${name}`);
      if (website !== undefined) source(website);
      if (github !== undefined) {
        source(github);
        assert.equal(new URL(github).hostname, "github.com", `Expected GitHub repo: ${name}`);
      }
      for (const field of ["description", "decisionReason", "license", "notes"]) {
        assert.ok(item[field] === undefined || text(item[field]), `Invalid ${field}: ${name}`);
      }
      checkList(item.roles, oneOf(schema.roles), `${name}.roles`);
      for (const field of ["technology", "protocols", "compatibleHarnesses", "sources"]) {
        checkList(item[field], text, `${name}.${field}`);
      }
      for (const field of ["hosting", "connectivity"]) {
        checkFields(item[field], Object.keys(schema[field]), boolean, `${name}.${field}`);
      }
      checkFields(item.providers, Object.keys(schema.providers), oneOf(Object.keys(schema.auth)), `${name}.providers`);
      checkFields(item.platforms, Object.keys(schema.platforms), (support, platform) => {
        const valid = {
          status: oneOf(schema.availability),
          client: oneOf(schema.clients),
        };
        checkFields(support, Object.keys(valid), (value, key) => valid[key](value), `${name}.platforms.${platform}`);
        return support !== undefined && schema.availability.includes(support.status);
      }, `${name}.platforms`);
      assert.ok(item.localModels === undefined || boolean(item.localModels), `Invalid localModels: ${name}`);
      for (const url of sources ?? []) source(url);
      if (lastVerified !== undefined) {
        assert.ok(sources?.length, `Missing sources for verification date: ${name}`);
        assert.match(lastVerified, /^\d{4}-\d{2}-\d{2}$/, `Invalid verification date: ${name}`);
        const date = new Date(`${lastVerified}T00:00:00Z`);
        assert.ok(
          Number.isFinite(+date) && date.toISOString().slice(0, 10) === lastVerified,
          `Invalid verification date: ${name}`,
        );
      }
    }
    unique(
      items.map(({ name }) => name.toLowerCase()),
      `${scope} / ${title} tool names`,
    );
  }
  return categories.flatMap(({ items }) => items);
}
const tools = checkCatalog(groups, "Stack", true);
const infrastructureTools = checkCatalog(infrastructure, "Lab", false);
const catalogTools = [...tools, ...infrastructureTools];
ids(catalogTools, "catalog tool IDs");
const harnesses = new Set(catalogTools.filter((tool) => tool.roles?.includes("runtime")).map(({ id }) => id));
for (const tool of catalogTools) {
  for (const id of tool.compatibleHarnesses ?? []) {
    assert.ok(id !== tool.id && harnesses.has(id), `Invalid compatible harness ${id}: ${tool.id}`);
  }
}
for (const group of infrastructure)
  assert.ok(group.tab && group.icon, `Incomplete Lab tab: ${group.id}`);
for (const [, , links = []] of project.notes) {
  for (const [label, url] of links) {
    assert.ok(label);
    source(url);
  }
}

for (const topic of lab.topics) {
  assert.ok(topic.title && topic.verdict && topic.summary && topic.findings.length);
  assert.ok(
    topic.comparison.length &&
      topic.comparison.every(
        ({ rows }) => rows.length && rows.every((row) => row.length === 3 && row.every(Boolean)),
      ),
  );
  for (const finding of topic.findings) {
    assert.ok(finding.title && finding.text);
    for (const link of finding.sources ?? []) {
      assert.ok(link.label);
      source(link.url);
    }
  }
}

console.log(
  `Checked assets, ${lab.topics.length} Lab reviews, ${subscriptions.plans.length} subscription catalogs, ${tools.length} Stack tools, and ${infrastructureTools.length} Lab tools.`,
);
