// 1. Navbar Component (Sir ke mutabiq 100% sahi links ke sath)
class MyNavbar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <nav class="navbar">
        <a href="index.html" class="logo">
          <img src="./images/Brittany.svg" alt="Brittany Logo">
        </a>

        <div class="nav-links">
          <a href="index.html" class="nav-item">Home</a>
          <a href="index2.html" class="nav-item">Home v2</a>
          <a href="about.html" class="nav-item">About</a>
          <a href="#contact" class="btn-contact">Contact</a>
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
      <div class="cta-footer-wrapper" id="contact">
        <!-- Thank You CTA Block -->
        <div class="thank-you-cta">
          <div class="cta-left-content">
            <h2 class="cta-title">Thank You!</h2>
            <p class="cta-subtext">For sparing some time and review my work.</p>
            <p class="cta-invite">Do you have great idea and want to share.<br>let's make something amazing together</p>
            <a href="#contact" class="btn-get-in-touch">Get in touch with me</a>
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
            <a href="#">Privacy policy</a>
            <a href="#">Cookies policy</a>
          </div>
        </footer>
      </div>
    `;
  }
}
customElements.define('my-footer', MyFooter);
