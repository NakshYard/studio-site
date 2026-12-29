/* ==========================================================================
   NakshYard Studio — Minimal Progressive Enhancement
   No analytics, no tracking, no persistent client storage.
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

    mobileNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        navToggle.setAttribute("aria-expanded", "false");
        mobileNav.classList.remove("is-open");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileNav.classList.contains("is-open")) {
        navToggle.setAttribute("aria-expanded", "false");
        mobileNav.classList.remove("is-open");
        navToggle.focus();
      }
    });
  }

  // 2. Clipboard helper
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

  function bindCopyButton(button, getText, successLabel, feedbackMessage) {
    var defaultLabel = button.textContent;
    var timerId = null;

    button.addEventListener("click", function () {
      var text = getText();
      if (!text) return;

      var feedbackId = button.getAttribute("data-feedback-target");
      var feedbackEl = feedbackId ? document.getElementById(feedbackId) : null;

      var onSuccess = function () {
        button.textContent = successLabel;
        if (feedbackEl) {
          feedbackEl.textContent = feedbackMessage(text);
        }
        if (timerId) {
          clearTimeout(timerId);
        }
        timerId = setTimeout(function () {
          button.textContent = defaultLabel;
          if (feedbackEl) {
            feedbackEl.textContent = "";
          }
        }, 2600);
      };

      var onFailure = function () {
        if (feedbackEl) {
          feedbackEl.textContent = "Please select and copy manually.";
        }
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(onSuccess, function () {
          if (fallbackCopy(text)) {
            onSuccess();
          } else {
            onFailure();
          }
        });
      } else if (fallbackCopy(text)) {
        onSuccess();
      } else {
        onFailure();
      }
    });
  }

  // Copy email buttons
  document.querySelectorAll("[data-copy-email]").forEach(function (button) {
    bindCopyButton(
      button,
      function () { return button.getAttribute("data-copy-email") || "nakshyard.studio@gmail.com"; },
      "Copied",
      function (text) { return "Email copied: " + text; }
    );
  });

  // Copy template buttons
  document.querySelectorAll("[data-copy-target]").forEach(function (button) {
    bindCopyButton(
      button,
      function () {
        var targetId = button.getAttribute("data-copy-target");
        var targetEl = targetId ? document.getElementById(targetId) : null;
        return targetEl ? targetEl.textContent.trim() : "";
      },
      "Template Copied",
      function () { return "Template copied — paste into your email."; }
    );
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
