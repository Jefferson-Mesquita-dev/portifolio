let swiper = new Swiper(".mySwiper", {
  slidesPerView: 3,
  spaceBetween: 30,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    // telas grandes
    1024: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
    // tablets
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    // celulares
    0: {
      slidesPerView: 1,
      spaceBetween: 15,
    }
  }
});
