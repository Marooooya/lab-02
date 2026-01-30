const cards = document.querySelectorAll(".card");
const carousel = document.querySelector(".carousel");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let index = 0;

function updateCarousel() {
  cards.forEach(card => card.classList.remove("active"));
  cards[index].classList.add("active");

  const offset = index * (cards[0].offsetWidth + 40);
  carousel.style.transform = `translateX(${-offset}px)`;
}

nextBtn.addEventListener("click", () => {
  index = (index + 1) % cards.length;
  updateCarousel();
});

prevBtn.addEventListener("click", () => {
  index = (index - 1 + cards.length) % cards.length;
  updateCarousel();
});

updateCarousel();
