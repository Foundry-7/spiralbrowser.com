// Page behaviour: line draw-in, FIG. 1 part highlighting, scrollspy,
// OS-aware build stages and copy buttons.

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// --- Line draw-in: the page's one motion. Lines are visible by default;
// html.js arms them, and each [data-draw] plays once when it enters view.
const drawEls = document.querySelectorAll<HTMLElement>("[data-draw]");
if (reducedMotion.matches || !("IntersectionObserver" in window)) {
  drawEls.forEach((el) => el.classList.add("is-drawn"));
} else {
  const drawObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-drawn");
          drawObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.2 },
  );
  drawEls.forEach((el) => drawObserver.observe(el));
  // Fail-safe: never leave lines undrawn.
  window.setTimeout(() => drawEls.forEach((el) => el.classList.add("is-drawn")), 2500);
}

// --- FIG. 1 part list: hover, focus or tap a numbered part to highlight it
// in the drawing. A tap pins the highlight (aria-pressed) until the next
// tap. Where the list sits below the figure, a tap brings the figure into
// view so the highlight is seen.
const canvas = document.querySelector<HTMLElement>(".fig1 .canvas");
const partBtns = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-part-key]"));
const stacked = window.matchMedia("(max-width: 1079px)");
let pinned: string | null = null;
const highlight = (key: string | null) => {
  partBtns.forEach((b) => {
    const k = b.dataset.partKey;
    const on = k === key;
    canvas?.classList.toggle(`hl-${k}`, on);
    b.classList.toggle("is-hl", on);
  });
};
partBtns.forEach((btn) => {
  const key = btn.dataset.partKey ?? null;
  btn.addEventListener("mouseenter", () => highlight(key));
  btn.addEventListener("mouseleave", () => highlight(pinned));
  btn.addEventListener("focus", () => highlight(key));
  btn.addEventListener("blur", () => highlight(pinned));
  btn.addEventListener("click", () => {
    pinned = pinned === key ? null : key;
    partBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.partKey === pinned)));
    highlight(pinned ?? key);
    if (pinned && stacked.matches && canvas) {
      const r = canvas.getBoundingClientRect();
      if (r.bottom < 80 || r.top > window.innerHeight)
        canvas.scrollIntoView({ block: "center", behavior: reducedMotion.matches ? "auto" : "smooth" });
    }
  });
});

// --- FIG. 1 leaders: put each numbered leader on the centre of the part it
// names, measured from the real layout, so they stay true at every width.
// Leader 2 follows the dialog's step (the grant rows, then the grant line).
// After an allowed send, leader 4 moves to the logged stamp and redraws.
const leaderSvg = canvas?.querySelector<SVGSVGElement>(".leaders");
const dlg = canvas?.querySelector<HTMLElement>("[data-permission-dialog]");
function placeLeaders(redraw4 = false): void {
  if (!canvas || !leaderSvg || !dlg || getComputedStyle(leaderSvg).display === "none") return;
  const box = canvas.getBoundingClientRect();
  const unit = box.width / 100;
  const decided = dlg.dataset.state === "decided";
  const visible = (sel: string) =>
    Array.from(dlg.querySelectorAll(sel)).find((el) => el.getBoundingClientRect().height > 0) ?? null;
  const targets: Record<string, Element | null> = {
    "2": visible('[data-part="2"]'),
    "3": dlg.querySelector(".dlg-btns"),
    "4": decided ? dlg.querySelector(".stamp") : dlg.querySelector(".dlg-log"),
  };
  for (const [key, el] of Object.entries(targets)) {
    if (!el) continue;
    const r = el.getBoundingClientRect();
    if (r.height === 0) continue;
    const y = (r.top + r.height / 2 - box.top) / unit;
    const line = leaderSvg.querySelector<SVGLineElement>(`[data-leader="${key}"]`);
    const num = canvas.querySelector<HTMLElement>(`[data-num="${key}"]`);
    line?.setAttribute("y1", y.toFixed(2));
    line?.setAttribute("y2", y.toFixed(2));
    if (num) num.style.top = `${y.toFixed(2)}cqw`;
    if (key === "4" && redraw4 && line && !reducedMotion.matches) {
      line.style.transition = "none";
      line.style.strokeDasharray = "400";
      line.style.strokeDashoffset = "400";
      line.getBoundingClientRect();
      line.style.transition = "stroke-dashoffset 700ms var(--ease-out)";
      line.style.strokeDashoffset = "0";
    }
  }
}
if (canvas) {
  placeLeaders();
  document.fonts?.ready.then(() => placeLeaders());
  new ResizeObserver(() => placeLeaders()).observe(canvas);
  document.addEventListener("fig1:decided", () => requestAnimationFrame(() => placeLeaders(true)));
  document.addEventListener("fig1:reset", () => requestAnimationFrame(() => placeLeaders()));
  document.addEventListener("fig1:step", () => requestAnimationFrame(() => placeLeaders()));
}

// --- Nav scrollspy: mark the section currently in view (F7) ------------------
// Home-only: on other pages the server-rendered aria-current stands.
const spyLinks = document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]");
const isHome = window.location.pathname === "/" || window.location.pathname.endsWith("index.html");
if (isHome && spyLinks.length > 0 && "IntersectionObserver" in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = entry.target.id;
        spyLinks.forEach((link) => {
          const active = link.dataset.navLink === id;
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
    },
    { rootMargin: "-30% 0px -55% 0px" },
  );
  ["overview", "different", "proof", "build"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });
}

// --- Nav activation moves focus to the section (keyboard/SR wayfinding) -----
// Home sections only; anchor links from other pages navigate normally.
if (isHome) {
  spyLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const el = document.getElementById(link.dataset.navLink ?? "");
      el?.focus({ preventScroll: true });
    });
  });
}

// --- Platform detection (shared by OS tabs and ⌘/Ctrl labels) ----------------
const ua = navigator.userAgent.toLowerCase();
type OsId = "macos" | "linux" | "windows";
const isMobileUA = /android|iphone|ipad|mobile/i.test(ua);
const detected: OsId = /win(dows|32|64)/.test(ua)
  ? "windows"
  : ua.includes("linux") || ua.includes("android")
    ? "linux"
    : "macos";
const OS_NAMES: Record<OsId, string> = {
  macos: "macOS",
  linux: "Linux",
  windows: "Windows",
};

// --- OS tabs (build block): complete tab pattern incl. Home/End (F19) ------- 
const osButtons = Array.from(
  document.querySelectorAll<HTMLButtonElement>("[data-os-btn]"),
);

function activateOs(id: OsId, focus = false): void {
  const lbl = document.getElementById("os-detected");
  if (lbl) {
    // The lettering style is uppercase; product names keep their own case.
    const name = document.createElement("span");
    name.className = "os-name";
    name.textContent = OS_NAMES[id];
    lbl.replaceChildren(!isMobileUA && id === detected ? "Detected: " : "Showing: ", name);
  }
  for (const btn of osButtons) {
    const active = btn.dataset.osBtn === id;
    btn.setAttribute("aria-selected", String(active));
    btn.tabIndex = active ? 0 : -1;
    if (active && focus) btn.focus();
  }
  document
    .querySelectorAll<HTMLElement>("[data-os-panel]")
    .forEach((panel) => {
      panel.hidden = panel.dataset.osPanel !== id;
    });
}

osButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.osBtn as OsId | undefined;
    if (!id) return;
    activateOs(id);
  });
  btn.addEventListener("keydown", (event) => {
    let next: number | null = null;
    if (event.key === "ArrowRight")
      next = (index + 1) % osButtons.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + osButtons.length) % osButtons.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = osButtons.length - 1;
    if (next !== null) {
      event.preventDefault();
      const id = osButtons[next].dataset.osBtn as OsId | undefined;
      if (id) activateOs(id, true);
    }
  });
});

const detectedEl = document.getElementById("os-detected");
if (isMobileUA) {
  // Phones/tablets cannot build Spiral yet: never guess macOS for them.
  // Still select the first tab so the tablist is keyboard-reachable, and
  // show the in-panel phone notice so the default panel is not mistaken
  // for phone instructions.
  activateOs("macos");
  if (detectedEl) detectedEl.textContent = "Desktop builds only";
  document
    .querySelectorAll<HTMLElement>("[data-os-phone-note]")
    .forEach((note) => note.removeAttribute("hidden"));
} else {
  activateOs(detected);
}

// --- Build stages: collapsed behind a toggle when JS runs (visible without).
document.querySelectorAll<HTMLButtonElement>("[data-stages-toggle]").forEach((btn) => {
  const body = document.getElementById(btn.getAttribute("aria-controls") ?? "");
  if (!body) return;
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    body.classList.toggle("is-open", open);
    btn.querySelector("[data-toggle-label]")!.textContent = open ? "Hide the commands" : "Show the commands";
  });
});

// --- Phone header: the section strip tucks away while scrolling down and
// comes back on any scroll up, so it costs one row while reading.
const topbar = document.querySelector<HTMLElement>(".topbar");
if (topbar) {
  let lastY = window.scrollY;
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 8) return;
      topbar.classList.toggle("is-tucked", y > lastY && y > 240);
      lastY = y;
    },
    { passive: true },
  );
  topbar.addEventListener("focusin", () => topbar.classList.remove("is-tucked"));
}

// --- Copy buttons: honest success/failure with live announcement -------------
const copyStatus = document.getElementById("copy-status");

// One copy path for every button: Clipboard API, then a textarea
// execCommand fallback (deprecated, but the only fallback in
// non-secure contexts). Per-stage buttons additionally select the
// command text on failure so it stays ready to copy by hand.
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fall through to the textarea fallback.
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

// Feedback label that survives rapid re-clicks: the original label is
// captured once, and each click reschedules the restore.
const feedbackTimers = new WeakMap<HTMLButtonElement, number>();
function setFeedback(
  btn: HTMLButtonElement,
  okText: string,
  failText: string,
  ok: boolean,
): void {
  if (!btn.dataset.original) btn.dataset.original = btn.textContent ?? "";
  btn.textContent = ok ? okText : failText;
  const prev = feedbackTimers.get(btn);
  if (prev) window.clearTimeout(prev);
  feedbackTimers.set(
    btn,
    window.setTimeout(() => {
      btn.textContent = btn.dataset.original ?? "";
      feedbackTimers.delete(btn);
    }, 2500),
  );
}

document
  .querySelectorAll<HTMLButtonElement>("[data-copy]")
  .forEach((btn) => {
    btn.addEventListener("click", async () => {
      const pre = btn.closest("div")?.parentElement?.querySelector("pre");
      const text = pre?.textContent?.trim();
      if (!text) return;

      let copied = await copyText(text);
      if (!copied && pre) {
        // Last resort: select the command so it is ready to copy by hand.
        const range = document.createRange();
        range.selectNodeContents(pre);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }

      setFeedback(btn, "Copied", "Copy failed", copied);
      if (copied && pre) {
        btn.classList.add("is-copied");
        pre.classList.add("is-copied");
        window.setTimeout(() => {
          btn.classList.remove("is-copied");
          pre.classList.remove("is-copied");
        }, 2500);
      }
      if (copyStatus)
        copyStatus.textContent = copied
          ? "Copied to clipboard."
          : "Copy failed. Select the command text to copy it manually.";
    });
  });

