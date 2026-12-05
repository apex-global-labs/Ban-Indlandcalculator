import { polygonArea } from "./calculations.js";

const SVG_NS = "http://www.w3.org/2000/svg";

export function createPlotDesigner({ form, getVertexCount, t, onEdit }) {
  let section = null;
  let svg = null;
  let status = null;
  let dragIndex = null;
  let transform = null;

  function readVertices() {
    const count = getVertexCount();
    const points = [];
    for (let index = 1; index <= count; index += 1) {
      const x = form.elements.namedItem("x" + index)?.value ?? "";
      const y = form.elements.namedItem("y" + index)?.value ?? "";
      if (x.trim() === "" || y.trim() === "" || !Number.isFinite(Number(x)) || !Number.isFinite(Number(y))) return [];
      points.push({ x: Number(x), y: Number(y) });
    }
    return points;
  }

  function addSvg(tag, attributes = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, String(value));
    return node;
  }

  function render() {
    if (!svg || !status) return;
    svg.replaceChildren();
    const defs = addSvg("defs");
    const pattern = addSvg("pattern", { id: "plot-grid", width: 25, height: 25, patternUnits: "userSpaceOnUse" });
    pattern.append(addSvg("path", { d: "M 25 0 L 0 0 0 25", class: "plot-grid-line" }));
    defs.append(pattern);
    svg.append(defs, addSvg("rect", { width: 600, height: 400, fill: "url(#plot-grid)" }));

    const vertices = readVertices();
    if (vertices.length !== getVertexCount()) {
      transform = null;
      status.textContent = t("plotEmpty");
      return;
    }

    let invalid = false;
    try { polygonArea(vertices); } catch { invalid = true; }

    const xs = vertices.map(point => point.x);
    const ys = vertices.map(point => point.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    const scale = 320 / Math.max(maxX - minX, maxY - minY, 1);
    const midX = (minX + maxX) / 2, midY = (minY + maxY) / 2;
    transform = { scale, midX, midY };
    const projected = vertices.map(point => ({
      x: 300 + (point.x - midX) * scale,
      y: 200 - (point.y - midY) * scale
    }));

    const shape = addSvg("polygon", {
      points: projected.map(point => point.x + "," + point.y).join(" "),
      class: invalid ? "plot-shape plot-shape-invalid" : "plot-shape"
    });
    svg.append(shape);

    projected.forEach((point, index) => {
      const hit = addSvg("circle", {
        cx: point.x, cy: point.y, r: 30, class: "plot-vertex-hit",
        "data-vertex-index": index, "aria-hidden": "true", focusable: "false"
      });
      const handle = addSvg("circle", {
        cx: point.x, cy: point.y, r: 10, class: "plot-vertex",
        "data-vertex-index": index, tabindex: 0, role: "button",
        "aria-label": t("vertexNumber") + " " + (index + 1) + ": X " + vertices[index].x + ", Y " + vertices[index].y
      });
      const label = addSvg("text", { x: point.x + 13, y: point.y - 13, class: "plot-vertex-label" });
      label.textContent = String(index + 1);
      svg.append(hit, handle, label);
    });

    status.textContent = invalid ? t("plotInvalid") : t("plotReady");
  }

  function onPointerDown(event) {
    const handle = event.target.closest?.(".plot-vertex, .plot-vertex-hit");
    if (!handle) return;
    const index = Number(handle.dataset.vertexIndex);
    if (!Number.isInteger(index) || index < 0 || index >= getVertexCount()) return;
    dragIndex = index;
    event.preventDefault();
    try { svg.setPointerCapture(event.pointerId); } catch {}
  }

  function onPointerMove(event) {
    if (dragIndex === null || !transform) return;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (event.clientX - rect.left) * 600 / rect.width;
    const py = (event.clientY - rect.top) * 400 / rect.height;
    const x = form.elements.namedItem("x" + (dragIndex + 1));
    const y = form.elements.namedItem("y" + (dragIndex + 1));
    if (!x || !y) return;
    x.value = String(Number((transform.midX + (px - 300) / transform.scale).toFixed(4)));
    y.value = String(Number((transform.midY - (py - 200) / transform.scale).toFixed(4)));
    onEdit();
    render();
  }

  function onPointerEnd() {
    dragIndex = null;
  }

  function onKeyDown(event) {
    const handle = event.target.closest?.(".plot-vertex[data-vertex-index]");
    if (!handle || !["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const index = Number(handle.dataset.vertexIndex);
    const step = event.shiftKey ? 10 : 1;
    const x = form.elements.namedItem("x" + (index + 1));
    const y = form.elements.namedItem("y" + (index + 1));
    if (!x || !y) return;
    if (event.key === "ArrowLeft") x.value = String(Number(x.value) - step);
    if (event.key === "ArrowRight") x.value = String(Number(x.value) + step);
    if (event.key === "ArrowUp") y.value = String(Number(y.value) + step);
    if (event.key === "ArrowDown") y.value = String(Number(y.value) - step);
    onEdit();
    render();
    svg.querySelector('.plot-vertex[data-vertex-index="' + index + '"]')?.focus();
  }

  function mount() {
    section?.remove();
    section = document.createElement("section");
    section.className = "plot-designer";
    section.setAttribute("aria-labelledby", "plot-designer-title");
    const heading = document.createElement("h3");
    heading.id = "plot-designer-title";
    heading.textContent = t("plotDesigner");
    const hint = document.createElement("p");
    hint.className = "plot-designer-hint";
    hint.textContent = t("plotHint");
    const keyboardHint = document.createElement("p");
    keyboardHint.className = "plot-keyboard-hint";
    keyboardHint.textContent = t("plotKeyboardHint");
    svg = addSvg("svg", { id: "plot-canvas", viewBox: "0 0 600 400", role: "group", "aria-labelledby": "plot-designer-title" });
    status = document.createElement("p");
    status.id = "plot-status";
    status.className = "plot-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    const notice = document.createElement("small");
    notice.className = "plot-disclaimer";
    notice.textContent = t("plotNotice");
    section.append(heading, hint, keyboardHint, svg, status, notice);
    form.append(section);
    svg.addEventListener("pointerdown", onPointerDown);
    svg.addEventListener("pointermove", onPointerMove);
    svg.addEventListener("pointerup", onPointerEnd);
    svg.addEventListener("pointercancel", onPointerEnd);
    svg.addEventListener("lostpointercapture", onPointerEnd);
    svg.addEventListener("keydown", onKeyDown);
    render();
  }

  return { mount, update: render };
}
