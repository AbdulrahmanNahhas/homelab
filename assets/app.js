(() => {
  "use strict";

  const project = window.HOMELAB;
  const review = window.HOMELAB_REVIEW;
  const subscriptions = window.HOMELAB_SUBSCRIPTIONS;
  const tools = window.HOMELAB_TOOLS;
  const $ = (selector) => document.querySelector(selector);
  const workspaceScroll = $("#workspace-scroll");
  const workspace = workspaceScroll.parentElement;
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const paths = {
    orbit: '<circle cx="12" cy="12" r="8"/><ellipse cx="12" cy="12" rx="4" ry="10" transform="rotate(40 12 12)"/><circle cx="12" cy="12" r="1.7"/>',
    cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
    brain: '<path d="M12 5a4 4 0 0 0-7 2 4 4 0 0 0-1 7 4 4 0 0 0 8 3V5Zm0 0a4 4 0 0 1 7 2 4 4 0 0 1 1 7 4 4 0 0 1-8 3M5 7l3 2m-4 5 4-1m11-6-3 2m4 5-4-1"/>',
    house: '<path d="m3 10 9-7 9 7v10H3zM9 20v-7h6v7"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-5 0h10"/>',
    shield: '<path d="M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6zM8 12l3 3 5-6"/>',
    code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',
    users: '<circle cx="9" cy="7" r="3"/><path d="M2 21v-3a7 7 0 0 1 14 0v3M16 4a3 3 0 0 1 0 6m2 3a5 5 0 0 1 4 5v3"/>',
    book: '<path d="M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3zM12 6v15"/>',
    layers: '<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
    flag: '<path d="M4 22V3h15l-4 5 4 5H4"/>',
    external: '<path d="M13 3h8v8m0-8L10 14m9 0v7H3V5h7"/>',
    search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    sidebar: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
    moon: '<path d="M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
  };
  const icon = (name) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${paths[name] ?? paths.layers}</svg>`;
  const sections = [{ id: "overview", title: "Overview", icon: "orbit" }, ...project.sections];
  const agenda = Object.entries(project.checklistGroups).filter(([id]) => id !== "done").map(([id, title]) => ({
    id, title, tasks: project.next.filter((task) => task.status === id),
  })).filter((group) => group.tasks.length);
  const stackTabs = [...review.topics, { id: "catalog", title: "Catalog" }];
  const statuses = window.HOMELAB_TOOL_STATUSES;
  const statusTones = new Map(Object.values(statuses));
  const toolByName = new Map(tools.flatMap(({ items }) => items.map((item) => [item[0], item])));

  function toolEntry(template, [name, description, url, status = "Open", technology]) {
    const entry = cloneTemplate(template);
    const [label, tone] = statuses[status];
    entry.querySelector("[data-tool-name]").textContent = name;
    entry.querySelector("[data-tool-description]").textContent = description || "No specific reason recorded.";
    const badge = entry.querySelector("[data-tool-status]");
    badge.textContent = label;
    badge.classList.add(`tone-${tone}`);
    const tech = entry.querySelector("[data-tool-technology]");
    if (technology) tech.textContent = technology;
    else tech.remove();
    const source = entry.querySelector("[data-tool-source]");
    if (/^https?:\/\//i.test(url)) {
      source.href = url;
      source.setAttribute("aria-label", `Source for ${name}`);
      source.innerHTML = icon("external");
    } else source.remove();
    return entry;
  }

  function cloneTemplate(id) {
    return $(`#${id}`).content.firstElementChild.cloneNode(true);
  }

  function sourceLink(url, label) {
    if (!/^https?:\/\//i.test(url)) return "";
    return `<a class="source-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}${icon("external")}</a>`;
  }

  function sourceLinks(sources) {
    return sources?.length ? `<div class="sources">${sources.map(({ url, label }) => sourceLink(url, label)).join("")}</div>` : "";
  }

  function load(key, fallback) {
    try { return JSON.parse(localStorage.getItem(`homelab.${key}`)) ?? fallback; }
    catch { return fallback; }
  }

  function save(key, value) {
    try { localStorage.setItem(`homelab.${key}`, JSON.stringify(value)); return true; }
    catch { return false; }
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    $("#theme .control-icon").innerHTML = icon(theme === "dark" ? "sun" : "moon");
    $("#theme-label").textContent = theme === "dark" ? "Light theme" : "Dark theme";
    $("#theme").setAttribute("aria-label", $("#theme-label").textContent);
    $("#theme").title = $("#theme-label").textContent;
  }

  function applySidebar(collapsed) {
    document.documentElement.toggleAttribute("data-sidebar-collapsed", collapsed);
    const toggle = $("#sidebar-toggle");
    const label = collapsed ? "Expand sidebar" : "Collapse sidebar";
    toggle.setAttribute("aria-expanded", String(!collapsed));
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
    toggle.querySelector(".sidebar-label").textContent = label;
  }

  function heading(title, description) {
    return `<header class="page-head"><h1>${esc(title)}</h1><p>${esc(description)}</p></header>`;
  }

  function overview() {
    const upcoming = agenda.find(({ id }) => id === "next")?.tasks ?? [];
    return `${heading("My HomeLab", project.intro)}
      <section class="panel overview-next">
        <header class="row-heading"><h2>Up next</h2><a class="btn" href="#next">Full agenda</a></header>
        ${upcoming.length ? `<ol>${upcoming.slice(0, 3).map((task) => `<li>${esc(task.title)}</li>`).join("")}</ol>` :
          `<p>No pending next steps.</p>`}
      </section>
      <section class="page-section">
        <h2>Devices</h2>
        <div class="overview-grid">${project.devices.map((device) => overviewCard(`devices/${device.id}`, device, device.summary)).join("")}</div>
      </section>
      <section class="page-section">
        <h2>Workspace</h2>
        <div class="overview-grid">${project.sections.filter(({ id }) => id !== "devices" && id !== "next")
          .map((item) => overviewCard(item.id, item, item.subtitle)).join("")}</div>
      </section>`;
  }

  function overviewCard(path, item, description) {
    return `<a class="overview-card" href="#${esc(path)}">
      <div class="row-heading">${icon(item.icon)}<h3>${esc(item.title)}</h3></div>
      <p>${esc(description)}</p>
    </a>`;
  }

  function devices(id) {
    const device = project.devices.find((item) => item.id === id) ?? project.devices[0];
    return `${choiceLinks("devices", "Device records", project.devices, device, ({ name }) => name)}
      <div class="panel">
        <header class="detail-heading"><h2>${esc(device.name)}</h2><p>${esc(device.summary)}</p></header>
        ${facts(device.facts)}
      </div>`;
  }

  function facts(rows) {
    return `<dl class="facts">${rows.map(([label, fact]) => `<div class="kv"><dt>${esc(label)}</dt><dd>${esc(fact)}</dd></div>`).join("")}</dl>`;
  }

  function sectionLinks(route, label, items, selected) {
    return `<div class="segments" role="group" aria-label="${esc(label)}">
      ${items.map((item) => `<a href="#${route}/${esc(item.id)}"${selected === item ? ' aria-current="true"' : ""}>${esc(item.title)}</a>`).join("")}
    </div>`;
  }

  function choiceLinks(route, label, items, selected, detail) {
    return `<div class="choice-grid" role="group" aria-label="${esc(label)}">
      ${items.map((item) => `<a class="choice" href="#${route}/${esc(item.id)}"${selected === item ? ' aria-current="true"' : ""}>
        <strong>${esc(item.title)}</strong><span>${esc(detail(item))}</span>
      </a>`).join("")}
    </div>`;
  }

  function projects() {
    const focus = project.projects.filter(({ status }) => status !== "Later");
    const later = project.projects.filter(({ status }) => status === "Later");
    return [["In focus", focus], ["Later", later]].filter(([, items]) => items.length).map(([title, items]) =>
      `<section class="page-section"><h2>${title}</h2><div class="cards">${items.map((item) => `
        <article class="card">
          <div class="row-heading">${icon(item.icon)}<h3>${esc(item.title)}</h3></div>
          <p>${esc(item.description)}</p>
        </article>`).join("")}</div></section>`).join("");
  }

  function stackReview(id) {
    const topic = stackTabs.find((item) => item.id === id) ?? review.topics[0];
    const navigation = sectionLinks("review", "Stack topics", stackTabs, topic);
    if (topic.id === "catalog") return navigation + catalog();
    if (topic.shortlist) return navigation + codingShortlist(topic);
    return `${navigation}<div class="panel">
      <header class="review-heading">
        <p class="eyebrow">${esc(topic.title)}</p>
        <h2>${esc(topic.verdict)}</h2><p>${esc(topic.summary)}</p>
      </header>
      <div class="stack-comparison">${modelTable(["Option", "Why use it", "Tradeoff"], topic.comparison)}</div>
      ${topic.findings.map((item) => `<article class="review-row">
        <header><h3>${esc(item.title)}</h3>${item.label ? `<span class="stage">${esc(item.label)}</span>` : ""}</header>
        <p>${esc(item.text)}</p>
        ${sourceLinks(item.sources)}
      </article>`).join("")}
      <p class="eyebrow">Sources checked <time datetime="${esc(review.checked)}">${esc(review.checked)}</time></p>
    </div>`;
  }

  function codingShortlist(topic) {
    return `<div class="coding-shortlist">${topic.shortlist.map((group, index) => `<section class="page-section">
        <h2 class="row-heading">${icon(group.icon)}${esc(group.title)}</h2>
        <div class="coding-grid" data-coding-group="${index}"></div>
      </section>`).join("")}
      <p class="eyebrow coding-date">Sources checked <time datetime="${esc(review.checked)}">${esc(review.checked)}</time></p></div>`;
  }

  function subscriptionPage(id) {
    const plan = subscriptions.plans.find((item) => item.id === id) ?? subscriptions.plans[0];
    const candidate = subscriptions.candidate;
    const activeGroups = plan.groups.filter(({ muted }) => !muted);
    const skippedGroups = plan.groups.filter(({ muted }) => muted);
    const amountColumn = plan.id === "go";
    return `<p class="eyebrow">Current subscriptions · ${esc(subscriptions.currentTotal)}</p>
      ${choiceLinks("subscriptions", "Subscription plans", subscriptions.plans, plan, ({ price }) => price)}
      <section class="panel plan-summary">
        <h2>What to use</h2><p>${esc(plan.recommendation)}</p>
        <details class="disclosure">
          <summary>Limits and sources</summary>
          ${plan.windows ? `<dl class="limit-windows">${plan.windows.map(([label, amount]) => `
            <div><dt>${esc(label)}</dt><dd>${esc(amount)}</dd></div>`).join("")}</dl>` : ""}
          <dl class="plan-facts">${plan.facts.map(([title, text]) => `
            <div><dt>${esc(title)}</dt><dd>${esc(text)}</dd></div>`).join("")}</dl>
          <div class="plan-sources">
            <p class="eyebrow">Sources checked <time datetime="${esc(subscriptions.checked)}">${esc(subscriptions.checked)}</time></p>
            ${sourceLinks(plan.sources)}
          </div>
        </details>
      </section>
      <section class="page-section">
        <h2>Models</h2>
        ${modelTable(plan.columns, activeGroups, { amountColumn })}
        ${skippedGroups.map((group) => `<details class="skipped-models">
          <summary>${esc(group.title)} <span class="count">${group.rows.length}</span></summary>
          ${modelTable(plan.columns, [{ rows: group.rows }], { amountColumn, muted: true })}
        </details>`).join("")}
      </section>
      <section class="page-section panel">
        <h2>Considering</h2>
        <h3>${esc(candidate.title)} · ${esc(candidate.price)}</h3>
        <p>${esc(candidate.text)}</p>
        ${sourceLinks(candidate.sources)}
      </section>`;
  }

  function modelTable(columns, groups, { amountColumn = false, muted = false } = {}) {
    return `<div class="model-table-wrap"><table class="model-table${amountColumn ? " has-amount" : ""}${muted ? " is-muted" : ""}">
      <thead><tr>${columns.map((column) => `<th scope="col">${esc(column)}</th>`).join("")}</tr></thead>
      ${groups.map(({ title, rows }) => `<tbody>
        ${title ? `<tr class="table-group"><th scope="rowgroup" colspan="${columns.length}">${esc(title)}</th></tr>` : ""}
        ${rows.map(([name, ...info]) => `<tr><th scope="row">${esc(name)}</th>${info.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}
      </tbody>`).join("")}
    </table></div>`;
  }

  function catalog() {
    return `<div class="catalog">
      <header class="panel catalog-header">
        <div class="catalog-heading"><h2>Tool catalog</h2><span class="count" id="tool-count" role="status"></span></div>
        <label class="search">${icon("search")}<input type="search" id="tool-query" aria-label="Search tools" placeholder="Search tools…"></label>
        <div class="catalog-categories" role="group" aria-label="Category">
          ${catalogButton("category", "", "All categories")}
          ${tools.map((group, index) => catalogButton("category", index, group.title)).join("")}
        </div>
        <div class="catalog-status-row">
          <div class="catalog-statuses" role="group" aria-label="Status">
            ${catalogButton("status", "", "Any status", "status-badge")}
            ${[...statusTones].map(([label, tone]) => catalogButton("status", label, label, `status-badge tone-${tone}`)).join("")}
          </div>
          <button type="button" class="btn" id="clear-tools" hidden>Reset</button>
        </div>
      </header>
      <div id="tool-results"></div>
    </div>`;
  }

  function catalogButton(filter, value, label, classes = "catalog-tab") {
    return `<button type="button" class="${esc(classes)}" data-catalog-filter="${esc(filter)}" data-value="${esc(value)}"
      aria-pressed="${value === ""}" aria-controls="tool-results">${esc(label)}</button>`;
  }

  function activeCatalogFilter(filter) {
    return $(`[data-catalog-filter="${filter}"][aria-pressed="true"]`);
  }

  function filterTools() {
    const words = $("#tool-query").value.toLowerCase().split(/\s+/).filter(Boolean);
    const status = activeCatalogFilter("status").dataset.value;
    const group = activeCatalogFilter("category").dataset.value;
    $("#clear-tools").hidden = !words.length && !status && group === "";
    const groups = group === "" ? tools : [tools[Number(group)]];
    let count = 0;
    const results = document.createDocumentFragment();
    for (const category of groups) {
      const items = category.items.filter(([name, description, , itemStatus = "Open", technology = ""]) => {
        const matchesStatus = !status || statuses[itemStatus][0] === status;
        const text = `${name} ${description} ${technology} ${category.title}`.toLowerCase();
        return matchesStatus && words.every((word) => text.includes(word));
      });
      count += items.length;
      if (!items.length) continue;
      const section = cloneTemplate("catalog-group-template");
      const heading = section.querySelector("h2");
      heading.innerHTML = icon(category.icon);
      heading.append(` ${category.title}`);
      section.querySelector(".row-list").append(...items.map((item) => toolEntry("catalog-row-template", item)));
      results.append(section);
    }
    $("#tool-count").textContent = `${count} ${count === 1 ? "entry" : "entries"}`;
    if (count) $("#tool-results").replaceChildren(results);
    else $("#tool-results").innerHTML = '<p class="empty">No matches. Try another category, status, or search term.</p>';
  }

  function next() {
    return `<div class="agenda">
      ${agenda.map((group) => `<section class="phase phase-${esc(group.id)}">
        <h2>${esc(group.title)} <span class="count">${group.tasks.length}</span></h2>
        <ul class="phase-tasks">${group.tasks.map((task) => `
          <li class="task">${esc(task.title)}</li>`).join("")}
        </ul></section>`).join("")}
    </div>
    <div class="settings-actions"><button type="button" class="btn" id="export">${icon("download")} Download agenda</button></div>`;
  }

  function exportChecklist() {
    const markdown = "# HomeLab next steps\n\n" + agenda.map((group) =>
      `## ${group.title}\n\n${group.tasks.map((task) => `- ${task.title}`).join("\n")}`).join("\n\n") + "\n";
    const url = URL.createObjectURL(new Blob([markdown], { type: "text/markdown" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "homelab-next.md";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  function render(focus = false) {
    let [page, detail] = location.hash.slice(1).split("/");
    if (page === "review" && detail === "plans") [page, detail] = ["subscriptions", "plus"];
    if (page === "tools") [page, detail] = ["review", "catalog"];
    const section = sections.find(({ id }) => id === page) ?? sections[0];
    const views = { devices, projects, review: stackReview, subscriptions: subscriptionPage, next };
    $("#content").innerHTML = section.id === "overview" ? overview() :
      heading(section.title, section.subtitle) + views[section.id](detail);
    document.title = `HomeLab — ${section.title}`;
    document.querySelectorAll("[data-nav]").forEach((link) => {
      const active = link.dataset.nav === section.id;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (section.id === "review" && detail === "catalog") filterTools();
    if ($(".coding-shortlist")) {
      const { shortlist } = review.topics.find(({ id }) => id === "coding");
      document.querySelectorAll("[data-coding-group]").forEach((grid) => {
        grid.append(...shortlist[grid.dataset.codingGroup].items.map((name) => toolEntry("coding-card-template", toolByName.get(name))));
      });
    }
    if (focus) {
      $("#main").focus({ preventScroll: true });
      workspaceScroll.scrollTop = 0;
    }
    updateScrollEdges();
  }

  function updateScrollEdges() {
    const { scrollTop, scrollHeight, clientHeight } = workspaceScroll;
    workspace.toggleAttribute("data-can-scroll-up", scrollTop > 1);
    workspace.toggleAttribute("data-can-scroll-down", scrollHeight - clientHeight - scrollTop > 1);
  }

  function toggleMenu(open) {
    $("#sidebar").classList.toggle("open", open);
    $("#menu").setAttribute("aria-expanded", String(open));
  }

  $("#navigation").innerHTML = sections.map((section) => `
    <a href="#${esc(section.id)}" data-nav="${esc(section.id)}" aria-label="${esc(section.title)}" title="${esc(section.title)}">
      ${icon(section.icon)}<span class="sidebar-label">${esc(section.title)}</span></a>`).join("");
  $("#menu .control-icon").innerHTML = icon("menu");
  $("#sidebar-toggle .control-icon").innerHTML = icon("sidebar");
  $("#sidebar-toggle").addEventListener("click", () => {
    const collapsed = !document.documentElement.hasAttribute("data-sidebar-collapsed");
    applySidebar(collapsed);
    save("sidebar-collapsed", collapsed);
  });
  $("#menu").addEventListener("click", () => {
    const open = !$("#sidebar").classList.contains("open");
    toggleMenu(open);
    if (open) $('#navigation [aria-current="page"]').focus();
  });
  $("#sidebar").addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || !$("#sidebar").classList.contains("open")) return;
    toggleMenu(false);
    if (link.hash === location.hash) $("#main").focus();
  });
  $(".skip").addEventListener("click", (event) => {
    event.preventDefault();
    $("#main").focus({ preventScroll: true });
    workspaceScroll.scrollTop = 0;
  });
  $("#theme").addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(theme);
    save("theme", theme);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && $("#sidebar").classList.contains("open")) {
      toggleMenu(false);
      $("#menu").focus();
    }
  });
  document.addEventListener("click", (event) => {
    if ($("#sidebar").classList.contains("open") && !event.target.closest("#sidebar, #menu")) toggleMenu(false);
  });
  document.addEventListener("focusin", (event) => {
    if ($("#sidebar").classList.contains("open") && !event.target.closest("#sidebar, #menu")) toggleMenu(false);
  });
  window.matchMedia("(max-width: 720px)").addEventListener("change", () => toggleMenu(false));
  $("#content").addEventListener("click", (event) => {
    const filter = event.target.closest("[data-catalog-filter]");
    if (filter) {
      activeCatalogFilter(filter.dataset.catalogFilter).setAttribute("aria-pressed", "false");
      filter.setAttribute("aria-pressed", "true");
      filterTools();
    }
    if (event.target.closest("#clear-tools")) {
      $("#tool-query").value = "";
      for (const kind of ["category", "status"]) {
        activeCatalogFilter(kind).setAttribute("aria-pressed", "false");
        $(`[data-catalog-filter="${kind}"][data-value=""]`).setAttribute("aria-pressed", "true");
      }
      filterTools();
      $("#tool-query").focus();
    }
    if (event.target.closest("#export")) exportChecklist();
  });
  $("#content").addEventListener("input", (event) => {
    if (event.target.id === "tool-query") filterTools();
  });
  window.addEventListener("hashchange", () => {
    toggleMenu(false);
    render(true);
  });
  applyTheme(load("theme", "dark") === "light" ? "light" : "dark");
  applySidebar(load("sidebar-collapsed", false) === true);
  render();
  workspaceScroll.addEventListener("scroll", updateScrollEdges, { passive: true });
  const scrollObserver = new ResizeObserver(updateScrollEdges);
  scrollObserver.observe(workspaceScroll);
  scrollObserver.observe($("#main"));
})();
