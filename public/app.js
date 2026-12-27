(() => {
  const root = document.documentElement;
  const systemReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const motionOn = () => root.dataset.motion !== "reduce";
  const motionListeners = [];

  /* ---------- Motion preference toggle ---------- */
  const toggle = document.querySelector("[data-motion-toggle]");
  const syncToggle = () => {
    if (!toggle) return;
    const reduced = !motionOn();
    toggle.setAttribute("aria-pressed", String(reduced));
    toggle.title = reduced ? "Motion is reduced. Press to turn animations back on." : "Reduce motion";
  };
  const setMotion = (mode, persist) => {
    root.dataset.motion = mode;
    if (persist) {
      try { localStorage.setItem("motion", mode); } catch { /* storage unavailable */ }
    }
    if (mode === "reduce") revealAll();
    syncToggle();
    motionListeners.forEach((fn) => fn());
  };
  if (toggle) {
    toggle.hidden = false;
    syncToggle();
    toggle.addEventListener("click", () => setMotion(motionOn() ? "reduce" : "full", true));
  }
  systemReduce.addEventListener("change", (event) => {
    let stored = null;
    try { stored = localStorage.getItem("motion"); } catch { /* storage unavailable */ }
    if (!stored) setMotion(event.matches ? "reduce" : "full", false);
  });

  /* ---------- Scroll reveal ---------- */
  const revealTargets = [...document.querySelectorAll("[data-reveal]")];
  let observer = null;
  function revealAll() {
    observer?.disconnect();
    revealTargets.forEach((el) => el.classList.remove("reveal-pending"));
  }
  if (motionOn() && "IntersectionObserver" in window) {
    const fold = window.innerHeight * 0.92;
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        observer.unobserve(el);
        const siblings = [...el.parentElement.children].filter((c) => c.hasAttribute("data-reveal"));
        el.style.setProperty("--reveal-delay", `${Math.min(siblings.indexOf(el), 5) * 80}ms`);
        el.classList.add("reveal-in");
        requestAnimationFrame(() => el.classList.remove("reveal-pending"));
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    for (const el of revealTargets) {
      if (el.getBoundingClientRect().top < fold) continue;
      el.classList.add("reveal-pending");
      observer.observe(el);
    }
  }

  /* ---------- 3D tilt: hero scene follows the pointer, cards lean toward it ---------- */
  const scene = document.querySelector("[data-scene]");
  const hero = document.querySelector(".hero");
  if (scene && hero) {
    hero.addEventListener("pointermove", (event) => {
      if (!motionOn() || !finePointer.matches) return;
      const r = hero.getBoundingClientRect();
      scene.style.setProperty("--rx", (((event.clientX - r.left) / r.width) - 0.5) * 2);
      scene.style.setProperty("--ry", (((event.clientY - r.top) / r.height) - 0.5) * 2);
    });
    hero.addEventListener("pointerleave", () => { scene.style.setProperty("--rx", 0); scene.style.setProperty("--ry", 0); });
  }
  document.addEventListener("pointermove", (event) => {
    if (!motionOn() || !finePointer.matches) return;
    const card = event.target.closest?.("[data-tilt]");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--tx", ((((event.clientX - r.left) / r.width) - 0.5) * 2).toFixed(3));
    card.style.setProperty("--ty", ((((event.clientY - r.top) / r.height) - 0.5) * 2).toFixed(3));
  });
  document.addEventListener("pointerout", (event) => {
    const card = event.target.closest?.("[data-tilt]");
    if (card && !card.contains(event.relatedTarget)) { card.style.setProperty("--tx", 0); card.style.setProperty("--ty", 0); }
  });

  /* ---------- Hero phone: silent montage, only plays when motion is on and it's on screen ---------- */
  const reel = document.querySelector("[data-hero-reel]");
  const heroReel = { held: false, pause() {}, resume() {} };
  if (reel) {
    let inView = true;
    const sync = () => {
      const shown = reel.closest("[data-stage]")?.classList.contains("is-active") ?? true;
      if (motionOn() && inView && shown && !heroReel.held) {
        if (reel.preload === "none") reel.preload = "auto";
        reel.play().catch(() => { /* poster stays */ });
      } else {
        reel.pause();
      }
    };
    if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { threshold: 0.2 }).observe(reel);
    else sync();
    motionListeners.push(sync);
    heroReel.pause = () => { heroReel.held = true; sync(); };
    heroReel.resume = () => { heroReel.held = false; sync(); };
    heroReel.sync = sync;
  }

  /* ---------- Hero scenes: flip between AI, websites and videos while the hero is on screen ---------- */
  const stages = [...document.querySelectorAll("[data-stage]")];
  const dots = [...document.querySelectorAll("[data-scene-dots] i")];
  if (scene && stages.length > 1) {
    let current = 0;
    let timer = 0;
    let heroVisible = true;
    const show = (index) => {
      const leaving = stages[current];
      leaving.classList.remove("is-active");
      leaving.classList.add("is-leaving");
      setTimeout(() => leaving.classList.remove("is-leaving"), 900);
      current = index;
      stages[current].classList.add("is-active");
      dots.forEach((d, i) => d.classList.toggle("is-active", i === current));
      heroReel.sync?.();
    };
    const schedule = () => {
      clearTimeout(timer);
      if (motionOn() && heroVisible && !document.hidden) {
        timer = setTimeout(() => { show((current + 1) % stages.length); schedule(); }, 4200);
      }
    };
    if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; schedule(); }, { threshold: 0.3 }).observe(scene);
    document.addEventListener("visibilitychange", schedule);
    motionListeners.push(schedule);
    schedule();
  }

  /* ---------- Side-scrolling rows: arrows plus a 3D lean based on each card's distance from centre ---------- */
  for (const section of document.querySelectorAll("section")) {
    const track = section.querySelector("[data-shelf-track]");
    if (!track) continue;
    const arrows = section.querySelector("[data-shelf-arrows]");
    const prev = section.querySelector("[data-shelf-prev]");
    const next = section.querySelector("[data-shelf-next]");
    const cards = [...track.children];
    let frame = 0;
    const lean = () => {
      frame = 0;
      const half = track.clientWidth / 2;
      for (const card of cards) {
        const p = motionOn() ? Math.max(-1, Math.min(1, (card.offsetLeft - track.scrollLeft + card.offsetWidth / 2 - half) / half)) : 0;
        card.style.setProperty("--p", p.toFixed(3));
        card.style.setProperty("--a", Math.abs(p).toFixed(3));
      }
      if (prev && next) {
        prev.disabled = track.scrollLeft < 8;
        next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(lean); };
    if (arrows && prev && next) {
      arrows.hidden = false;
      const step = () => Math.max(track.clientWidth * 0.8, 240);
      prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: motionOn() ? "smooth" : "auto" }));
      next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: motionOn() ? "smooth" : "auto" }));
    }
    track.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motionListeners.push(schedule);
    lean();
  }

  /* ---------- Row videos play silently while on screen; tapping opens them with sound ---------- */
  const inline = { held: false, sync() {} };
  const rowVideos = [...document.querySelectorAll("video[data-inline]")];
  if (rowVideos.length && "IntersectionObserver" in window) {
    const visible = new Set();
    inline.sync = () => {
      for (const v of rowVideos) {
        if (motionOn() && !inline.held && visible.has(v)) {
          if (v.preload === "none") v.preload = "auto";
          v.play().catch(() => { /* poster stays */ });
        } else if (!v.paused) {
          v.pause();
        }
      }
    };
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target);
      inline.sync();
    }, { threshold: 0.6 });
    rowVideos.forEach((v) => io.observe(v));
    motionListeners.push(inline.sync);
  }

  /* ---------- Current section in nav ---------- */
  const navLinks = [...document.querySelectorAll(".site-nav a[href^='/#']")];
  const sections = navLinks.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
  if (sections.length && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const a of navLinks) {
          if (a.hash === `#${entry.target.id}`) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        }
      }
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => navObserver.observe(s));
  }

  /* ---------- Video dialog (plays with sound once the visitor asks) ---------- */
  const dialog = document.querySelector(".clip-dialog");
  if (dialog && typeof dialog.showModal === "function") {
    const player = dialog.querySelector(".clip-player");
    const title = dialog.querySelector("#clip-title");
    const description = dialog.querySelector("#clip-description");
    let opener = null;

    document.addEventListener("click", (event) => {
      const link = event.target.closest("[data-clip]");
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      title.textContent = link.dataset.title;
      description.textContent = link.dataset.description;
      player.poster = link.dataset.poster || "";
      player.setAttribute("aria-label", `${link.dataset.title} video`);
      player.src = link.getAttribute("href");
      heroReel.pause();
      inline.held = true;
      inline.sync();
      dialog.showModal();
      dialog.querySelector(".clip-close").focus();
      player.play().catch(() => { /* native controls remain available */ });
    });
    dialog.querySelector(".clip-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener("close", () => {
      player.pause();
      player.removeAttribute("src");
      player.load();
      heroReel.resume();
      inline.held = false;
      inline.sync();
      opener?.focus();
    });
  }

  /* ---------- Contact form (progressive enhancement) ---------- */
  const form = document.querySelector("[data-contact-form]");
  if (form) {
    const status = form.querySelector("[data-form-status]");
    const submit = form.querySelector("button[type=submit]");
    const fields = ["name", "email", "topic", "message"];

    const setError = (name, message) => {
      const control = form.elements[name];
      const error = form.querySelector(`#cf-${name}-error`);
      const wrapper = (control?.length && !control.tagName ? control[0] : control)?.closest(".field");
      if (error) error.textContent = message || "";
      wrapper?.classList.toggle("has-error", Boolean(message));
      if (control && control.tagName) {
        if (message) control.setAttribute("aria-invalid", "true");
        else control.removeAttribute("aria-invalid");
      }
    };

    const say = (message, kind) => {
      status.textContent = message;
      status.classList.toggle("is-success", kind === "success");
      status.classList.toggle("is-error", kind === "error");
    };

    const localCheck = (data) => {
      const errors = {};
      if (!data.name.trim()) errors.name = "Please add your name.";
      if (!data.email.trim()) errors.email = "Please add an email address so you can be reached.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) errors.email = "That email address doesn’t look complete.";
      if (data.message.trim().length < 10) errors.message = "Please write at least 10 characters.";
      return errors;
    };

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      fields.forEach((f) => setError(f, ""));
      const errors = localCheck(data);
      if (Object.keys(errors).length) {
        Object.entries(errors).forEach(([f, m]) => setError(f, m));
        say("Some details need another look.", "error");
        form.elements[Object.keys(errors)[0]].focus();
        return;
      }

      submit.disabled = true;
      say("Sending…");
      try {
        const response = await fetch(form.action, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        const body = await response.json().catch(() => null);
        if (response.ok && body?.ok) {
          form.reset();
          say(body.message, "success");
        } else if (response.status === 422 && body?.errors) {
          Object.entries(body.errors).forEach(([f, m]) => setError(f, m));
          say(body.error, "error");
          const first = Object.keys(body.errors)[0];
          form.elements[first]?.focus?.();
        } else {
          say(body?.error || "The message couldn’t be sent. Delivery isn’t connected on this copy of the site.", "error");
        }
      } catch {
        say("The message couldn’t be sent. Delivery isn’t connected on this copy of the site.", "error");
      } finally {
        submit.disabled = false;
      }
    });
  }
})();
