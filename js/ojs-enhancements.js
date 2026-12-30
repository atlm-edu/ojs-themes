/* ==========================================================================
 * OJS 3.x Lightweight Academic UX Enhancements — ATLM-EDU.ID
 * Vanilla JS (Zero Dependencies). Siap dipasang di OJS 3.3 / 3.4 Custom Footer.
 * ========================================================================== */
(function () {
  "use strict";

  // 1. Toggle Abstract / Citation Box
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-ojs-toggle]");
    if (!btn) return;
    e.preventDefault();
    var targetId = btn.getAttribute("data-ojs-toggle");
    var box = document.getElementById(targetId);
    if (!box) return;
    var isOpen = box.classList.contains("is-open");
    box.classList.toggle("is-open", !isOpen);
    btn.setAttribute("aria-expanded", String(!isOpen));
  });

  // 2. Copy DOI / Citation with subtle feedback
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-ojs-copy]");
    if (!btn) return;
    e.preventDefault();
    var text = btn.getAttribute("data-ojs-copy");
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        var orig = btn.textContent;
        btn.textContent = "Tersalin";
        setTimeout(function () { btn.textContent = orig; }, 1400);
      });
    }
  });

  // 3. Live Article Filter (Search input with [data-ojs-filter])
  var filterInput = document.querySelector("[data-ojs-filter]");
  if (filterInput) {
    filterInput.addEventListener("input", function () {
      var q = filterInput.value.trim().toLowerCase();
      var items = document.querySelectorAll("[data-ojs-article]");
      items.forEach(function (el) {
        var txt = el.textContent.toLowerCase();
        el.style.display = !q || txt.indexOf(q) !== -1 ? "" : "none";
      });
    });
  }

  // 4. Tab Switcher ([data-ojs-tab])
  document.addEventListener("click", function (e) {
    var tab = e.target.closest("[data-ojs-tab]");
    if (!tab) return;
    var group = tab.closest("[data-ojs-tabs]");
    if (!group) return;
    group.querySelectorAll("[data-ojs-tab]").forEach(function (t) {
      t.classList.remove("active");
    });
    tab.classList.add("active");
  });
})();
