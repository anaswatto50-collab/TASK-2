// 1. Navbar Component (Smart Home v2 Link ke sath)
class MyNavbar extends HTMLElement {
  connectedCallback() {
    // Check karein ke abhi kaunsa page khula hua hai
    const currentPage = window.location.pathname.split("/").pop();

    // Har page ke mutabiq Home v2 ka agla page set karein
    let nextPage = "index2.html"; // Default (index.html ke liye)

    if (currentPage === "index.html" || currentPage === "") {
      nextPage = "index2.html";
    } else if (currentPage === "index2.html") {
      nextPage = "about.html";
    } else if (currentPage === "about.html") {
      nextPage = "casestudy.html";
    } else if (currentPage === "casestudy.html") {
      nextPage = "casestudy-2.html";
    } else if (currentPage === "casestudy-2.html") {
      nextPage = "casestudy3.html";
    } else if (currentPage === "casestudy3.html") {
      nextPage = "index.html";
    }

    this.innerHTML = `
      <nav class="navbar">
        <a href="javascript:void(0)" class="logo">
          <img src="./images/Brittany.svg" alt="Brittany Logo">
        </a>

        <div class="nav-links">
          <a href="${nextPage}" class="nav-item">Home v2</a>
          <a href="javascript:void(0)" class="nav-item">Home</a>
          <a href="javascript:void(0)" class="nav-item">About</a>
          <a href="javascript:void(0)" class="btn-contact">Contact</a>
        </div>
      </nav>
    `;
  }
}
customElements.define('my-navbar', MyNavbar);

// 2. Footer Component
class MyFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="cta-footer-wrapper">
        <!-- Thank You CTA Block -->
        <div class="thank-you-cta">
          <div class="cta-left-content">
            <h2 class="cta-title">Thank You!</h2>
            <p class="cta-subtext">For sparing some time and review my work.</p>
            <p class="cta-invite">Do you have great idea and want to share.<br>let's make something amazing together</p>
            <a href="javascript:void(0)" class="btn-get-in-touch">Get in touch with me</a>
          </div>

          <div class="cta-right-visual">
            <img src="./images/manphoto.svg" alt="Designer Portrait" class="cta-portrait-img">
            <span class="decor-pill-left"></span>
            <span class="decor-pill-top"></span>
          </div>
        </div>

        <!-- Footer Bar -->
        <footer class="cs-footer">
          <div class="footer-links">
            <a href="javascript:void(0)">Privacy policy</a>
            <a href="javascript:void(0)">Cookies policy</a>
          </div>
        </footer>
      </div>
    `;
  }
}
customElements.define('my-footer', MyFooter);
