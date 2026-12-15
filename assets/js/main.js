// Arminder site — shared behaviour. No tracking, no cookies, no analytics.
(function () {
  "use strict";

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Mark the current page in the nav, from the real path — no hash routing.
  var path = window.location.pathname.replace(/\/$/, "") || "/";
  var links = document.querySelectorAll("#site-nav a");
  links.forEach(function (a) {
    var href = a.getAttribute("href") || "";
    var target = href.replace(/\/$/, "") || "/";
    // Resolve relative hrefs against the current page so subpages match too.
    var resolved = new URL(href, window.location.href).pathname.replace(/\/$/, "") || "/";
    if (resolved === path) a.setAttribute("aria-current", "page");
  });

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Contact form: GitHub Pages has no server, so a valid form opens the
  // visitor's own email app addressed to Arminder. Nothing is stored here.
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("cf-name").value.trim();
      var email = document.getElementById("cf-email").value.trim();
      var topic = document.getElementById("cf-topic").value;
      var message = document.getElementById("cf-message").value.trim();
      var err = document.getElementById("form-error");
      if (!name || !email || !message || email.indexOf("@") < 1) {
        err.textContent = "Please add your name, a valid email address and a message before sending.";
        return;
      }
      err.textContent = "";
      var subject = encodeURIComponent("Website enquiry — " + topic + " — " + name);
      var body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\nTopic: " + topic + "\n\n" + message);
      var ok = document.getElementById("form-ok");
      ok.hidden = false;
      ok.textContent = "Thanks — your email app should now open with the message ready to send to surajsingh90697@gmail.com. If it does not open, email that address directly.";
      window.location.href = "mailto:surajsingh90697@gmail.com?subject=" + subject + "&body=" + body;
    });
  }
})();
