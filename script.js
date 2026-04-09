// Simple fade-in effect when scrolling
window.addEventListener("scroll", () => {
  const elements = document.querySelectorAll("section");
  elements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
});
