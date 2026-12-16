/* ==========================================================================
   Sellaris Legal Center — Shared Interactions
   - Language switcher (ID / EN) with ?lang= query & localStorage persistence
   - Sticky Table of Contents scrollspy
   - Interactive Account Deletion Request builder (Email / WhatsApp / Copy)
   ========================================================================== */

(function () {
  var STORAGE_KEY = "sellaris_legal_lang";

  function getInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = (params.get("lang") || "").toLowerCase();
      if (q === "en" || q === "id") return q;
    } catch (e) {}
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "id") return saved;
    } catch (e) {}
    return "id";
  }

  function applyLang(lang, updateUrl) {
    var html = document.documentElement;
    html.setAttribute("data-lang", lang);
    html.setAttribute("lang", lang);

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}

    // Update page title if bilingual attributes exist
    var titleEl = document.querySelector("title[data-title-id][data-title-en]");
    if (titleEl) {
      document.title =
        lang === "en"
          ? titleEl.getAttribute("data-title-en")
          : titleEl.getAttribute("data-title-id");
    }

    // Update active state on toggle buttons
    var buttons = document.querySelectorAll("[data-set-lang]");
    buttons.forEach(function (btn) {
      var isActive = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    // Update form placeholders if provided
    var fields = document.querySelectorAll("[data-ph-id][data-ph-en]");
    fields.forEach(function (field) {
      field.setAttribute(
        "placeholder",
        lang === "en"
          ? field.getAttribute("data-ph-en")
          : field.getAttribute("data-ph-id")
      );
    });

    // Update select options if bilingual attributes exist
    var options = document.querySelectorAll("option[data-opt-id][data-opt-en]");
    options.forEach(function (opt) {
      opt.textContent =
        lang === "en"
          ? opt.getAttribute("data-opt-en")
          : opt.getAttribute("data-opt-id");
    });

    if (updateUrl && window.history && window.history.replaceState) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set("lang", lang);
        window.history.replaceState(null, "", url.toString());
      } catch (e) {}
    }
  }

  function initLangToggle() {
    var current = getInitialLang();
    applyLang(current, false);

    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-set-lang]");
      if (!btn) return;
      var nextLang = btn.getAttribute("data-set-lang");
      if (nextLang === "id" || nextLang === "en") {
        applyLang(nextLang, true);
      }
    });
  }

  function initScrollSpy() {
    var sections = Array.prototype.slice.call(
      document.querySelectorAll(".policy-section[id]")
    );
    var links = Array.prototype.slice.call(
      document.querySelectorAll(".toc-link[href^='#'], .mobile-toc a[href^='#']")
    );
    if (!sections.length || !links.length) return;

    function setActive(id) {
      links.forEach(function (link) {
        var href = link.getAttribute("href");
        link.classList.toggle("is-active", href === "#" + id);
      });
    }

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var scrollPos = window.scrollY + 130;
        var currentId = sections[0].id;
        for (var i = 0; i < sections.length; i++) {
          if (sections[i].offsetTop <= scrollPos) {
            currentId = sections[i].id;
          }
        }
        setActive(currentId);
        ticking = false;
      });
    }

    setActive(sections[0].id);
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initDeleteRequestForm() {
    var form = document.getElementById("delete-request-form");
    if (!form) return;

    var appName = form.getAttribute("data-app-name") || "Sellaris";
    var packageId = form.getAttribute("data-package-id") || "";
    var supportEmail = form.getAttribute("data-support-email") || "cs@sellaris.id";
    var supportWa = form.getAttribute("data-support-wa") || "6282112235774";

    var emailInput = document.getElementById("req-email");
    var nameInput = document.getElementById("req-name");
    var scopeSelect = document.getElementById("req-scope");
    var reasonInput = document.getElementById("req-reason");
    var feedbackEl = document.getElementById("req-feedback");

    function getLang() {
      return document.documentElement.getAttribute("data-lang") === "en"
        ? "en"
        : "id";
    }

    function showFeedback(idText, enText, isError) {
      if (!feedbackEl) return;
      feedbackEl.textContent = getLang() === "en" ? enText : idText;
      feedbackEl.style.color = isError ? "#dc2626" : "";
    }

    function buildPayload() {
      var email = (emailInput && emailInput.value || "").trim();
      var name = (nameInput && nameInput.value || "").trim();
      var scope = (scopeSelect && scopeSelect.value) || "full";
      var reason = (reasonInput && reasonInput.value || "").trim();

      if (!email || email.indexOf("@") === -1) {
        showFeedback(
          "Mohon masukkan alamat email akun yang terdaftar terlebih dahulu.",
          "Please enter your registered account email address first.",
          true
        );
        if (emailInput) emailInput.focus();
        return null;
      }

      var lang = getLang();
      var scopeLabel =
        lang === "en"
          ? scope === "partial"
            ? "Partial Data Deletion (keep account active)"
            : "Permanent Full Account & Data Deletion"
          : scope === "partial"
            ? "Penghapusan Sebagian Data (akun tetap aktif)"
            : "Penghapusan Akun & Seluruh Data Permanen";

      var subject =
        lang === "en"
          ? "[Account Deletion Request] " + appName + " — " + email
          : "[Permohonan Hapus Akun] " + appName + " — " + email;

      var lines =
        lang === "en"
          ? [
              "Hello Sellaris Support Team,",
              "",
              "I would like to request account/data deletion for the following application:",
              "- Application: " + appName + (packageId ? " (" + packageId + ")" : ""),
              "- Registered Email: " + email,
              "- Account / Owner Name: " + (name || "-"),
              "- Request Scope: " + scopeLabel,
              "- Notes / Reason: " + (reason || "-"),
              "",
              "I understand that permanent account deletion cannot be undone.",
              "Thank you.",
            ]
          : [
              "Halo Tim Dukungan Sellaris,",
              "",
              "Saya ingin mengajukan permohonan penghapusan akun/data untuk aplikasi berikut:",
              "- Aplikasi: " + appName + (packageId ? " (" + packageId + ")" : ""),
              "- Email Akun Terdaftar: " + email,
              "- Nama Pemilik Akun: " + (name || "-"),
              "- Jenis Permohonan: " + scopeLabel,
              "- Catatan / Alasan: " + (reason || "-"),
              "",
              "Saya memahami bahwa penghapusan akun bersifat permanen dan tidak dapat dibatalkan.",
              "Terima kasih.",
            ];

      return {
        subject: subject,
        body: lines.join("\n"),
      };
    }

    var emailBtn = document.getElementById("btn-send-email");
    var waBtn = document.getElementById("btn-send-wa");
    var copyBtn = document.getElementById("btn-copy-template");

    if (emailBtn) {
      emailBtn.addEventListener("click", function () {
        var payload = buildPayload();
        if (!payload) return;
        showFeedback(
          "Membuka aplikasi email Anda ke " + supportEmail + "...",
          "Opening your email client to " + supportEmail + "...",
          false
        );
        var mailto =
          "mailto:" +
          encodeURIComponent(supportEmail) +
          "?subject=" +
          encodeURIComponent(payload.subject) +
          "&body=" +
          encodeURIComponent(payload.body);
        window.location.href = mailto;
      });
    }

    if (waBtn) {
      waBtn.addEventListener("click", function () {
        var payload = buildPayload();
        if (!payload) return;
        showFeedback(
          "Membuka WhatsApp CS Sellaris...",
          "Opening Sellaris Customer Support on WhatsApp...",
          false
        );
        var waUrl =
          "https://wa.me/" +
          supportWa +
          "?text=" +
          encodeURIComponent(payload.body);
        window.open(waUrl, "_blank", "noopener,noreferrer");
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var payload = buildPayload();
        if (!payload) return;
        var text = "To: " + supportEmail + "\nSubject: " + payload.subject + "\n\n" + payload.body;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            showFeedback(
              "Template permohonan berhasil disalin. Silakan kirim ke " + supportEmail + ".",
              "Request template copied. Please send it to " + supportEmail + ".",
              false
            );
          });
        } else {
          showFeedback(
            "Silakan kirim langsung ke " + supportEmail + ".",
            "Please send your request directly to " + supportEmail + ".",
            false
          );
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLangToggle();
    initScrollSpy();
    initDeleteRequestForm();
  });
})();
