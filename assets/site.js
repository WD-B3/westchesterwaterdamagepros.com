(function () {
  "use strict";
  var BP = 900;
  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("mobile-menu");
  var closeBtn = document.getElementById("mobclose");
  function setOpen(open) {
    if (!menu) { return; }
    menu.classList.toggle("open", open);
    if (toggle) { toggle.setAttribute("aria-expanded", open ? "true" : "false"); }
    document.documentElement.style.overflow = open ? "hidden" : "";
  }
  if (toggle) { toggle.addEventListener("click", function () { setOpen(true); }); }
  if (closeBtn) { closeBtn.addEventListener("click", function () { setOpen(false); }); }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { setOpen(false); } });
  window.addEventListener("resize", function () { if (window.innerWidth > BP) { setOpen(false); } });
  if (menu) {
    menu.addEventListener("click", function (e) {
      var t = e.target;
      if (t && t.tagName === "A") { setOpen(false); }
    });
  }
  var btns = document.querySelectorAll(".navbtn");
  Array.prototype.forEach.call(btns, function (b) {
    b.addEventListener("click", function () {
      var li = b.parentNode;
      var dd = li.querySelector(".dropmenu");
      if (!dd) { return; }
      var shown = dd.style.display === "block" || dd.style.display === "grid";
      Array.prototype.forEach.call(document.querySelectorAll(".dropmenu"), function (d) { d.style.display = ""; });
      if (!shown) { dd.style.display = dd.classList.contains("mega") ? "grid" : "block"; }
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest || e.target.closest(".has-drop")) { return; }
    Array.prototype.forEach.call(document.querySelectorAll(".dropmenu"), function (d) { d.style.display = ""; });
  });
}());
