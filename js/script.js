document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".slide");
  const cards = document.querySelectorAll(".card.hidden");
  const toggleButton = document.getElementById("toggle-button");
  let currentIndex = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.style.opacity = i === index ? "1" : "0";
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }

  showSlide(currentIndex);
  setInterval(nextSlide, 5000);

  if (toggleButton) {
    toggleButton.addEventListener("click", function () {
      cards.forEach(card => {
        card.classList.remove("hidden");
      });
      toggleButton.style.display = "none";
    });
  }
});
