let hamburgerBtn = document.getElementById('hamburger-btn');
let navLinks = document.getElementById('nav-links');

// toggle vaihtaa active-luokkaa klikatessa //
hamburgerBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

/* Kuvakaruselli*/
let slideIndex = 0;
carousel();

function carousel() {
    const slides = document.querySelectorAll(".mySlides");

    slides.forEach(slide => {
        slide.style.display = "none";
    });

    slideIndex++;
    if (slideIndex > slides.length) {slideIndex = 1}
        slides[slideIndex - 1].style.display = "block";

        setTimeout(carousel, 2000);
}

/* Sivun teeman vaihtaminen (tumma/vaalea) */
const themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', () => {

    const isDark = document.body.classList.toggle('dark-theme');

    themeToggleBtn.textContent = isDark ? '☀️ Vaalea' : '🌙 Tumma';

});

const teemaNappi = document.getElementById('theme-toggle');
const juuriElementti = document.documentElement;

/* Päivitetään napin teksti */
function paivitaNapinTeksti() {
    if (juuriElementti.classList.contains('dark-theme')) {
        teemaNappi.textContent = '☀️ Vaalea teema';
    } else {
        teemaNappi.textContent = '🌙 Tumma teema';
    }
}

/* Päivitetään napin teksti sivun latautuessa */
paivitaNapinTeksti();

/* Kuunnellaan napin painallusta */
teemaNappi.addEventListener('click', () => {

    const onkoTumma = juuriElementti.classList.toggle('dark-theme');

    /* Tallennetaan valinta selaimen muistiin */
    if (onkoTumma) {
        localStorage.setItem('teema', 'tumma');
    } else {
        localStorage.setItem('teema', 'vaalea');
    }

    paivitaNapinTeksti();
});