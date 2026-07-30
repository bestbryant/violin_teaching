/* ==========================================================================
   Virtuistic Violin Teachers — site behaviour
   Runs on every page. Each block below is independent, so if one section
   isn't on the current page it simply does nothing.
   To change text, prices, or the booking link, edit config.js — not this file.
   ========================================================================== */

(function () {
  "use strict";

  var SITE = window.SITE || {};

  /* ------------------------------------------------------------------
     0. Mark that JavaScript is running.
     The stylesheet keeps scroll animations switched off until this
     happens, so a visitor with JS disabled still sees the whole page.
     ------------------------------------------------------------------ */
  document.documentElement.classList.remove("no-js");

  /* ------------------------------------------------------------------
     1. Config into the page
     Any element with data-site="email" gets SITE.email as its text.
     Any link with data-site-link="email" becomes a mailto: link.
     ------------------------------------------------------------------ */

  document.querySelectorAll("[data-site]").forEach(function (el) {
    var value = SITE[el.getAttribute("data-site")];
    if (value) el.textContent = value;
  });

  document.querySelectorAll('[data-site-link="email"]').forEach(function (el) {
    if (!SITE.email) return;
    el.setAttribute("href", "mailto:" + SITE.email);
    // If the link has no text of its own, use the address itself
    if (!el.textContent.trim()) el.textContent = SITE.email;
  });

  // Current year in the footer, so the copyright never goes stale
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ------------------------------------------------------------------
     2. Sticky header shadow
     Adds a hairline + shadow once the page has scrolled, so the header
     separates from the content passing underneath it.
     ------------------------------------------------------------------ */

  var header = document.querySelector(".site-header");

  if (header) {
    var updateHeader = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  /* ------------------------------------------------------------------
     3. Mobile navigation
     The button's aria-expanded is the single source of truth, so screen
     readers always announce the same state the eye sees.
     ------------------------------------------------------------------ */

  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");

  if (navToggle && nav) {
    var setNav = function (open) {
      navToggle.setAttribute("aria-expanded", String(open));
      nav.setAttribute("data-open", String(open));
    };

    navToggle.addEventListener("click", function () {
      setNav(navToggle.getAttribute("aria-expanded") !== "true");
    });

    // Tapping a link should close the menu behind you
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNav(false);
      });
    });

    // Escape closes it, and returns focus to the button that opened it
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setNav(false);
        navToggle.focus();
      }
    });

    // Rotating a phone to landscape can cross the desktop breakpoint while
    // the menu is open — reset it so the desktop nav isn't left in a
    // half-open state.
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) setNav(false);
    });
  }

  /* ------------------------------------------------------------------
     4. Rate cards (Schedule page)
     Built from SITE.rates so prices live in exactly one place.
     ------------------------------------------------------------------ */

  var rateGrid = document.querySelector("[data-rates]");

  if (rateGrid && Array.isArray(SITE.rates)) {
    SITE.rates.forEach(function (rate, index) {
      var card = document.createElement("article");
      card.className = "rate reveal" + (rate.featured ? " rate--featured" : "");
      card.setAttribute("data-delay", String(index));

      var parts = [];

      if (rate.note) {
        parts.push('<span class="rate__badge">' + escapeHtml(rate.note) + "</span>");
      }

      parts.push('<h3 class="rate__name">' + escapeHtml(rate.name) + "</h3>");
      parts.push(
        '<p class="rate__price">' +
          '<span class="rate__amount">' + escapeHtml(rate.price) + "</span>" +
          '<span class="rate__unit">' + escapeHtml(rate.unit) + "</span>" +
        "</p>"
      );

      if (Array.isArray(rate.features)) {
        parts.push(
          '<ul class="rate__features">' +
            rate.features
              .map(function (f) {
                return "<li>" + escapeHtml(f) + "</li>";
              })
              .join("") +
          "</ul>"
        );
      }

      parts.push(
        '<a class="btn ' +
          (rate.featured ? "btn--accent" : "btn--ghost") +
          '" href="#book">Book this lesson</a>'
      );

      card.innerHTML = parts.join("");
      rateGrid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------
     5. Booking calendar (Schedule page)
     If SITE.bookingUrl is filled in, the Google Calendar appointment
     schedule is embedded. If it's still empty, the page shows the
     "email us to book" card that is already in the HTML — so the page
     never renders an empty grey box.
     ------------------------------------------------------------------ */

  var bookingMount = document.querySelector("[data-booking]");

  if (bookingMount && SITE.bookingUrl) {
    var fallback = bookingMount.querySelector(".booking__fallback");
    if (fallback) fallback.remove();

    var frame = document.createElement("iframe");
    frame.className = "booking__frame";
    // gv=true renders Google's compact booking view rather than full calendar
    frame.src =
      SITE.bookingUrl + (SITE.bookingUrl.indexOf("?") === -1 ? "?gv=true" : "&gv=true");
    frame.title = "Book a violin lesson";
    frame.loading = "lazy";
    frame.setAttribute("frameborder", "0");

    bookingMount.appendChild(frame);

    var note = document.createElement("p");
    note.className = "booking__note";
    note.innerHTML =
      "Trouble with the calendar? Email us at " +
      '<a href="mailto:' + escapeHtml(SITE.email || "") + '">' +
      escapeHtml(SITE.email || "") + "</a> and we'll book you in by hand.";
    bookingMount.parentNode.insertBefore(note, bookingMount.nextSibling);
  }

  /* ------------------------------------------------------------------
     6. FAQ accordion
     One question open at a time. aria-expanded on the button and the
     .is-open class on the item stay in sync; CSS animates the height.
     ------------------------------------------------------------------ */

  var faqButtons = document.querySelectorAll(".faq__question");

  faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var item = button.closest(".faq__item");
      var isOpen = button.getAttribute("aria-expanded") === "true";

      // Close every question first, then open the clicked one if it was shut
      faqButtons.forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        other.closest(".faq__item").classList.remove("is-open");
      });

      if (!isOpen) {
        button.setAttribute("aria-expanded", "true");
        item.classList.add("is-open");
      }
    });
  });

  /* ------------------------------------------------------------------
     7. Reveal on scroll
     Elements with .reveal fade up as they enter the viewport. Anything
     already on screen at load is revealed immediately, and browsers
     without IntersectionObserver just get everything visible.
     ------------------------------------------------------------------ */

  var revealables = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealables.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // animate once, then stop watching
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealables.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     Helper: escape text before putting it into HTML.
     Config values are ours, but this keeps a stray < or & from
     breaking the layout.
     ------------------------------------------------------------------ */

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
