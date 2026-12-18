// Payment and download links. Fill these in once each provider account is approved.
// Empty value = button shows a "being set up" note instead of a broken link.
var ARC_CONTACT = "software@arc-it.co";
var ARC_LINKS = {
  card: "",      // Paddle or Polar checkout URL (cards, PayPal, Apple/Google Pay)
  crypto: "",    // Binance Pay merchant checkout URL or a page with Pay ID / wallet address
  egypt: "",     // Paymob / Fawry payment link (EGP)
  trial: ""      // URL of SBCTraceTool-Trial-Setup.exe
};
(function () {
  var p = new URLSearchParams(location.search).get("product");
  var names = {
    "trace-tool-annual": "SBC Trace Tool, 1 PC: $199 first year (launch offer), then $299 per year",
    "trace-tool-team5": "SBC Trace Tool team pack, 5 PCs: $1,199 per year",
    "trace-tool-eg": "SBC Trace Tool (Egypt), 1 engineer: $149 per year",
    "trace-tool-eg-team10": "SBC Trace Tool team pack (Egypt), 10 engineers: $1,290 per year"
  };
  var el = document.getElementById("co-product");
  if (el && p && names[p]) el.textContent = names[p];
  document.querySelectorAll("[data-pay],[data-download]").forEach(function (a) {
    var key = a.getAttribute("data-pay") || a.getAttribute("data-download");
    if (key === "invoice") return;
    var url = ARC_LINKS[key];
    if (url) { a.href = url; return; }
    a.setAttribute("aria-disabled", "true");
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var n = document.getElementById(a.hasAttribute("data-download") ? "dl-soon" : "pay-soon");
      if (n) n.style.display = "block";
    });
  });
})();
