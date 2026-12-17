// SkillLink – small shared interactions

// Mobile navigation toggle
document.querySelectorAll(".nav-toggle").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var nav = document.querySelector(".main-nav");
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
});

// Show / hide password fields
document.querySelectorAll("[data-toggle-password]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var input = btn.parentElement.querySelector("input");
    var show = input.type === "password";
    input.type = show ? "text" : "password";
    btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });
});

// Highlight the sidebar link for the section in view (dashboard)
var sideLinks = document.querySelectorAll(".sidebar a[href^='#']");
if (sideLinks.length) {
  sideLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      sideLinks.forEach(function (l) { l.classList.remove("active"); });
      link.classList.add("active");
    });
  });
}

// Static demo: stop forms from reloading the page
document.querySelectorAll("form[data-demo]").forEach(function (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("This is a static project demonstration. Nothing was sent.");
  });
});
