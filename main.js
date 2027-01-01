const slots = {
  "nav-cv": Button(links.cv, "outline"),
  "hero-actions":
    Button({ label: "See projects", href: "#projects" }) +
    Button({ label: "Get in touch", href: "#contact" }, "outline"),
  "featured-projects": featuredProjects.map(FeaturedProject).join(""),
  "project-rows": projects.map(ProjectRow).join(""),
  "skill-rows": skills.map(SkillRow).join(""),
  "background-rows": background.map(BackgroundRow).join(""),
  "contact-actions": Button(links.email) + Button(links.cv, "outline"),
  "social-links": Link(links.github, "small") + Link(links.linkedin, "small"),
};

for (const [id, html] of Object.entries(slots)) {
  document.getElementById(id).innerHTML = html;
}

// Highlight the top bar link for the section being read
const navLinks = [...document.querySelectorAll('.nav-links > a[href^="#"]')];
const navSections = navLinks.map((link) => document.querySelector(link.hash));

const highlightSection = () => {
  const readingLine = window.innerHeight * 0.35;
  const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  // The last section can be too short to reach the reading line, so the page end counts as reaching it
  const current = atBottom
    ? navSections.length - 1
    : navSections.findLastIndex((section) => section.getBoundingClientRect().top <= readingLine);

  navLinks.forEach((link, i) => {
    if (i === current) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
};

window.addEventListener("scroll", highlightSection, { passive: true });
window.addEventListener("resize", highlightSection);
highlightSection();

startStage(document.getElementById("fall-demo"));

// The page takes on the colour of the scene in the middle of the screen
const sceneObserver = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      if (isIntersecting) document.body.dataset.scene = target.dataset.scene;
    }
  },
  { rootMargin: "-50% 0px -50% 0px" },
);
document.querySelectorAll("main [data-scene], .hero").forEach((scene) => sceneObserver.observe(scene));

// Project visuals play once, when they come into view
const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.add("revealed");
      revealObserver.unobserve(target);
    }
  },
  { threshold: 0.35 },
);
document.querySelectorAll("[data-reveal]").forEach((visual) => revealObserver.observe(visual));
