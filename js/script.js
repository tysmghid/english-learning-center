document.addEventListener("DOMContentLoaded", () => {
  const notice = document.getElementById("grade-notice");
  document.querySelectorAll("[data-grade]").forEach((card) => {
    card.addEventListener("click", (event) => {
      event.preventDefault();
      const grade = card.dataset.grade;
      notice.textContent = `Grade ${grade} learning materials are coming soon. Stay curious!`;
    });
  });
});