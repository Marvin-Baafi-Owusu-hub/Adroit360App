document.addEventListener("DOMContentLoaded", () => {

  /* 
     MOBILE HAMBURGER MENU TOGGLE
   */
  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.querySelector(".main-nav");
  const navMenu = document.querySelector(".nav-menu");
  const primaryMenu = document.getElementById("primary-menu");
  const body = document.body;

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";

      // Toggle attributes
      navToggle.setAttribute("aria-expanded", !isExpanded);
      mainNav.classList.toggle("active");
      mainNav.setAttribute("data-expanded", !isExpanded);

      // Stop page from scrolling when menu is open
      body.classList.toggle("no-scroll");
    });

    // Close menu when clicking a navigation link (mobile only)
    primaryMenu?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 1024 && mainNav.classList.contains("active")) {
          navToggle.click();
        }
      });
    });
  }

  /* 
     DROPDOWN MENU (Mobile + Desktop)
   */
  const dropdownButtons = document.querySelectorAll(
    ".nav-item.has-dropdown > button"
  );

  dropdownButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const currentItem = event.target.closest(".nav-item");
      const currentDropdown = currentItem.querySelector(".dropdown");
      const isCurrentOpen = currentItem.classList.contains("active");

      // Close all other dropdowns
      document.querySelectorAll(".nav-item.has-dropdown.active").forEach((item) => {
        if (item !== currentItem) {
          item.classList.remove("active");
          const drop = item.querySelector(".dropdown");
          if (drop && window.innerWidth <= 1024) drop.style.display = "none";
        }
      });

      // Toggle current dropdown
      currentItem.classList.toggle("active", !isCurrentOpen);

      if (window.innerWidth <= 1024 && currentDropdown) {
        currentDropdown.style.display = isCurrentOpen ? "none" : "block";
      }
    });
  });

  // Close dropdown if user clicks outside
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".main-nav")) {
      document.querySelectorAll(".nav-item.has-dropdown.active").forEach((item) => {
        item.classList.remove("active");
        const drop = item.querySelector(".dropdown");
        if (drop && window.innerWidth <= 1024) drop.style.display = "none";
      });
    }
  });

  /* 
     SMOOTH SCROLLING FOR LINKS USING data-scroll-target
   */
  document.querySelectorAll("[data-scroll-target]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      const selector = link.getAttribute("data-scroll-target");
      const target = document.querySelector(selector);
      const headerHeight = document.querySelector(".site-header")?.offsetHeight || 0;

      if (target) {
        const position =
          target.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: position,
          behavior: "smooth",
        });
      }
    });
  });

  /* 
     FAQ ACCORDION
   */
  const accordionTriggers = document.querySelectorAll(".accordion-trigger");

  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const panel = trigger.nextElementSibling;
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";

      // Close others
      accordionTriggers.forEach((other) => {
        if (other !== trigger) {
          other.setAttribute("aria-expanded", "false");
          const otherPanel = other.nextElementSibling;
          otherPanel.classList.remove("open");
          otherPanel.style.maxHeight = 0;
        }
      });

      // Toggle current
      trigger.setAttribute("aria-expanded", !isExpanded);
      panel.classList.toggle("open", !isExpanded);
      panel.style.maxHeight = !isExpanded ? panel.scrollHeight + "px" : 0;
    });
  });

  /* 
     SCROLL REVEAL ANIMATION
   */
  const revealElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((el) => observer.observe(el));

  /* 
     RESPONSIVE FIXES WHEN RESIZING WINDOW
   */
  function handleResize() {
    if (window.innerWidth > 1024) {
      // Reset mobile states
      mainNav.classList.remove("active");
      mainNav.setAttribute("data-expanded", "false");
      navToggle.setAttribute("aria-expanded", "false");
      body.classList.remove("no-scroll");

      // Reset dropdowns
      document.querySelectorAll(".dropdown").forEach((dropdown) => {
        dropdown.style.display = "";
      });
    }
  }

  window.addEventListener("resize", handleResize);
  handleResize();
});
