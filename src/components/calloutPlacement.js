const LABEL_RISE = 80;
const LABEL_REACH = 90;
const LABEL_GAP = 8;
const EDGE_PADDING = 12;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function chooseDirection(anchorX, labelWidth, width) {
  const needed = LABEL_REACH + LABEL_GAP + labelWidth + EDGE_PADDING;
  const fitsRight = anchorX + needed <= width;
  const fitsLeft = anchorX - needed >= 0;

  if (fitsRight && fitsLeft) return anchorX < width / 2 ? -1 : 1;
  if (fitsRight) return 1;
  if (fitsLeft) return -1;
  return anchorX < width / 2 ? 1 : -1;
}

export function computeCalloutPlacement(anchor, labelWidth, width, height) {
  const direction = chooseDirection(anchor.x, labelWidth, width);
  const reach = Math.min(LABEL_REACH, Math.max(24, width * 0.12));

  const elbowX = anchor.x + direction * reach * 0.45;
  const elbowY = clamp(anchor.y - LABEL_RISE, EDGE_PADDING + 20, height - EDGE_PADDING);
  const minEnd = EDGE_PADDING + (direction < 0 ? labelWidth + LABEL_GAP : 0);
  const maxEnd = width - EDGE_PADDING - (direction > 0 ? labelWidth + LABEL_GAP : 0);
  const endX = clamp(anchor.x + direction * reach, minEnd, maxEnd);

  return { pointsLeft: direction < 0, elbowX, elbowY, endX };
}

export function renderCallout(element, anchor, title, width, height) {
  const line = element.querySelector(".callout__line");
  const dot = element.querySelector(".callout__dot");
  const pulse = element.querySelector(".callout__pulse");
  const label = element.querySelector(".callout__label");

  if (label.textContent !== title) label.textContent = title;
  const placement = computeCalloutPlacement(anchor, label.offsetWidth, width, height);

  dot.setAttribute("cx", anchor.x);
  dot.setAttribute("cy", anchor.y);
  pulse.setAttribute("cx", anchor.x);
  pulse.setAttribute("cy", anchor.y);
  line.setAttribute(
    "points",
    `${anchor.x},${anchor.y} ${placement.elbowX},${placement.elbowY} ${placement.endX},${placement.elbowY}`
  );

  label.style.top = `${placement.elbowY}px`;
  label.style.left = `${placement.endX}px`;
  label.classList.toggle("is-left", placement.pointsLeft);
}
