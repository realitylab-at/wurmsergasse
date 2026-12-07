// Maßnahmen-Grafik: Infofenster beim Darüberfahren (Desktop), Antippen springt zur Legende (Handy).
(function () {
  var wrap = document.querySelector(".axo-wrap");
  if (!wrap) return;
  var info = wrap.querySelector(".axo-info");
  var hotspots = wrap.querySelectorAll(".hotspot");
  var feinZeiger = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function eintrag(nr) { return document.getElementById("massnahme-" + nr); }

  function markieren(nr, an) {
    hotspots.forEach(function (h) { h.classList.toggle("aktiv", an && h.dataset.nr === nr); });
    document.querySelectorAll(".legende li").forEach(function (li) {
      li.classList.toggle("aktiv", an && li.dataset.nr === nr);
    });
  }

  function zeigen(h) {
    var li = eintrag(h.dataset.nr);
    if (!li) return;
    info.innerHTML = '<span class="nr">' + h.dataset.nr + "</span>" + li.querySelector("div").innerHTML;
    info.hidden = false;
    var w = wrap.getBoundingClientRect(), r = h.querySelector(".punkt").getBoundingClientRect();
    var x = r.left - w.left + r.width / 2, y = r.top - w.top + r.height / 2;
    var links = x > w.width / 2;
    info.style.left = (links ? Math.max(8, x - info.offsetWidth - 24) : Math.min(w.width - info.offsetWidth - 8, x + 24)) + "px";
    info.style.top = Math.max(8, Math.min(w.height - info.offsetHeight - 8, y - info.offsetHeight / 2)) + "px";
    markieren(h.dataset.nr, true);
  }

  function verbergen() { info.hidden = true; markieren("", false); }

  function springen(nr) {
    var li = eintrag(nr);
    if (!li) return;
    verbergen();
    markieren(nr, true);
    li.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(function () { markieren("", false); }, 2500);
  }

  hotspots.forEach(function (h) {
    if (feinZeiger) {
      h.addEventListener("mouseenter", function () { zeigen(h); });
      h.addEventListener("mouseleave", verbergen);
      h.addEventListener("focus", function () { zeigen(h); });
      h.addEventListener("blur", verbergen);
    }
    h.addEventListener("click", function () { springen(h.dataset.nr); });
    h.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); springen(h.dataset.nr); }
    });
  });

  // Legende → Punkt in der Grafik hervorheben
  document.querySelectorAll(".legende li").forEach(function (li) {
    li.addEventListener("mouseenter", function () { markieren(li.dataset.nr, true); });
    li.addEventListener("mouseleave", function () { markieren("", false); });
  });
})();
