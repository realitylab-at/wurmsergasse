// FAQ-Seite: Sofortsuche, Themenfilter, Sprunglinks. Ohne JavaScript bleiben alle Fragen normal aufklappbar.
(function () {
  var fragen = Array.prototype.slice.call(document.querySelectorAll("details.frage"));
  var sektionen = document.querySelectorAll(".faq-kategorie");
  var suche = document.getElementById("faq-suche");
  var treffer = document.getElementById("faq-treffer");
  var leer = document.getElementById("faq-leer");
  var neu = document.getElementById("neu");
  var chips = document.querySelectorAll(".chip");
  var thema = "";

  var norm = function (t) {
    return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss");
  };
  fragen.forEach(function (d) { d._text = norm(d.textContent); });

  function filtern() {
    var woerter = norm(suche.value.trim()).split(/\s+/).filter(Boolean);
    var aktiv = woerter.length > 0 || thema;
    var anzahl = 0;
    fragen.forEach(function (d) {
      var passt = (!thema || d.dataset.kat === thema) &&
        woerter.every(function (w) { return d._text.indexOf(w) > -1; });
      d.hidden = !passt;
      if (passt) anzahl++;
      if (woerter.length) d.open = passt && woerter.length > 0 && anzahl <= 3;
    });
    sektionen.forEach(function (s) {
      s.hidden = !s.querySelector("details.frage:not([hidden])");
    });
    if (neu) neu.hidden = !!aktiv;
    leer.hidden = anzahl > 0;
    treffer.textContent = aktiv ? anzahl + (anzahl === 1 ? " Frage gefunden" : " Fragen gefunden") : "";
  }

  var timer;
  suche.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(filtern, 150); });
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      thema = c.dataset.kat;
      chips.forEach(function (x) { x.classList.toggle("aktiv", x === c); x.setAttribute("aria-pressed", x === c); });
      filtern();
    });
  });

  // Sprunglink (#id) öffnet die Frage
  function sprung() {
    var d = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (d && d.classList.contains("frage")) {
      suche.value = ""; thema = ""; filtern();
      d.open = true;
      d.scrollIntoView({ block: "start" });
    }
  }
  window.addEventListener("hashchange", sprung);
  sprung();
})();
