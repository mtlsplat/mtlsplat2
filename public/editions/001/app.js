(() => {
  "use strict";

  const PRICE = 580;
  const STORAGE_KEY = "vacua.bag.v1";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const money = (value) => "$" + value.toLocaleString("en-US");
  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scrollMode = () => (reduceMotionQuery.matches ? "auto" : "smooth");

  /* ------------------------------------------------------------------
     Gallery
     ------------------------------------------------------------------ */
  const stage = $("#stage");
  const slides = $$(".stage-image");
  const thumbs = $$(".thumb");
  const currentSlideLabel = $("#currentSlide");
  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightboxImage");
  const lightboxCount = $("#lightboxCount");
  const lightboxClose = $("#lightboxClose");
  const bagDrawer = $("#bagDrawer");
  const scrim = $("#scrim");
  const sizeDialog = $("#sizeDialog");
  const checkoutDialog = $("#checkoutDialog");
  const mobileBuy = $("#mobileBuy");
  const addButton = $("#addButton");

  let current = 0;
  let lightboxIndex = 0;
  let lastFocused = null;
  let bag = loadBag();
  let selectedSize = 7;

  const pageRegions = [
    $(".topline"),
    $("#siteHeader"),
    $("main"),
    $(".site-footer"),
    $("#mobileBuy")
  ].filter(Boolean);

  function setPageInert(isInert) {
    pageRegions.forEach((region) => {
      region.inert = isInert;
    });
  }

  function pad(number) {
    return String(number + 1).padStart(2, "0");
  }

  function setSlide(index, options = {}) {
    const total = slides.length;
    current = ((index % total) + total) % total;

    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", active ? "false" : "true");
    });

    thumbs.forEach((thumb, i) => {
      const active = i === current;
      thumb.classList.toggle("is-active", active);
      thumb.setAttribute("aria-pressed", active ? "true" : "false");
    });

    currentSlideLabel.textContent = pad(current);

    if (options.syncLightbox && lightbox.classList.contains("is-open")) {
      setLightboxSlide(current);
    }
  }

  function nextSlide() {
    setSlide(current + 1, { syncLightbox: true });
  }

  function previousSlide() {
    setSlide(current - 1, { syncLightbox: true });
  }

  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      setSlide(Number(thumb.dataset.slide));
    });
  });

  $("#nextSlide").addEventListener("click", nextSlide);
  $("#prevSlide").addEventListener("click", previousSlide);

  stage.addEventListener("keydown", (event) => {
    if (event.target.closest("button")) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextSlide();
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previousSlide();
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox();
    }
  });

  stage.addEventListener("click", (event) => {
    if (event.target.closest("button")) return;
    openLightbox();
  });

  /* ------------------------------------------------------------------
     Lightbox
     ------------------------------------------------------------------ */
  function setLightboxSlide(index) {
    const total = slides.length;
    lightboxIndex = ((index % total) + total) % total;
    const source = slides[lightboxIndex];
    lightboxImage.src = source.getAttribute("src");
    lightboxImage.alt = source.getAttribute("alt") || "Lacuna ring";
    lightboxCount.textContent = `${pad(lightboxIndex)} / ${String(total).padStart(2, "0")}`;
  }

  function openLightbox(index = current) {
    lastFocused = document.activeElement;
    setPageInert(true);
    setLightboxSlide(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    lightbox.inert = false;
    updateBodyLock();
    lightboxClose.focus({ preventScroll: true });
  }

  function closeLightbox() {
    if (!lightbox.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.inert = true;
    setPageInert(false);
    setSlide(lightboxIndex);
    updateBodyLock();
    updateScrollUI();
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus({ preventScroll: true });
    }
  }

  $("#expandButton").addEventListener("click", () => openLightbox());
  lightboxClose.addEventListener("click", closeLightbox);
  $("#lightboxPrev").addEventListener("click", () => setLightboxSlide(lightboxIndex - 1));
  $("#lightboxNext").addEventListener("click", () => setLightboxSlide(lightboxIndex + 1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  /* ------------------------------------------------------------------
     Bag state
     ------------------------------------------------------------------ */
  function loadBag() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((item) => item && Number.isFinite(Number(item.size)) && Number(item.size) >= 5 && Number(item.size) <= 12)
        .map((item) => ({
          size: Number(item.size),
          qty: Math.max(1, Math.min(9, Number(item.qty) || 1))
        }));
    } catch {
      return [];
    }
  }

  function saveBag() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      /* Storage can be unavailable in private browsing; the bag still works for this visit. */
    }
  }

  function bagCount() {
    return bag.reduce((sum, item) => sum + item.qty, 0);
  }

  function bagTotal() {
    return bag.reduce((sum, item) => sum + item.qty * PRICE, 0);
  }

  function updateBagCount() {
    const count = bagCount();
    $("#bagCount").textContent = String(count);
    $("#bagTitleCount").textContent = `(${count})`;
  }

  function renderBag() {
    const items = $("#bagItems");
    const empty = $("#bagEmpty");
    const foot = $("#bagFoot");
    const count = bagCount();
    const total = bagTotal();

    updateBagCount();
    empty.hidden = count > 0;
    foot.hidden = count === 0;
    items.hidden = count === 0;

    items.innerHTML = bag
      .map(
        (item) => `
        <article class="bag-item" data-size="${item.size}">
          <img class="bag-thumb" src="assets/img/ring-01.webp" alt="Lacuna 01 ring in mirror-polished silver" width="2048" height="2048">
          <div>
            <div class="bag-item-head">
              <div>
                <h3 class="bag-item-name">Lacuna 01</h3>
                <p class="bag-item-meta">Mirror sterling / US ${item.size}</p>
              </div>
              <span class="bag-item-price">${money(PRICE * item.qty)}</span>
            </div>
            <div class="bag-item-controls">
              <div class="qty-control" aria-label="Quantity for size ${item.size}">
                <button type="button" data-action="decrease" data-size="${item.size}" aria-label="Decrease quantity">−</button>
                <span aria-live="polite">${item.qty}</span>
                <button type="button" data-action="increase" data-size="${item.size}" aria-label="Increase quantity">+</button>
              </div>
              <button class="remove-item" type="button" data-action="remove" data-size="${item.size}">Remove</button>
            </div>
          </div>
        </article>`
      )
      .join("");

    $("#bagSubtotal").textContent = money(total);
    $("#checkoutAmount").textContent = money(total);
    $("#checkoutDialogTotal").textContent = money(total);
    $("#checkoutSubmitAmount").textContent = money(total);
  }

  function addToBag(size, quantity = 1) {
    const existing = bag.find((item) => item.size === size);
    if (existing) {
      existing.qty = Math.min(9, existing.qty + quantity);
    } else {
      bag.push({ size, qty: Math.min(9, quantity) });
    }
    saveBag();
    renderBag();
    openBag();
  }

  $("#bagItems").addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const size = Number(button.dataset.size);
    const item = bag.find((entry) => entry.size === size);
    if (!item) return;

    if (button.dataset.action === "increase") {
      item.qty = Math.min(9, item.qty + 1);
    }
    if (button.dataset.action === "decrease") {
      item.qty -= 1;
      if (item.qty <= 0) bag = bag.filter((entry) => entry.size !== size);
    }
    if (button.dataset.action === "remove") {
      bag = bag.filter((entry) => entry.size !== size);
    }

    saveBag();
    renderBag();
  });

  function openBag() {
    if (lightbox.classList.contains("is-open")) closeLightbox();
    lastFocused = document.activeElement;
    setPageInert(true);
    bagDrawer.classList.add("is-open");
    bagDrawer.setAttribute("aria-hidden", "false");
    bagDrawer.inert = false;
    scrim.classList.add("is-open");
    scrim.setAttribute("aria-hidden", "false");
    updateBodyLock();
    const closeButton = $("[data-close-bag]", bagDrawer);
    if (closeButton) closeButton.focus({ preventScroll: true });
  }

  function closeBag() {
    if (!bagDrawer.classList.contains("is-open")) return;
    bagDrawer.classList.remove("is-open");
    bagDrawer.setAttribute("aria-hidden", "true");
    bagDrawer.inert = true;
    scrim.classList.remove("is-open");
    scrim.setAttribute("aria-hidden", "true");
    setPageInert(false);
    updateBodyLock();
    updateScrollUI();
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus({ preventScroll: true });
    }
  }

  $$("[data-open-bag]").forEach((button) => button.addEventListener("click", openBag));
  $$("[data-close-bag]").forEach((button) => button.addEventListener("click", closeBag));
  scrim.addEventListener("click", closeBag);

  /* ------------------------------------------------------------------
     Product options
     ------------------------------------------------------------------ */
  const sizeButtons = $$(".size");
  const sizeNote = $("#selectedSizeNote");

  function selectSize(button) {
    selectedSize = Number(button.dataset.size);
    sizeButtons.forEach((candidate) => {
      const active = candidate === button;
      candidate.classList.toggle("is-selected", active);
      candidate.setAttribute("aria-checked", active ? "true" : "false");
    });
    sizeNote.textContent = `Size ${selectedSize} selected — cast to order.`;
    $("#mobileBuyPrice").textContent = `Size ${selectedSize} · ${money(PRICE)}`;
  }

  sizeButtons.forEach((button) => {
    button.addEventListener("click", () => selectSize(button));
  });

  $(".sizes").addEventListener("keydown", (event) => {
    const index = sizeButtons.indexOf(document.activeElement);
    if (index === -1) return;
    let next = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % sizeButtons.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + sizeButtons.length) % sizeButtons.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = sizeButtons.length - 1;

    if (next !== null) {
      event.preventDefault();
      sizeButtons[next].focus();
      selectSize(sizeButtons[next]);
    }
  });

  $("#buyForm").addEventListener("submit", (event) => {
    event.preventDefault();
    addToBag(selectedSize);
  });

  $("#mobileAdd").addEventListener("click", () => {
    addToBag(selectedSize);
  });

  $$("[data-reserve]").forEach((button) => {
    button.addEventListener("click", () => {
      const sizes = $(".sizes");
      sizes.scrollIntoView({ behavior: scrollMode(), block: "center" });
      window.setTimeout(() => {
        sizes.classList.add("is-highlight");
        window.setTimeout(() => sizes.classList.remove("is-highlight"), 1700);
      }, 500);
    });
  });

  $$("[data-open-details]").forEach((button) => {
    button.addEventListener("click", () => {
      const details = document.getElementById(button.dataset.openDetails);
      if (!details) return;
      details.open = true;
      details.scrollIntoView({ behavior: scrollMode(), block: "center" });
      window.setTimeout(() => {
        details.querySelector("summary")?.focus({ preventScroll: true });
      }, 750);
    });
  });

  /* ------------------------------------------------------------------
     Size guide
     ------------------------------------------------------------------ */
  function openSizeGuide() {
    if (!sizeDialog.open) sizeDialog.showModal();
    updateBodyLock();
  }

  function closeSizeGuide() {
    if (sizeDialog.open) sizeDialog.close();
  }

  $$("[data-open-size]").forEach((button) => button.addEventListener("click", openSizeGuide));
  $$("[data-close-size]").forEach((button) => button.addEventListener("click", closeSizeGuide));
  sizeDialog.addEventListener("click", (event) => {
    if (event.target === sizeDialog) closeSizeGuide();
  });
  sizeDialog.addEventListener("close", updateBodyLock);

  /* ------------------------------------------------------------------
     Checkout concept
     ------------------------------------------------------------------ */
  const checkoutFormView = $("#checkoutFormView");
  const checkoutConfirmation = $("#checkoutConfirmation");
  const checkoutForm = $("#checkoutForm");

  function renderCheckoutLines() {
    const lines = bag
      .map(
        (item) =>
          `<div class="checkout-line"><span>Lacuna 01 · US ${item.size} · ×${item.qty}</span><strong>${money(PRICE * item.qty)}</strong></div>`
      )
      .join("");
    $("#checkoutLines").innerHTML = lines;
    $("#checkoutDialogTotal").textContent = money(bagTotal());
    $("#checkoutSubmitAmount").textContent = money(bagTotal());
  }

  function openCheckout() {
    if (!bag.length) return;
    closeBag();
    renderCheckoutLines();
    checkoutFormView.hidden = false;
    checkoutConfirmation.hidden = true;
    checkoutForm.reset();
    checkoutDialog.setAttribute("aria-labelledby", "checkoutTitle");
    if (!checkoutDialog.open) checkoutDialog.showModal();
    updateBodyLock();
  }

  function closeCheckout() {
    if (checkoutDialog.open) checkoutDialog.close();
  }

  $("#checkoutButton").addEventListener("click", openCheckout);
  $$("[data-close-checkout]").forEach((button) => button.addEventListener("click", closeCheckout));
  checkoutDialog.addEventListener("click", (event) => {
    if (event.target === checkoutDialog) closeCheckout();
  });
  checkoutDialog.addEventListener("close", () => {
    updateBodyLock();
    window.setTimeout(() => {
      checkoutFormView.hidden = false;
      checkoutConfirmation.hidden = true;
    }, 220);
  });

  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!checkoutForm.reportValidity()) return;

    const reservedTotal = bagTotal();
    const orderNumber = `VC—${String(Date.now()).slice(-5)}`;
    $("#orderNumber").textContent = orderNumber;
    checkoutFormView.hidden = true;
    checkoutConfirmation.hidden = false;
    checkoutDialog.setAttribute("aria-labelledby", "confirmationTitle");
    checkoutConfirmation.querySelector("button")?.focus({ preventScroll: true });

    bag = [];
    saveBag();
    renderBag();
    $("#checkoutDialogTotal").textContent = money(reservedTotal);
  });

  /* ------------------------------------------------------------------
     Body scroll lock
     ------------------------------------------------------------------ */
  function updateBodyLock() {
    const isLocked =
      bagDrawer.classList.contains("is-open") ||
      lightbox.classList.contains("is-open") ||
      sizeDialog.open ||
      checkoutDialog.open;
    document.body.classList.toggle("lock", isLocked);
  }

  /* ------------------------------------------------------------------
     Keyboard shortcuts
     ------------------------------------------------------------------ */
  document.addEventListener("keydown", (event) => {
    if (lightbox.classList.contains("is-open")) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setLightboxSlide(lightboxIndex + 1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setLightboxSlide(lightboxIndex - 1);
      }
      return;
    }

    if (event.key === "Escape" && bagDrawer.classList.contains("is-open")) {
      event.preventDefault();
      closeBag();
    }
  });

  /* ------------------------------------------------------------------
     Scroll states + mobile bar
     ------------------------------------------------------------------ */
  const header = $("#siteHeader");

  function updateScrollUI() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);

    const isMobile = window.matchMedia("(max-width: 820px)").matches;
    const addRect = addButton.getBoundingClientRect();
    const footerRect = $(".site-footer").getBoundingClientRect();
    const footerInView = footerRect.top < window.innerHeight * 0.55;
    const shouldShow = isMobile && addRect.bottom < 0 && !footerInView;
    mobileBuy.classList.toggle("is-visible", shouldShow);
    mobileBuy.setAttribute("aria-hidden", shouldShow ? "false" : "true");
    mobileBuy.inert = !shouldShow;
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", updateScrollUI);

  /* ------------------------------------------------------------------
     Day / night
     ------------------------------------------------------------------ */
  const themeToggle = $("#themeToggle");
  const themeLabel = $(".theme-label", themeToggle);
  const themeMeta = document.getElementById("themeColor");
  let theme = document.documentElement.dataset.theme === "night" ? "night" : "day";

  function applyTheme(nextTheme, persist) {
    theme = nextTheme === "night" ? "night" : "day";
    const isNight = theme === "night";

    if (isNight) {
      document.documentElement.dataset.theme = "night";
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    themeToggle.setAttribute("aria-pressed", String(isNight));
    themeToggle.setAttribute(
      "aria-label",
      isNight ? "Switch to day mode" : "Switch to night mode"
    );
    themeToggle.title = isNight ? "Switch to day mode" : "Switch to night mode";
    if (themeLabel) themeLabel.textContent = isNight ? "Day" : "Night";
    if (themeMeta) themeMeta.setAttribute("content", isNight ? "#0d0d0c" : "#e9e6df");

    if (persist) {
      try {
        localStorage.setItem("mtlsplat_theme_v2", isNight ? "night" : "day");
      } catch {
        /* The toggle still works for this visit. */
      }
    }
  }

  applyTheme(theme, false);
  themeToggle.addEventListener("click", () => {
    applyTheme(theme === "night" ? "day" : "night", true);
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "mtlsplat_theme_v2") {
      applyTheme(event.newValue === "night" ? "night" : "day", false);
    }
  });

  /* ------------------------------------------------------------------
     Newsletter
     ------------------------------------------------------------------ */
  const newsletterForm = $("#newsletterForm");
  const newsletterStatus = $("#newsletterStatus");

  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = $("#newsletterEmail");
    if (!input.value.trim() || !input.checkValidity()) {
      newsletterStatus.textContent = "Please enter a valid email address.";
      newsletterStatus.classList.add("is-error");
      input.focus();
      return;
    }
    newsletterStatus.classList.remove("is-error");
    newsletterStatus.textContent = "Thank you — you are on the list.";
    newsletterForm.reset();
  });

  /* ------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------ */
  const revealItems = $$(".reveal");
  const reduceMotion = reduceMotionQuery.matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-in"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" }
    );
    revealItems.forEach((item) => observer.observe(item));
  }

  /* ------------------------------------------------------------------
     Footer
     ------------------------------------------------------------------ */
  $("#backToTop").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: scrollMode() });
  });

  /* ------------------------------------------------------------------
     Init
     ------------------------------------------------------------------ */
  bagDrawer.inert = true;
  lightbox.inert = true;
  mobileBuy.inert = true;

  setSlide(0);
  renderBag();
  updateScrollUI();
})();
