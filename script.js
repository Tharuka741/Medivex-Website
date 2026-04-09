const doctorData = [
  {
    specialty: "USA",
    name: "Neostrata",
    credentials: "Science-backed AHA skincare and dermatologist-recommended products.",
    image: "./assets/partners/marquee/2.png",
  },
  {
    specialty: "Spain",
    name: "Cantabria Labs",
    credentials: "Pharmaceutical-grade cosmeceuticals and photoprotection solutions.",
    image: "./assets/partners/marquee/3.png",
  },
  {
    specialty: "Global Partner",
    name: "Nutralike Healthcare",
    credentials: "Nutraceuticals and ethical pharmaceutical supplements.",
    image: "./assets/partners/marquee/4.png",
  },
  {
    specialty: "Global Partner",
    name: "LSI",
    credentials: "Exclusive distribution partner in the Medivex portfolio.",
    image: "./assets/partners/marquee/10.png",
  },
  {
    specialty: "Global Partner",
    name: "StarCombo",
    credentials: "Combination therapy and pharmaceutical combo products.",
    image: "./assets/partners/marquee/8.png",
  },
  {
    specialty: "Local Partner",
    name: "Eastatiq",
    credentials: "Exclusive distribution partner within the local Sri Lankan portfolio.",
    image: "./assets/partners/marquee/7.png",
  },
  {
    specialty: "Local Partner",
    name: "Lifederma",
    credentials: "Local dermatology-focused portfolio partner.",
    image: "./assets/partners/marquee/6.png",
  },
  {
    specialty: "Local Partner",
    name: "Nexien",
    credentials: "Exclusive partner supporting the growing local range.",
    image: "./assets/partners/marquee/9.png",
  },
  {
    specialty: "Local Partner",
    name: "Skin Myth's",
    credentials: "Local skincare portfolio partner in the Medivex network.",
    image: "./assets/partners/marquee/11.png",
  },
];

const testimonialData = [
  {
    tag: "Pharmacy Channel",
    name: "Pharmacies",
    location: "Island-wide",
    quote:
      "Stock premium dermatology brands with supply support built for more than 100 pharmacy relationships across Sri Lanka.",
  },
  {
    tag: "Clinical Channel",
    name: "Dermatology Clinics",
    location: "Specialist care",
    quote:
      "Support clinicians with dependable access to dermatology-focused products and a distribution partner that understands the category.",
  },
  {
    tag: "Aesthetic Channel",
    name: "Aesthetic Centres",
    location: "Premium skincare",
    quote:
      "Extend premium dermatology portfolios into aesthetic and skin-health environments with focused commercial support.",
  },
  {
    tag: "Market Entry",
    name: "International Brands",
    location: "Sri Lanka launch",
    quote:
      "Enter Sri Lanka through a partner with local distribution reach, Colombo-based operations, and a clear route to market.",
  },
  {
    tag: "Local Growth",
    name: "Local Brand Partners",
    location: "Exclusive distribution",
    quote:
      "Grow visibility for Sri Lankan brands through a focused portfolio and an established pharmacy and clinic network.",
  },
];

const faqData = [
  {
    question: "What products does Medivex Biotech manufacture?",
    answer:
      "Medivex Biotech specializes in dermatological products such as shampoos for fungal infections and bath salts for skin rejuvenation and purification",
  },
  {
    question: "Does Medivex provide international distribution?",
    answer:
      "While we do not distribute products outside of Sri Lanka, we are open to discussing opportunities with brands looking to expand internationally. Reach out to us, and we can explore how we can assist in distributing your products globally.",
  },
  {
    question: "Where does Medivex operate?",
    answer:
      "Medivex is Colombo-based and supports island-wide reach, including a network that extends across more than 100 pharmacies in Sri Lanka.",
  },
  {
    question: "How can I become a stockist for Medivex products?",
    answer:
      "	If you’re interested in stocking Medivex products, please visit our “Become a Stockist” page or contact us directly for more details.",
  },
  {
    question: "Where can I purchase Medivex products?",
    answer:
      "Medivex products are available in over 100 pharmacies island-wide across Sri Lanka. If you’d prefer to purchase directly from us, you can call our hotline or contact us via WhatsApp to place your order.",
  },
];

const blogData = [
  {
    date: "Manufacturing",
    title: "A local manufacturing and formulation base in Sri Lanka",
    excerpt:
      "Medivex combines pharmaceutical manufacturing and formulation support to create a stronger local foundation for dermatology-focused products.",
    image: "./hero-main.png",
  },
  {
    date: "Distribution",
    title: "Exclusive distribution across pharmacies, clinics, and aesthetic centres",
    excerpt:
      "The distribution arm is built to help premium brands reach 100+ pharmacies and specialist channels island-wide.",
    image: "./hero-card.png",
  },
  {
    date: "Brands",
    title: "A partner portfolio spanning international and local brands",
    excerpt:
      "From Neostrata and Cantabria Labs to Eastatiq, Lifederma, Nexien, and Skin Myth's, the Medivex portfolio is built for growth.",
    image: "./ref-shape-1.png",
  },
];

const doctorTrack = document.querySelector("#team-track");
const testimonialTrack = document.querySelector("#testimonial-track");
const faqList = document.querySelector("#faq-list");
const blogGrid = document.querySelector("#blog-grid");
const productGrid = document.querySelector(".product-grid");
const menuToggle = document.querySelector(".menu-toggle");
const navArea = document.querySelector(".nav-area");
const benefitStackWrap = document.querySelector("[data-benefit-stack-wrap]");
const benefitBackCard = document.querySelector(".stack-card-back");
const benefitMidCard = document.querySelector(".stack-card-mid");
const benefitFrontCard = document.querySelector(".stack-card-front");

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function renderDoctors() {
  if (!doctorTrack) return;

  doctorTrack.innerHTML = doctorData
    .map(
      (doctor) => `
        <article class="doctor-card">
          <div class="doctor-photo">
            <img src="${doctor.image}" alt="${doctor.name} logo" loading="lazy" />
          </div>
          <div class="doctor-content">
            <div>
              <span>${doctor.specialty}</span>
              <h3>${doctor.name}</h3>
              <p>${doctor.credentials}</p>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderTestimonials() {
  if (!testimonialTrack) return;

  testimonialTrack.innerHTML = testimonialData
    .map(
      (item) => `
        <article class="testimonial-card">
          <div class="testimonial-rating" aria-hidden="true">
            <span>${item.tag}</span>
          </div>
          <p class="testimonial-text">${item.quote}</p>
          <div class="testimonial-meta">
            <span class="avatar" aria-hidden="true">${initials(item.name)}</span>
            <div>
              <span class="testimonial-name">${item.name}</span>
              <span class="testimonial-location">${item.location}</span>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderFaq() {
  if (!faqList) return;

  faqList.innerHTML = faqData
    .map(
      (item, index) => `
        <article class="faq-item ${index === 0 ? "is-open" : ""}">
          <button class="faq-question" type="button" aria-expanded="${index === 0 ? "true" : "false"}">
            <span>${item.question}</span>
            <span class="faq-icon" aria-hidden="true"></span>
          </button>
          <div class="faq-answer">
            <div>
              <p>${item.answer}</p>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderBlog() {
  if (!blogGrid) return;

  blogGrid.innerHTML = blogData
    .map(
      (post) => `
        <article class="blog-card" data-reveal="up">
          <div class="blog-image">
            <img src="${post.image}" alt="${post.title}" loading="lazy" />
          </div>
          <div class="blog-content">
            <span class="blog-date">${post.date}</span>
            <h3>${post.title}</h3>
            <p>${post.excerpt}</p>
          </div>
        </article>
      `,
    )
    .join("");
}

function setupFaq() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const button = item.querySelector(".faq-question");
    if (!button) return;

    button.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      document.querySelectorAll(".faq-item").forEach((faqItem) => {
        faqItem.classList.remove("is-open");
        const faqButton = faqItem.querySelector(".faq-question");
        if (faqButton) faqButton.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });
}

function setupRevealAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -10% 0px",
    },
  );

  document.querySelectorAll("[data-reveal]").forEach((element) => {
    observer.observe(element);
  });
}

function setupSliderButtons() {
  document.querySelectorAll("[data-slider-prev], [data-slider-next]").forEach((button) => {
    button.addEventListener("click", () => {
      const trackId = button.dataset.sliderPrev || button.dataset.sliderNext;
      const track = document.getElementById(trackId);
      if (!track) return;

      const firstCard = track.firstElementChild;
      const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 320;
      const direction = button.getAttribute("data-slider-next") !== null ? 1 : -1;
      track.scrollBy({
        left: direction * (cardWidth + 20),
        behavior: "smooth",
      });
    });
  });
}

function setupParallax() {
  const parallaxNodes = [...document.querySelectorAll("[data-parallax]")];
  if (!parallaxNodes.length) return;

  let ticking = false;

  const update = () => {
    const scrollY = window.scrollY;
    parallaxNodes.forEach((node) => {
      const speed = Number(node.dataset.speed || 0.12);
      node.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
    });
    ticking = false;
  };

  const onScroll = () => {
    if (ticking) return;
    window.requestAnimationFrame(update);
    ticking = true;
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  update();
}

function setupBenefitStack() {
  if (!benefitStackWrap || !benefitBackCard || !benefitMidCard || !benefitFrontCard) return;

  const mobileQuery = window.matchMedia("(max-width: 860px)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let ticking = false;

  const reset = () => {
    benefitBackCard.style.transform = "";
    benefitMidCard.style.transform = "";
    benefitFrontCard.style.transform = "";
    benefitBackCard.style.opacity = "";
    benefitMidCard.style.opacity = "";
    benefitFrontCard.style.opacity = "";
  };

  const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);
  const lerp = (start, end, amount) => start + (end - start) * amount;

  const update = () => {
    if (mobileQuery.matches || reducedMotion.matches) {
      reset();
      ticking = false;
      return;
    }

    const rect = benefitStackWrap.getBoundingClientRect();
    const scrollable = Math.max(rect.height - window.innerHeight, 1);
    const progress = clamp(-rect.top / scrollable);
    const phaseOne = clamp(progress / 0.5);
    const phaseTwo = clamp((progress - 0.5) / 0.5);

    const firstTranslate = 0;
    const secondTranslate = lerp(108, 0, phaseOne);
    const thirdTranslate = lerp(108, 0, phaseTwo);

    const firstScale = 1;
    const secondScale = 1;
    const thirdScale = 1;

    benefitBackCard.style.transform = `translate3d(0, ${firstTranslate}%, 0) scale(${firstScale})`;
    benefitMidCard.style.transform = `translate3d(0, ${secondTranslate}%, 0) scale(${secondScale})`;
    benefitFrontCard.style.transform = `translate3d(0, ${thirdTranslate}%, 0) scale(${thirdScale})`;

    const firstOpacity = lerp(1, 0, phaseOne);
    const secondOpacity = lerp(1, 0, phaseTwo);
    const thirdOpacity = 1;

    benefitBackCard.style.opacity = String(firstOpacity);
    benefitMidCard.style.opacity = String(secondOpacity);
    benefitFrontCard.style.opacity = String(thirdOpacity);

    ticking = false;
  };

  const requestUpdate = () => {
    if (ticking) return;
    window.requestAnimationFrame(update);
    ticking = true;
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  requestUpdate();
}

function setupHeaderState() {
  const update = () => {
    document.body.classList.toggle("is-scrolled", window.scrollY > 16);
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}

function setupBrandStripMarquees() {
  const marquees = [...document.querySelectorAll(".brand-strip-marquee")];
  if (!marquees.length) return;

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotionQuery.matches) return;

  const MARQUEE_PIXELS_PER_SECOND = 60;
  let resizeFrame = 0;

  const waitForImageReady = (image) => {
    const decodeImage = () =>
      typeof image.decode === "function" ? image.decode().catch(() => undefined) : Promise.resolve();

    if (image.complete) {
      return decodeImage();
    }

    return new Promise((resolve) => {
      const handleReady = () => {
        decodeImage().finally(resolve);
      };

      image.addEventListener("load", handleReady, { once: true });
      image.addEventListener("error", resolve, { once: true });
    });
  };

  const syncMarquee = async (marquee) => {
    const track = marquee.querySelector(".brand-strip-track");
    const firstGroup = track?.querySelector(".brand-strip-group");
    if (!track || !firstGroup) return;

    const images = [...firstGroup.querySelectorAll("img")];
    await Promise.all(images.map(waitForImageReady));

    const groupWidth = firstGroup.getBoundingClientRect().width;
    if (!groupWidth) return;

    const duration = Math.max(groupWidth / MARQUEE_PIXELS_PER_SECOND, 12);
    track.style.setProperty("--brand-strip-duration", `${duration}s`);
    track.classList.add("is-ready");
  };

  const syncAllMarquees = () => {
    marquees.forEach((marquee) => {
      void syncMarquee(marquee);
    });
  };

  const queueSync = () => {
    if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
    resizeFrame = window.requestAnimationFrame(() => {
      resizeFrame = 0;
      syncAllMarquees();
    });
  };

  window.addEventListener("load", syncAllMarquees, { once: true });
  window.addEventListener("pageshow", syncAllMarquees);
  window.addEventListener("resize", queueSync, { passive: true });
  syncAllMarquees();
}

function setupMobileMenu() {
  if (!menuToggle || !navArea) return;

  const setMenuState = (isOpen) => {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    navArea.classList.toggle("is-open", isOpen);
  };

  const closeMenu = () => {
    setMenuState(false);
  };

  setMenuState(false);

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!isOpen);
  });

  navArea.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (!navArea.classList.contains("is-open")) return;
    if (navArea.contains(event.target) || menuToggle.contains(event.target)) return;
    closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) closeMenu();
  });
}

function setupProductCards() {
  if (!productGrid) return;

  const cards = [...productGrid.querySelectorAll("[data-product-card]")];
  if (!cards.length) return;

  const compactProductQuery = window.matchMedia(
    "(max-width: 1024px), (hover: none), (pointer: coarse)",
  );
  const defaultCard = cards[0];
  let currentActiveCard = defaultCard;

  const measureProductCardHeight = (card) => {
    if (!card) return 0;

    const preview = card.querySelector(".product-preview");
    const detailPanel = card.querySelector(".product-detail-panel");
    const detailContent = detailPanel?.querySelector(".product-detail-content");

    const previewHeight = preview?.scrollHeight ?? 0;

    let detailHeight = 0;
    if (detailPanel) {
      const detailStyles = window.getComputedStyle(detailPanel);
      const paddingTop = Number.parseFloat(detailStyles.paddingTop) || 0;
      const paddingBottom = Number.parseFloat(detailStyles.paddingBottom) || 0;
      const contentHeight = detailContent?.scrollHeight ?? 0;
      detailHeight = contentHeight + paddingTop + paddingBottom;
    }

    return Math.ceil(Math.max(previewHeight, detailHeight));
  };

  const syncProductCardHeight = () => {
    if (compactProductQuery.matches) {
      productGrid.style.removeProperty("--product-card-height");
      return;
    }

    const activeHeight = measureProductCardHeight(currentActiveCard);
    if (activeHeight > 0) {
      productGrid.style.setProperty("--product-card-height", `${activeHeight}px`);
    }
  };

  const activateCard = (activeCard = defaultCard) => {
    if (compactProductQuery.matches) {
      currentActiveCard = defaultCard;
      productGrid.classList.remove("is-second-active");
      productGrid.style.removeProperty("--product-card-height");
      cards.forEach((card, index) => {
        card.classList.toggle("is-active", index === 0);
      });
      return;
    }

    if (activeCard === currentActiveCard) return;

    currentActiveCard = activeCard;
    productGrid.classList.toggle("is-second-active", activeCard === cards[1]);
    cards.forEach((card) => {
      card.classList.toggle("is-active", card === activeCard);
    });

    syncProductCardHeight();
    requestAnimationFrame(syncProductCardHeight);
  };

  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      activateCard(card);
    });

    card.addEventListener("focusin", () => {
      activateCard(card);
    });
  });

  const handleViewportChange = () => {
    activateCard(currentActiveCard);
    syncProductCardHeight();
  };

  if (typeof compactProductQuery.addEventListener === "function") {
    compactProductQuery.addEventListener("change", handleViewportChange);
  } else {
    compactProductQuery.addListener(handleViewportChange);
  }

  window.addEventListener("resize", syncProductCardHeight);

  cards.forEach((card) => {
    const productImage = card.querySelector(".product-photo");
    if (!productImage || productImage.complete) return;

    productImage.addEventListener("load", syncProductCardHeight);
  });

  syncProductCardHeight();
}

function init() {
  renderDoctors();
  renderTestimonials();
  renderFaq();
  renderBlog();
  setupFaq();
  setupRevealAnimations();
  setupSliderButtons();
  setupParallax();
  setupBenefitStack();
  setupHeaderState();
  setupBrandStripMarquees();
  setupMobileMenu();
  setupProductCards();

  window.requestAnimationFrame(() => {
    document.body.classList.add("is-loaded");
  });
}

init();
