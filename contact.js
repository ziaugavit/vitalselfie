// The address is assembled only when someone taps a contact link, which keeps it away from scrapers.
document.querySelectorAll("[data-contact]").forEach(function (el) {
  el.addEventListener("click", function (e) {
    e.preventDefault();
    var to = ["ziaugav", ["gmail", "com"].join(".")].join("@");
    window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(el.getAttribute("data-subject") || "VitalSelfie");
  });
});
