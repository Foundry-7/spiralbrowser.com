// Page chrome: scroll reveals, OS-aware build instructions, copy buttons,
// platform-aware ⌘/Ctrl labelling.

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// --- Scroll reveal (visible by default; html.js gates the hidden start) -----
const revealEls = document.querySelectorAll<HTMLElement>("[data-reveal]");
if (reducedMotion.matches || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
  );
  revealEls.forEach((el) => observer.observe(el));
  // Fail-safe (F42): never leave reveals trapped invisible if the
  // observer never fires.
  window.setTimeout(() => {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }, 1200);
}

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
  ["why", "agent", "proof", "build", "architecture", "appendix"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });
}

// --- Platform detection (shared by OS tabs and ⌘/Ctrl labels) ----------------
const ua = navigator.userAgent.toLowerCase();
type OsId = "macos" | "linux" | "windows";
const detected: OsId = ua.includes("win")
  ? "windows"
  : ua.includes("linux") || ua.includes("android")
    ? "linux"
    : "macos";
const OS_NAMES: Record<OsId, string> = {
  macos: "macOS",
  linux: "Linux",
  windows: "Windows",
};

// (The old replica demo's ⌘K labelling is gone with the replica.)

// --- OS tabs (build block): complete tab pattern incl. Home/End (F19) ------- 
const osButtons = Array.from(
  document.querySelectorAll<HTMLButtonElement>("[data-os-btn]"),
);

function activateOs(id: OsId, focus = false): void {
  const lbl = document.getElementById("os-detected");
  if (lbl)
    lbl.textContent =
      !isMobileUA && id === detected ? `Detected: ${OS_NAMES[id]}` : `Viewing: ${OS_NAMES[id]}`;
  for (const btn of osButtons) {
    const active = btn.dataset.osBtn === id;
    btn.setAttribute("aria-selected", String(active));
    btn.tabIndex = active ? 0 : -1;
    btn.classList.toggle("bg-mist", active);
    btn.classList.toggle("text-night", active);
    btn.classList.toggle("text-mist/60", !active);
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
const isMobileUA = /android|iphone|ipad|mobile/i.test(ua);
if (isMobileUA) {
  // Phones/tablets cannot build Spiral yet — never guess macOS for them (F47).
  // Still select the first tab so the tablist is keyboard-reachable (F41).
  activateOs("macos");
  if (detectedEl) detectedEl.textContent = "Desktop builds — choose yours:";
} else {
  activateOs(detected);
  if (detectedEl) detectedEl.textContent = `Detected: ${OS_NAMES[detected]}`;
}

// --- Appendix details: summary label tracks state; #architecture opens (F29) -
const specDetails = document.querySelector<HTMLDetailsElement>("#architecture details");
const specLabel = document.getElementById("spec-summary-label");
function syncSpecLabel(): void {
  if (specLabel)
    specLabel.textContent = specDetails?.open
      ? "Close the spec sheet"
      : "Open the full spec sheet";
}
specDetails?.addEventListener("toggle", syncSpecLabel);
function openSpecIfHash(): void {
  if (window.location.hash === "#architecture" && specDetails)
    specDetails.open = true;
}
window.addEventListener("hashchange", openSpecIfHash);
openSpecIfHash();
syncSpecLabel();

// --- Copy buttons: honest success/failure with live announcement (F20) -----
const copyStatus = document.getElementById("copy-status");

document
  .querySelectorAll<HTMLButtonElement>("[data-copy]")
  .forEach((btn) => {
    btn.addEventListener("click", async () => {
      const pre = btn.closest("div")?.parentElement?.querySelector("pre");
      const text = pre?.textContent?.trim();
      if (!text) return;

      let copied = false;
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        const range = document.createRange();
        if (pre) {
          range.selectNodeContents(pre);
          const selection = window.getSelection();
          selection?.removeAllRanges();
          selection?.addRange(range);
          // Deprecated copy fallback for non-secure contexts.
          copied = document.execCommand("copy");
          if (copied) selection?.removeAllRanges();
          // On failure the selection stays, so the text is ready to copy by hand.
        }
      }

      const original = btn.textContent;
      btn.textContent = copied ? "Copied" : "Copy failed";
      if (copyStatus)
        copyStatus.textContent = copied
          ? "Copied to clipboard."
          : "Copy failed — select the command text below to copy it manually.";
      window.setTimeout(() => {
        btn.textContent = original;
      }, 2500);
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

      let copied = false;
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }

      const original = btn.textContent;
      btn.textContent = copied ? "Copied all stages" : "Copy failed — copy each stage below";
      if (copyStatus)
        copyStatus.textContent = copied
          ? "All stages copied to clipboard, in order."
          : "Copy failed — copy each stage block by hand.";
      window.setTimeout(() => {
        btn.textContent = original;
      }, 2500);
    });
  });
