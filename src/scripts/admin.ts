// Blog admin editor behaviour: save (create/update), Markdown preview via
// the sanitized server render, media upload + insert, and delete.

function statusEl(form: HTMLFormElement): HTMLElement | null {
  return form.querySelector<HTMLElement>("[data-editor-status]");
}

function showStatus(form: HTMLFormElement, message: string, isError = false): void {
  const el = statusEl(form);
  if (!el) return;
  el.hidden = false;
  el.textContent = message;
  el.style.borderColor = isError ? "var(--vermilion)" : "var(--ink)";
  el.style.color = isError ? "var(--vermilion)" : "var(--ink)";
}

async function readError(res: Response): Promise<string> {
  if (res.redirected && res.url.includes("cloudflareaccess.com")) {
    return "Your sign-in session expired or does not cover the API. Refresh this page, sign in again, then retry.";
  }
  try {
    const data = (await res.json()) as { error?: string };
    return data.error ?? `Request failed (${res.status})`;
  } catch {
    return `Request failed (${res.status})`;
  }
}

function friendlyError(err: unknown): string {
  // Safari says "Load Failed", Chrome "Failed to fetch" — both mean the
  // request never reached the server (usually an Access redirect).
  if (err instanceof TypeError) {
    return "Network request failed. If you just signed in, refresh the page and retry; otherwise check your connection.";
  }
  return err instanceof Error ? err.message : "Request failed";
}

// --- Markdown editing helpers (toolbar + shortcuts) -------------------------
// All edits go through setRangeText so the browser's native undo (Ctrl+Z)
// keeps working, and restore a useful selection afterwards.

function replaceRange(
  ta: HTMLTextAreaElement,
  start: number,
  end: number,
  text: string,
  selStart: number,
  selEnd: number,
): void {
  ta.setRangeText(text, start, end, "end");
  ta.focus();
  ta.setSelectionRange(selStart, selEnd);
}

function wrapInline(ta: HTMLTextAreaElement, before: string, after: string, placeholder: string): void {
  const start = ta.selectionStart ?? ta.value.length;
  const end = ta.selectionEnd ?? start;
  const selected = ta.value.slice(start, end);
  if (selected) {
    replaceRange(ta, start, end, before + selected + after, start + before.length, end + before.length);
  } else {
    replaceRange(ta, start, end, before + placeholder + after, start + before.length, start + before.length + placeholder.length);
  }
}

function insertLink(ta: HTMLTextAreaElement): void {
  const url = window.prompt("Link URL", "https://");
  if (!url) return;
  const start = ta.selectionStart ?? ta.value.length;
  const end = ta.selectionEnd ?? start;
  const text = ta.value.slice(start, end) || "link text";
  replaceRange(ta, start, end, `[${text}](${url})`, start + 1, start + 1 + text.length);
}

function applyLines(ta: HTMLTextAreaElement, transform: (lines: string[]) => string[]): void {
  const start = ta.selectionStart ?? ta.value.length;
  const end = ta.selectionEnd ?? start;
  const lineStart = ta.value.lastIndexOf("\n", Math.max(0, start - 1)) + 1;
  const nl = ta.value.indexOf("\n", end);
  const lineEnd = nl === -1 ? ta.value.length : nl;
  const out = transform(ta.value.slice(lineStart, lineEnd).split("\n")).join("\n");
  replaceRange(ta, lineStart, lineEnd, out, lineStart, lineStart + out.length);
}

function mdAction(ta: HTMLTextAreaElement, action: string): void {
  switch (action) {
    case "bold": wrapInline(ta, "**", "**", "bold text"); break;
    case "italic": wrapInline(ta, "*", "*", "italic text"); break;
    case "strike": wrapInline(ta, "~~", "~~", "strikethrough"); break;
    case "code": wrapInline(ta, "`", "`", "code"); break;
    case "link": insertLink(ta); break;
    case "h2": applyLines(ta, (lines) => lines.map((l) => `## ${l.replace(/^#{2,3} /, "")}`)); break;
    case "h3": applyLines(ta, (lines) => lines.map((l) => `### ${l.replace(/^#{2,3} /, "")}`)); break;
    case "quote": applyLines(ta, (lines) => lines.map((l) => `> ${l}`)); break;
    case "ul": applyLines(ta, (lines) => lines.map((l) => `- ${l.replace(/^[-*] /, "")}`)); break;
    case "ol": applyLines(ta, (lines) => lines.map((l, i) => `${i + 1}. ${l.replace(/^\d+\. /, "")}`)); break;
    case "codeblock": {
      const start = ta.selectionStart ?? ta.value.length;
      const end = ta.selectionEnd ?? start;
      const selected = ta.value.slice(start, end) || "code";
      replaceRange(ta, start, end, "```\n" + selected + "\n```", start + 4, start + 4 + selected.length);
      break;
    }
    case "hr": {
      const start = ta.selectionStart ?? ta.value.length;
      const end = ta.selectionEnd ?? start;
      replaceRange(ta, start, end, "\n\n---\n\n", start + 5, start + 5);
      break;
    }
  }
}

document.querySelectorAll<HTMLFormElement>("[data-post-form]").forEach((form) => {
  const postId = form.dataset.postId;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const fd = new FormData(form);
    const payload = {
      title: String(fd.get("title") ?? ""),
      slug: String(fd.get("slug") ?? ""),
      excerpt: String(fd.get("excerpt") ?? ""),
      body_md: String(fd.get("body_md") ?? ""),
      status: String(fd.get("status") ?? "draft"),
      tags: String(fd.get("tags") ?? ""),
      cover_key: String(fd.get("cover_key") ?? ""),
      author_name: String(fd.get("author_name") ?? ""),
      author_email: String(fd.get("author_email") ?? ""),
    };
    const saveBtn = form.querySelector<HTMLButtonElement>("[data-save-btn]");
    if (saveBtn) saveBtn.disabled = true;
    try {
      const res = await fetch(postId ? `/api/admin/posts/${postId}` : "/api/admin/posts", {
        method: postId ? "PUT" : "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(await readError(res));
      const data = (await res.json()) as { post: { id: number; slug: string; status: string } };
      showStatus(form, `Saved — status: ${data.post.status}.`);
      if (!postId) {
        window.location.href = `/admin/posts/${data.post.id}`;
      } else {
        form.dataset.postId = String(data.post.id);
      }
    } catch (err) {
      showStatus(form, friendlyError(err), true);
    } finally {
      if (saveBtn) saveBtn.disabled = false;
    }
  });

  form.querySelector<HTMLButtonElement>("[data-preview-btn]")?.addEventListener("click", async () => {
    const fd = new FormData(form);
    const wrap = form.querySelector<HTMLElement>("[data-preview-wrap]");
    const out = form.querySelector<HTMLElement>("[data-preview-out]");
    if (!wrap || !out) return;
    out.textContent = "Rendering…";
    wrap.hidden = false;
    try {
      const res = await fetch("/api/admin/preview", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ body_md: String(fd.get("body_md") ?? "") }),
      });
      if (!res.ok) throw new Error(await readError(res));
      const data = (await res.json()) as { html: string };
      out.innerHTML = data.html;
    } catch (err) {
      out.textContent = err instanceof Error ? err.message : "Preview failed";
    }
  });

  const fileInput = form.querySelector<HTMLInputElement>("[data-media-file]");
  fileInput?.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    const altInput = form.querySelector<HTMLInputElement>("[data-media-alt]");
    const upload = new FormData();
    upload.set("file", file);
    upload.set("alt", altInput?.value ?? "");
    showStatus(form, "Uploading…");
    try {
      const res = await fetch("/api/admin/media", { method: "POST", body: upload });
      if (!res.ok) throw new Error(await readError(res));
      const data = (await res.json()) as { key: string; url: string };
      const alt = altInput?.value.trim() || file.name.replace(/\.[^.]+$/, "");
      const body = form.querySelector<HTMLTextAreaElement>("#f-body");
      if (body) {
        const snippet = `\n\n![${alt}](${data.url})\n`;
        body.value = body.value.replace(/\s*$/, "") + snippet;
      }
      const cover = form.querySelector<HTMLInputElement>("#f-cover");
      if (cover && !cover.value) cover.value = data.key;
      showStatus(form, `Uploaded ${file.name} — inserted into the body.`);
      fileInput.value = "";
    } catch (err) {
      showStatus(form, err instanceof Error ? err.message : "Upload failed", true);
    }
  });

  // Toolbar buttons + keyboard shortcuts for the body editor.
  const bodyTa = form.querySelector<HTMLTextAreaElement>("#f-body");
  if (bodyTa) {
    form.querySelectorAll<HTMLButtonElement>("[data-md]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.md === "image") {
          fileInput?.click();
          return;
        }
        mdAction(bodyTa, btn.dataset.md ?? "");
      });
    });

    bodyTa.addEventListener("keydown", (event) => {
      if (!(event.ctrlKey || event.metaKey)) return;
      const key = event.key.toLowerCase();
      if (key === "s") {
        event.preventDefault();
        form.requestSubmit();
      } else if (event.shiftKey && key === "x") {
        event.preventDefault();
        mdAction(bodyTa, "strike");
      } else if (!event.shiftKey && key === "b") {
        event.preventDefault();
        mdAction(bodyTa, "bold");
      } else if (!event.shiftKey && key === "i") {
        event.preventDefault();
        mdAction(bodyTa, "italic");
      } else if (!event.shiftKey && key === "k") {
        event.preventDefault();
        mdAction(bodyTa, "link");
      } else if (!event.shiftKey && key === "`") {
        event.preventDefault();
        mdAction(bodyTa, "code");
      }
    });
  }

  form.querySelector<HTMLButtonElement>("[data-delete-post]")?.addEventListener("click", async () => {
    const id = form.querySelector<HTMLButtonElement>("[data-delete-post]")?.dataset.postId;
    if (!id || !window.confirm("Delete this post permanently? The export is your only backup.")) return;
    try {
      const res = await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(await readError(res));
      window.location.href = "/admin";
    } catch (err) {
      showStatus(form, err instanceof Error ? err.message : "Delete failed", true);
    }
  });
});
