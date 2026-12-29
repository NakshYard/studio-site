/* ==========================================================================
   NakshYard Studio — Minimal Progressive Enhancement
   Zero cookies, zero storage, zero analytics, zero external requests.
   ========================================================================== */
(function () {
  "use strict";

  // 1. Mobile navigation toggle
  var navToggle = document.querySelector("[data-nav-toggle]");
  var mobileNav = document.querySelector("[data-mobile-nav]");

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.classList.toggle("is-open", !expanded);
    });

    // Close drawer when a link inside is clicked
    mobileNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        navToggle.setAttribute("aria-expanded", "false");
        mobileNav.classList.remove("is-open");
      }
    });

    // Close drawer on Escape
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileNav.classList.contains("is-open")) {
        navToggle.setAttribute("aria-expanded", "false");
        mobileNav.classList.remove("is-open");
        navToggle.focus();
      }
    });
  }

  // 2. Copy email button with inline confirmation
  var copyButtons = document.querySelectorAll("[data-copy-email]");

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  copyButtons.forEach(function (button) {
    var defaultLabel = button.textContent;
    var timerId = null;

    button.addEventListener("click", function () {
      var email = button.getAttribute("data-copy-email") || "nakshyard.studio@gmail.com";
      var feedbackId = button.getAttribute("data-feedback-target");
      var feedbackEl = feedbackId ? document.getElementById(feedbackId) : null;

      var onSuccess = function () {
        button.textContent = "Copied";
        if (feedbackEl) {
          feedbackEl.textContent = "Email copied: " + email;
        }
        if (timerId) {
          clearTimeout(timerId);
        }
        timerId = setTimeout(function () {
          button.textContent = defaultLabel;
          if (feedbackEl) {
            feedbackEl.textContent = "";
          }
        }, 2400);
      };

      var onFailure = function () {
        if (feedbackEl) {
          feedbackEl.textContent = "Select & copy: " + email;
        }
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(onSuccess, function () {
          if (fallbackCopy(email)) {
            onSuccess();
          } else {
            onFailure();
          }
        });
      } else if (fallbackCopy(email)) {
        onSuccess();
      } else {
        onFailure();
      }
    });
  });

  // 3. Subtle active-bay highlight & side coordinate rail sync
  var baySections = document.querySelectorAll("[data-bay]");
  var railLinks = document.querySelectorAll(".coord-rail a[data-bay-link]");

  if (baySections.length > 0 && "IntersectionObserver" in window) {
    var setActiveBay = function (id) {
      baySections.forEach(function (section) {
        if (section.classList.contains("bay")) {
          section.classList.toggle("is-active-bay", section.id === id);
        }
      });
      railLinks.forEach(function (link) {
        var match = link.getAttribute("data-bay-link") === id;
        link.classList.toggle("is-active", match);
        if (match) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    var observer = new IntersectionObserver(
      function (entries) {
        var visible = entries
          .filter(function (entry) { return entry.isIntersecting; })
          .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });

        if (visible.length > 0) {
          setActiveBay(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.15, 0.4, 0.65]
      }
    );

    baySections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();
