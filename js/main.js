// FXALI Markets – JavaScript minimal.
// Il ne change aucun style directement : il ajoute ou retire des classes
// (CSS Best Practices Guide, règle 10).

document.addEventListener("DOMContentLoaded", function () {
  // Menu burger sur mobile
  document.querySelectorAll(".navbar-burger").forEach(function (burger) {
    burger.addEventListener("click", function () {
      var menu = document.getElementById(burger.dataset.target);
      burger.classList.toggle("is-active");
      menu.classList.toggle("is-active");
      burger.setAttribute("aria-expanded", burger.classList.contains("is-active"));
    });
  });

  // Onglets de niveau (academie.html) : affiche seulement les leçons du niveau choisi
  var tabs = document.querySelectorAll(".level-tabs li");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function (event) {
      event.preventDefault();
      var level = tab.dataset.level;
      tabs.forEach(function (t) { t.classList.remove("is-active"); });
      tab.classList.add("is-active");
      document.querySelectorAll(".lesson-card").forEach(function (card) {
        var visible = level === "tous" || card.dataset.level === level;
        card.closest(".column").classList.toggle("is-hidden", !visible);
      });
    });
  });

  // Fenêtres modales : un bouton avec data-target ouvre, le fond ou la croix ferme
  document.querySelectorAll("[data-target^='modal-']").forEach(function (button) {
    button.addEventListener("click", function () {
      document.getElementById(button.dataset.target).classList.add("is-active");
    });
  });
  document.querySelectorAll(".modal-background, .modal .delete, .modal [data-close]").forEach(function (el) {
    el.addEventListener("click", function () {
      el.closest(".modal").classList.remove("is-active");
    });
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      document.querySelectorAll(".modal.is-active").forEach(function (m) { m.classList.remove("is-active"); });
    }
  });
});
