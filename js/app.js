(function () {
  "use strict";

  const I18n = window.PortfolioI18n;
  const Content = window.PortfolioContent;

  const state = {
    lang: I18n.resolveInitialLang(),
    activeView: "home",
    lastTriggerEl: null,
    transitionTimer: null
  };

  const els = {
    html: document.documentElement,
    metaDesc: document.querySelector('meta[name="description"]'),
    avatarTrigger: document.getElementById("avatar-home-trigger"),
    backHomeBtn: document.getElementById("back-home-btn"),
    langSwitcher: document.querySelector(".lang-switcher"),
    langButtons: Array.from(document.querySelectorAll(".lang-btn")),
    startView: document.getElementById("start-view"),
    metroCanvas: document.getElementById("metro-canvas"),
    scrollRailBtn: document.getElementById("scroll-next-btn"),
    sectionView: document.getElementById("section-view"),
    sectionShell: document.getElementById("section-shell"),
    srAnnouncer: document.getElementById("sr-announcer"),
    tileTriggers: Array.from(document.querySelectorAll("[data-section], [data-open-section]"))
  };

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function announce(message) {
    if (!els.srAnnouncer) return;
    els.srAnnouncer.textContent = "";
    window.requestAnimationFrame(function () {
      els.srAnnouncer.textContent = message;
    });
  }

  function parseHashSection() {
    const raw = (window.location.hash || "").replace(/^#/, "").trim().toLowerCase();
    if (!raw || raw === "home" || raw === "start") {
      return "home";
    }
    if (Content.SECTION_ORDER.includes(raw)) {
      return raw;
    }
    return null;
  }

  function updateDocumentMeta() {
    els.html.lang = state.lang;
    const baseTitle = I18n.t(state.lang, "meta.siteTitle");
    if (state.activeView === "home") {
      document.title = baseTitle;
    } else {
      const sec = getSectionData(state.activeView);
      const suffix = I18n.t(state.lang, "meta.sectionTitleSuffix");
      document.title = sec ? sec.title + " — " + suffix : baseTitle;
    }
    if (els.metaDesc) {
      els.metaDesc.setAttribute("content", I18n.t(state.lang, "meta.siteDescription"));
    }
  }

  function getSectionData(sectionId) {
    const secGroup = Content.SECTIONS[sectionId];
    if (!secGroup) return null;
    return secGroup[state.lang] || secGroup[I18n.DEFAULT_LANG];
  }

  function applyStaticTranslations() {
    const i18nNodes = document.querySelectorAll("[data-i18n]");
    i18nNodes.forEach(function (node) {
      const key = node.getAttribute("data-i18n");
      node.textContent = I18n.t(state.lang, key);
    });

    els.avatarTrigger.setAttribute("aria-label", I18n.t(state.lang, "ui.avatarLabel"));
    els.langSwitcher.setAttribute("aria-label", I18n.t(state.lang, "ui.langSwitcherLabel"));
    els.startView.setAttribute("aria-label", I18n.t(state.lang, "ui.startRegionLabel"));
    els.metroCanvas.setAttribute("aria-label", I18n.t(state.lang, "ui.tilesRegionLabel"));

    els.langButtons.forEach(function (btn) {
      const isCurrent = btn.getAttribute("data-lang") === state.lang;
      btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
    });

    updateScrollRailState();
    updateDocumentMeta();
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function buildCardsSection(sectionData) {
    const grid = el("div", "section-grid");

    sectionData.cards.forEach(function (card) {
      const article = el("div", card.full ? "info-card info-card--full" : "info-card");

      if (card.badge) {
        const badgeClass =
          card.badgeVariant === "rose"
            ? "info-card__badge info-card__badge--rose"
            : "info-card__badge";
        article.appendChild(el("span", badgeClass, card.badge));
      }

      article.appendChild(el("h2", "info-card__title", card.title));

      if (card.text) {
        article.appendChild(el("p", "info-card__text", card.text));
      }

      if (Array.isArray(card.items) && card.items.length > 0) {
        const list = el("ul", "info-list");
        card.items.forEach(function (itemText) {
          list.appendChild(el("li", null, itemText));
        });
        article.appendChild(list);
      }

      if (Array.isArray(card.pills) && card.pills.length > 0) {
        const pills = el("ul", "pill-list");
        card.pills.forEach(function (pillText) {
          pills.appendChild(el("li", null, pillText));
        });
        article.appendChild(pills);
      }

      if (Array.isArray(card.links) && card.links.length > 0) {
        const row = el("div", "action-row");
        card.links.forEach(function (linkDef) {
          const anchor = el("a", "btn-secondary", linkDef.label + " ↗");
          anchor.href = linkDef.url;
          anchor.target = "_blank";
          anchor.rel = "noopener noreferrer";
          anchor.setAttribute(
            "aria-label",
            linkDef.label + " (" + I18n.t(state.lang, "ui.externalLink") + ")"
          );
          row.appendChild(anchor);
        });
        article.appendChild(row);
      }

      grid.appendChild(article);
    });

    return grid;
  }

  function copyEmailToClipboard(statusNode) {
    const email = Content.EMAIL;
    const onSuccess = function () {
      const msg = I18n.t(state.lang, "ui.copiedEmail");
      statusNode.textContent = msg;
      statusNode.classList.remove("form-status--error");
      announce(msg);
    };
    const onFail = function () {
      const msg = I18n.t(state.lang, "ui.copyFailed");
      statusNode.textContent = msg;
      statusNode.classList.add("form-status--error");
      announce(msg);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(email).then(onSuccess, onFail);
    } else {
      onFail();
    }
  }

  function buildContactSection(sectionData) {
    const grid = el("div", "section-grid");

    // Card 1: Direct Email + Copy + Privacy statement
    const emailCard = el("div", "info-card");
    emailCard.appendChild(el("span", "info-card__badge", sectionData.kicker));
    emailCard.appendChild(el("h2", "info-card__title", sectionData.emailTitle));
    emailCard.appendChild(el("p", "info-card__text", sectionData.emailText));

    const emailDisplay = el("p", "email-highlight", Content.EMAIL);
    emailCard.appendChild(emailDisplay);

    const copyStatus = el("p", "form-status", "");
    copyStatus.setAttribute("role", "status");

    const actionRow = el("div", "action-row");
    const mailLink = el("a", "btn-primary", I18n.t(state.lang, "ui.directEmailBtn"));
    mailLink.href = "mailto:" + Content.EMAIL;

    const copyBtn = el("button", "btn-secondary", I18n.t(state.lang, "ui.copyEmail"));
    copyBtn.type = "button";
    copyBtn.addEventListener("click", function () {
      copyEmailToClipboard(copyStatus);
    });

    actionRow.appendChild(mailLink);
    actionRow.appendChild(copyBtn);
    emailCard.appendChild(actionRow);
    emailCard.appendChild(copyStatus);

    const privacyBox = el("div", "privacy-box");
    const privacyTitle = el("strong", null, sectionData.privacyTitle + ": ");
    privacyBox.appendChild(privacyTitle);
    privacyBox.appendChild(document.createTextNode(sectionData.privacyText));
    emailCard.appendChild(privacyBox);

    grid.appendChild(emailCard);

    // Card 2: Safe client-side mailto inquiry composer with localized validation
    const formCard = el("div", "info-card");
    formCard.appendChild(el("h2", "info-card__title", I18n.t(state.lang, "form.title")));
    formCard.appendChild(el("p", "info-card__text", I18n.t(state.lang, "form.subtitle")));

    const form = el("form", "contact-form");
    form.noValidate = true;

    function makeField(id, tagName, labelKey, placeholderKey) {
      const wrap = el("div", "form-field");
      const label = el("label", null, I18n.t(state.lang, labelKey));
      label.setAttribute("for", id);
      const input = document.createElement(tagName);
      input.id = id;
      input.name = id;
      input.placeholder = I18n.t(state.lang, placeholderKey);
      if (tagName === "input") {
        input.type = "text";
      } else {
        input.rows = 4;
      }
      const err = el("p", "field-error", "");
      err.id = id + "-error";
      input.setAttribute("aria-describedby", err.id);
      wrap.appendChild(label);
      wrap.appendChild(input);
      wrap.appendChild(err);
      return { wrap: wrap, input: input, err: err };
    }

    const nameField = makeField("contact-name", "input", "form.nameLabel", "form.namePlaceholder");
    const subjectField = makeField("contact-subject", "input", "form.subjectLabel", "form.subjectPlaceholder");
    const msgField = makeField("contact-message", "textarea", "form.messageLabel", "form.messagePlaceholder");

    const formStatus = el("p", "form-status", "");
    formStatus.setAttribute("role", "status");

    const submitBtn = el("button", "btn-primary", I18n.t(state.lang, "form.submitLabel"));
    submitBtn.type = "submit";

    form.appendChild(nameField.wrap);
    form.appendChild(subjectField.wrap);
    form.appendChild(msgField.wrap);
    form.appendChild(submitBtn);
    form.appendChild(formStatus);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      let valid = true;

      const nameVal = nameField.input.value.trim();
      const subjVal = subjectField.input.value.trim();
      const msgVal = msgField.input.value.trim();

      if (!nameVal) {
        nameField.err.textContent = I18n.t(state.lang, "form.errNameRequired");
        nameField.input.setAttribute("aria-invalid", "true");
        valid = false;
      } else {
        nameField.err.textContent = "";
        nameField.input.removeAttribute("aria-invalid");
      }

      if (!subjVal) {
        subjectField.err.textContent = I18n.t(state.lang, "form.errSubjectRequired");
        subjectField.input.setAttribute("aria-invalid", "true");
        valid = false;
      } else {
        subjectField.err.textContent = "";
        subjectField.input.removeAttribute("aria-invalid");
      }

      if (msgVal.length < 10) {
        msgField.err.textContent = I18n.t(state.lang, "form.errMessageRequired");
        msgField.input.setAttribute("aria-invalid", "true");
        valid = false;
      } else {
        msgField.err.textContent = "";
        msgField.input.removeAttribute("aria-invalid");
      }

      if (!valid) {
        formStatus.textContent = I18n.t(state.lang, "form.errFixFields");
        formStatus.classList.add("form-status--error");
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      formStatus.classList.remove("form-status--error");
      formStatus.textContent = I18n.t(state.lang, "form.openedMailClient");

      const bodyText = nameVal + ":\n\n" + msgVal;
      const mailtoUrl =
        "mailto:" +
        Content.EMAIL +
        "?subject=" +
        encodeURIComponent(subjVal) +
        "&body=" +
        encodeURIComponent(bodyText);

      window.location.href = mailtoUrl;
    });

    formCard.appendChild(form);
    grid.appendChild(formCard);

    return grid;
  }

  function buildFooterNav(sectionId) {
    const idx = Content.SECTION_ORDER.indexOf(sectionId);
    const nav = el("nav", "section-footer-nav");
    nav.setAttribute("aria-label", I18n.t(state.lang, "ui.tilesRegionLabel"));

    const prevId = idx > 0 ? Content.SECTION_ORDER[idx - 1] : null;
    const nextId = idx < Content.SECTION_ORDER.length - 1 ? Content.SECTION_ORDER[idx + 1] : null;

    if (prevId) {
      const prevData = getSectionData(prevId);
      const prevBtn = el(
        "button",
        "btn-secondary",
        "← " + I18n.t(state.lang, "ui.previousSection") + ": " + prevData.title
      );
      prevBtn.type = "button";
      prevBtn.addEventListener("click", function () {
        navigateTo(prevId, prevBtn);
      });
      nav.appendChild(prevBtn);
    } else {
      nav.appendChild(el("span"));
    }

    if (nextId) {
      const nextData = getSectionData(nextId);
      const nextBtn = el(
        "button",
        "btn-secondary",
        I18n.t(state.lang, "ui.nextSection") + ": " + nextData.title + " →"
      );
      nextBtn.type = "button";
      nextBtn.addEventListener("click", function () {
        navigateTo(nextId, nextBtn);
      });
      nav.appendChild(nextBtn);
    }

    return nav;
  }

  function renderSection(sectionId) {
    const sectionData = getSectionData(sectionId);
    if (!sectionData) return;

    els.sectionShell.textContent = "";

    const hero = el("header", "section-hero");
    hero.appendChild(el("span", "section-hero__kicker", sectionData.kicker));
    const heading = el("h1", "section-hero__title", sectionData.title);
    heading.tabIndex = -1;
    hero.appendChild(heading);
    hero.appendChild(el("p", "section-hero__lead", sectionData.lead));

    els.sectionShell.appendChild(hero);

    if (sectionId === "contact") {
      els.sectionShell.appendChild(buildContactSection(sectionData));
    } else {
      els.sectionShell.appendChild(buildCardsSection(sectionData));
    }

    els.sectionShell.appendChild(buildFooterNav(sectionId));
    return heading;
  }

  function updateTopBarForView(viewId) {
    const isHome = viewId === "home";
    els.avatarTrigger.hidden = !isHome;
    els.backHomeBtn.hidden = isHome;
  }

  function swapViews(outgoingEl, incomingEl, onShown) {
    if (state.transitionTimer) {
      window.clearTimeout(state.transitionTimer);
      state.transitionTimer = null;
    }

    const instant = prefersReducedMotion();
    if (instant) {
      outgoingEl.hidden = true;
      outgoingEl.classList.remove("view-leaving", "view-entering");
      incomingEl.hidden = false;
      incomingEl.classList.remove("view-leaving", "view-entering");
      if (onShown) onShown();
      return;
    }

    outgoingEl.classList.add("view-leaving");
    state.transitionTimer = window.setTimeout(function () {
      outgoingEl.hidden = true;
      outgoingEl.classList.remove("view-leaving");

      incomingEl.classList.add("view-entering");
      incomingEl.hidden = false;

      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          incomingEl.classList.remove("view-entering");
          if (onShown) onShown();
        });
      });
    }, 170);
  }

  function showView(targetView, options) {
    const opts = options || {};
    const validTarget =
      targetView === "home" || Content.SECTION_ORDER.includes(targetView)
        ? targetView
        : "home";

    const previousView = state.activeView;
    state.activeView = validTarget;
    updateTopBarForView(validTarget);
    updateDocumentMeta();

    if (validTarget === "home") {
      if (previousView !== "home" && !els.sectionView.hidden) {
        swapViews(els.sectionView, els.startView, function () {
          updateScrollRailState();
          if (opts.focusTarget !== false) {
            const focusEl =
              state.lastTriggerEl && document.body.contains(state.lastTriggerEl)
                ? state.lastTriggerEl
                : els.avatarTrigger;
            focusEl.focus();
          }
        });
      } else {
        els.sectionView.hidden = true;
        els.startView.hidden = false;
        updateScrollRailState();
      }
      return;
    }

    const heading = renderSection(validTarget);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });

    if (previousView === "home" && !els.startView.hidden) {
      swapViews(els.startView, els.sectionView, function () {
        if (heading) heading.focus();
      });
    } else {
      els.startView.hidden = true;
      els.sectionView.hidden = false;
      if (heading) heading.focus();
    }
  }

  function navigateTo(targetView, triggerEl) {
    if (triggerEl && targetView !== "home") {
      state.lastTriggerEl = triggerEl;
    }
    const targetHash = targetView === "home" ? "#home" : "#" + targetView;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      showView(targetView);
    }
  }

  function setLanguage(nextLang) {
    if (!I18n.SUPPORTED_LANGS.includes(nextLang) || nextLang === state.lang) {
      return;
    }
    state.lang = nextLang;
    I18n.saveLang(nextLang);
    applyStaticTranslations();

    if (state.activeView !== "home") {
      renderSection(state.activeView);
    }

    announce(I18n.t(state.lang, "ui.languageChanged"));
  }

  function updateScrollRailState() {
    if (!els.metroCanvas || !els.scrollRailBtn) return;
    const maxScroll = Math.max(0, els.metroCanvas.scrollWidth - els.metroCanvas.clientWidth);
    const atEnd = maxScroll > 8 && els.metroCanvas.scrollLeft >= maxScroll - 24;
    const direction = atEnd ? "prev" : "next";
    els.scrollRailBtn.setAttribute("data-direction", direction);
    els.scrollRailBtn.setAttribute(
      "aria-label",
      I18n.t(state.lang, direction === "prev" ? "ui.scrollPrev" : "ui.scrollNext")
    );
  }

  function handleScrollRailClick() {
    if (!els.metroCanvas) return;
    const direction = els.scrollRailBtn.getAttribute("data-direction");
    const behavior = prefersReducedMotion() ? "auto" : "smooth";

    if (direction === "prev") {
      els.metroCanvas.scrollTo({ left: 0, behavior: behavior });
    } else {
      const step = Math.max(360, Math.round(els.metroCanvas.clientWidth * 0.55));
      els.metroCanvas.scrollBy({ left: step, behavior: behavior });
    }
  }

  function bindEvents() {
    els.langButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLanguage(btn.getAttribute("data-lang"));
      });
    });

    els.tileTriggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        const target =
          trigger.getAttribute("data-section") || trigger.getAttribute("data-open-section");
        if (target) {
          navigateTo(target, trigger);
        }
      });
    });

    els.backHomeBtn.addEventListener("click", function () {
      navigateTo("home");
    });

    if (els.scrollRailBtn) {
      els.scrollRailBtn.addEventListener("click", handleScrollRailClick);
    }

    if (els.metroCanvas) {
      els.metroCanvas.addEventListener("scroll", updateScrollRailState, { passive: true });
      els.metroCanvas.addEventListener(
        "wheel",
        function (event) {
          if (window.innerWidth < 900) return;
          if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
            els.metroCanvas.scrollLeft += event.deltaY;
            event.preventDefault();
          }
        },
        { passive: false }
      );
    }

    window.addEventListener("resize", updateScrollRailState);

    window.addEventListener("hashchange", function () {
      const parsed = parseHashSection();
      if (parsed === null) {
        window.history.replaceState(null, "", "#home");
        showView("home");
      } else {
        showView(parsed);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && state.activeView !== "home") {
        navigateTo("home");
      }
    });
  }

  function init() {
    applyStaticTranslations();
    bindEvents();

    const initialSection = parseHashSection();
    if (initialSection === null) {
      window.history.replaceState(null, "", "#home");
      showView("home", { focusTarget: false });
    } else {
      showView(initialSection, { focusTarget: false });
    }
  }

  init();
})();
