/* App: renders everything from window.CONTENT and wires up the reveal/scroll effects. */
(() => {
  "use strict";

  const C = window.CONTENT;
  const $ = (selector) => document.querySelector(selector);
  const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** Tiny element factory so we never build HTML from strings (no injection, no mess). */
  function h(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = value;
      else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value);
    }
    node.append(...children.flat().filter(Boolean));
    return node;
  }

  const reveal = (node, delayMs = 0) => {
    node.classList.add("reveal");
    node.style.transitionDelay = `${delayMs}ms`;
    return node;
  };

  // ---------- Media ----------
  function placeholder(index) {
    const hue = 320 + ((index * 17) % 70); // rosy -> plum range
    const box = h("div", { class: "placeholder", style: `--hue:${hue}`, role: "img", "aria-label": "Photo coming soon" });
    box.append(h("span", { class: "heart", "aria-hidden": "true" }));
    return box;
  }

  function mediaNode(media, index) {
    const swapToPlaceholder = (node) => node.replaceWith(placeholder(index));

    if (media.type === "video") {
      const video = h("video", {
        controls: "", playsinline: "", preload: "metadata",
        "aria-label": media.alt || "Video memory",
        ...(media.poster && { poster: media.poster }),
      });
      video.src = media.src;
      video.addEventListener("error", () => swapToPlaceholder(video));
      video.addEventListener("play", () => window.Music.duckForVideo(true));
      video.addEventListener("pause", () => window.Music.duckForVideo(false));
      video.addEventListener("ended", () => window.Music.duckForVideo(false));
      return video;
    }

    const img = h("img", { src: media.src, alt: media.alt || "", loading: "lazy", decoding: "async" });
    img.addEventListener("error", () => swapToPlaceholder(img));
    return img;
  }

  // ---------- Christmas decorations ----------
  const BULB_COLORS = ["#ff4d5e", "#ffd166", "#3ddc97", "#fff4d6"];
  const star = (large = false) =>
    h("span", { class: `star${large ? " star--lg" : ""}`, "aria-hidden": "true" }, h("i"));

  /** A string of twinkling lights hanging in swags from a cable. */
  function lights(count = 14) {
    const bulbs = Array.from({ length: count }, (_, i) => {
      const bulb = h("span", { class: "bulb" });
      const swag = Math.abs(Math.sin((i / count) * Math.PI * 3)); // three loops across the screen
      bulb.style.cssText = `--c:${BULB_COLORS[i % BULB_COLORS.length]};--drop:${6 + swag * 18}px;--d:${(i * 0.37) % 2.6}s`;
      return bulb;
    });
    return h("div", { class: "lights", "aria-hidden": "true" }, ...bulbs);
  }

  // ---------- Sections ----------
  function renderCover() {
    document.title = `For ${C.recipient}`;
    $("#cover-eyebrow").textContent = C.cover.eyebrow;
    $("#cover-title").textContent = C.cover.title;
    $("#begin-label").textContent = C.cover.button;
    $("#cover-hint").textContent = C.cover.hint;
    $("#cover").prepend(lights(), star(true));
  }

  function renderLetter() {
    $("#letter").append(...C.letter.filter(Boolean).map((line) => reveal(h("p", { text: line }))));
  }

  const DATE_IN_PATH = /(\d{4})-(\d{2})-(\d{2})/;

  /** Explicit `date` wins; otherwise derive "Saturday, February 14" from the filename. */
  function entryDate(entry) {
    if (entry.date) return entry.date;
    const match = entry.media && entry.media.src.match(DATE_IN_PATH);
    if (!match) return "";
    const [, year, month, day] = match.map(Number);
    // Local-date constructor on purpose: avoids the UTC off-by-one-day trap.
    return new Date(year, month - 1, day).toLocaleDateString("en-US", {
      weekday: "long", month: "long", day: "numeric",
    });
  }

  let mediaCount = 0; // varies placeholder hues across chapters

  function renderChapterHead(chapter) {
    return reveal(
      h("header", { class: "chapter" },
        h("p", { class: "chapter__number" }, star(), chapter.number, star()),
        h("h2", { class: "chapter__title", text: chapter.title }),
        h("p", { class: "chapter__blurb", text: chapter.blurb }),
      ),
    );
  }

  function renderInterlude(entry) {
    return reveal(
      h("article", { class: "interlude" },
        h("p", { class: "interlude__date", text: entryDate(entry) }),
        h("p", { class: "interlude__text", text: entry.text }),
      ),
    );
  }

  /** A taped-up polaroid frame around one photo or video. */
  const polaroid = (media) =>
    h("figure", { class: "polaroid" },
      h("div", { class: "polaroid__media" }, mediaNode(media, mediaCount++)),
    );

  function renderMemory(entry) {
    return reveal(
      h("article", { class: "memory" },
        h("span", { class: "memory__date", text: entryDate(entry) }),
        h("h3", { class: "memory__title", text: entry.title }),
        polaroid(entry.media),
        h("p", { class: "memory__text", text: entry.text }),
      ),
    );
  }

  function renderTimeline() {
    const sections = C.chapters.map((chapter) =>
      h("section", { class: "chapter-block", "data-theme": chapter.theme || "night", "aria-label": `${chapter.number}: ${chapter.title}` },
        renderChapterHead(chapter),
        ...chapter.entries.map((entry) => (entry.media ? renderMemory(entry) : renderInterlude(entry))),
      ),
    );
    $("#timeline").append(...sections);
  }

  /** Paper ticket: kicker, title, and label/value rows. Used by the coupon and the flight. */
  const ticket = ({ kicker, title, rows }) =>
    h("div", { class: "ticket" },
      h("p", { class: "ticket__kicker", text: kicker }),
      h("p", { class: "ticket__title", text: title }),
      h("dl", { class: "ticket__rows" },
        ...rows.map(({ label, value }) => h("div", {}, h("dt", { text: label }), h("dd", { text: value }))),
      ),
    );

  /** Wire a button to its wrapper: toggles .is-open and keeps aria-expanded honest. */
  const toggleOnClick = (button, root) =>
    button.addEventListener("click", () =>
      button.setAttribute("aria-expanded", String(root.classList.toggle("is-open"))));

  /** Hidden until its parent is .is-open (visibility, so screen readers skip it too). */
  const unfold = (id, content) => h("div", { class: "unfold", id }, content);

  /** "Here's your real gift": a button that reveals a boarding pass. */
  function surprise({ button: label, ticket: pass }) {
    const id = "surprise-ticket";
    const button = h("button", {
      class: "surprise__button", type: "button", text: label, "aria-expanded": "false", "aria-controls": id,
    });
    const root = h("div", { class: "surprise" }, button, unfold(id, ticket(pass)));
    toggleOnClick(button, root);
    return root;
  }

  /** A native tap-to-open note: <details> gives us keyboard + screen-reader support for free. */
  const note = ({ label, paragraphs, surprise: extra }) =>
    h("details", { class: "finale__note" },
      h("summary", { text: label }),
      ...paragraphs.map((text) => h("p", { text })),
      extra && surprise(extra),
    );

  /** A tap-to-unwrap present with a coupon inside. */
  function gift({ hint, coupon }) {
    const id = "gift-coupon";
    const box = h("button", {
      class: "gift__box", type: "button", "aria-label": "Unwrap your present",
      "aria-expanded": "false", "aria-controls": id,
    },
      h("span", { class: "gift__lid", "aria-hidden": "true" }),
      h("span", { class: "gift__body", "aria-hidden": "true" }),
    );
    const root = h("div", { class: "gift" }, box, h("p", { class: "gift__hint", text: hint }), unfold(id, ticket(coupon)));
    toggleOnClick(box, root);
    return root;
  }

  function renderFinale() {
    const f = C.finale;
    $("#finale").append(
      lights(),
      reveal(star(true)),
      reveal(h("span", { class: "heart", "aria-hidden": "true" }), 100),
      reveal(h("h2", { class: "finale__heading", text: f.heading }), 200),
      ...f.lines.map((line, i) => reveal(h("p", { text: line }), 400 + i * 300)),
      reveal(h("p", { class: "finale__signoff", text: f.signoff }), 1400),
      reveal(note(f.note), 1600),
      reveal(h("p", { class: "finale__signature", text: f.signature }), 1800),
      reveal(polaroid(f.photo), 2000),
      reveal(gift(f.gift), 2200),
      reveal(h("button", { class: "finale__replay", type: "button", text: f.replay, onclick: replay }), 2400),
    );
  }

  function replay() {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  }

  // ---------- Effects ----------
  function observeReveals() {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }),
      { threshold: 0.25 },
    );
    document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
  }

  /** The sky follows whichever themed section is crossing the middle of the screen. */
  function observeThemes() {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) document.body.dataset.theme = entry.target.dataset.theme;
      }),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("#story [data-theme]").forEach((node) => observer.observe(node));
  }

  /** Snow falls and hearts rise. (Under the California sky the snow turns to sun glitter.) */
  function startParticles({ snow = 34, hearts = 14 } = {}) {
    if (prefersReducedMotion) return;
    const layer = $("#floaties");
    const rand = (min, max) => min + Math.random() * (max - min);
    // Negative delay = already mid-air at load, so the first screen isn't empty.
    const motion = (seconds) => `animation-duration:${seconds}s;animation-delay:-${rand(0, seconds)}s`;

    for (let i = 0; i < snow; i += 1) {
      const flake = h("span", { class: "snow", "aria-hidden": "true" });
      flake.style.cssText = `left:${rand(0, 100)}%;--s:${rand(2, 6)}px;--drift:${rand(-60, 60)}px;${motion(rand(9, 20))}`;
      layer.append(flake);
    }
    for (let i = 0; i < hearts; i += 1) {
      const heart = h("span", { class: "floaty heart", "aria-hidden": "true" });
      heart.style.cssText = `left:${rand(0, 100)}%;--size:${rand(8, 22)}px;--drift:${rand(-40, 40)}px;${motion(rand(14, 28))}`;
      layer.append(heart);
    }
  }

  function trackProgress() {
    const bar = $("#progress-bar");
    let queued = false;
    addEventListener("scroll", () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        bar.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
        queued = false;
      });
    }, { passive: true });
  }

  // ---------- Begin ----------
  function begin() {
    window.Music.start(); // first, while we're still inside the tap gesture
    const cover = $("#cover");
    cover.classList.add("leaving");
    $("#story").hidden = false;
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);
    observeReveals();
    observeThemes();
    setTimeout(() => { cover.hidden = true; }, prefersReducedMotion ? 0 : 1200);
  }

  function init() {
    renderCover();
    renderLetter();
    renderTimeline();
    renderFinale();
    startParticles();
    trackProgress();
    window.Music.init(C.music && C.music.src);
    $("#begin").addEventListener("click", begin, { once: true });
  }

  init();
})();
