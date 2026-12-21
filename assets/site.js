/* Shared header, footer and small behaviours for the wireframe. */
(function () {
  var page = document.body.getAttribute("data-page");
  var links = [
    ["collection.html", "Reva Collection", "collection"],
    ["about.html", "About", "about"],
    ["media.html", "Media", "media"],
    ["journal.html", "Journal", "journal"],
    ["contact.html", "Contact", "contact"]
  ];
  var WA_NUMBER = "910000000000"; // placeholder number, replace with Reva's WhatsApp
  function wa(msg){ return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg || "Hi Reva, I'd like to know more about your homes."); }
  var WHATSAPP = wa();

  var nav = links.map(function (l) {
    return '<li><a href="' + l[0] + '"' + (l[2] === page ? ' aria-current="page"' : "") + ">" + l[1] + "</a></li>";
  }).join("");

  var header =
    '<div class="wf-bar"><span>Wireframe v0.2 · layout and content only, no final branding</span>' +
    '<button type="button" id="toggle-notes">Show UX notes</button></div>' +
    '<header class="site-header"><div class="wrap nav">' +
    '<a class="logo" href="index.html" aria-label="Reva Homes, home"><span class="logo-mark">LOGO</span><span class="logo-word">REVA HOMES</span></a>' +
    '<ul class="nav-links" id="nav-links">' + nav + "</ul>" +
    '<div class="nav-cta"><a class="btn small" href="' + WHATSAPP + '">WhatsApp us</a>' +
    '<button class="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="nav-links">Menu</button></div>' +
    "</div></header>";

  var footer =
    '<footer class="site-footer"><div class="wrap"><div class="foot-grid">' +
    '<div><a class="logo" href="index.html"><span class="logo-mark" style="border-color:#8f8b84;color:#8f8b84">LOGO</span><span class="logo-word" style="color:#fff">REVA HOMES</span></a>' +
    '<p style="margin-top:16px;max-width:320px">Boutique homes, made with love. Designed one at a time, for the land they sit on.</p></div>' +
    "<div><h4>Explore</h4><ul>" + links.map(function (l) { return '<li><a href="' + l[0] + '">' + l[1] + "</a></li>"; }).join("") + "</ul></div>" +
    '<div><h4>Follow</h4><ul><li><a href="#">Instagram</a></li><li><a href="#">LinkedIn</a></li><li><a href="#">YouTube</a></li></ul></div>' +
    '<div><h4>Talk to us</h4><ul><li><a href="tel:+910000000000">+91 00000 00000</a></li><li><a href="' + WHATSAPP + '">WhatsApp</a></li><li><a href="mailto:hello@revahomes.in">hello@revahomes.in</a></li><li>Sindhu Bhavan Road, Ahmedabad (sample)</li></ul></div>' +
    '</div><div class="foot-base"><span>© Reva Homes. All rights reserved.</span><span>RERA details for each project are listed on its page.</span></div></div></footer>' +
    '<a class="side-tab" href="' + WHATSAPP + '">Enquire on WhatsApp</a><a class="wa-float" href="' + WHATSAPP + '" aria-label="Chat on WhatsApp">Chat</a>' +
    '<nav class="mobile-bar" aria-label="Quick contact"><a href="contact.html#visit">Book a preview</a><a href="' + WHATSAPP + '">WhatsApp us</a></nav>';

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);

  // Header turns solid after the hero on the home page
  if (page === "home") { var onS = function(){ document.body.classList.toggle("scrolled", window.scrollY > 80); }; window.addEventListener("scroll", onS); onS(); }

  // Mobile menu
  var btn = document.getElementById("menu-btn"), list = document.getElementById("nav-links");
  btn.addEventListener("click", function () {
    var open = list.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });

  // UX notes toggle (remembered across pages)
  var t = document.getElementById("toggle-notes");
  function setNotes(on) {
    document.body.classList.toggle("show-notes", on);
    t.textContent = on ? "Hide UX notes" : "Show UX notes";
    try { localStorage.setItem("reva-notes", on ? "1" : "0"); } catch (e) {}
  }
  var saved = null; try { saved = localStorage.getItem("reva-notes"); } catch (e) {}
  setNotes(saved === "1" || /[?&]notes=1/.test(location.search));
  t.addEventListener("click", function () { setNotes(!document.body.classList.contains("show-notes")); });

  // Project card renderer
  var LABEL = { available: "Available", upcoming: "Upcoming", ongoing: "Under construction", sold: "Sold out" };
  window.revaCard = function (p) {
    return '<a class="card" href="project.html?id=' + p.id + '" data-status="' + p.status + '" data-type="' + p.type.toLowerCase() + '">' +
      '<div class="media"><span class="status ' + p.status + '">' + LABEL[p.status] + '</span>' +
      '<div class="ph r-4x5"><span>' + p.type + " " + p.name + " · hero photo</span></div></div>" +
      '<div class="body"><span class="type">' + p.type + " · " + p.location + "</span><h3>" + p.name + "</h3>" +
      '<p class="tagline">' + p.tagline + "</p>" +
      '<div class="facts"><span>' + p.config + "</span><span>" + (p.land !== "—" ? p.land : p.units) + "</span><span>" + (p.status === "sold" ? "Sold" : "Price on request") + '</span><span style="width:100%;font-size:11px">RERA ' + p.rera + "</span></div>" +
      "</div></a>";
  };
  window.REVA_LABEL = LABEL;
  window.REVA_WHATSAPP = WHATSAPP;
  window.revaWA = wa;
})();
