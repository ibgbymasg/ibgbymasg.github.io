// IBG Studios website: games filter and click-to-load trailers. No framework.
(() => {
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
