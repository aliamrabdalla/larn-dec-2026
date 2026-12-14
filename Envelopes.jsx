import React, { useLayoutEffect, useRef } from "react";
import "./Envelopes.css";
import christmasSprig from "./artwork/fir-impression.png";

const POST = `${import.meta.env.BASE_URL}art/post/`;
const END = 5.25;
const PULL = 0.85;
const themes = {
  birthday: { name: "birthday", imprint: "❧", impression: POST + "bird-impression.png" },
  anniversary: { name: "anniversary", imprint: "✿", impression: POST + "flower-impression.png" },
  christmas: { name: "Christmas", imprint: "✧", impression: christmasSprig },
};

export function impressionFor(occasion) {
  return themes[occasion].impression;
}

// The hinge, extraction and pop-up timing follows Kedhareswer Naidu's
// Sealed Popup Letter. See public/art/post/LICENSE.txt.
const clamp = (value) => Math.min(1, Math.max(0, value));
function ease(value) {
  const x = clamp(value);
  return x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
}
function release(value) {
  return 1 - (1 - clamp(value)) ** 3;
}
function setPose(node, time, paper, geometry) {
  const approach = ease(time / 0.36);
  const crack = release((time - 0.38) / 0.31);
  const flap = ease((time - 0.64) / 0.86);
  const pull = ease((time - 1.68) / 1.12);
  // The pocket holds still until the entire card clears its horizontal mouth.
  const exit = ease((time - 3.12) / 0.58);
  const open = ease((time - 3.52) / 0.91);
  const reveal = ease((time - 3.68) / 0.55);
  const settle = ease((time - 4.40) / (END - 4.40));
  const fade = ease((time - (END - 0.35)) / 0.35);
  const props = node.style;
  props.setProperty("--post-origin-x", `${geometry.originX * (1 - approach)}px`);
  props.setProperty("--post-origin-y", `${geometry.originY * (1 - approach)}px`);
  props.setProperty("--post-origin-scale", 1 + (geometry.originScale - 1) * (1 - approach));
  props.setProperty("--post-crack", `${crack * 8}%`);
  props.setProperty("--post-crack-angle", `${crack * 5}deg`);
  props.setProperty("--post-flap", `${flap * 166}deg`);
  props.setProperty("--post-flap-stack", flap > 0.5 ? "1" : "4");
  props.setProperty("--post-envelope-y", `${exit * 100}%`);
  props.setProperty("--post-env-opacity", 1 - ease((time - 3.15) / 0.48));
  props.setProperty("--post-card-y", `${-PULL * 100 * pull}%`);
  // From its bottom crease the cover swings out toward the viewer, then down.
  props.setProperty("--post-cover-angle", `${-open * (163 + settle * 17)}deg`);
  props.setProperty("--post-cover-shade", Math.sin(open * Math.PI) * 0.24);
  props.setProperty("--post-popup", `${-(1 - reveal) * 72}deg`);
  props.setProperty("--post-reveal", reveal);
  props.setProperty("--post-handoff", 1 - fade);
  if (paper) {
    if (reveal > 0 && !paper.hasAttribute("data-scene-visible")) {
      paper.setAttribute("data-scene-visible", "");
    }
    const { dx, dy, scale, sceneHeight, paperHeight, closedLeafHeight } = geometry;
    const openLeafHeight = scale * sceneHeight;
    props.setProperty("--post-leaf-height", `${closedLeafHeight + (openLeafHeight - closedLeafHeight) * open}px`);
    const remaining = 1 - settle;
    const readerScale = 1 + (scale - 1) * remaining;
    paper.style.transform = `translate(${dx * remaining}px, ${dy * remaining}px) scale(${readerScale})`;
    paper.style.opacity = String(reveal);
    paper.style.clipPath = `inset(0 0 ${Math.max(0, paperHeight - sceneHeight) * (1 - fade)}px 0)`;
    props.setProperty("--post-interior", 1 - reveal);
    props.setProperty("--post-align-x", `${-dx * settle}px`);
    props.setProperty("--post-align-y", `${-dy * settle}px`);
    props.setProperty("--post-align-scale", readerScale / scale);
  }
}

function Wax({ part }) {
  return (
    <span className={`post-wax post-wax--${part}`} aria-hidden="true">
      <span className="post-wax-print"><i>L</i></span>
    </span>
  );
}

function Card({ children, theme }) {
  return (
    <span className="post-card-travel">
      <span className="post-folded-card">
        <span className="post-back-leaf">
          <span className="post-stationery-rule" />
          <span className="post-inside-art">{children}</span>
        </span>
        <span className="post-front-leaf">
          <span className="post-cover-outside">
            <span className="post-stationery-rule" />
            <img className="post-cover-print" src={theme.impression} alt="" />
            <i>For Lauren</i>
          </span>
          <span className="post-cover-inside"><span className="post-stationery-rule" /></span>
        </span>
      </span>
    </span>
  );
}

function Paper({ occasion, animate = false, children, artRef }) {
  const theme = themes[occasion] || themes.birthday;
  const images = {
    "--post-kraft": `url("${POST}kraft.webp")`,
    "--post-liner": `url("${POST}liner.webp")`,
    "--post-sheet": `url("${POST}sheet.webp")`,
    "--post-seal": `url("${POST}seal.webp")`,
  };
  return (
    <span className="post-object" data-post-theme={occasion} style={images} ref={artRef} aria-hidden="true">
      <span className="post-moving post-back" />
      {animate && <Card theme={theme}>{children}</Card>}
      <span className="post-moving post-pocket">
        {animate && <span className="post-pocket-mouth" />}
        <span className="post-side post-side--left" />
        <span className="post-side post-side--right" />
        <span className="post-bottom-shadow"><span className="post-bottom" /></span>
        <img className="post-impression" src={theme.impression} alt="" />
      </span>
      <span className="post-moving post-flap-travel">
        <span className="post-flap">
          <span className="post-flap-front">
            <span className="post-flap-shape"><span className="post-flap-paper" /></span>
            <Wax part="top" />
          </span>
          <span className="post-flap-lining" />
        </span>
      </span>
      <span className="post-moving post-seal-pocket"><Wax part="bottom" /></span>
    </span>
  );
}

export function Envelope({ occasion, locked, onOpen, opening }) {
  const theme = themes[occasion] || themes.birthday;
  return (
    <button type="button" className="post-envelope" disabled={locked || opening}
      aria-label={`${locked ? "Sealed" : "Open"} ${theme.name} letter`} onClick={onOpen}>
      <Paper occasion={occasion} />
    </button>
  );
}

export function Opening({ occasion, onComplete, readerRef, originRect, children }) {
  const art = useRef(null);
  const stage = useRef(null);
  const done = useRef(onComplete);
  useLayoutEffect(() => { done.current = onComplete; }, [onComplete]);
  useLayoutEffect(() => {
    let frame;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const paper = readerRef?.current || null;
    const saved = paper ? ["transform", "transformOrigin", "opacity", "clipPath", "willChange"]
      .map(name => [name, paper.style[name]]) : [];
    let geometry;
    function measure() {
      const envelope = stage.current.getBoundingClientRect();
      geometry = {
        originX: originRect ? originRect.left - envelope.left : 0,
        originY: originRect ? originRect.top - envelope.top : 0,
        originScale: originRect ? originRect.width / envelope.width : 1,
      };
      if (!paper) return;
      const previous = paper.style.transform;
      paper.style.transform = "none";
      const target = paper.getBoundingClientRect();
      const card = art.current.querySelector(".post-folded-card");
      geometry.dx = envelope.left + card.offsetLeft - target.left;
      geometry.dy = envelope.top + card.offsetTop - envelope.height * PULL - target.top;
      geometry.scale = card.offsetWidth / Math.max(target.width, 1);
      const scene = paper.querySelector(".scene");
      geometry.sceneHeight = scene
        ? scene.getBoundingClientRect().bottom - target.top
        : envelope.height * 0.73 / geometry.scale;
      geometry.closedLeafHeight = Math.min(envelope.height * 0.76, geometry.scale * geometry.sceneHeight);
      geometry.paperHeight = paper.offsetHeight;
      paper.style.transform = previous;
    }
    if (paper) {
      paper.removeAttribute("data-scene-visible");
      paper.style.transformOrigin = "top left";
      paper.style.willChange = "transform, opacity";
    }
    measure();
    setPose(art.current, 0, paper, geometry);
    const start = performance.now();
    function animate(now) {
      if (!art.current) return;
      const time = reduced.matches ? END : Math.min(END, (now - start) / 1000);
      setPose(art.current, time, paper, geometry);
      if (time < END) {
        frame = requestAnimationFrame(animate);
      } else {
        done.current?.();
      }
    }
    const observer = new ResizeObserver(measure);
    observer.observe(stage.current);
    if (paper) observer.observe(paper);
    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      for (const [name, value] of saved) paper.style[name] = value;
      paper?.removeAttribute("data-scene-visible");
    };
  }, [occasion, readerRef, originRect]);
  const fallback = themes[occasion]?.name === "birthday"
    ? <img src={`${import.meta.env.BASE_URL}art/birthday/blueberry-pair.webp`} alt="" />
    : <i>{themes[occasion]?.imprint}</i>;
  return (
    <div className="post-opening" role="status" aria-label={`Opening the ${themes[occasion]?.name || ""} letter`}>
      <div className="post-opening-size" ref={stage}>
        <Paper occasion={occasion} animate artRef={art}>{children || (!readerRef && fallback)}</Paper>
      </div>
    </div>
  );
}
