// Each component returns an HTML string. Values come only from data.js, so they are not escaped.

// An <a> without href is HTML's placeholder link: visible, but not clickable or focusable.
const Link = ({ label, href }, className) =>
  `<a class="${className}"${href ? ` href="${href}"` : ""}>${label}</a>`;

const Button = (link, style = "solid") => Link(link, `button button-${style}`);

const Tag = (label) => `<li class="tag">${label}</li>`;

// One frame per staged fall in the test. The last one is the miss: the person is partly out of frame.
const FallsVisual = () => `
  <div class="falls" role="img" aria-label="17 camera frames of falling people. 16 are marked as detected, one is not.">
    ${Array.from({ length: 17 }, (_, i) => {
      const missed = i === 16;
      const progress = [1, 0.45, 0.8, 0.25, 0.9, 0.6][(i * 5 + Math.floor(i / 6)) % 6];
      const pose = mixPose(POSES.stumble, POSES.lying, missed ? 0.7 : progress);
      return `<svg class="${missed ? "missed" : ""}" style="--i: ${i}" viewBox="${missed ? "112 -152 230 160" : "-32 -152 230 160"}">${StillFigure(pose)}</svg>`;
    }).join("")}
  </div>`;

// startStage in figure.js brings this to life
const FallDemo = () => `
  <div class="demo" id="fall-demo" data-state="normal">
    <div class="demo-text">
      <h4 class="subtitle">Try it yourself</h4>
      <p>Push the figure over, and the fall is confirmed once it has been lying down for two seconds. Make it bend down, and the detector lets it go.</p>
      <div class="actions">
        <button class="button button-solid" type="button" data-move="fall">Push the figure</button>
        <button class="button button-outline" type="button" data-move="bend">Make it bend down</button>
      </div>
      <p class="readings small muted">
        <span>Torso <b data-part="torso">0°</b></span>
        <span>Legs <b data-part="legs">0°</b></span>
        <span>from upright</span>
      </p>
      <p class="small muted">These are the project’s confirmation rules, running on a drawing instead of a camera.</p>
    </div>
    <div class="stage">
      <p class="status label" data-part="status" role="status">Normal</p>
      <svg class="figure" viewBox="-95 -200 290 202" role="img" aria-label="A figure with a pixelated face, tracked by a fall detector">
        <path class="trunk" data-part="trunk" />
        <path class="limbs" data-part="limbs" />
        <path class="bones" data-part="bones" />
        <path class="dots" data-part="dots" />
        <g class="face" data-part="face"></g>
        <path class="frame" data-part="frame" />
      </svg>
    </div>
  </div>`;

const BusRow = ({ name, seconds }) => `
  <div class="bus-row" style="--share: ${seconds / 224}">
    <p><span class="label">${name}</span> <span class="bus-seconds">${seconds} s</span></p>
    <div class="road">
      <svg class="bus" viewBox="0 0 64 34" aria-hidden="true">
        <rect width="64" height="27" rx="6" />
        <path d="M6 6h11v9H6zM20 6h11v9H20zM34 6h11v9H34zM48 6h10v14H48z" />
        <circle cx="15" cy="27" r="6" /><circle cx="48" cy="27" r="6" />
      </svg>
    </div>
  </div>`;

const BusesVisual = () => `
  <div class="buses">
    ${BusRow({ name: "Timetable", seconds: 224 })}
    ${BusRow({ name: "My model", seconds: 112 })}
  </div>`;

const visuals = { falls: FallsVisual, buses: BusesVisual };
const demos = { falls: FallDemo };

const FeaturedProject = ({ title, context, text, result, stack, link, visual }) => `
  <article class="featured featured-${visual}" data-scene="${visual}">
    <header>
      <h3 class="title">${title}</h3>
      <p class="small muted">${context}</p>
    </header>
    <div class="featured-visual" data-reveal>
      <p class="result"><strong class="display">${result.value}</strong> ${result.label}</p>
      ${visuals[visual]()}
    </div>
    <div class="featured-text">
      ${text.map(({ label, body }) => `<div><h4 class="label">${label}</h4><p>${body}</p></div>`).join("")}
      <ul class="tags">${stack.map(Tag).join("")}</ul>
      ${Link(link, "text-link underlined")}
    </div>
    ${demos[visual]?.() ?? ""}
  </article>`;

const ProjectRow = ({ title, context, text, stack, link }) => `
  <article class="row project-row">
    <div>
      <h3 class="subtitle">${title}</h3>
      <p class="small muted">${context}</p>
    </div>
    <p>${text}</p>
    <div class="project-row-meta">
      <p class="small muted">${stack.join(", ")}</p>
      ${link ? Link(link, "text-link") : ""}
    </div>
  </article>`;

const SkillRow = ({ area, items }) => `
  <div class="row skill-row">
    <dt class="label muted">${area}</dt>
    <dd class="subtitle">${items.join(", ")}</dd>
  </div>`;

const BackgroundRow = ({ label, title, text }) => `
  <article class="row background-row">
    <p class="label muted">${label}</p>
    <div>
      <h3 class="subtitle">${title}</h3>
      ${text ? `<p>${text}</p>` : ""}
    </div>
  </article>`;
