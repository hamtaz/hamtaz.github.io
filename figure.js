// The stick figure in the fall detection project and the fall detector that watches it.
// Poses are joint angles in degrees. Limbs: 0 points down, 90 points right. Torso: 0 is upright.

const POSES = {
  stand: { x: 0, y: -86, torso: 0, width: 1, thighs: [-3, 3], shins: [-2, 2], upperArms: [-12, 12], forearms: [-5, 5] },
  stumble: { x: 24, y: -76, torso: 38, width: 0.7, thighs: [-34, 12], shins: [-48, -12], upperArms: [-70, 105], forearms: [-95, 130] },
  lying: { x: 74, y: -15, torso: 91, width: 0.4, thighs: [-97, -82], shins: [-84, -91], upperArms: [128, 72], forearms: [80, 92] },
  kneel: { x: 38, y: -47, torso: 32, width: 0.7, thighs: [-12, 62], shins: [-88, -4], upperArms: [20, 48], forearms: [35, 30] },
  bend: { x: -12, y: -77, torso: 82, width: 0.6, thighs: [22, 27], shins: [-8, -6], upperArms: [4, -4], forearms: [8, 0] },
};

// Each step: [seconds to get there, pose, seconds to stay]
const MOVES = {
  fall: [[0.35, "stumble", 0], [0.42, "lying", 3.6], [0.9, "kneel", 0.25], [0.8, "stand", 0]],
  bend: [[0.6, "bend", 1.5], [0.8, "stand", 0]],
};

const mix = (a, b, t) =>
  Array.isArray(a) ? a.map((v, i) => mix(v, b[i], t)) : a + (b - a) * t;

const mixPose = (a, b, t) =>
  Object.fromEntries(Object.keys(a).map((key) => [key, mix(a[key], b[key], t)]));

const limb = ([x, y], angle, length) => {
  const rad = (angle * Math.PI) / 180;
  return [x + Math.sin(rad) * length, Math.min(y + Math.cos(rad) * length, -4)];
};

// Returns the joints of a pose. y = 0 is the floor.
const getJoints = (pose) => {
  const hip = [pose.x, pose.y];
  const rad = (pose.torso * Math.PI) / 180;
  const along = (up, side) => [
    hip[0] + Math.sin(rad) * up + Math.cos(rad) * side * pose.width,
    Math.min(hip[1] - Math.cos(rad) * up + Math.sin(rad) * side * pose.width, -4),
  ];
  const sides = [-1, 1];
  const shoulders = sides.map((s) => along(52, s * 19));
  const hips = sides.map((s) => along(0, s * 10));
  const elbows = shoulders.map((p, i) => limb(p, pose.upperArms[i], 27));
  const knees = hips.map((p, i) => limb(p, pose.thighs[i], 41));
  return {
    head: along(80, 0),
    neck: along(52, 0),
    hip,
    shoulders,
    hips,
    elbows,
    wrists: elbows.map((p, i) => limb(p, pose.forearms[i], 25)),
    knees,
    ankles: knees.map((p, i) => limb(p, pose.shins[i], 40)),
  };
};

const line = (...points) => `M${points.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L")}`;

const bodyPaths = (j) => ({
  trunk: line(j.neck, j.hip),
  limbs: [0, 1]
    .map((i) => line(j.shoulders[i], j.elbows[i], j.wrists[i]) + line(j.hips[i], j.knees[i], j.ankles[i]))
    .join(""),
});

// A 5 by 5 mosaic instead of a face, as in the real project
const Mosaic = ([x, y], size = 6) =>
  Array.from({ length: 25 }, (_, i) => {
    const shade = [0.55, 0.9, 0.35, 0.7, 1][(i * 7 + Math.floor(i / 5) * 3) % 5];
    return `<rect x="${x + ((i % 5) - 2.5) * size}" y="${y + (Math.floor(i / 5) - 2.5) * size}" width="${size + 0.3}" height="${size + 0.3}" opacity="${shade}" />`;
  }).join("");

const StillFigure = (pose) => {
  const joints = getJoints(pose);
  const { trunk, limbs } = bodyPaths(joints);
  return `<path class="trunk" d="${trunk}" /><path class="limbs" d="${limbs}" /><g class="face">${Mosaic(joints.head)}</g>`;
};

// The confirmation rules from section 3.3 of the project report. The real system starts
// "checking" when its trained classifier fires; here a fast downward hip movement stands in for it.
const createDetector = () => {
  let state = "normal";
  let since = 0;
  let lyingSince = null;
  let uprightSince = null;
  let lastHip = null;

  const enter = (next, now) => {
    state = next;
    since = now;
    lyingSince = uprightSince = null;
  };

  return ({ hip, neck, ankles }, now, dt) => {
    const ankle = mix(ankles[0], ankles[1], 0.5);
    const fromVertical = (top, bottom) =>
      (Math.atan2(Math.abs(top[0] - bottom[0]), bottom[1] - top[1]) * 180) / Math.PI;
    const torso = fromVertical(neck, hip);
    const legs = fromVertical(hip, ankle);
    const hipSpeed = lastHip === null || !dt ? 0 : (hip[1] - lastHip) / dt;
    lastHip = hip[1];

    if (state === "normal" && hipSpeed > 8 && torso > 30) enter("checking", now);
    else if (state === "checking") {
      lyingSince = legs > 60 ? (lyingSince ?? now) : null;
      if (lyingSince !== null && now - lyingSince >= 2) enter("fallen", now);
      else if (torso < 30 || (legs < 40 && now - since >= 1) || now - since >= 8) enter("normal", now);
    } else if (state === "fallen") {
      uprightSince = torso < 30 && legs < 40 ? (uprightSince ?? now) : null;
      if (uprightSince !== null && now - uprightSince >= 3) enter("normal", now);
    }
    return { state, torso, legs };
  };
};

const STATUS = {
  normal: "Normal",
  checking: "Checking",
  fallen: "Fall confirmed, alert sent",
};

const startStage = (stage) => {
  const find = (name) => stage.querySelector(`[data-part="${name}"]`);
  const parts = Object.fromEntries(
    ["trunk", "limbs", "bones", "dots", "face", "frame", "status", "torso", "legs"].map((n) => [n, find(n)]),
  );
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const detect = createDetector();
  let pose = POSES.stand;
  let queue = [];
  let step = null;
  let clock = 0;
  let last = null;
  let visible = false;
  let shownState = null;

  const play = (move) => {
    queue = [...MOVES[move]];
    step = null;
  };

  const advance = () => {
    if (!step && queue.length) {
      const [duration, target, hold] = queue.shift();
      step = { from: pose, to: POSES[target], start: clock, duration, hold };
    }
    if (!step) return;
    const t = Math.min((clock - step.start) / step.duration, 1);
    // Falls speed up, everything else eases in and out
    const eased = step.to === POSES.lying ? t * t : t * t * (3 - 2 * t);
    pose = mixPose(step.from, step.to, eased);
    if (clock - step.start >= step.duration + step.hold) step = null;
  };

  const draw = (dt) => {
    const breath = calm.matches || step ? 0 : Math.sin(clock * 1.8) * 0.8;
    const j = getJoints({ ...pose, y: pose.y + breath });
    const { trunk, limbs } = bodyPaths(j);
    parts.trunk.setAttribute("d", trunk);
    parts.limbs.setAttribute("d", limbs);
    parts.bones.setAttribute("d", line(j.shoulders[0], j.shoulders[1], j.hips[1], j.hips[0], j.shoulders[0]) + limbs);
    const points = [j.shoulders, j.elbows, j.wrists, j.hips, j.knees, j.ankles].flat();
    parts.dots.setAttribute("d", points.map(([x, y]) => `M${x.toFixed(1)} ${y.toFixed(1)}h0`).join(""));
    parts.face.setAttribute("transform", `translate(${j.head.map((v) => v.toFixed(1)).join(" ")})`);

    const all = [...points, [j.head[0] - 16, j.head[1] - 16], [j.head[0] + 16, j.head[1] + 16]];
    const xs = all.map((p) => p[0]);
    const ys = all.map((p) => p[1]);
    const [l, r, t, b] = [Math.min(...xs) - 16, Math.max(...xs) + 16, Math.min(...ys) - 12, 0];
    const c = 14;
    parts.frame.setAttribute(
      "d",
      line([l, t + c], [l, t], [l + c, t]) + line([r - c, t], [r, t], [r, t + c]) +
        line([r, b - c], [r, b], [r - c, b]) + line([l + c, b], [l, b], [l, b - c]),
    );

    // The label rides on the top left corner of the frame
    const [vx, vy, vw, vh] = [-95, -200, 290, 202];
    parts.status.style.left = `${((l - vx) / vw) * 100}%`;
    parts.status.style.bottom = `${((vy + vh - t) / vh) * 100}%`;

    const { state, torso, legs } = detect(j, clock, dt);
    parts.torso.textContent = `${Math.round(torso)}°`;
    parts.legs.textContent = `${Math.round(legs)}°`;
    if (state !== shownState) {
      shownState = state;
      stage.dataset.state = state;
      parts.status.textContent = STATUS[state];
    }
  };

  const tick = (ms) => {
    if (!visible) return;
    const dt = last === null ? 0 : Math.min((ms - last) / 1000, 0.05);
    last = ms;
    clock += dt;
    advance();
    draw(dt);
    requestAnimationFrame(tick);
  };

  parts.face.innerHTML = Mosaic([0, 0]);
  draw(0);

  let touched = false;
  stage.querySelectorAll("[data-move]").forEach((button) =>
    button.addEventListener("click", () => {
      touched = true;
      play(button.dataset.move);
    }),
  );

  // Only animate while the figure is on screen
  const figure = stage.querySelector(".figure");
  new IntersectionObserver(
    ([entry]) => {
      const wasVisible = visible;
      visible = entry.isIntersecting;
      if (visible && !wasVisible) {
        last = null;
        requestAnimationFrame(tick);
      }
      // Show the idea once, unless the visitor got there first or prefers less motion
      if (entry.intersectionRatio >= 0.9 && !touched && !calm.matches) {
        touched = true;
        play("fall");
      }
    },
    { threshold: [0, 0.9] },
  ).observe(figure);
};
