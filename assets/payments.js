// Payment and download links.
// Empty value = button shows a "being set up" note instead of a broken link.
var ARC_CONTACT = "software@arc-it.co";
// Online card sales switch. false = Buy buttons show "opens soon" and no one can pay.
// To open sales: set to true, rebuild/copy, push (and unarchive the products in Polar).
var ARC_SALES_OPEN = false;
// Polar checkout links, one per product (Polar dashboard > Catalog > Checkout Links).
var ARC_CARD = {
  "trace-tool-annual": "https://buy.polar.sh/polar_cl_7Cg8r8dALIRAAzuYgRZj90lDiKv4TpYO3QOSF2E3Lwu?discount_code=LAUNCH199",
  "trace-tool-team5": "https://buy.polar.sh/polar_cl_0qWoJRQwIxDILTHrkkuznHaNyzXYBxNnODcPI1wPtoo",
  "trace-tool-eg": "https://buy.polar.sh/polar_cl_LRekRuQh5Jig5rzFuoI7Mqd6SGMjvC9vZQeJD121gQq",
  "trace-tool-eg-team10": "https://buy.polar.sh/polar_cl_WY0os53Dn64ITxf3OQVZoZVqvx0QT2CD1prMX2odiFG"
};
var ARC_LINKS = {
  card: "",      // set from ARC_CARD by product below
  crypto: "",    // Binance Pay merchant checkout URL or a page with Pay ID / wallet address
  egypt: "",     // Paymob / Fawry payment link (EGP)
  trial: ""      // URL of SBCTraceTool-Trial-Setup.exe
};
(function () {
  var p = new URLSearchParams(location.search).get("product") || "trace-tool-annual";
  var names = {
    "trace-tool-annual": "SBC Trace Tool, 1 PC: $199 first year (launch offer), then $299 per year",
    "trace-tool-team5": "SBC Trace Tool team pack, 5 PCs: $1,199 per year",
    "trace-tool-eg": "SBC Trace Tool (Egypt), 1 engineer: $149 per year",
    "trace-tool-eg-team10": "SBC Trace Tool team pack (Egypt), 10 engineers: $1,290 per year"
  };
  if (ARC_SALES_OPEN && ARC_CARD[p]) ARC_LINKS.card = ARC_CARD[p];
  if (!ARC_SALES_OPEN) {
    var soon = document.getElementById("pay-soon");
    if (soon) soon.style.display = "block";
    document.querySelectorAll("[data-pay]").forEach(function (a) {
      if (a.getAttribute("data-pay") !== "invoice") a.textContent = "Opens soon";
    });
  }
  var el = document.getElementById("co-product");
  if (el && names[p]) el.textContent = names[p];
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
