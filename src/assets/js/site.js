// IBG Studios website: theme switch, games filter, sign-up form and click-to-load trailers. No framework.
(() => {
  // Theme switch: light (default) <-> dark. The choice is saved in this browser.
  const toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    const root = document.documentElement;
    const current = () => root.dataset.theme || "light";
    const paint = () => {
      const now = current();
      toggle.dataset.current = now;
      toggle.setAttribute("aria-label", now === "light" ? "Switch to dark theme" : "Switch to light theme");
    };
    toggle.hidden = false;
    paint();
    toggle.addEventListener("click", () => {
      const next = current() === "light" ? "dark" : "light";
      root.dataset.theme = next;
      document.querySelector('meta[name="theme-color"]').setAttribute("content", next === "light" ? "#FFF7ED" : "#0F0E1F");
      try { localStorage.setItem("ibg-theme", next); } catch (e) {}
      paint();
    });
  }

  // Games filter (homepage)
  const grid = document.getElementById("game-grid");
  const chips = document.querySelectorAll(".filters .chip");
  const empty = document.getElementById("games-empty");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      let visible = 0;
      grid.querySelectorAll(".game-card").forEach((card) => {
        const show = f === "all" || card.dataset.status === f;
        card.hidden = !show;
        if (show) visible++;
      });
      if (empty) empty.hidden = visible > 0;
    });
  });

  // Sign-up form: send to Brevo in the background and show the answer here.
  // If the background send fails (old browser, blocked request), the form posts normally.
  const form = document.querySelector(".signup-form[action]");
  if (form && window.fetch) {
    const status = form.querySelector(".signup-status");
    const btn = form.querySelector('button[type="submit"]');
    const say = (msg, ok) => {
      status.textContent = msg;
      status.hidden = false;
      status.classList.toggle("is-error", !ok);
    };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      btn.disabled = true;
      try {
        const res = await fetch(form.action + "?isAjax=1", { method: "POST", body: new FormData(form) });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.success !== false) {
          form.reset();
          say("Almost done. Check your inbox and tap the link to confirm.", true);
        } else {
          say("That didn't go through. Please check your email address and try again.", false);
        }
      } catch (err) {
        form.submit();
      } finally {
        btn.disabled = false;
      }
    });
  }

  // YouTube trailers load only when pressed (keeps pages fast, no YouTube cookies until then)
  document.querySelectorAll(".video[data-youtube]").forEach((box) => {
    const btn = box.querySelector(".video-play");
    btn.addEventListener("click", () => {
      const id = encodeURIComponent(box.dataset.youtube);
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
      iframe.title = btn.getAttribute("aria-label").replace("Play the ", "");
      iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      iframe.allowFullscreen = true;
      box.replaceChildren(iframe);
      iframe.focus();
    });
  });

  // Hero diorama: tilts gently toward the pointer and with scroll (smoothly damped). Off in calm mode.
  const stage = document.querySelector(".diorama-stage");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (stage && !calm.matches) {
    const base = { x: 6, y: -10 };
    let tx = base.x, ty = base.y, cx = tx, cy = ty, raf = 0;
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      stage.style.transform = `rotateX(${cx.toFixed(2)}deg) rotateY(${cy.toFixed(2)}deg)`;
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.02 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const scrollTilt = () => Math.min(window.scrollY / 40, 8);
    window.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = stage.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)));
      ty = base.y + nx * 10;
      tx = base.x - ny * 7 + scrollTilt();
      kick();
    }, { passive: true });
    window.addEventListener("scroll", () => { tx = base.x + scrollTilt(); kick(); }, { passive: true });
  }

  // Quick look: tapping a game's toy art opens a short preview. Ctrl/Cmd-click still opens the page.
  const dialog = document.querySelector(".quicklook");
  if (dialog && typeof dialog.showModal === "function") {
    const content = dialog.querySelector(".ql-content");
    let opener = null;
    document.querySelectorAll("[data-quicklook]").forEach((link) => {
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        const tpl = document.getElementById("ql-" + link.dataset.quicklook);
        if (!tpl) return;
        e.preventDefault();
        opener = link;
        content.replaceChildren(tpl.content.cloneNode(true));
        dialog.showModal();
        dialog.scrollTop = 0;
      });
    });
    dialog.querySelector(".ql-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("close", () => { if (opener) opener.focus(); });
  }
})();
