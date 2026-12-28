// Each component returns an HTML string. Values come only from data.js, so they are not escaped.

// An <a> without href is HTML's placeholder link: visible, but not clickable or focusable.
export const Link = ({ label, href }, className) =>
  `<a class="${className}"${href ? ` href="${href}"` : ""}>${label}</a>`;

export const Button = (link, style = "solid") => Link(link, `button button-${style}`);

export const Tag = (label) => `<li class="tag">${label}</li>`;

export const FeaturedProject = ({ title, context, text, stack, link, image }) => `
  <article class="featured">
    <picture class="featured-visual">
      ${image.mobileSrc ? `<source media="(max-width: 480px), (min-width: 900px) and (max-width: 1200px)" srcset="${image.mobileSrc}" />` : ""}
      <img src="${image.src}" alt="${image.alt}" width="640" height="440" />
    </picture>
    <div class="featured-text">
      <div>
        <h3 class="title">${title}</h3>
        <p class="small muted">${context}</p>
      </div>
      ${text.map((paragraph) => `<p>${paragraph}</p>`).join("")}
      <ul class="tags">${stack.map(Tag).join("")}</ul>
      ${Link(link, "text-link underlined")}
    </div>
  </article>`;

export const ProjectRow = ({ title, context, text, stack, link }) => `
  <article class="row project-row">
    <div>
      <h3 class="subtitle">${title}</h3>
      <p class="small muted">${context}</p>
    </div>
    <p>${text}</p>
    <div class="project-row-meta">
      <p class="small muted">${stack.join(", ")}</p>
      ${Link(link, "text-link")}
    </div>
  </article>`;

export const SkillRow = ({ area, items }) => `
  <div class="row skill-row">
    <dt class="label muted">${area}</dt>
    <dd class="subtitle">${items.join(", ")}</dd>
  </div>`;

export const BackgroundRow = ({ label, title, text }) => `
  <article class="row background-row">
    <p class="label muted">${label}</p>
    <div>
      <h3 class="subtitle">${title}</h3>
      <p>${text}</p>
    </div>
  </article>`;
