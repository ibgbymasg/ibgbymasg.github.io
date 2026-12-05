// IBG Studios website: theme switch, games filter, sign-up form and click-to-load trailers. No framework.
(() => {
  // Theme switch: dark <-> light. Saved in this browser; with nothing saved the device setting decides.
  const toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const current = () => root.dataset.theme || (media.matches ? "light" : "dark");
    const paint = () => {
      const now = current();
      toggle.dataset.current = now;
      toggle.setAttribute("aria-label", now === "light" ? "Switch to dark theme" : "Switch to light theme");
    };
    toggle.hidden = false;
    paint();
    media.addEventListener("change", paint);
    toggle.addEventListener("click", () => {
      const next = current() === "light" ? "dark" : "light";
      root.dataset.theme = next;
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
})();
