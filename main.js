import { background, featuredProjects, links, projects, skills } from "./data.js";
import { BackgroundRow, Button, FeaturedProject, Link, ProjectRow, SkillRow } from "./components.js";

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
