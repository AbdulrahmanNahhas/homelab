// Shared tool browser for Stack and Lab. Loaded as a classic script for file://.
window.createHomeLabCatalog = ({ esc, icon, schema, directory }) => {
  const { statuses, platforms, providers, auth, hosting, connectivity } = schema;
  const clone = (id) => document.getElementById(id).content.firstElementChild.cloneNode(true);
  const available = (support) => ["available", "beta"].includes(support?.status);
  const usesPlan = (method) => ["direct", "subscription-key", "via-harness"].includes(method);
  const titleCase = (label) => label[0].toUpperCase() + label.slice(1);
  const labels = (values, names) => Object.entries(values ?? {}).map(
    ([key, enabled]) => `${names[key]}: ${enabled ? "Yes" : "No"}`,
  );

  function publicUrl(raw) {
    try {
      const url = new URL(raw);
      if (["https:", "http:"].includes(url.protocol)) return url;
    } catch { /* Invalid manual edits are caught by the checker. */ }
    return null;
  }

  function publicLink(url, label, name) {
    return `<a class="tool-link" href="${esc(url.href)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(`${name} — ${label}`)}">${esc(label)}</a>`;
  }

  function details(tool, open) {
    const platformRows = Object.entries(tool.platforms ?? {}).map(([platform, { status, client }]) =>
      `${platforms[platform]}: ${titleCase(status)}${client ? ` · ${titleCase(client)}` : ""}`,
    );
    const accounts = Object.entries(tool.providers ?? {}).map(([provider, method]) =>
      `${providers[provider]}: ${auth[method]}`,
    );
    const harnessLinks = (tool.compatibleHarnesses ?? []).map((id) => {
      const target = directory.get(id);
      return target ? `<a href="${esc(target.href)}">${esc(target.name)}</a>` : esc(id);
    });
    const row = (label, values) => values?.length
      ? `<div><dt>${label}</dt><dd>${values.join(", ")}</dd></div>`
      : "";
    const facts = [
      row("Platforms", platformRows.map(esc)),
      row("Subscription access", accounts.map(esc)),
      row("Compatible harnesses", harnessLinks),
      row("Roles", tool.roles?.map(titleCase).map(esc)),
      row("Protocols", tool.protocols?.map(esc)),
      row("Hosting", labels(tool.hosting, hosting).map(esc)),
      row("Connectivity", labels(tool.connectivity, connectivity).map(esc)),
      row("Local models", tool.localModels === undefined ? [] : [tool.localModels ? "Yes" : "No"]),
      row("License", tool.license ? [esc(tool.license)] : []),
    ].join("");
    const sources = (tool.sources ?? []).map(publicUrl).filter(Boolean).map(
      (url) => publicLink(url, url.hostname + (url.pathname === "/" ? "" : url.pathname), tool.name),
    ).join("");
    if (!facts && !tool.notes && !sources) return "";
    return `<details class="tool-details"${open ? " open" : ""}>
      <summary>Capabilities and sources</summary>
      ${facts ? `<dl class="tool-facts">${facts}</dl>` : ""}
      ${tool.notes ? `<p>${esc(tool.notes)}</p>` : ""}
      ${tool.lastVerified ? `<p class="tool-checked">Sources checked <time datetime="${esc(tool.lastVerified)}">${esc(tool.lastVerified)}</time></p>` : ""}
      ${sources ? `<div class="tool-links">${sources}</div>` : ""}
    </details>`;
  }

  function toolEntry(template, tool, selectedId) {
    const { id, name, description, decisionReason, website, github, status, technology } = tool;
    const entry = clone(template);
    const [label, tone] = statuses[status];
    const title = entry.querySelector("[data-tool-name]");
    title.textContent = name;
    title.href = directory.get(id).href;
    entry.dataset.toolId = id;
    entry.tabIndex = -1;
    if (selectedId === id) {
      entry.classList.add("tool-selected");
      title.setAttribute("aria-current", "location");
    }
    const summary = entry.querySelector("[data-tool-description]");
    summary.textContent = description ?? (status === "Declined" && !decisionReason ? "No specific reason recorded." : "");
    summary.hidden = !summary.textContent;
    if (decisionReason) {
      summary.insertAdjacentHTML("afterend", `<p class="tool-decision"><strong>Decision:</strong> ${esc(decisionReason)}</p>`);
    }
    const badge = entry.querySelector("[data-tool-status]");
    badge.textContent = label;
    badge.classList.add(`tone-${tone}`);
    const tech = entry.querySelector("[data-tool-technology]");
    if (technology?.length) tech.textContent = technology.join(" · ");
    else tech.remove();
    const links = entry.querySelector("[data-tool-links]");
    links.innerHTML = [...new Set([website, github])].map(publicUrl).filter(Boolean).map(
      (url) => publicLink(url, url.hostname === "github.com" ? "GitHub" : "Website", name),
    ).join("");
    const platformPreview = template === "coding-card-template"
      ? Object.entries(platforms).filter(([id]) => available(tool.platforms?.[id])).map(([id, label]) =>
          `<li>${esc(label)}${tool.platforms[id].status === "beta" ? " · Beta" : ""}</li>`,
        ).join("")
      : "";
    (entry.querySelector(".tool-decision") ?? summary).insertAdjacentHTML("afterend",
      (platformPreview ? `<ul class="tool-platforms" aria-label="Available platforms">${platformPreview}</ul>` : "")
      + details(tool, selectedId === id),
    );
    return entry;
  }

  function filterButton(value, label, tone) {
    return `<button type="button" class="status-badge${tone ? ` tone-${esc(tone)}` : ""}" data-value="${esc(value)}"
      aria-pressed="${value === ""}" aria-controls="tool-results">${esc(label)}</button>`;
  }

  function selectFilter(id, label, options) {
    if (!options.length) return "";
    return `<label><span>${label}</span><select id="${id}" aria-controls="tool-results">
      <option value="">Any</option>
      ${options.map(([value, name]) => `<option value="${esc(value)}">${esc(name)}</option>`).join("")}
    </select></label>`;
  }

  function render(group) {
    const activeStatuses = Object.entries(statuses).filter(([id]) => group.items.some((tool) => tool.status === id));
    const platformOptions = Object.entries(platforms).filter(([id]) => group.items.some((tool) => available(tool.platforms?.[id])));
    const planOptions = Object.entries(providers).filter(([id]) => group.items.some((tool) => usesPlan(tool.providers?.[id])));
    const harnessOptions = [...new Set(group.items.flatMap((tool) => tool.compatibleHarnesses ?? []))]
      .filter((id) => directory.has(id)).map((id) => [id, directory.get(id).name])
      .sort((a, b) => a[1].localeCompare(b[1]));
    const filters = selectFilter("tool-platform", "Platform (incl. beta)", platformOptions)
      + selectFilter("tool-plan", "Subscription", planOptions)
      + selectFilter("tool-harness", "Compatible harness", harnessOptions);
    return `<div class="catalog" data-catalog-scope="${esc(group.id)}">
      <header class="panel catalog-header">
        <div class="catalog-heading"><h2 class="row-heading">${icon(group.icon)}${esc(group.title)}</h2><span class="count" id="tool-count" role="status"></span></div>
        <div class="catalog-query">
          <label class="search">${icon("search")}<input type="search" id="tool-query" aria-label="Search tools" placeholder="Search tools…"></label>
          <button type="button" class="btn" id="clear-tools" hidden>Reset</button>
        </div>
        ${filters ? `<div class="catalog-filters">${filters}</div>` : ""}
        <div class="catalog-status-row">
          <div class="catalog-statuses" role="group" aria-label="Status">
            ${filterButton("", "Any status")}
            ${activeStatuses.map(([id, [label, tone]]) => filterButton(id, label, tone)).join("")}
          </div>
        </div>
      </header>
      <div id="tool-results"></div>
    </div>`;
  }

  function mount(root, group, selectedId) {
    const $ = (selector) => root.querySelector(selector);
    const query = $("#tool-query");
    const clear = $("#clear-tools");
    const counter = $("#tool-count");
    const results = $("#tool-results");
    const platform = $("#tool-platform");
    const plan = $("#tool-plan");
    const harness = $("#tool-harness");
    const filters = [platform, plan, harness].filter(Boolean);
    const active = () => $('.catalog-statuses [aria-pressed="true"]');
    const shortlist = [];
    const otherTools = [];
    for (const item of group.items) {
      const featured = group.shortlist && ["Selected", "Trial", "Blocked"].includes(item.status);
      (featured ? shortlist : otherTools).push(item);
    }

    function select(button) {
      active().setAttribute("aria-pressed", "false");
      button.setAttribute("aria-pressed", "true");
    }

    function update() {
      const words = query.value.toLowerCase().split(/\s+/).filter(Boolean);
      const status = active().dataset.value;
      clear.hidden = !query.value && !status && !filters.some(({ value }) => value);
      const matches = (tool) => {
        const text = [
          tool.name, tool.description, tool.decisionReason, tool.notes, tool.license, group.title,
          ...(tool.technology ?? []), ...(tool.roles ?? []), ...(tool.protocols ?? []),
          ...(tool.compatibleHarnesses ?? []).map((id) => directory.get(id)?.name),
        ].join(" ").toLowerCase();
        return (
          (!status || tool.status === status) &&
          (!platform?.value || available(tool.platforms?.[platform.value])) &&
          (!plan?.value || usesPlan(tool.providers?.[plan.value])) &&
          (!harness?.value || tool.compatibleHarnesses?.includes(harness.value)) &&
          words.every((word) => text.includes(word))
        );
      };
      const featured = shortlist.filter(matches);
      const items = otherTools.filter(matches);
      const count = featured.length + items.length;
      const fragment = document.createDocumentFragment();
      if (featured.length) {
        const section = clone("shortlist-template");
        section
          .querySelector(".coding-grid")
          .append(...featured.map((item) => toolEntry("coding-card-template", item, selectedId)));
        fragment.append(section);
      }
      if (items.length) {
        const section = clone("catalog-group-template");
        const heading = section.querySelector("h2");
        if (featured.length) heading.textContent = "Other tools";
        else heading.remove();
        section
          .querySelector(".row-list")
          .append(...items.map((item) => toolEntry("catalog-row-template", item, selectedId)));
        fragment.append(section);
      }
      counter.textContent = `${count} ${count === 1 ? "entry" : "entries"}`;
      if (count) results.replaceChildren(fragment);
      else
        results.innerHTML = '<p class="empty">No matches. Try clearing a filter or changing the search.</p>';
    }

    root.addEventListener("click", (event) => {
      const button = event.target.closest(".catalog-statuses button");
      if (button) {
        select(button);
        update();
      }
    });
    query.addEventListener("input", update);
    for (const filter of filters) filter.addEventListener("change", update);
    clear.addEventListener("click", () => {
      query.value = "";
      for (const filter of filters) filter.value = "";
      select($('.catalog-statuses [data-value=""]'));
      update();
      query.focus();
    });
    update();
  }

  return { render, mount };
};
