/* ==========================================================================
   NavFlow — Interactive Fixed Navigation Menu
   Script: js/script.js
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  root.classList.remove("no-js");

  const navbar = document.querySelector(".navbar");
  const navLinksList = document.querySelector(".nav-links");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const navIndicator = document.querySelector(".nav-indicator");
  const navToggle = document.querySelector(".nav-toggle");
  const navMenuWrap = document.querySelector(".nav-menu-wrap");
  const progressBar = document.querySelector(".scroll-progress-bar");
  const themeToggle = document.querySelector(".theme-toggle");
  const backToTopBtn = document.querySelector(".back-to-top");

  // Optional live telemetry elements (present on Home page)
  const telemetryBadge = document.getElementById("telemetry-state");
  const telemetryScrollY = document.getElementById("telemetry-scroll-y");
  const telemetryHover = document.getElementById("telemetry-hover");
  const telemetryAccent = document.getElementById("telemetry-accent");

  const SCROLL_THRESHOLD = 50;
  const THEME_STORAGE_KEY = "navflow-theme";

  let activeLink = null;
  let defaultAccent = "#2563eb";

  /* ------------------------------------------------------------------------
     1. Active Page Detection
     ------------------------------------------------------------------------ */
  function setActivePageLink() {
    const currentPage = document.body.getAttribute("data-page");
    navLinks.forEach((link) => {
      const linkPage = link.getAttribute("data-page");
      const isActive = Boolean(currentPage && linkPage === currentPage);
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
        activeLink = link;
        defaultAccent = link.getAttribute("data-accent") || "#2563eb";
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (!activeLink && navLinks.length > 0) {
      activeLink = navLinks[0];
      defaultAccent = activeLink.getAttribute("data-accent") || "#2563eb";
    }

    setAccent(defaultAccent);
  }

  /* ------------------------------------------------------------------------
     2. Dynamic Hover Accent & Sliding Indicator Pill
     ------------------------------------------------------------------------ */
  function setAccent(color) {
    if (!color) return;
    root.style.setProperty("--nav-accent", color);
    if (telemetryAccent) {
      telemetryAccent.textContent = color.toUpperCase();
    }
  }

  function moveIndicatorTo(link) {
    if (!navIndicator || !navLinksList || !link) return;
    if (window.innerWidth <= 768) return;

    const listRect = navLinksList.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    const offsetLeft = linkRect.left - listRect.left - navLinksList.clientLeft;

    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.transform = `translateX(${offsetLeft}px)`;
    navIndicator.style.opacity = "1";

    navLinks.forEach((item) => {
      item.classList.toggle("is-highlighted", item === link);
    });
  }

  function bindMenuHoverEvents() {
    if (!navLinksList) return;

    navLinks.forEach((link) => {
      const handleEnter = () => {
        const accent = link.getAttribute("data-accent") || defaultAccent;
        setAccent(accent);
        moveIndicatorTo(link);
        navbar?.classList.add("menu-hovering");
        if (telemetryHover) {
          telemetryHover.textContent = link.textContent.trim();
        }
      };

      link.addEventListener("mouseenter", handleEnter);
      link.addEventListener("focus", handleEnter);
    });

    const resetToActive = () => {
      setAccent(defaultAccent);
      moveIndicatorTo(activeLink);
      navbar?.classList.remove("menu-hovering");
      if (telemetryHover) {
        telemetryHover.textContent = activeLink ? `${activeLink.textContent.trim()} (active)` : "None";
      }
    };

    navLinksList.addEventListener("mouseleave", resetToActive);
    navLinksList.addEventListener("focusout", (event) => {
      if (!navLinksList.contains(event.relatedTarget)) {
        resetToActive();
      }
    });

    window.addEventListener("resize", () => {
      moveIndicatorTo(activeLink);
    });

    // Initial positioning after fonts/layout settle
    requestAnimationFrame(() => moveIndicatorTo(activeLink));
    window.addEventListener("load", () => moveIndicatorTo(activeLink));
  }

  /* ------------------------------------------------------------------------
     3. Scroll Handling (Navbar Style Switch + Progress Bar + Telemetry)
     ------------------------------------------------------------------------ */
  function updateScrollState() {
    const scrollY = window.scrollY || window.pageYOffset;
    const isScrolled = scrollY > SCROLL_THRESHOLD;

    if (navbar) {
      navbar.classList.toggle("scrolled", isScrolled);
    }

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      progressBar.style.width = `${progress.toFixed(2)}%`;
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", scrollY > 360);
    }

    if (telemetryBadge) {
      telemetryBadge.textContent = isScrolled ? "Scrolled" : "Top";
      telemetryBadge.classList.toggle("is-scrolled", isScrolled);
    }

    if (telemetryScrollY) {
      telemetryScrollY.textContent = `${Math.round(scrollY)} px`;
    }
  }

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollState();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function closeMobileMenu() {
    navToggle?.classList.remove("active");
    navMenuWrap?.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  }

  function bindMobileMenu() {
    if (!navToggle || !navMenuWrap) return;

    navToggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const willOpen = !navMenuWrap.classList.contains("open");
      navToggle.classList.toggle("active", willOpen);
      navMenuWrap.classList.toggle("open", willOpen);
      navToggle.setAttribute("aria-expanded", String(willOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", (event) => {
      if (navMenuWrap.classList.contains("open") && !navbar?.contains(event.target)) {
        closeMobileMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Light / Dark Theme Toggle (Persisted in localStorage)
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === "dark") {
        root.setAttribute("data-nav-theme", "dark");
        themeToggle?.setAttribute("aria-label", "Switch to light mode");
      }
    } catch (_) {
      // Ignore storage access errors in restricted environments
    }

    themeToggle?.addEventListener("click", () => {
      const isDark = root.getAttribute("data-nav-theme") === "dark";
      const nextTheme = isDark ? "light" : "dark";
      root.setAttribute("data-nav-theme", nextTheme);
      themeToggle.setAttribute(
        "aria-label",
        nextTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
      try {
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch (_) {
        // Ignore storage write errors
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Back to Top Button
     ------------------------------------------------------------------------ */
  backToTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ------------------------------------------------------------------------
     7. Scroll Reveal Animation
     ------------------------------------------------------------------------ */
  function initRevealAnimations() {
    const revealItems = document.querySelectorAll(".reveal");
    if (!revealItems.length) return;

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealItems.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     8. Portfolio Filter (pages/portfolio.html)
     ------------------------------------------------------------------------ */
  function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const workCards = document.querySelectorAll(".work-card");
    if (!filterButtons.length || !workCards.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.getAttribute("data-filter");
        filterButtons.forEach((item) => item.classList.toggle("active", item === btn));

        workCards.forEach((card) => {
          const cardCategory = card.getAttribute("data-category");
          const shouldShow = category === "all" || cardCategory === category;
          card.classList.toggle("is-hidden", !shouldShow);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. Contact Form Validation (pages/contact.html)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = form.elements.name?.value.trim();
      const email = form.elements.email?.value.trim();
      const message = form.elements.message?.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "");

      feedback.className = "form-feedback is-visible";

      if (!name || !emailValid || !message) {
        feedback.classList.add("error");
        feedback.textContent = "Please enter your name, a valid email address, and a message before sending.";
        return;
      }

      feedback.classList.add("success");
      feedback.textContent = `Thanks, ${name}! Your message has been validated successfully in this demo form.`;
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     Initialize All Modules
     ------------------------------------------------------------------------ */
  setActivePageLink();
  bindMenuHoverEvents();
  bindMobileMenu();
  initThemeToggle();
  updateScrollState();
  initRevealAnimations();
  initPortfolioFilter();
  initContactForm();
})();
