// Shared tool browser for Stack and Lab. Loaded as a classic script for file://.
window.createHomeLabCatalog = ({ esc, icon, statuses }) => {
  const statusTones = new Map(Object.values(statuses));
  const clone = (id) => document.getElementById(id).content.firstElementChild.cloneNode(true);

  function toolEntry(template, [name, description, url, status = "Open", technology, repo]) {
    const entry = clone(template);
    const [label, tone] = statuses[status];
    entry.querySelector("[data-tool-name]").textContent = name;
    entry.querySelector("[data-tool-description]").textContent = description || "No specific reason recorded.";
    const badge = entry.querySelector("[data-tool-status]");
    badge.textContent = label;
    badge.classList.add(`tone-${tone}`);
    const tech = entry.querySelector("[data-tool-technology]");
    if (technology) tech.textContent = technology;
    else tech.remove();
    const links = entry.querySelector("[data-tool-links]");
    for (const target of new Set([url, repo])) {
      if (!/^https?:\/\//i.test(target)) continue;
      const label = new URL(target).hostname === "github.com" ? "GitHub" : "Website";
      const link = document.createElement("a");
      link.className = "tool-link";
      link.href = target;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = label;
      link.setAttribute("aria-label", `${name} — ${label}`);
      links.append(link);
    }
    return entry;
  }

  function filterButton(value, label, tone) {
    return `<button type="button" class="status-badge${tone ? ` tone-${esc(tone)}` : ""}" data-value="${esc(value)}"
      aria-pressed="${value === ""}" aria-controls="tool-results">${esc(label)}</button>`;
  }

  function render(group) {
    return `<div class="catalog" data-catalog-scope="${esc(group.id)}">
      <header class="panel catalog-header">
        <div class="catalog-heading"><h2 class="row-heading">${icon(group.icon)}${esc(group.title)}</h2><span class="count" id="tool-count" role="status"></span></div>
        <label class="search">${icon("search")}<input type="search" id="tool-query" aria-label="Search tools" placeholder="Search tools…"></label>
        <div class="catalog-status-row">
          <div class="catalog-statuses" role="group" aria-label="Status">
            ${filterButton("", "Any status")}
            ${[...statusTones].map(([label, tone]) => filterButton(label, label, tone)).join("")}
          </div>
          <button type="button" class="btn" id="clear-tools" hidden>Reset</button>
        </div>
      </header>
      <div id="tool-results"></div>
    </div>`;
  }

  function mount(root, group, { showShortlist = false } = {}) {
    const $ = (selector) => root.querySelector(selector);
    const query = $("#tool-query");
    const clear = $("#clear-tools");
    const counter = $("#tool-count");
    const results = $("#tool-results");
    const active = () => $('.catalog-statuses [aria-pressed="true"]');
    const shortlist = [];
    const otherTools = [];
    for (const item of group.items) {
      const featured = showShortlist && ["Selected", "Trial", "Blocked"].includes(item[3]);
      (featured ? shortlist : otherTools).push(item);
    }

    function select(button) {
      active().setAttribute("aria-pressed", "false");
      button.setAttribute("aria-pressed", "true");
    }

    function update() {
      const words = query.value.toLowerCase().split(/\s+/).filter(Boolean);
      const status = active().dataset.value;
      clear.hidden = !words.length && !status;
      const matches = ([name, description, , itemStatus = "Open", technology = ""]) => {
        const text = `${name} ${description} ${technology} ${group.title}`.toLowerCase();
        return (!status || statuses[itemStatus][0] === status) && words.every((word) => text.includes(word));
      };
      const featured = shortlist.filter(matches);
      const items = otherTools.filter(matches);
      const count = featured.length + items.length;
      const fragment = document.createDocumentFragment();
      if (featured.length) {
        const section = clone("shortlist-template");
        section.querySelector(".coding-grid").append(...featured.map((item) => toolEntry("coding-card-template", item)));
        fragment.append(section);
      }
      if (items.length) {
        const section = clone("catalog-group-template");
        const heading = section.querySelector("h2");
        if (featured.length) heading.textContent = "Other tools";
        else heading.remove();
        section.querySelector(".row-list").append(...items.map((item) => toolEntry("catalog-row-template", item)));
        fragment.append(section);
      }
      counter.textContent = `${count} ${count === 1 ? "entry" : "entries"}`;
      if (count) results.replaceChildren(fragment);
      else results.innerHTML = '<p class="empty">No matches. Try another status or search term.</p>';
    }

    root.addEventListener("click", (event) => {
      const button = event.target.closest(".catalog-statuses button");
      if (button) {
        select(button);
        update();
      }
    });
    query.addEventListener("input", update);
    clear.addEventListener("click", () => {
      query.value = "";
      select($('.catalog-statuses [data-value=""]'));
      update();
      query.focus();
    });
    update();
  }

  return { render, mount };
};
