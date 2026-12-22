//------

//// HERO SLIDER AUTO SCROLL
const slider = document.querySelector('.slider');
const slides = slider.querySelectorAll('img');
let currentSlide = 0;

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;

    slider.scrollTo({
        left: currentSlide * slider.clientWidth,
        behavior: 'smooth'
    });
}

//...automatically change slides every 5 seconds
setInterval(nextSlide, 5000);


//// HERO SLIDER SIZING WITH HEADER
const header = document.querySelector('.header');

new ResizeObserver(() => {
    document.documentElement.style.setProperty(
        '--header-height',
        `${header.getBoundingClientRect().height}px`
    );
}).observe(header);
