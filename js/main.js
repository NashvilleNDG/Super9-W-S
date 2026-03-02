(function () {
  "use strict";

  document.querySelectorAll(".logo-img").forEach(function (img) {
    if (img.complete && img.naturalHeight > 0) {
      img.closest(".logo").classList.add("logo-has-image");
    } else {
      img.addEventListener("load", function () {
        img.closest(".logo").classList.add("logo-has-image");
      });
      img.addEventListener("error", function () {
        img.style.display = "none";
      });
    }
  });

  var header = document.querySelector(".header");
  if (header) {
    function onScrollHeader() {
      header.classList.toggle("header--scrolled", window.scrollY > 20);
    }
    window.addEventListener("scroll", onScrollHeader, { passive: true });
    onScrollHeader();
  }

  var scrollTopBtn = document.querySelector(".scroll-top");
  if (scrollTopBtn) {
    function onScrollTop() {
      scrollTopBtn.classList.toggle("scroll-top--hidden", window.scrollY < 400);
    }
    window.addEventListener("scroll", onScrollTop, { passive: true });
    onScrollTop();
    scrollTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.querySelectorAll(".section-reveal").forEach(function (el) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-revealed");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
  });

  document.querySelectorAll(".faq-question").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var expanded = this.getAttribute("aria-expanded") === "true";
      var answer = document.getElementById(this.getAttribute("aria-controls"));
      if (!answer) return;
      if (expanded) {
        answer.classList.remove("faq-answer--open");
        this.setAttribute("aria-expanded", "false");
        setTimeout(function () {
          answer.hidden = true;
        }, 300);
      } else {
        answer.hidden = false;
        answer.classList.add("faq-answer--open");
        this.setAttribute("aria-expanded", "true");
      }
    });
  });

  document.querySelectorAll(".faq-answer[hidden]").forEach(function (answer) {
    answer.style.display = "block";
  });

  (function subscribePopup() {
    var overlay = document.getElementById("subscribe-popup");
    if (!overlay) return;

    var openPopup = function () {
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
    };

    var closePopup = function () {
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
    };

    var seen = localStorage.getItem("super9-subscribe-seen");
    if (!seen) {
      setTimeout(openPopup, 1500);
      localStorage.setItem("super9-subscribe-seen", "1");
    }

    var closeX = overlay.querySelector(".subscribe-close-x");
    var closeBtn = overlay.querySelector(".btn-subscribe-close");
    if (closeX) closeX.addEventListener("click", closePopup);
    if (closeBtn) closeBtn.addEventListener("click", closePopup);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closePopup();
    });
  })();
})();
