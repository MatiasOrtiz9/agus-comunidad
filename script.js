/* ================================================================
   AGUS/CUTS — Motion System V4
   Precisión cinematográfica · Física real · Sin ruido
   ================================================================ */

(() => {
  "use strict";

  const reducedMotion  = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarsePointer  = window.matchMedia("(pointer: coarse)").matches;

  /* ──────────────────────────────────────────
     NAV — scroll state + barra de progreso
  ────────────────────────────────────────── */
  const nav         = document.querySelector(".nav");
  const progressBar = document.querySelector(".nav__progress span");

  const onScroll = () => {
    const y = window.scrollY;
    nav?.classList.toggle("is-scrolled", y > 32);
    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = max > 0 ? `${(y / max) * 100}%` : "0%";
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ──────────────────────────────────────────
     NAV — drawer mobile
  ────────────────────────────────────────── */
  const menuToggle = document.querySelector(".nav__toggle");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    document.addEventListener("click", (e) => {
      if (!nav.contains(e.target)) {
        nav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
    document.querySelectorAll(".nav__drawer a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ──────────────────────────────────────────
     REVEAL — materialización cinematográfica
     blur + fade + lift: como una cámara enfocando
  ────────────────────────────────────────── */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const delay = Number(entry.target.dataset.revealDelay || 0);
      setTimeout(() => entry.target.classList.add("is-visible"), delay);
      revealObs.unobserve(entry.target);
    });
  }, { threshold: 0.10, rootMargin: "0px 0px -55px 0px" });

  document.querySelectorAll("[data-reveal]").forEach((el) => revealObs.observe(el));

  /* CTA title reveal propio */
  const ctaTitle = document.querySelector(".cta__title");
  if (ctaTitle) {
    const ctaObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        ctaTitle.classList.add("is-visible");
        ctaObs.unobserve(ctaTitle);
      });
    }, { threshold: 0.22 });
    ctaObs.observe(ctaTitle);
  }

  /* ──────────────────────────────────────────
     HERO — parallax con inercia física
     Sensación: el contenido tiene peso, no flota
  ────────────────────────────────────────── */
  if (!reducedMotion) {
    const heroInner = document.querySelector(".hero__inner");
    let   heroTick  = false;

    window.addEventListener("scroll", () => {
      if (heroTick) return;
      heroTick = true;
      requestAnimationFrame(() => {
        const y  = window.scrollY;
        const vh = window.innerHeight;
        if (heroInner && y < vh) {
          const progress = y / vh;
          heroInner.style.transform = `translateY(${y * -0.048}px)`;
          heroInner.style.opacity   = String(1 - Math.min(progress * 1.1, 0.88));
        }
        heroTick = false;
      });
    }, { passive: true });
  }

  /* ──────────────────────────────────────────
     PROCESS STEPS — activación por scroll
  ────────────────────────────────────────── */
  const steps = document.querySelectorAll(".step");

  if (steps.length) {
    /* Activar el primero por defecto */
    steps[0]?.classList.add("is-active");

    const stepsObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        steps.forEach((s) => s.classList.remove("is-active"));
        entry.target.classList.add("is-active");
      });
    }, {
      threshold: 0.5,
      rootMargin: "-20% 0px -38% 0px",
    });

    steps.forEach((s) => stepsObs.observe(s));
  }

  /* ──────────────────────────────────────────
     BEFORE / AFTER — slider con auto-drift
  ────────────────────────────────────────── */
  const ba = document.querySelector(".ba");

  if (ba) {
    const after  = ba.querySelector(".ba__after");
    const handle = ba.querySelector(".ba__handle");
    let dragging = false;
    let auto     = true;
    let phase    = 0;

    const setSplit = (clientX) => {
      const rect = ba.getBoundingClientRect();
      const pct  = Math.max(2, Math.min(98, ((clientX - rect.left) / rect.width) * 100));
      after.style.clipPath = `polygon(0 0, ${pct}% 0, ${pct}% 100%, 0 100%)`;
      handle.style.left    = `${pct}%`;
    };

    const getX = (e) => e.touches?.[0]?.clientX ?? e.clientX;

    ba.addEventListener("mousedown",  (e) => { dragging = true; auto = false; setSplit(getX(e)); });
    ba.addEventListener("touchstart", (e) => { dragging = true; auto = false; setSplit(getX(e)); }, { passive: true });
    window.addEventListener("mousemove",  (e) => { if (dragging) setSplit(getX(e)); });
    window.addEventListener("touchmove",  (e) => { if (dragging) setSplit(getX(e)); }, { passive: true });
    window.addEventListener("mouseup",    () => { dragging = false; });
    window.addEventListener("touchend",   () => { dragging = false; });

    /* Posición inicial */
    requestAnimationFrame(() => {
      const rect = ba.getBoundingClientRect();
      setSplit(rect.left + rect.width * 0.52);
    });

    /* Drift automático — crea curiosidad sin pedir interacción */
    if (!reducedMotion) {
      const drift = () => {
        if (auto && !dragging) {
          phase += 0.004;
          const pct = 52 + Math.sin(phase) * 16;
          after.style.clipPath = `polygon(0 0, ${pct}% 0, ${pct}% 100%, 0 100%)`;
          handle.style.left    = `${pct}%`;
        }
        requestAnimationFrame(drift);
      };
      drift();
    }
  }

  /* ──────────────────────────────────────────
     SERVICE ROWS — hover con tilt sutil en desktop
  ────────────────────────────────────────── */
  if (!coarsePointer && !reducedMotion) {
    document.querySelectorAll(".svc-row").forEach((row) => {
      row.addEventListener("mousemove", (e) => {
        const rect = row.getBoundingClientRect();
        const yRel = ((e.clientY - rect.top) / rect.height - 0.5) * 4;
        row.style.transform = `translateY(${yRel * -0.4}px)`;
      });
      row.addEventListener("mouseleave", () => {
        row.style.transform = "";
      });
    });
  }

  /* ──────────────────────────────────────────
     SMOOTH SCROLL — scroll-margin-top en CSS
     maneja el offset del nav automáticamente
  ────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href   = a.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      history.pushState(null, "", href);
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    });
  });

  /* Hash inicial al cargar */
  if (window.location.hash) {
    window.addEventListener("load", () => {
      const target = document.querySelector(window.location.hash);
      if (!target) return;
      setTimeout(() => {
        target.scrollIntoView({ behavior: "auto", block: "start" });
      }, 80);
    });
  }

})();
