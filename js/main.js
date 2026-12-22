/* ==========================================================================
   Main Site Controller — Bilingual Switcher, Nav, PDF Preview, Contact Form
   ========================================================================== */

(function () {
  const STORAGE_KEY = "david_astolfi_lang";

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("lang");
    if (q === "en" || q === "es") return q;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "es") return saved;
    } catch (_) {}
    return "es";
  }

  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  let currentLang = getInitialLang();
  let lastFormattedMessage = "";

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "es";
    document.documentElement.lang = currentLang;
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {}

    // Toggle active language buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isMatch = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    // Main site dictionary translations (index.html)
    if (window.SITE_TRANSLATIONS && window.SITE_TRANSLATIONS[currentLang]) {
      const dict = window.SITE_TRANSLATIONS[currentLang];
      if (!document.body.dataset.articlePage && dict.pageTitle) {
        document.title = dict.pageTitle;
      }

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        const val = getNestedValue(dict, key);
        if (val !== null) {
          el.innerHTML = val;
        }
      });

      // Placeholders
      const nameInput = document.getElementById("cfName");
      const emailInput = document.getElementById("cfEmail");
      const orgInput = document.getElementById("cfOrg");
      const msgInput = document.getElementById("cfMessage");
      if (nameInput) nameInput.placeholder = dict.contact.fNamePh;
      if (emailInput) emailInput.placeholder = dict.contact.fEmailPh;
      if (orgInput) orgInput.placeholder = dict.contact.fOrgPh;
      if (msgInput) msgInput.placeholder = dict.contact.fMsgPh;

      // PDF preview & zoom button labels sync
      const drawer = document.getElementById("pdfPreviewDrawer");
      const toggleBtn = document.getElementById("togglePdfBtn");
      if (drawer && toggleBtn) {
        const span = toggleBtn.querySelector("span");
        if (span) {
          span.textContent = drawer.classList.contains("open")
            ? dict.cv.hidePreviewBtn
            : dict.cv.previewBtn;
        }
      }
      const zoomBtn = document.getElementById("cvZoomBtn");
      const sheetImg = document.getElementById("cvSheetImg");
      if (zoomBtn && sheetImg) {
        zoomBtn.textContent = sheetImg.classList.contains("zoomed")
          ? dict.cv.zoomOut
          : dict.cv.zoomIn;
      }
    }

    // Blog article inline bilingual blocks ([data-lang-block="es"|"en"])
    document.querySelectorAll("[data-lang-block]").forEach((block) => {
      block.hidden = block.getAttribute("data-lang-block") !== currentLang;
    });

    // Update page title on blog pages if data attributes exist
    const titleEs = document.body.getAttribute("data-title-es");
    const titleEn = document.body.getAttribute("data-title-en");
    if (titleEs && titleEn) {
      document.title = currentLang === "en" ? titleEn : titleEs;
    }

    // Re-render infographic charts in selected language
    if (typeof window.renderInfographic === "function") {
      window.renderInfographic(currentLang);
    }
  }

  // Language switcher listeners
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Navbar scroll shadow, reading progress hairline & back-to-top
  const navbar = document.getElementById("navbar");
  const navMenuBtn = document.getElementById("navMenuBtn");
  const navLinks = document.getElementById("navLinks");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");

  function updateScrollUI() {
    const y = window.scrollY;
    if (navbar && !document.body.dataset.articlePage) {
      navbar.classList.toggle("scrolled", y > 24);
    }
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      scrollProgress.style.width = pct.toFixed(1) + "%";
    }
    if (backToTop) {
      backToTop.classList.toggle("show", y > 480);
    }
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Quick Contact floating button: smooth scroll to form + hide when already at contact section
  const quickContactBtn = document.getElementById("quickContactBtn");
  const contactSection = document.getElementById("contacto");
  if (quickContactBtn && contactSection) {
    quickContactBtn.addEventListener("click", () => {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        const nameField = document.getElementById("cfName");
        if (nameField) nameField.focus({ preventScroll: true });
      }, 600);
    });

    if ("IntersectionObserver" in window) {
      const contactObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            quickContactBtn.classList.toggle("show", !entry.isIntersecting);
          });
        },
        { threshold: 0.25 }
      );
      contactObs.observe(contactSection);
    }
  }

  if (navMenuBtn && navLinks) {
    navMenuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navMenuBtn.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active nav link highlight on scroll (index page)
  const sections = document.querySelectorAll("main section[id]");
  if (sections.length > 0 && navLinks) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.querySelectorAll("a").forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );
    sections.forEach((sec) => spyObserver.observe(sec));
  }

  // Reveal on scroll
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const revObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => revObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Custom CV Document Preview & Zoom toggle
  const togglePdfBtn = document.getElementById("togglePdfBtn");
  const pdfPreviewDrawer = document.getElementById("pdfPreviewDrawer");
  const cvZoomBtn = document.getElementById("cvZoomBtn");
  const cvSheetImg = document.getElementById("cvSheetImg");

  if (togglePdfBtn && pdfPreviewDrawer) {
    togglePdfBtn.addEventListener("click", () => {
      const isOpen = pdfPreviewDrawer.classList.toggle("open");
      togglePdfBtn.setAttribute("aria-expanded", String(isOpen));
      const dict = window.SITE_TRANSLATIONS && window.SITE_TRANSLATIONS[currentLang];
      const span = togglePdfBtn.querySelector("span");
      if (span && dict) {
        span.textContent = isOpen ? dict.cv.hidePreviewBtn : dict.cv.previewBtn;
      }
    });
  }

  if (cvZoomBtn && cvSheetImg) {
    const toggleZoom = () => {
      const isZoomed = cvSheetImg.classList.toggle("zoomed");
      const dict = window.SITE_TRANSLATIONS && window.SITE_TRANSLATIONS[currentLang];
      if (dict) {
        cvZoomBtn.textContent = isZoomed ? dict.cv.zoomOut : dict.cv.zoomIn;
      }
    };
    cvZoomBtn.addEventListener("click", toggleZoom);
    cvSheetImg.addEventListener("click", toggleZoom);
  }

  // Copy to clipboard helper
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await copyText(value);
        const dict = window.SITE_TRANSLATIONS && window.SITE_TRANSLATIONS[currentLang];
        btn.classList.add("copied");
        btn.textContent = dict ? dict.contact.copied : "Copied ✓";
        setTimeout(() => {
          btn.classList.remove("copied");
          btn.textContent = dict ? dict.contact.copy : "Copy";
        }, 2000);
      } catch (_) {}
    });
  });

  // Direct Contact Form (FormSubmit AJAX + seamless mailto/copy fallback)
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  const formFeedbackText = document.getElementById("formFeedbackText");
  const directMailtoLink = document.getElementById("directMailtoLink");
  const copyFormattedBtn = document.getElementById("copyFormattedBtn");
  const submitBtn = document.getElementById("cfSubmitBtn");

  function showFormFeedback(type, message, showActions) {
    if (!formFeedback || !formFeedbackText) return;
    const actionsEl = formFeedback.querySelector(".form-feedback-actions");
    if (type === "error") {
      formFeedback.style.background = "#fef2f2";
      formFeedback.style.borderColor = "#fecaca";
      formFeedback.style.color = "#991b1b";
    } else {
      formFeedback.style.background = "#ecfdf5";
      formFeedback.style.borderColor = "#a7f3d0";
      formFeedback.style.color = "#065f46";
    }
    formFeedbackText.textContent = message;
    if (actionsEl) actionsEl.style.display = showActions ? "flex" : "none";
    formFeedback.classList.add("show");
  }

  if (contactForm && formFeedback && formFeedbackText) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const dict = window.SITE_TRANSLATIONS[currentLang].contact;
      const name = (document.getElementById("cfName").value || "").trim();
      const email = (document.getElementById("cfEmail").value || "").trim();
      const org = (document.getElementById("cfOrg").value || "").trim();
      const topicSelect = document.getElementById("cfTopic");
      const topic = topicSelect.options[topicSelect.selectedIndex].text;
      const message = (document.getElementById("cfMessage").value || "").trim();
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !validEmail || !message) {
        showFormFeedback("error", dict.errRequired, false);
        return;
      }

      const subject = `[Web David Astolfi] ${topic} — ${name}`;
      const bodyLines = [
        currentLang === "en" ? "Hi David," : "Hola David,",
        "",
        message,
        "",
        "---",
        `${currentLang === "en" ? "Name" : "Nombre"}: ${name}`,
        `Email: ${email}`,
        org ? `${currentLang === "en" ? "Organization" : "Organización"}: ${org}` : null,
        `${currentLang === "en" ? "Topic" : "Motivo"}: ${topic}`
      ].filter((line) => line !== null);

      lastFormattedMessage = `Para: davidastolfi6@gmail.com\nAsunto: ${subject}\n\n${bodyLines.join("\n")}`;
      const mailtoHref = `mailto:davidastolfi6@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
      if (directMailtoLink) directMailtoLink.href = mailtoHref;

      // Attempt real direct email delivery via FormSubmit AJAX when served online
      if (window.location.protocol === "http:" || window.location.protocol === "https:") {
        if (submitBtn) {
          submitBtn.classList.add("is-loading");
          submitBtn.textContent = dict.fSending;
        }
        let settled = false;
        const slowTimer = setTimeout(() => {
          if (!settled) {
            showFormFeedback("success", dict.fStillSending, false);
          }
        }, 3500);
        const softDoneTimer = setTimeout(() => {
          if (!settled) {
            settled = true;
            if (submitBtn) {
              submitBtn.classList.remove("is-loading");
              submitBtn.textContent = dict.fSubmit;
            }
            showFormFeedback("success", dict.fSentAsync, false);
            contactForm.reset();
          }
        }, 10000);

        try {
          const response = await fetch("https://formsubmit.co/ajax/davidastolfi6@gmail.com", {
            method: "POST",
            keepalive: true,
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify({
              name,
              email,
              _replyto: email,
              organization: org || "-",
              topic,
              message,
              _subject: subject,
              _template: "table",
              _captcha: "false"
            })
          });
          clearTimeout(slowTimer);
          clearTimeout(softDoneTimer);
          if (settled) return;
          if (response.ok) {
            const data = await response.json();
            if (data.success === "true" || data.success === true) {
              settled = true;
              showFormFeedback("success", dict.okSent, false);
              contactForm.reset();
              return;
            }
          }
        } catch (_) {
          clearTimeout(slowTimer);
          clearTimeout(softDoneTimer);
          if (settled) return;
          // Network or local offline: fall through smoothly to mailto + copy fallback
        } finally {
          clearTimeout(slowTimer);
          clearTimeout(softDoneTimer);
          if (submitBtn) {
            submitBtn.classList.remove("is-loading");
            submitBtn.textContent = dict.fSubmit;
          }
        }
      }

      // Clean fallback (works even offline on file://)
      showFormFeedback("success", dict.okPrepared, true);
      window.location.href = mailtoHref;
    });

    if (copyFormattedBtn) {
      copyFormattedBtn.addEventListener("click", async () => {
        if (!lastFormattedMessage) return;
        try {
          await copyText(lastFormattedMessage);
          const dict = window.SITE_TRANSLATIONS[currentLang].contact;
          const prev = copyFormattedBtn.textContent;
          copyFormattedBtn.textContent = dict.copied;
          setTimeout(() => {
            copyFormattedBtn.textContent = prev;
          }, 2000);
        } catch (_) {}
      });
    }
  }

  // Initialize language on load
  applyLanguage(currentLang);
})();
