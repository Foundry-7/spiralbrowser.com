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

// --- FIG. 1 part list: hovering a numbered part highlights it in the drawing.
const canvas = document.querySelector<HTMLElement>(".fig1 .canvas");
document.querySelectorAll<HTMLElement>("[data-part-key]").forEach((item) => {
  const key = item.dataset.partKey;
  const on = () => {
    canvas?.classList.add(`hl-${key}`);
    item.classList.add("is-hl");
  };
  const off = () => {
    canvas?.classList.remove(`hl-${key}`);
    item.classList.remove("is-hl");
  };
  item.addEventListener("mouseenter", on);
  item.addEventListener("mouseleave", off);
});

// --- Nav scrollspy: mark the section currently in view (F7) ------------------
const spyLinks = document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]");
if (spyLinks.length > 0 && "IntersectionObserver" in window) {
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
  ["agent", "why", "proof", "build"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });
}

// --- Nav activation moves focus to the section (keyboard/SR wayfinding) -----
spyLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const el = document.getElementById(link.dataset.navLink ?? "");
    el?.focus({ preventScroll: true });
  });
});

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
  if (lbl)
    lbl.textContent =
      !isMobileUA && id === detected ? `Detected: ${OS_NAMES[id]}` : `Showing: ${OS_NAMES[id]}`;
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
  if (detectedEl) detectedEl.textContent = `Detected: ${OS_NAMES[detected]}`;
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
      if (copyStatus)
        copyStatus.textContent = copied
          ? "Copied to clipboard."
          : "Copy failed. Select the command text to copy it manually.";
    });
  });

// --- Copy all stages (build block): joins the panel's stage commands ------
document
  .querySelectorAll<HTMLButtonElement>("[data-copy-all]")
  .forEach((btn) => {
    btn.addEventListener("click", async () => {
      const panel = document.getElementById(`os-panel-${btn.dataset.copyAll}`);
      const pres = panel?.querySelectorAll<HTMLElement>("pre[data-stage-cmd]");
      if (!pres || pres.length === 0) return;
      const text = Array.from(pres)
        .map((pre) => pre.textContent?.trim() ?? "")
        .join("\n\n");

      const copied = await copyText(text);

      setFeedback(btn, "Copied all stages", "Copy failed. Copy each stage below", copied);
      if (copyStatus)
        copyStatus.textContent = copied
          ? "All stages copied to clipboard, in order."
          : "Copy failed. Copy each stage block by hand.";
    });
  });
