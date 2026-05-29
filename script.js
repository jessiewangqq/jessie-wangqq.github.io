const milestones = [...document.querySelectorAll(".milestone")];

const activateMilestone = (entry) => {
  if (!entry.isIntersecting) return;

  milestones.forEach((milestone) => milestone.classList.remove("is-active"));
  entry.target.classList.add("is-active");
};

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach(activateMilestone),
    { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
  );

  milestones.forEach((milestone) => observer.observe(milestone));
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
