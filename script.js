document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header");

  const countryWrapper = document.querySelector(".dropdown-wrapper");
  const countryButton = document.querySelector(".dropdown-toggle-btn");

  if (countryWrapper && countryButton) {
    countryButton.addEventListener("click", () => {
      countryWrapper.classList.toggle("active");
      countryButton.classList.toggle("open");
    });

    document.addEventListener("click", (event) => {
      if (!countryWrapper.contains(event.target)) {
        countryWrapper.classList.remove("active");
        countryButton.classList.remove("open");
      }
    });
  }

  const searchForm = document.querySelector(".search-form");
  const searchClose = document.querySelector(".search-close");

  if (searchForm) {
    document.querySelectorAll(".search-icon").forEach((icon) => {
      icon.addEventListener("click", () => {
        searchForm.classList.add("open");
        searchForm.querySelector("input")?.focus();
      });
    });

    searchClose?.addEventListener("click", () => {
      searchForm.classList.remove("open");
    });
  }

  const navCollapse = document.getElementById("navbarSupportedContent");
  const mainMenu = document.getElementById("mainMenu");
  const submenu = document.getElementById("submenuMobile");
  const openSubmenu = document.getElementById("openSubmenu");
  const closeSubmenu = document.getElementById("closeSubmenu");

  const showSubmenu = (visible) => {
    if (!mainMenu || !submenu) return;
    submenu.classList.toggle("active", visible);
    mainMenu.classList.toggle("d-none", visible);
  };

  openSubmenu?.addEventListener("click", (event) => {
    event.preventDefault();
    showSubmenu(true);
  });

  closeSubmenu?.addEventListener("click", (event) => {
    event.preventDefault();
    showSubmenu(false);
  });

  navCollapse?.addEventListener("hidden.bs.collapse", () => showSubmenu(false));

  window
    .matchMedia("(min-width: 992px)")
    .addEventListener("change", (event) => {
      if (!event.matches) return;
      showSubmenu(false);
      if (navCollapse && typeof bootstrap !== "undefined") {
        bootstrap.Collapse.getOrCreateInstance(navCollapse, {
          toggle: false,
        }).hide();
      }
    });

  window.addEventListener("scroll", () => {
    header?.classList.toggle("sticky", window.scrollY > 50);
  });

  const heroCarousel = document.getElementById(
    "carouselExampleControlsNoTouching",
  );

  if (heroCarousel && typeof bootstrap !== "undefined") {
    bootstrap.Carousel.getOrCreateInstance(heroCarousel, {
      interval: 5000,
      touch: false,
      wrap: true,
    });
  }

  const footer = document.querySelector("footer");
  const animatedItems = document.querySelectorAll(
    ".footer-text, .column1, .column2, .column3, .footer-end",
  );

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add(
          entry.target === footer ? "visible" : "animate-up",
        );
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1 },
  );

  if (footer) revealObserver.observe(footer);
  animatedItems.forEach((item) => revealObserver.observe(item));
});
