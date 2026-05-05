document.querySelectorAll('[data-room-carousel]').forEach((carousel) => {
    const track = carousel.querySelector('[data-room-track]');
    const slides = Array.from(carousel.querySelectorAll('[data-room-slide]'));
    const dots = Array.from(carousel.querySelectorAll('[data-room-dot]'));
    const prevButton = carousel.querySelector('[data-room-prev]');
    const nextButton = carousel.querySelector('[data-room-next]');

    if (!track || slides.length <= 1) {
        return;
    }

    let currentIndex = 0;

    const render = (index) => {
        currentIndex = (index + slides.length) % slides.length;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        dots.forEach((dot, dotIndex) => {
            dot.classList.toggle('bg-white', dotIndex === currentIndex);
            dot.classList.toggle('w-8', dotIndex === currentIndex);
            dot.classList.toggle('bg-white/45', dotIndex !== currentIndex);
            dot.classList.toggle('w-2.5', dotIndex !== currentIndex);
        });
    };

    prevButton?.addEventListener('click', () => render(currentIndex - 1));
    nextButton?.addEventListener('click', () => render(currentIndex + 1));

    dots.forEach((dot, dotIndex) => {
        dot.addEventListener('click', () => render(dotIndex));
    });

    render(0);
});