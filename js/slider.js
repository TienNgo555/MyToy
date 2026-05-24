document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const next = document.querySelector('.next-btn');
    const prev = document.querySelector('.prev-btn');

    let curIndex = 0;
    let slideInterval;

    function showSlide(i) {
        if (i >= slides.length) {
            curIndex = 0;
        } else if (i < 0) {
            curIndex = slides.length - 1;
        } else {
            curIndex = i;
        }

        slides.forEach(slide => slide.classList.remove("active"));
        dots.forEach(dot => dot.classList.remove("active"));

        if (slides[curIndex]) slides[curIndex].classList.add("active");
        if (dots[curIndex]) dots[curIndex].classList.add("active");
    }
    
    function nextSlide() {
        showSlide(curIndex + 1);
    }
    
    function prevSlide() {
        showSlide(curIndex - 1);
    }

    next.addEventListener("click", (e) => {
        e.preventDefault();
        nextSlide();
        resetTime();
    });
    
    prev.addEventListener("click", (e) => {
        e.preventDefault();
        prevSlide();
        resetTime();
    });

    function startInterval() {
        slideInterval = setInterval(nextSlide, 5000); 
    }
    function resetTime() {
        clearInterval(slideInterval);
        startInterval();
    }
    startInterval(); 
});