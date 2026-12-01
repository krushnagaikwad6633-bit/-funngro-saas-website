
/* =====================================
   FLOWDESK - SAAS WEBSITE
   JavaScript Functionality
===================================== */

document.addEventListener("DOMContentLoaded", function () {

  // MOBILE NAVIGATION

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

      const isOpen = navLinks.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

      menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // CLOSE MENU AFTER CLICKING A LINK

    navLinks.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        menuToggle.textContent = "☰";

      });

    });

  }


  // SMOOTH SCROLLING

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

      const targetId = this.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    });

  });


  // NAVBAR SCROLL EFFECT

  const header = document.querySelector(".header");

  window.addEventListener("scroll", function () {

    if (header) {

      header.style.boxShadow =
        window.scrollY > 30
          ? "0 8px 30px rgba(0,0,0,0.25)"
          : "none";

    }

  });


  // FOOTER CURRENT YEAR

  const copyright = document.querySelector(".copyright");

  if (copyright) {
    copyright.textContent =
      "© " + new Date().getFullYear() +
      " FlowDesk. Concept demonstration website.";
  }


  console.log("FlowDesk website initialized successfully.");

});
