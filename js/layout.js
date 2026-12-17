/*
   layout.js — Render otomatis Navbar & Footer di tiap halaman
   sehingga tidak perlu duplikasi markup di banyak file HTML.
*/
const activePage = document.body.dataset.page || "";
const gettingHereHref =
  activePage === "home" ? "#getting-here" : "index.html#getting-here";

const navEl = $("#site-nav");
if (navEl) {
  navEl.innerHTML = `
    <a class="logo" href="index.html">Telunas Beach Resort</a>
    <nav>
      <a href="bungalows.html" class="${activePage === "bungalows" ? "on" : ""}">Overwater Bungalows</a>
      <a href="activities.html" class="${activePage === "activities" ? "on" : ""}">Activities</a>
      <a href="dining.html" class="${activePage === "dining" ? "on" : ""}">Dining</a>
      <a href="${gettingHereHref}">Getting Here</a>
    </nav>
    <a class="btn btn-dark btn-sm" href="booking.html">Book Your Stay</a>
  `;
}

const footerEl = $("#site-footer");
if (footerEl) {
  footerEl.innerHTML = `
    <div class="foot-grid">
      <div>
        <h4 class="foot-logo">Telunas Beach Resort</h4>
        <p class="small">Stay Connected. Dapatkan penawaran terbaik!</p>
        <form class="news" onsubmit="return false;">
          <input type="email" placeholder="Email" />
          <button class="btn btn-light btn-xs" type="submit">Submit</button>
        </form>
      </div>
      <div>
        <h5>Explore</h5>
        <a href="bungalows.html">Overwater Bungalows</a>
        <a href="activities.html">Activities</a>
        <a href="dining.html">Dining</a>
        <a href="index.html">Telunas Island</a>
      </div>
      <div>
        <h5>More</h5>
        <a href="${gettingHereHref}">Getting Here</a>
        <a href="mailto:stay@telunasresort.com">Contact</a>
        <a href="mailto:stay@telunasresort.com">stay@telunasresort.com</a>
        <a href="tel:+6563170189">+65 6317 0189</a>
      </div>
      <div>
        <h5>Follow Us</h5>
        <a href="#">Facebook</a>
        <a href="#">Instagram</a>
        <a href="#">LinkedIn</a>
      </div>
    </div>
  `;
}
