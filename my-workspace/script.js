const paths = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/>',
  grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/>',
  settings:
    '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5Z"/>',
  trash:
    '<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M5 12.5 9.5 17 19 7.5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  server:
    '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h1m-1 11h1"/>',
};

function makeIcon(name) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = paths[name];
  return svg;
}

function setIcon(node, name) {
  if (name) node.replaceChildren(makeIcon(name));
}

const $ = (id) => document.getElementById(id);

let toastTimer;
function notify(message) {
  const t = $("toast");
  t.textContent = message;
  t.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("visible"), 2400);
}

const links = (entries) => entries.map(([name, url]) => ({ name, url }));

const defaults = [
  {
    name: "Social Media",
    items: links([
      ["YouTube", "https://www.youtube.com/"],
      ["Instagram", "https://www.instagram.com/"],
      ["LinkedIn", "https://in.linkedin.com/"],
      ["Discord", "https://discord.com/channels/@me"],
    ]),
  },
  {
    name: "AI",
    items: links([
      ["ChatGPT", "https://chatgpt.com"],
      ["Gemini", "https://gemini.google.com"],
      ["Claude", "https://claude.ai"],
      ["Perplexity", "https://perplexity.ai"],
    ]),
  },
  {
    name: "Developer",
    items: links([
      ["GitHub", "https://github.com"],
      ["GitLab", "https://about.gitlab.com"],
      ["LeetCode", "https://leetcode.com"],
      ["Figma", "https://figma.com"],
    ]),
  },
  {
    name: "Localhosts",
    wide: true,
    items: [3000, 5173, 8000, 5500, 8080, 4200].map((port) => ({
      name: ":" + port,
      url: "http://localhost:" + port,
    })),
  },
];

const defaultApps = links([
  ["Google", "https://www.google.com"],
  ["Account", "https://myaccount.google.com"],
  ["Drive", "https://drive.google.com"],
  ["Gmail", "https://mail.google.com"],
  ["YouTube", "https://www.youtube.com"],
  ["Docs", "https://docs.google.com"],
  ["Calendar", "https://calendar.google.com"],
  ["Sheets", "https://sheets.google.com"],
  ["Contacts", "https://contacts.google.com"],
  ["Meet", "https://meet.google.com"],
  ["Maps", "https://maps.google.com"],
  ["Photos", "https://photos.google.com"],
  ["Slides", "https://slides.google.com"],
  ["Translate", "https://translate.google.com"],
  ["Keep", "https://keep.google.com"],
  ["Forms", "https://docs.google.com/forms"],
]);

const searchEngines = [
  {
    id: "google",
    name: "Google",
    url: "https://www.google.com",
    action: "https://www.google.com/search",
    param: "q",
  },
  {
    id: "duckduckgo",
    name: "DuckDuckGo",
    url: "https://duckduckgo.com",
    action: "https://duckduckgo.com/",
    param: "q",
  },
  {
    id: "bing",
    name: "Bing",
    url: "https://www.bing.com",
    action: "https://www.bing.com/search",
    param: "q",
  },
  {
    id: "brave",
    name: "Brave Search",
    url: "https://search.brave.com",
    action: "https://search.brave.com/search",
    param: "q",
  },
  {
    id: "youtube",
    name: "YouTube",
    url: "https://www.youtube.com",
    action: "https://www.youtube.com/results",
    param: "search_query",
  },
  {
    id: "perplexity",
    name: "Perplexity",
    url: "https://www.perplexity.ai",
    action: "https://www.perplexity.ai/search",
    param: "q",
  },
];

let groups = structuredClone(defaults),
  googleApps = structuredClone(defaultApps),
  theme = "light",
  searchEngine = "google",
  managerTarget = { type: "group", index: 0 },
  editing = -1,
  editingSection = -1,
  bookmarkTree = [];

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

function btn(iconName, label, fn) {
  const b = el("button");
  b.type = "button";
  b.title = label;
  b.setAttribute("aria-label", label);
  b.onclick = fn;
  setIcon(b, iconName);
  return b;
}

function safeURL(value) {
  const trimmed = value.trim();
  if (!trimmed) throw Error("Enter a link.");
  let normalized = trimmed;
  if (!/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(normalized)) {
    const isLocal = /^(localhost|127\.0\.0\.1)(:|\/|$)/i.test(normalized);
    normalized = (isLocal ? "http://" : "https://") + normalized;
  }
  const u = new URL(normalized);
  if (!["http:", "https:"].includes(u.protocol))
    throw Error("Use an HTTP or HTTPS link.");
  return u.href;
}

function favicon(url, label = "") {
  const img = el("img");
  img.alt = "";
  img.draggable = false;
  img.loading = "lazy";
  img.decoding = "async";
  if (typeof chrome !== "undefined" && chrome.runtime?.getURL) {
    const u = new URL(chrome.runtime.getURL("/_favicon/"));
    u.searchParams.set("pageUrl", url);
    u.searchParams.set("size", "64");
    img.src = u.href;
  } else {
    const host = new URL(url).hostname;
    img.src = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64`;
  }
  img.onerror = () => {
    const fallback = el(
      "span",
      "tile-fallback",
      (label || new URL(url).hostname).charAt(0).toUpperCase(),
    );
    img.replaceWith(fallback);
  };
  return img;
}

function tile(item, { wide = false } = {}) {
  const a = el("a", "tile");
  a.href = safeURL(item.url);
  a.title = item.name + " — " + item.url;
  a.setAttribute("aria-label", item.name);
  const icon = el("span", "tile-icon");
  if (new URL(item.url).hostname === "localhost") {
    icon.append(makeIcon("server"));
    if (wide) icon.append(el("span", "tile-port", item.name));
  } else {
    icon.append(favicon(item.url, item.name));
    if (wide) icon.append(el("span", "tile-port", item.name));
  }
  a.append(icon);
  if (!wide) a.append(el("span", "tile-label", item.name));
  return a;
}

async function save() {
  const payload = { groups, googleApps, theme, searchEngine };
  if (typeof chrome !== "undefined" && chrome.storage?.local) {
    await chrome.storage.local.set(payload);
  } else {
    localStorage.setItem("my_workspace_data", JSON.stringify(payload));
  }
}

function sectionCols(count, wide) {
  if (wide) return Math.max(1, Math.min(count, 6));
  if (count <= 1) return 1;
  if (count === 2) return 2;
  if (count === 3) return 3;
  if (count === 4) return 2;
  if (count <= 9) return 3;
  if (count <= 12) return 4;
  if (count <= 15) return 5;
  return 6;
}

function render() {
  const container = $("sections");
  container.replaceChildren();
  let dragFrom = -1;

  groups.forEach((g, i) => {
    const section = el("section", "category" + (g.wide ? " wide" : ""));
    section.style.setProperty("--cols", sectionCols(g.items.length, g.wide));
    const head = el("div", "heading");
    head.title = "Drag header to rearrange section";
    head.append(
      el("h2", "", g.name),
      btn("edit", "Edit " + g.name, () =>
        openManager({ type: "group", index: i }),
      ),
    );

    head.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      section.draggable = true;
    });
    head.addEventListener("pointerup", () => {
      section.draggable = false;
    });

    section.addEventListener("dragstart", (e) => {
      if (!section.draggable) {
        e.preventDefault();
        return;
      }
      dragFrom = i;
      section.classList.add("dragging");
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", String(i));
    });

    section.addEventListener("dragend", () => {
      dragFrom = -1;
      section.draggable = false;
      section.classList.remove("dragging");
      container
        .querySelectorAll(".drag-over")
        .forEach((n) => n.classList.remove("drag-over"));
    });

    section.addEventListener("dragover", (e) => {
      if (dragFrom < 0 || dragFrom === i) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      section.classList.add("drag-over");
    });

    section.addEventListener("dragleave", (e) => {
      if (!section.contains(e.relatedTarget)) {
        section.classList.remove("drag-over");
      }
    });

    section.addEventListener("drop", async (e) => {
      e.preventDefault();
      section.classList.remove("drag-over");
      if (dragFrom < 0 || dragFrom === i) return;
      const [moved] = groups.splice(dragFrom, 1);
      groups.splice(i, 0, moved);
      dragFrom = -1;
      await save();
      render();
      if ($("settings-panel").open) renderSectionsSettings();
      notify("Sections rearranged");
    });

    const grid = el("div", "tiles");
    if (g.items.length) {
      g.items.forEach((item) => grid.append(tile(item, { wide: g.wide })));
      section.append(head, grid);
    } else {
      const emptyBtn = el("button", "empty-section", "+ Add shortcut");
      emptyBtn.type = "button";
      emptyBtn.onclick = () => {
        managerTarget = { type: "group", index: i };
        openEditor(-1);
      };
      section.append(head, emptyBtn);
    }
    container.append(section);
  });
}

function renderApps() {
  $("app-list").replaceChildren(...googleApps.map((item) => tile(item)));
}

function activeItems() {
  return managerTarget.type === "apps"
    ? googleApps
    : groups[managerTarget.index].items;
}

function activeTitle() {
  return managerTarget.type === "apps"
    ? "Google Apps"
    : groups[managerTarget.index].name;
}

function makeReorderList(container, items, buildPill, onReorder) {
  container.replaceChildren();
  let dragFrom = -1;

  items.forEach((item, index) => {
    const row = el("div", "item-row");
    row.draggable = true;

    const handle = el("span", "drag-handle");
    handle.setAttribute("role", "button");
    handle.tabIndex = 0;
    handle.title = "Drag or use Up/Down arrows to reorder";
    handle.setAttribute("aria-label", "Reorder");
    setIcon(handle, "menu");

    handle.addEventListener("keydown", async (e) => {
      if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
      e.preventDefault();
      const target = e.key === "ArrowUp" ? index - 1 : index + 1;
      if (target < 0 || target >= items.length) return;
      const [moved] = items.splice(index, 1);
      items.splice(target, 0, moved);
      await onReorder(target);
    });

    row.addEventListener("dragstart", (e) => {
      dragFrom = index;
      row.classList.add("dragging");
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", String(index));
    });

    row.addEventListener("dragend", () => {
      dragFrom = -1;
      row.classList.remove("dragging");
      container
        .querySelectorAll(".drag-over")
        .forEach((n) => n.classList.remove("drag-over"));
    });

    row.addEventListener("dragover", (e) => {
      if (dragFrom < 0 || dragFrom === index) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      row.classList.add("drag-over");
    });

    row.addEventListener("dragleave", (e) => {
      if (!row.contains(e.relatedTarget)) {
        row.classList.remove("drag-over");
      }
    });

    row.addEventListener("drop", async (e) => {
      e.preventDefault();
      row.classList.remove("drag-over");
      if (dragFrom < 0 || dragFrom === index) return;
      const [moved] = items.splice(dragFrom, 1);
      items.splice(index, 0, moved);
      dragFrom = -1;
      await onReorder(index);
    });

    row.append(handle, buildPill(item, index));
    container.append(row);
  });
}

function openManager(target) {
  managerTarget = target;
  renderManager();
  $("manager").showModal();
}

function renderManager() {
  $("section-name").textContent = activeTitle();
  const list = activeItems();

  makeReorderList(
    $("items"),
    list,
    (item, i) => {
      const pill = el("div", "item"),
        info = el("div");
      info.append(el("strong", "", item.name), el("small", "", item.url));
      pill.append(
        info,
        btn("edit", "Edit " + item.name, () => openEditor(i)),
        btn("trash", "Delete " + item.name, async () => {
          if (!confirm("Delete " + item.name + "?")) return;
          list.splice(i, 1);
          await save();
          if (managerTarget.type === "apps") renderApps();
          else render();
          renderManager();
          notify("Shortcut deleted");
        }),
      );
      return pill;
    },
    async (focusIdx) => {
      await save();
      if (managerTarget.type === "apps") renderApps();
      else render();
      renderManager();
      $("items").children[focusIdx]?.querySelector(".drag-handle")?.focus();
    },
  );
}

function openEditor(i) {
  editing = i;
  const item = activeItems()[i];
  $("item-name").value = item?.name || "";
  $("item-url").value = item?.url || "";
  $("error").textContent = "";
  $("editor").showModal();
  $("item-name").focus();
}

$("add").onclick = () => openEditor(-1);

$("edit-apps").onclick = () => openManager({ type: "apps" });
$("add-app").onclick = () => {
  managerTarget = { type: "apps" };
  openEditor(-1);
};

$("edit-form").onsubmit = async (e) => {
  e.preventDefault();
  try {
    const name = $("item-name").value.trim();
    if (!name) throw Error("Enter a name.");
    const item = { name, url: safeURL($("item-url").value) };
    const list = activeItems();
    if (editing < 0) list.push(item);
    else list[editing] = item;
    await save();
    if (managerTarget.type === "apps") {
      renderApps();
      if ($("manager").open) renderManager();
    } else {
      render();
      if ($("manager").open) renderManager();
    }
    $("editor").close();
    notify("Shortcut saved");
  } catch (err) {
    $("error").textContent = err.message;
  }
};

function renderSectionsSettings() {
  makeReorderList(
    $("section-items"),
    groups,
    (g, i) => {
      const pill = el("div", "item"),
        info = el("div"),
        count = g.items.length;
      info.append(
        el("strong", "", g.name),
        el(
          "small",
          "",
          count +
            " " +
            (count === 1 ? "shortcut" : "shortcuts") +
            (g.wide ? " · Full-width" : ""),
        ),
      );
      pill.append(
        info,
        btn("edit", "Edit " + g.name, () => openSectionEditor(i)),
        btn("trash", "Delete " + g.name, async () => {
          if (groups.length <= 1) {
            notify("Keep at least one section");
            return;
          }
          if (!confirm("Delete section " + g.name + "?")) return;
          groups.splice(i, 1);
          await save();
          render();
          renderSectionsSettings();
          notify("Section deleted");
        }),
      );
      return pill;
    },
    async (focusIdx) => {
      await save();
      render();
      renderSectionsSettings();
      $("section-items").children[focusIdx]
        ?.querySelector(".drag-handle")
        ?.focus();
    },
  );
}

function openSectionEditor(i) {
  editingSection = i;
  const g = i >= 0 ? groups[i] : null;
  $("section-title-input").value = g?.name || "";
  $("section-wide-input").checked = g?.wide === true;
  $("section-error").textContent = "";
  $("section-editor").showModal();
  $("section-title-input").focus();
}

$("add-section").onclick = () => openSectionEditor(-1);

$("section-form").onsubmit = async (e) => {
  e.preventDefault();
  try {
    const name = $("section-title-input").value.trim();
    if (!name) throw Error("Enter a section name.");
    const wide = $("section-wide-input").checked;
    if (editingSection < 0) {
      groups.push({ name, wide, items: [] });
    } else {
      groups[editingSection].name = name;
      groups[editingSection].wide = wide;
    }
    await save();
    render();
    renderSectionsSettings();
    $("section-editor").close();
    notify(editingSection < 0 ? "Section added" : "Section updated");
  } catch (err) {
    $("section-error").textContent = err.message;
  }
};

function applyTheme() {
  document.documentElement.dataset.theme = theme;
  $("theme-select").value = theme;
  setIcon($("theme"), theme === "dark" ? "sun" : "moon");
}

$("theme").onclick = async () => {
  theme = theme === "dark" ? "light" : "dark";
  applyTheme();
  await save();
};

$("theme-select").onchange = async (e) => {
  theme = e.target.value;
  applyTheme();
  await save();
};

function applySearchEngine() {
  const engine =
    searchEngines.find((e) => e.id === searchEngine) || searchEngines[0];
  searchEngine = engine.id;
  $("search-form").action = engine.action;
  $("search-input").name = engine.param;
  $("search-input").placeholder = `Search ${engine.name} or type /`;
  $("search-input").setAttribute("aria-label", `Search ${engine.name}`);
  $("menu-btn").title = `Search engine: ${engine.name}`;
  $("engine-menu")
    .querySelectorAll(".engine-option")
    .forEach((opt) => {
      opt.setAttribute("aria-checked", String(opt.dataset.engine === engine.id));
    });
}

function toggleEngineMenu(open) {
  const menu = $("engine-menu");
  const isOpen = open ?? menu.hidden;
  menu.hidden = !isOpen;
  $("menu-btn").setAttribute("aria-expanded", String(isOpen));
  if (isOpen) {
    const current =
      menu.querySelector('[aria-checked="true"]') ||
      menu.querySelector(".engine-option");
    current?.focus();
  }
}

function renderEngineMenu() {
  const menu = $("engine-menu");
  menu.replaceChildren();
  searchEngines.forEach((engine) => {
    const item = el("button", "engine-option");
    item.type = "button";
    item.role = "menuitemradio";
    item.dataset.engine = engine.id;
    item.setAttribute("aria-checked", String(engine.id === searchEngine));
    const check = makeIcon("check");
    check.classList.add("engine-check");
    item.append(
      favicon(engine.url, engine.name),
      el("span", "", engine.name),
      check,
    );
    item.onclick = async () => {
      searchEngine = engine.id;
      applySearchEngine();
      await save();
      toggleEngineMenu(false);
      $("search-input").focus();
      notify(`Search engine: ${engine.name}`);
    };
    menu.append(item);
  });
}

$("menu-btn").onclick = (e) => {
  e.stopPropagation();
  toggleEngineMenu();
};

$("engine-menu").addEventListener("keydown", (e) => {
  const items = [...$("engine-menu").querySelectorAll(".engine-option")];
  const idx = items.indexOf(document.activeElement);
  if (e.key === "Escape") {
    e.preventDefault();
    toggleEngineMenu(false);
    $("menu-btn").focus();
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    items[(idx + 1) % items.length]?.focus();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    items[(idx - 1 + items.length) % items.length]?.focus();
  }
});

document.addEventListener("click", (e) => {
  if (!$("engine-menu").hidden && !e.target.closest(".search-wrap")) {
    toggleEngineMenu(false);
  }
});
$("apps").onclick = () => $("app-panel").showModal();
$("settings").onclick = () => {
  renderSectionsSettings();
  $("settings-panel").showModal();
};

document
  .querySelectorAll("[data-close]")
  .forEach((b) => (b.onclick = () => $(b.dataset.close).close()));

document.querySelectorAll("dialog").forEach((d) => {
  d.addEventListener("click", (e) => {
    if (e.target === d) d.close();
  });
});

function setSettingsTab(tab) {
  const tabs = [
    ["appearance", "appearance-content"],
    ["sections-tab", "sections-content"],
    ["backup", "backup-content"],
  ];
  tabs.forEach(([btnId, panelId]) => {
    const activeTab = btnId === tab;
    $(btnId).setAttribute("aria-pressed", String(activeTab));
    $(panelId).hidden = !activeTab;
  });
  if (tab === "sections-tab") renderSectionsSettings();
}

$("appearance").onclick = () => setSettingsTab("appearance");
$("sections-tab").onclick = () => setSettingsTab("sections-tab");
$("backup").onclick = () => setSettingsTab("backup");

$("export").onclick = () => {
  const url = URL.createObjectURL(
    new Blob(
      [JSON.stringify({ groups, googleApps, theme, searchEngine }, null, 2)],
      {
        type: "application/json",
      },
    ),
  );
  const a = el("a");
  a.href = url;
  a.download = "my-workspace-backup.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  $("status").textContent = "Backup exported.";
};

$("reset-defaults").onclick = async () => {
  if (!confirm("Reset all sections, Google Apps, and theme to defaults?"))
    return;
  groups = structuredClone(defaults);
  googleApps = structuredClone(defaultApps);
  theme = "light";
  searchEngine = "google";
  await save();
  render();
  renderApps();
  renderSectionsSettings();
  applyTheme();
  applySearchEngine();
  $("status").textContent = "Defaults restored.";
  notify("Reset to defaults");
};

function validateItems(items) {
  return items.map((i) => {
    if (typeof i.name !== "string" || typeof i.url !== "string")
      throw Error("Invalid shortcut.");
    return { name: i.name, url: safeURL(i.url) };
  });
}

function validate(data) {
  if (
    !data ||
    !Array.isArray(data.groups) ||
    !data.groups.length ||
    !["dark", "light"].includes(data.theme)
  )
    throw Error("Invalid backup format.");
  return {
    theme: data.theme,
    groups: data.groups.map((g) => {
      if (typeof g.name !== "string" || !Array.isArray(g.items))
        throw Error("Invalid section.");
      return {
        name: g.name,
        wide: g.wide === true,
        items: validateItems(g.items),
      };
    }),
    googleApps: Array.isArray(data.googleApps)
      ? validateItems(data.googleApps)
      : structuredClone(defaultApps),
    searchEngine: searchEngines.some((e) => e.id === data.searchEngine)
      ? data.searchEngine
      : "google",
  };
}

$("import").onchange = async (e) => {
  try {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2000000) throw Error("Backup is too large.");
    const data = validate(JSON.parse(await file.text()));
    if (!confirm("Replace your current shortcuts and theme?")) return;
    ({ groups, googleApps, theme, searchEngine } = data);
    await save();
    render();
    renderApps();
    renderSectionsSettings();
    applyTheme();
    applySearchEngine();
    $("status").textContent = "Backup restored.";
    notify("Backup restored");
  } catch (err) {
    $("status").textContent = err.message;
  } finally {
    e.target.value = "";
  }
};

let lastDate = "",
  lastTime = "";
function clock() {
  const now = new Date();
  const d = now.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const t = now.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
  if (d !== lastDate) {
    lastDate = d;
    $("date").textContent = d;
  }
  if (t !== lastTime) {
    lastTime = t;
    $("time").textContent = t;
  }
}
clock();
setInterval(clock, 1000);

function bookmarkNode(node) {
  if (node.url) {
    try {
      const a = el("a");
      a.href = safeURL(node.url);
      a.append(
        favicon(node.url, node.title),
        el("span", "", node.title || node.url),
      );
      return a;
    } catch {
      return null;
    }
  }
  const d = el("details");
  d.append(el("summary", "", node.title || "Bookmarks"));
  (node.children || []).forEach((n) => {
    const child = bookmarkNode(n);
    if (child) d.append(child);
  });
  return d;
}

function collectMatchingBookmarks(nodes, query, out = []) {
  for (const node of nodes) {
    if (node.url) {
      const text = ((node.title || "") + " " + node.url).toLowerCase();
      if (text.includes(query)) out.push(node);
    } else if (node.children) {
      collectMatchingBookmarks(node.children, query, out);
    }
  }
  return out;
}

function renderBookmarks(filter = "") {
  const list = $("bookmark-list");
  if (!bookmarkTree.length) {
    list.replaceChildren(el("p", "bookmark-empty", "Bookmarks unavailable."));
    return;
  }
  const q = filter.trim().toLowerCase();
  if (!q) {
    const nodes = bookmarkTree.map(bookmarkNode).filter(Boolean);
    list.replaceChildren(
      ...(nodes.length
        ? nodes
        : [el("p", "bookmark-empty", "No bookmarks found.")]),
    );
    return;
  }
  const matches = collectMatchingBookmarks(bookmarkTree, q)
    .slice(0, 60)
    .map(bookmarkNode)
    .filter(Boolean);
  list.replaceChildren(
    ...(matches.length
      ? matches
      : [el("p", "bookmark-empty", "No matching bookmarks.")]),
  );
}

$("bookmark-filter").addEventListener("input", (e) => {
  renderBookmarks(e.target.value);
});

async function bookmarks() {
  try {
    if (typeof chrome === "undefined" || !chrome.bookmarks?.getTree) {
      bookmarkTree = [];
      renderBookmarks($("bookmark-filter")?.value || "");
      return;
    }
    const tree = await chrome.bookmarks.getTree();
    bookmarkTree = tree[0]?.children || [];
    renderBookmarks($("bookmark-filter")?.value || "");
  } catch {
    bookmarkTree = [];
    renderBookmarks();
  }
}

async function init() {
  try {
    let stored = null;
    if (typeof chrome !== "undefined" && chrome.storage?.local) {
      stored = await chrome.storage.local.get([
        "groups",
        "googleApps",
        "theme",
        "searchEngine",
      ]);
    } else {
      const raw = localStorage.getItem("my_workspace_data");
      if (raw) stored = JSON.parse(raw);
    }
    if (stored?.groups) {
      ({ groups, googleApps, theme, searchEngine } = validate({
        groups: stored.groups,
        googleApps: stored.googleApps,
        theme: stored.theme || "light",
        searchEngine: stored.searchEngine || "google",
      }));
    }
  } catch (err) {
    console.warn(err);
  }
  applyTheme();
  renderEngineMenu();
  applySearchEngine();
  render();
  renderApps();
  await bookmarks();
}
init();

if (typeof chrome !== "undefined" && chrome.bookmarks) {
  for (const event of [
    "onCreated",
    "onRemoved",
    "onChanged",
    "onMoved",
    "onChildrenReordered",
  ]) {
    chrome.bookmarks[event]?.addListener(bookmarks);
  }
}

setIcon($("apps"), "grid");
setIcon($("settings"), "settings");
setIcon($("add"), "plus");
setIcon($("edit-apps"), "edit");
setIcon($("add-app"), "plus");
setIcon($("menu-btn"), "menu");
setIcon($("search-clear"), "close");
setIcon(document.querySelector('.search button[type="submit"]'), "search");
document.querySelectorAll("[data-close]").forEach((b) => {
  if (b.getAttribute("aria-label") === "Close") setIcon(b, "close");
});
setSettingsTab("appearance");

const searchInput = $("search-input");
const searchClear = $("search-clear");
searchInput.addEventListener("input", () => {
  searchClear.hidden = !searchInput.value;
});
searchClear.addEventListener("click", () => {
  searchInput.value = "";
  searchClear.hidden = true;
  searchInput.focus();
});

document.addEventListener("keydown", (e) => {
  if (
    e.key === "/" &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    !document.querySelector("dialog[open]") &&
    !e.target.matches("input,textarea,select,[contenteditable]")
  ) {
    e.preventDefault();
    searchInput.focus();
  }
});
