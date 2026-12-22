(function () {
  "use strict";

  if (typeof portfolioData === "undefined") {
    return;
  }

  const {
    profile,
    contact,
    education,
    skills,
    internships,
    certifications,
    projects,
  } = portfolioData;

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function getInitials(name) {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("");
  }

  function normalizeTag(value) {
    return value.trim().toLowerCase();
  }

  function buildTagMaps() {
    const projectTagMap = new Map();
    projects.forEach((project) => {
      (project.tags || []).forEach((tag) => {
        const key = normalizeTag(tag);
        if (!projectTagMap.has(key)) {
          projectTagMap.set(key, []);
        }
        const list = projectTagMap.get(key);
        if (!list.includes(project.title)) {
          list.push(project.title);
        }
      });
    });

    const skillNames = new Set();
    skills.forEach((group) => {
      (group.items || []).forEach((item) => skillNames.add(normalizeTag(item)));
    });

    return { projectTagMap, skillNames };
  }

  function renderIdentity() {
    document.title = `${profile.name} — Portfolio`;

    const brandMark = document.getElementById("brand-mark");
    const brandName = document.getElementById("brand-name");
    const heroName = document.getElementById("hero-name");
    const heroTitle = document.getElementById("hero-title");
    const heroSummary = document.getElementById("hero-summary");
    const footerCopy = document.getElementById("footer-copy");

    if (brandMark) brandMark.textContent = getInitials(profile.name);
    if (brandName) brandName.textContent = profile.name;
    if (heroName) heroName.textContent = profile.name;
    if (heroTitle) heroTitle.textContent = profile.title;
    if (heroSummary) heroSummary.textContent = profile.summary;
    if (footerCopy) footerCopy.textContent = `${profile.name}`;
  }

  function renderSnapshot() {
    const container = document.getElementById("hero-snapshot");
    if (!container) return;

    const currentEdu = education[0];
    const items = [];

    if (currentEdu) {
      items.push({ label: "Degree", value: currentEdu.degree, mono: false });
      items.push({
        label: "Institution",
        value: currentEdu.institution,
        mono: false,
      });
      items.push({ label: "Timeline", value: currentEdu.period, mono: true });
      items.push({ label: "Score", value: currentEdu.score, mono: true });
    }

    items.forEach((item) => {
      const wrap = createEl("div", "snapshot-item");
      wrap.appendChild(createEl("dt", "", item.label));
      wrap.appendChild(
        createEl("dd", item.mono ? "mono" : "", item.value)
      );
      container.appendChild(wrap);
    });
  }

  function prefersReducedMotion() {
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function setupTypingAnimation() {
    const target = document.getElementById("typing-text");
    if (!target) return;

    const phrases = ["Data Analytics", "Python", "SQL", "Visualization"];
    if (prefersReducedMotion()) {
      target.textContent = phrases[0];
      return;
    }

    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = true;

    target.textContent = phrases[0];

    function tick() {
      const current = phrases[phraseIndex];

      if (isDeleting) {
        charIndex -= 1;
        target.textContent = current.slice(0, charIndex);
      } else {
        charIndex += 1;
        target.textContent = current.slice(0, charIndex);
      }

      let delay = isDeleting ? 55 : 95;

      if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        delay = 1400;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 320;
      }

      window.setTimeout(tick, delay);
    }

    window.setTimeout(tick, 1400);
  }

  function animateValue(el, target, decimals, suffix, duration) {
    const startTime = performance.now();

    function frame(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = `${current.toFixed(decimals)}${suffix}`;

      if (progress < 1) {
        window.requestAnimationFrame(frame);
      } else {
        el.textContent = `${target.toFixed(decimals)}${suffix}`;
      }
    }

    window.requestAnimationFrame(frame);
  }

  function renderHighlights() {
    const container = document.getElementById("highlights-grid");
    if (!container) return;

    const currentEdu = education[0];
    const cgpaMatch = currentEdu?.score?.match(/([\d.]+)\s*(\/\s*\d+)/);
    const cgpaNum = cgpaMatch ? parseFloat(cgpaMatch[1]) : null;
    const cgpaSuffix = cgpaMatch ? cgpaMatch[2].replace(/\s*/g, "") : "";
    const cgpaDecimals = cgpaMatch && cgpaMatch[1].includes(".")
      ? cgpaMatch[1].split(".")[1].length
      : 0;

    const cgpaFinal =
      cgpaNum !== null
        ? `${cgpaNum.toFixed(cgpaDecimals)}${cgpaSuffix}`
        : currentEdu?.score || "—";

    const kpis = [
      {
        label: "CGPA",
        value: cgpaFinal,
        countTarget: cgpaNum,
        decimals: cgpaDecimals,
        suffix: cgpaSuffix,
        detail: currentEdu
          ? `${currentEdu.institution} (${currentEdu.period})`
          : "",
      },
      {
        label: "Internships",
        value: String(internships.length),
        countTarget: internships.length,
        decimals: 0,
        suffix: "",
        detail: internships.map((i) => i.title).join(", ") || "None listed",
      },
      {
        label: "Case Studies",
        value: String(projects.length),
        countTarget: projects.length,
        decimals: 0,
        suffix: "",
        detail: projects.map((p) => p.title).join(", ") || "None listed",
      },
      {
        label: "Certifications",
        value: String(certifications.length),
        countTarget: certifications.length,
        decimals: 0,
        suffix: "",
        detail: `${new Set(certifications.map((c) => c.issuer)).size} issuers`,
      },
    ];

    const valueEls = [];

    kpis.forEach((kpi) => {
      const card = createEl("article", "card kpi-card");
      card.appendChild(createEl("p", "kpi-label", kpi.label));
      const valueEl = createEl("p", "kpi-value", kpi.value);
      card.appendChild(valueEl);
      if (kpi.detail) {
        card.appendChild(createEl("p", "kpi-detail", kpi.detail));
      }
      container.appendChild(card);

      if (kpi.countTarget !== null && Number.isFinite(kpi.countTarget)) {
        valueEls.push({
          el: valueEl,
          target: kpi.countTarget,
          decimals: kpi.decimals,
          suffix: kpi.suffix,
        });
      }
    });

    if (
      prefersReducedMotion() ||
      !("IntersectionObserver" in window) ||
      valueEls.length === 0
    ) {
      return;
    }

    let hasAnimated = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (hasAnimated) return;
        const visible = entries.some((entry) => entry.isIntersecting);
        if (!visible) return;

        hasAnimated = true;
        valueEls.forEach((item) => {
          animateValue(item.el, item.target, item.decimals, item.suffix, 900);
        });
        observer.disconnect();
      },
      { threshold: 0.25 }
    );

    observer.observe(container);
  }

  function renderSkills(projectTagMap) {
    const container = document.getElementById("skills-grid");
    const filtersContainer = document.getElementById("skills-filters");
    const searchInput = document.getElementById("skills-search");
    const emptyState = document.getElementById("skills-empty");
    if (!container) return;

    let activeCategory = "All";
    let query = "";

    function renderGrid() {
      container.innerHTML = "";
      const needle = query.trim().toLowerCase();
      let renderedCount = 0;

      skills.forEach((group) => {
        if (activeCategory !== "All" && group.category !== activeCategory) {
          return;
        }

        const matchedItems = group.items.filter((item) => {
          if (!needle) return true;
          return (
            item.toLowerCase().includes(needle) ||
            group.category.toLowerCase().includes(needle)
          );
        });

        if (matchedItems.length === 0) return;

        renderedCount += matchedItems.length;

        const card = createEl("article", "card");
        const header = createEl("div", "skill-card-header");
        header.appendChild(createEl("h3", "skill-category", group.category));
        header.appendChild(
          createEl("span", "count-pill", String(matchedItems.length))
        );

        const list = createEl("div", "tag-list");
        matchedItems.forEach((item) => {
          const matchedProjects = projectTagMap.get(normalizeTag(item));
          if (matchedProjects && matchedProjects.length > 0) {
            const label = `Used in: ${matchedProjects.join(", ")}`;
            const link = createEl("a", "tag is-linked", item);
            link.href = "#case-studies";
            link.dataset.tooltip = label;
            link.setAttribute("aria-label", `${item} (${label})`);
            list.appendChild(link);
          } else {
            list.appendChild(createEl("span", "tag", item));
          }
        });

        card.appendChild(header);
        card.appendChild(list);
        container.appendChild(card);
      });

      if (emptyState) {
        emptyState.hidden = renderedCount > 0;
      }
    }

    if (filtersContainer) {
      const categories = ["All", ...skills.map((group) => group.category)];
      categories.forEach((category) => {
        const btn = createEl(
          "button",
          category === activeCategory ? "filter-btn is-active" : "filter-btn",
          category
        );
        btn.type = "button";
        btn.setAttribute("aria-pressed", String(category === activeCategory));
        btn.addEventListener("click", () => {
          activeCategory = category;
          filtersContainer.querySelectorAll(".filter-btn").forEach((other) => {
            const selected = other === btn;
            other.classList.toggle("is-active", selected);
            other.setAttribute("aria-pressed", String(selected));
          });
          renderGrid();
        });
        filtersContainer.appendChild(btn);
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        query = searchInput.value;
        renderGrid();
      });
    }

    renderGrid();
  }

  function createArchDiagram() {
    const diagram = createEl("div", "arch-diagram");
    diagram.setAttribute(
      "aria-label",
      "Architecture flow: React frontend to Node.js/Express API to PostgreSQL database"
    );

    const nodes = [
      { role: "Frontend", name: "React" },
      { role: "API", name: "Node.js / Express" },
      { role: "Database", name: "PostgreSQL" },
    ];

    nodes.forEach((node, index) => {
      const box = createEl("div", "arch-node");
      box.appendChild(createEl("span", "arch-node-role", node.role));
      box.appendChild(createEl("span", "arch-node-name", node.name));
      diagram.appendChild(box);

      if (index < nodes.length - 1) {
        const arrow = createEl("div", "arch-arrow");
        arrow.setAttribute("aria-hidden", "true");
        arrow.appendChild(createEl("span", "arch-line"));
        arrow.appendChild(createEl("span", "arch-head", "›"));
        diagram.appendChild(arrow);
      }
    });

    return diagram;
  }

  function setupProjectModal(skillNames) {
    const modal = document.getElementById("project-modal");
    const badgesContainer = document.getElementById("modal-badges");
    const titleEl = document.getElementById("modal-title");
    const bodyEl = document.getElementById("modal-body");
    const footerEl = document.getElementById("modal-footer");
    const closeBtn = document.getElementById("modal-close");

    if (!modal || !titleEl || !bodyEl || !footerEl || !closeBtn) {
      return { open: () => {} };
    }

    let lastFocused = null;

    function getFocusable() {
      return Array.from(
        modal.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
    }

    function close() {
      modal.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
      lastFocused = null;
    }

    function open(project, triggerEl) {
      lastFocused = triggerEl || document.activeElement;
      badgesContainer.innerHTML = "";
      bodyEl.innerHTML = "";
      footerEl.innerHTML = "";

      titleEl.textContent = project.title;

      if (project.context) {
        badgesContainer.appendChild(
          createEl("span", "meta-pill meta-pill-accent", project.context)
        );
      }
      if (project.date) {
        badgesContainer.appendChild(
          createEl("span", "meta-pill", project.date)
        );
      }

      // Overview (uses project description only, no invented backstory/results)
      const problemSection = createEl("section", "modal-section");
      problemSection.appendChild(
        createEl("h4", "modal-section-label", "Overview")
      );
      problemSection.appendChild(
        createEl("p", "", project.description || "")
      );
      bodyEl.appendChild(problemSection);

      // Architecture flow diagram
      const archSection = createEl("section", "modal-section");
      archSection.appendChild(
        createEl("h4", "modal-section-label", "Architecture")
      );
      archSection.appendChild(createArchDiagram());
      bodyEl.appendChild(archSection);

      // My Role (kept separate from overall app description)
      if (project.role) {
        const roleSection = createEl("section", "modal-section");
        roleSection.appendChild(
          createEl(
            "h4",
            "modal-section-label",
            `My Role${project.context ? ` (${project.context})` : ""}`
          )
        );
        roleSection.appendChild(createEl("p", "", project.role));
        if (project.note) {
          roleSection.appendChild(createEl("p", "modal-note", project.note));
        }
        bodyEl.appendChild(roleSection);
      }

      // Tech Stack
      if (project.tags && project.tags.length > 0) {
        const stackSection = createEl("section", "modal-section");
        stackSection.appendChild(
          createEl("h4", "modal-section-label", "Tech Stack")
        );
        const tagList = createEl("div", "tag-list");
        project.tags.forEach((tag) => {
          const isSkillMatch = skillNames.has(normalizeTag(tag));
          tagList.appendChild(
            createEl("span", isSkillMatch ? "tag is-linked" : "tag", tag)
          );
        });
        stackSection.appendChild(tagList);
        bodyEl.appendChild(stackSection);
      }

      // Footer actions
      if (project.codeUrl) {
        const codeLink = createEl("a", "external-link", "View Code ↗");
        codeLink.href = project.codeUrl;
        codeLink.target = "_blank";
        codeLink.rel = "noopener noreferrer";
        footerEl.appendChild(codeLink);
      }

      const dismissBtn = createEl("button", "btn btn-secondary", "Close");
      dismissBtn.type = "button";
      dismissBtn.addEventListener("click", close);
      footerEl.appendChild(dismissBtn);

      modal.hidden = false;
      document.body.classList.add("modal-open");
      closeBtn.focus();
    }

    closeBtn.addEventListener("click", close);

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        close();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (modal.hidden) return;

      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key === "Tab") {
        const focusable = getFocusable();
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    return { open };
  }

  function renderCaseStudies(skillNames) {
    const container = document.getElementById("projects-grid");
    if (!container) return;

    const modalController = setupProjectModal(skillNames);

    projects.forEach((project) => {
      const card = createEl("article", "card project-card");

      const top = createEl("div", "project-top");
      const titleGroup = createEl("div");
      titleGroup.appendChild(createEl("h3", "project-title", project.title));

      const meta = createEl("div", "project-meta");
      if (project.context) {
        meta.appendChild(
          createEl("span", "meta-pill meta-pill-accent", project.context)
        );
      }
      if (project.date) {
        meta.appendChild(createEl("span", "meta-pill", project.date));
      }
      titleGroup.appendChild(meta);
      top.appendChild(titleGroup);

      const actions = createEl("div", "project-actions");
      const detailsBtn = createEl("button", "btn-detail", "View Details");
      detailsBtn.type = "button";
      detailsBtn.addEventListener("click", () => {
        modalController.open(project, detailsBtn);
      });
      actions.appendChild(detailsBtn);

      if (project.codeUrl) {
        const link = createEl("a", "external-link", "View Code ↗");
        link.href = project.codeUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        actions.appendChild(link);
      }

      top.appendChild(actions);
      card.appendChild(top);

      if (project.description) {
        card.appendChild(
          createEl("p", "project-description", project.description)
        );
      }

      if (project.role) {
        const roleBlock = createEl("div", "project-block");
        roleBlock.appendChild(createEl("p", "project-block-label", "My Role"));
        roleBlock.appendChild(createEl("p", "", project.role));
        card.appendChild(roleBlock);
      }

      if (project.note) {
        card.appendChild(createEl("p", "project-note", project.note));
      }

      if (project.tags && project.tags.length > 0) {
        const tagList = createEl("div", "tag-list");
        project.tags.forEach((tag) => {
          const isSkillMatch = skillNames.has(normalizeTag(tag));
          const el = createEl(
            "span",
            isSkillMatch ? "tag is-linked" : "tag",
            tag
          );
          if (isSkillMatch) {
            el.title = "Also listed in Skills";
          }
          tagList.appendChild(el);
        });
        card.appendChild(tagList);
      }

      container.appendChild(card);
    });
  }

  function renderExperience() {
    const internshipsContainer = document.getElementById("internships-list");
    const internshipCount = document.getElementById("internship-count");
    const educationContainer = document.getElementById("education-list");
    const educationCount = document.getElementById("education-count");

    if (internshipCount) {
      internshipCount.textContent = String(internships.length).padStart(2, "0");
    }
    if (educationCount) {
      educationCount.textContent = String(education.length).padStart(2, "0");
    }

    if (internshipsContainer) {
      internships.forEach((item) => {
        const card = createEl("article", "card");
        const top = createEl("div", "exp-card-top");
        const info = createEl("div");
        info.appendChild(createEl("h4", "exp-title", item.title));
        info.appendChild(createEl("p", "exp-org", item.organization));
        top.appendChild(info);
        if (item.period) {
          top.appendChild(createEl("span", "exp-date", item.period));
        }
        card.appendChild(top);

        if (item.highlights && item.highlights.length > 0) {
          const ul = createEl("ul", "exp-highlights");
          item.highlights.forEach((point) => {
            ul.appendChild(createEl("li", "", point));
          });
          card.appendChild(ul);
        }

        internshipsContainer.appendChild(card);
      });
    }

    if (educationContainer) {
      education.forEach((edu) => {
        const card = createEl("article", "card");
        const top = createEl("div", "exp-card-top");
        const info = createEl("div");
        info.appendChild(createEl("h4", "exp-title", edu.institution));
        info.appendChild(createEl("p", "exp-org", edu.degree));
        top.appendChild(info);
        if (edu.period) {
          top.appendChild(createEl("span", "exp-date", edu.period));
        }
        card.appendChild(top);

        if (edu.score) {
          card.appendChild(createEl("span", "edu-score", edu.score));
        }

        educationContainer.appendChild(card);
      });
    }
  }

  function renderCertifications() {
    const container = document.getElementById("certifications-grid");
    if (!container) return;

    certifications.forEach((cert, index) => {
      const card = createEl("article", "card cert-card");
      const top = createEl("div", "cert-top");
      top.appendChild(
        createEl("span", "cert-index", String(index + 1).padStart(2, "0"))
      );
      if (cert.date) {
        top.appendChild(createEl("span", "cert-date", cert.date));
      }

      const body = createEl("div");
      body.appendChild(createEl("h3", "cert-name", cert.name));
      body.appendChild(createEl("p", "cert-issuer", cert.issuer));

      card.appendChild(top);
      card.appendChild(body);
      container.appendChild(card);
    });
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }

    return new Promise((resolve, reject) => {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (ok) {
          resolve();
        } else {
          reject(new Error("Copy failed"));
        }
      } catch (err) {
        reject(err);
      }
    });
  }

  function renderContact() {
    const container = document.getElementById("contact-grid");
    if (!container) return;

    if (contact.email) {
      const emailCard = createEl("article", "card contact-card");
      emailCard.appendChild(createEl("span", "contact-label", "Email"));
      emailCard.appendChild(createEl("span", "contact-value", contact.email));

      const actions = createEl("div", "contact-actions");
      const mailLink = createEl("a", "contact-btn", "Send Email");
      mailLink.href = `mailto:${contact.email}`;
      actions.appendChild(mailLink);

      const copyBtn = createEl("button", "contact-btn", "Copy");
      copyBtn.type = "button";
      copyBtn.addEventListener("click", async () => {
        try {
          await copyTextToClipboard(contact.email);
          copyBtn.textContent = "Copied";
          copyBtn.classList.add("is-copied");
          window.setTimeout(() => {
            copyBtn.textContent = "Copy";
            copyBtn.classList.remove("is-copied");
          }, 1800);
        } catch {
          copyBtn.textContent = "Select email";
        }
      });
      actions.appendChild(copyBtn);
      emailCard.appendChild(actions);
      container.appendChild(emailCard);
    }

    const socialLinks = [
      { label: "GitHub", url: contact.github, action: "Open Profile ↗" },
      { label: "LinkedIn", url: contact.linkedin, action: "Open Profile ↗" },
    ];

    socialLinks.forEach((entry) => {
      if (!entry.url) return;
      const card = createEl("article", "card contact-card");
      card.appendChild(createEl("span", "contact-label", entry.label));
      card.appendChild(
        createEl(
          "span",
          "contact-value",
          entry.url.replace(/^https?:\/\/(www\.)?/, "")
        )
      );
      const actions = createEl("div", "contact-actions");
      const link = createEl("a", "contact-btn", entry.action);
      link.href = entry.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      actions.appendChild(link);
      card.appendChild(actions);
      container.appendChild(card);
    });
  }

  function setupThemeToggle() {
    const toggle = document.getElementById("theme-toggle");
    const icon = document.getElementById("theme-icon");
    if (!toggle) return;

    function applyTheme(theme, persist) {
      document.documentElement.setAttribute("data-theme", theme);
      const isLight = theme === "light";
      toggle.setAttribute("aria-pressed", String(isLight));
      toggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
      );
      if (icon) {
        icon.textContent = isLight ? "☾" : "☀";
      }
      if (persist) {
        try {
          localStorage.setItem("portfolio-theme", theme);
        } catch {}
      }
    }

    const current =
      document.documentElement.getAttribute("data-theme") === "light"
        ? "light"
        : "dark";
    applyTheme(current, false);

    toggle.addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "light"
          ? "dark"
          : "light";
      applyTheme(next, true);
    });
  }

  function setupScrollEffects() {
    const progressBar = document.getElementById("scroll-progress");
    const backToTop = document.getElementById("back-to-top");
    let ticking = false;

    function updateScrollUI() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${progress})`;
      }

      if (backToTop) {
        backToTop.classList.toggle("is-visible", scrollTop > 320);
      }

      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateScrollUI);
          ticking = true;
        }
      },
      { passive: true }
    );

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? "auto" : "smooth",
        });
      });
    }

    updateScrollUI();
  }

  function setupScrollReveal() {
    const targets = document.querySelectorAll(".section:not(.hero-section)");
    if (targets.length === 0) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    targets.forEach((el) => el.classList.add("reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function setActiveLink(links, id) {
    links.forEach((link) => {
      const isActive = link.getAttribute("href") === id;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function setupNavigation() {
    const toggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");
    const links = Array.from(document.querySelectorAll(".nav-link"));

    if (!toggle || !navLinks) return;

    function closeMenu() {
      navLinks.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        setActiveLink(links, link.getAttribute("href"));
        closeMenu();
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        navLinks.classList.contains("is-open") &&
        !navLinks.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    const sections = links
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            setActiveLink(links, `#${entry.target.id}`);
          });
        },
        { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 }
      );

      sections.forEach((section) => observer.observe(section));
    }

    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY < 80 && sections[0]) {
          setActiveLink(links, `#${sections[0].id}`);
          return;
        }
        const atBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 24;
        if (atBottom && sections.length > 0) {
          setActiveLink(links, `#${sections[sections.length - 1].id}`);
        }
      },
      { passive: true }
    );
  }

  const { projectTagMap, skillNames } = buildTagMaps();
  renderIdentity();
  renderSnapshot();
  setupTypingAnimation();
  renderHighlights();
  renderSkills(projectTagMap);
  renderCaseStudies(skillNames);
  renderExperience();
  renderCertifications();
  renderContact();
  setupThemeToggle();
  setupScrollEffects();
  setupScrollReveal();
  setupNavigation();
})();
