/* Language switch. Arabic is the default; English is a toggle.
   Both languages are already in the HTML, so nothing here rewrites text. */
(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll("[data-set-lang]");
  var titles = { ar: "كوش — فجر الحضارة", en: "Kush — Dawn of Civilization" };

  function apply(lang) {
    var isAr = lang !== "en";
    root.lang = isAr ? "ar" : "en";
    root.dir = isAr ? "rtl" : "ltr";
    document.title = isAr ? titles.ar : titles.en;
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", String(buttons[i].getAttribute("data-set-lang") === (isAr ? "ar" : "en")));
    }
  }

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
      var lang = this.getAttribute("data-set-lang");
      apply(lang);
      try { localStorage.setItem("kush-lang", lang); } catch (e) {}
    });
  }

  var param = new URLSearchParams(location.search).get("lang");
  var saved = null;
  try { saved = localStorage.getItem("kush-lang"); } catch (e) {}
  apply(param || saved || "ar");
})();
