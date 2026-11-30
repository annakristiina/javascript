let hamburgerBtn = document.getElementById('hamburger-btn');
let navLinks = document.getElementById('nav-links');

// toggle vaihtaa active-luokkaa klikatessa //
hamburgerBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});