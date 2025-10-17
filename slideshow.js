let slideIndex = 0;
let slideTimer;

function showSlides() {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');

  if (slides.length === 0) return;

  slides.forEach(slide => {
    slide.classList.remove('active');
  });

  dots.forEach(dot => {
    dot.classList.remove('active');
  });

  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  if (slides[slideIndex - 1]) {
    slides[slideIndex - 1].classList.add('active');
  }

  if (dots[slideIndex - 1]) {
    dots[slideIndex - 1].classList.add('active');
  }

  clearTimeout(slideTimer);
  slideTimer = setTimeout(showSlides, 5000);
}

function changeSlide(n) {
  clearTimeout(slideTimer);
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');

  if (slides.length === 0) return;

  slides.forEach(slide => {
    slide.classList.remove('active');
  });

  dots.forEach(dot => {
    dot.classList.remove('active');
  });

  slideIndex += n;

  if (slideIndex > slides.length) {
    slideIndex = 1;
  }
  if (slideIndex < 1) {
    slideIndex = slides.length;
  }

  if (slides[slideIndex - 1]) {
    slides[slideIndex - 1].classList.add('active');
  }

  if (dots[slideIndex - 1]) {
    dots[slideIndex - 1].classList.add('active');
  }

  slideTimer = setTimeout(showSlides, 5000);
}

function currentSlide(n) {
  clearTimeout(slideTimer);
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');

  if (slides.length === 0) return;

  slides.forEach(slide => {
    slide.classList.remove('active');
  });

  dots.forEach(dot => {
    dot.classList.remove('active');
  });

  slideIndex = n;

  if (slides[slideIndex - 1]) {
    slides[slideIndex - 1].classList.add('active');
  }

  if (dots[slideIndex - 1]) {
    dots[slideIndex - 1].classList.add('active');
  }

  slideTimer = setTimeout(showSlides, 5000);
}

document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide');
  if (slides.length > 0) {
    showSlides();
  }
});

document.addEventListener('keydown', (e) => {
  const slides = document.querySelectorAll('.slide');
  if (slides.length === 0) return;

  if (e.key === 'ArrowLeft') {
    changeSlide(-1);
  } else if (e.key === 'ArrowRight') {
    changeSlide(1);
  }
});

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
  const slides = document.querySelectorAll('.slide');
  if (slides.length === 0) return;

  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  if (touchEndX < touchStartX - 50) {
    changeSlide(1);
  }
  if (touchEndX > touchStartX + 50) {
    changeSlide(-1);
  }
}
