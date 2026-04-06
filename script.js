const doctorData = [
  {
    specialty: "USA",
    name: "Neostrata",
    credentials: "Science-backed AHA skincare and dermatologist-recommended products.",
    image: "./hero-main.png",
  },
  {
    specialty: "Spain",
    name: "Cantabria Labs",
    credentials: "Pharmaceutical-grade cosmeceuticals and photoprotection solutions.",
    image: "./ref-shape-1.png",
  },
  {
    specialty: "Global Partner",
    name: "Nutralike Healthcare",
    credentials: "Nutraceuticals and ethical pharmaceutical supplements.",
    image: "./hero-card.png",
  },
  {
    specialty: "Global Partner",
    name: "LSI",
    credentials: "Exclusive distribution partner in the Medivex portfolio.",
    image: "./hero-main.png",
  },
  {
    specialty: "Global Partner",
    name: "StarCombo",
    credentials: "Combination therapy and pharmaceutical combo products.",
    image: "./hero-card.png",
  },
  {
    specialty: "Local Partner",
    name: "Eastatiq",
    credentials: "Exclusive distribution partner within the local Sri Lankan portfolio.",
    image: "./ref-shape-1.png",
  },
  {
    specialty: "Local Partner",
    name: "Lifederma",
    credentials: "Local dermatology-focused portfolio partner.",
    image: "./hero-main.png",
  },
  {
    specialty: "Local Partner",
    name: "Nexien",
    credentials: "Exclusive partner supporting the growing local range.",
    image: "./hero-card.png",
  },
  {
    specialty: "Local Partner",
    name: "Skin Myth's",
    credentials: "Local skincare portfolio partner in the Medivex network.",
    image: "./ref-shape-1.png",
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
    question: "What does Medivex Biotech do?",
    answer:
      "Medivex Biotech is a Sri Lankan pharmaceutical manufacturer, formulator, and exclusive distributor focused on dermatology.",
  },
  {
    question: "What are the two business arms of the company?",
    answer:
      "The business is built around two core arms: manufacturing and distribution. Together they support both product development and market reach.",
  },
  {
    question: "Where does Medivex operate?",
    answer:
      "Medivex is Colombo-based and supports island-wide reach, including a network that extends across more than 100 pharmacies in Sri Lanka.",
  },
  {
    question: "Which brands does Medivex represent?",
    answer:
      "The portfolio includes international and local partners such as Neostrata, Cantabria Labs, Nutralike, LSI, StarCombo, Eastatiq, Lifederma, Nexien, and Skin Myth's.",
  },
  {
    question: "Who can work with Medivex?",
    answer:
      "The homepage is designed for pharmacies, clinics, aesthetic centres, and brand owners looking for a capable Sri Lankan partner.",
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
            <img src="${doctor.image}" alt="${doctor.name}, ${doctor.specialty}" loading="lazy" />
          </div>
          <div class="doctor-content">
            <div>
              <span>${doctor.specialty}</span>
              <h3>${doctor.name}</h3>
              <p>${doctor.credentials}</p>
            </div>
            <span class="doctor-logo" aria-hidden="true"></span>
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

    const firstTranslate = lerp(0, -10, phaseOne) + lerp(0, -10, phaseTwo);
    const secondTranslate = lerp(108, 0, phaseOne) + lerp(0, -10, phaseTwo);
    const thirdTranslate = lerp(108, 0, phaseTwo);

    const firstScale = lerp(1, 0.965, phaseOne) * lerp(1, 0.965, phaseTwo);
    const secondScale = lerp(1, 1, phaseOne) * lerp(1, 0.968, phaseTwo);
    const thirdScale = lerp(1, 1, phaseTwo);

    benefitBackCard.style.transform = `translate3d(0, ${firstTranslate}%, 0) scale(${firstScale})`;
    benefitMidCard.style.transform = `translate3d(0, ${secondTranslate}%, 0) scale(${secondScale})`;
    benefitFrontCard.style.transform = `translate3d(0, ${thirdTranslate}%, 0) scale(${thirdScale})`;

    benefitBackCard.style.opacity = String(lerp(1, 0.88, phaseOne + phaseTwo * 0.4));
    benefitMidCard.style.opacity = String(lerp(1, 0.9, phaseTwo));
    benefitFrontCard.style.opacity = "1";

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

function setupMobileMenu() {
  if (!menuToggle || !navArea) return;

  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navArea.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navArea.classList.toggle("is-open", !isOpen);
  });

  navArea.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) closeMenu();
  });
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
  setupMobileMenu();

  window.requestAnimationFrame(() => {
    document.body.classList.add("is-loaded");
  });
}

init();
