document.addEventListener("DOMContentLoaded", function () {
  const nav = document.getElementById("site-nav");
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIconOpen = document.getElementById("menu-icon-open");
  const menuIconClose = document.getElementById("menu-icon-close");

  if (nav) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 10) {
        nav.classList.add("nav-scrolled");
      } else {
        nav.classList.remove("nav-scrolled");
      }
    });
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () {
      const isOpen = mobileMenu.classList.contains("open-menu");
      if (isOpen) {
        mobileMenu.classList.remove("open-menu");
        mobileMenu.classList.add("hidden-menu");
        menuIconOpen.classList.remove("hidden");
        menuIconClose.classList.add("hidden");
        menuBtn.setAttribute("aria-expanded", "false");
      } else {
        mobileMenu.classList.remove("hidden-menu");
        mobileMenu.classList.add("open-menu");
        menuIconOpen.classList.add("hidden");
        menuIconClose.classList.remove("hidden");
        menuBtn.setAttribute("aria-expanded", "true");
      }
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("open-menu");
        mobileMenu.classList.add("hidden-menu");
        menuIconOpen.classList.remove("hidden");
        menuIconClose.classList.add("hidden");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }
});
