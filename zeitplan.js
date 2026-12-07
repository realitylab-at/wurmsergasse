// Zeitplan: „heute“-Markierung setzen, beim Laden dorthin scrollen, Pfeil-Knöpfe zum Verschieben.
(function () {
  var scroll = document.querySelector(".zp-scroll");
  if (!scroll) return;
  var heute = scroll.querySelector(".zp-heute");
  var jetzt = new Date();
  var schluessel = jetzt.getFullYear() * 12 + jetzt.getMonth();

  function monat(s) { var t = s.split("-"); return +t[0] * 12 + (+t[1] - 1); }

  var x = null;
  scroll.querySelectorAll(".zp-monat").forEach(function (m) {
    var a = monat(m.dataset.von), b = monat(m.dataset.bis);
    if (schluessel >= a && schluessel <= b) {
      var anteil = a === b ? (jetzt.getDate() - 0.5) / 31 : (schluessel - a + 0.5) / (b - a + 1);
      x = m.offsetLeft + m.offsetWidth * anteil;
      m.classList.add("aktuell");
    }
  });

  function zuHeute(sanft) {
    if (x === null) return;
    scroll.scrollTo({ left: Math.max(0, x - scroll.clientWidth * 0.3), behavior: sanft ? "smooth" : "auto" });
  }

  if (x !== null) {
    heute.style.left = x + "px";
    heute.hidden = false;
    zuHeute(false);
  }

  document.querySelectorAll(".zp-nav button[data-richtung]").forEach(function (b) {
    b.addEventListener("click", function () {
      scroll.scrollBy({ left: +b.dataset.richtung * scroll.clientWidth * 0.6, behavior: "smooth" });
    });
  });
  var knopf = document.querySelector(".zp-jetzt");
  if (knopf) knopf.addEventListener("click", function () { zuHeute(true); });
})();
