// IBG Studios website: scroll reveals, card tilt, sign-up form and click-to-load trailers. No framework.
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Staggered reveal as sections scroll in
  const items = document.querySelectorAll("[data-reveal]");
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      let n = 0;
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.style.setProperty("--d", `${Math.min(n++, 5) * 90}ms`);
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("is-in"));
  }

  // Game cards: soft 3D tilt and a light that follows the cursor (mouse only)
  if (!reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      let raf = 0;
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          card.style.setProperty("--mx", `${x * 100}%`);
          card.style.setProperty("--my", `${y * 100}%`);
          card.style.transform = `perspective(1100px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-4px)`;
        });
      });
      card.addEventListener("pointerleave", () => { cancelAnimationFrame(raf); card.style.transform = ""; });
    });
  }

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
