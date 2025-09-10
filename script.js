document.addEventListener('DOMContentLoaded', function () {
  const track = document.querySelector('.testimonial-track');
  const cards = document.querySelectorAll('.testimonial-card');
  const container = document.querySelector('.carousel-container');

  let currentIndex = 0;
  const cardWidth = cards[0].offsetWidth + 20; // card width + gap
  const visibleCards = 5; // show 5 cards at once
  const totalCards = cards.length;

  // Clone first 5 cards and append at end (for infinite effect)
  for (let i = 0; i < visibleCards; i++) {
    const clone = cards[i].cloneNode(true);
    track.appendChild(clone);
  }

  // Ensure overflow hidden
  setTimeout(() => {
    container.style.overflow = 'hidden';
  }, 100);

  function nextSlide() {
    currentIndex++;
    track.style.transition = "transform 0.6s ease";
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

    // Reset when reaching end
    if (currentIndex >= totalCards) {
      setTimeout(() => {
        track.style.transition = "none";
        track.style.transform = `translateX(0px)`;
        currentIndex = 0;
      }, 600);
    }
  }

  // Auto continuous sliding
  setInterval(nextSlide, 3000);
});
