(function () {
  var tabs = document.getElementById("filter-tabs");
  var grid = document.getElementById("success-grid");
  if (!tabs || !grid) return;

  var cards = grid.querySelectorAll(".case-card");

  tabs.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-filter]");
    if (!btn) return;

    tabs.querySelectorAll("button").forEach(function (b) {
      b.classList.remove("is-active");
    });
    btn.classList.add("is-active");

    var filter = btn.getAttribute("data-filter");
    cards.forEach(function (card) {
      var match = filter === "all" || card.getAttribute("data-category") === filter;
      card.style.display = match ? "" : "none";
    });
  });
})();
