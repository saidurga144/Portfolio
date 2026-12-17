const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());

function observeReveals(root) {
  const items = root.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (item) { item.classList.add("is-visible"); });
    return;
  }
  const observer = new IntersectionObserver(function (entries, currentObserver) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.14 });
  items.forEach(function (item) {
    item.style.setProperty("--reveal-delay", (item.dataset.revealDelay || 0) + "ms");
    observer.observe(item);
  });
}

observeReveals(document);

const skillGrid = document.querySelector(".skill-groups");
const skillCards = Array.from(document.querySelectorAll("[data-skill-card]"));
skillCards.forEach(function (card) {
  const toggle = card.querySelector(".skill-explore");
  if (!toggle) return;
  toggle.addEventListener("click", function () {
    const shouldActivate = !card.classList.contains("is-active");
    skillCards.forEach(function (item) {
      item.classList.remove("is-active");
      const itemToggle = item.querySelector(".skill-explore");
      if (itemToggle) itemToggle.setAttribute("aria-pressed", "false");
    });
    if (shouldActivate) {
      card.classList.add("is-active");
      toggle.setAttribute("aria-pressed", "true");
    }
    if (skillGrid) skillGrid.classList.toggle("has-active", shouldActivate);
  });
});

const skillBackgroundVideos = Array.from(document.querySelectorAll("[data-skill-background-video]"));
if (skillBackgroundVideos.length) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!reducedMotion.matches) {
    const playSkillVideo = function (video) {
      video.play().catch(function () {});
    };
    if ("IntersectionObserver" in window) {
      const videoObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !reducedMotion.matches) playSkillVideo(entry.target);
          else entry.target.pause();
        });
      }, { threshold: 0.15 });
      skillBackgroundVideos.forEach(function (video) {
        videoObserver.observe(video);
      });
    } else {
      skillBackgroundVideos.forEach(playSkillVideo);
    }
    reducedMotion.addEventListener("change", function (event) {
      skillBackgroundVideos.forEach(function (video) {
        if (event.matches) video.pause();
        else {
          const card = video.closest(".skill-group");
          const bounds = card.getBoundingClientRect();
          if (bounds.bottom > 0 && bounds.top < window.innerHeight) playSkillVideo(video);
        }
      });
    });
  }
}

const progress = document.querySelector(".scroll-progress");
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = Math.min(100, Math.max(0, percent)) + "%";
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();
