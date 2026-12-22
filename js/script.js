//------

//// HERO SLIDER AUTO SCROLL
const slider = document.querySelector('.slider');
const slides = slider.querySelectorAll('.slider-image');

let currentSlide = 0;

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;

    slides[currentSlide].scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'start'
    });
}

//...automatically change slides every 5 seconds
setInterval(nextSlide, 6000);
