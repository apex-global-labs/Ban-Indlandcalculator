const SVG_NS = "http://www.w3.org/2000/svg";

function svgNode(name, attributes = {}, text = "") {
  const node = document.createElementNS(SVG_NS, name);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
  if (text) node.textContent = text;
  return node;
}

function safeNumber(value) {
  return Number.isFinite(value) ? Number(value.toFixed(2)) : 0;
}

export function mountPlot3D(container, getPoints, getAreaText, getLanguage, form, validatePoints) {
  if (!container || typeof getPoints !== "function" || !form) return () => {};
  const labels = () => getLanguage() === "en"
    ? {heading:"Interactive 3D plot preview",hint:"Visual approximation from the entered 2D coordinates; not a survey or legal boundary.",rotation:"Rotate",zoom:"Zoom",depth:"Extrusion depth",partitions:"Show partition colours",reset:"Reset view",empty:"Enter valid, non-crossing polygon coordinates to preview the plot.",partitionNote:"Partition colours are shown for convex polygons only.",area:"Displayed calculator result",dimensions:"Coordinate span",metres:"m",keyHelp:"Use arrow keys to rotate and zoom; plus/minus changes depth; Home resets.",on:"On",off:"Off"}
    : getLanguage() === "hi"
      ? {heading:"इंटरैक्टिव 3D प्लॉट पूर्वावलोकन",hint:"दर्ज 2D निर्देशांकों पर आधारित अनुमानित दृश्य; यह सर्वेक्षण या कानूनी सीमा नहीं है।",rotation:"घुमाएँ",zoom:"ज़ूम",depth:"ऊँचाई",partitions:"हिस्सों के रंग दिखाएँ",reset:"दृश्य रीसेट करें",empty:"प्लॉट देखने के लिए वैध और बिना स्वयं को काटने वाले बहुभुज निर्देशांक दर्ज करें।",partitionNote:"हिस्सों के रंग केवल उत्तल बहुभुजों में दिखते हैं।",area:"कैलकुलेटर का प्रदर्शित परिणाम",dimensions:"निर्देशांक का विस्तार",metres:"m",keyHelp:"घुमाने और ज़ूम करने के लिए तीर कुंजियाँ; ऊँचाई के लिए plus/minus; रीसेट के लिए Home।",on:"चालू",off:"बंद"}
      : {heading:"ইন্টারঅ্যাকটিভ 3D জমির preview",hint:"প্রদত্ত 2D স্থানাঙ্কের আনুমানিক দৃশ্য; এটি জরিপ বা আইনি সীমানা নয়।",rotation:"ঘোরান",zoom:"জুম",depth:"উচ্চতা",partitions:"ভাগের রং দেখান",reset:"ভিউ রিসেট",empty:"জমির preview দেখতে বৈধ, পরস্পর না-কাটা বহুভুজের স্থানাঙ্ক দিন।",partitionNote:"ভাগের রং শুধু উত্তল বহুভুজে দেখানো হয়।",area:"ক্যালকুলেটরের প্রদর্শিত ফল",dimensions:"স্থানাঙ্কের বিস্তার",metres:"মি",keyHelp:"ঘোরানো ও জুমের জন্য Arrow keys; উচ্চতার জন্য plus/minus; রিসেটের জন্য Home।",on:"চালু",off:"বন্ধ"};
  let rotation = 35, zoom = 100, depth = 42, partitions = true;
  const shell = document.createElement("section");
  shell.className = "plot-3d-preview";
  shell.setAttribute("aria-labelledby", "plot-3d-heading");
  const heading = document.createElement("h4");
  heading.id = "plot-3d-heading";
  const hint = document.createElement("p");
  hint.className = "plot-3d-hint";
  const controls = document.createElement("div");
  controls.className = "plot-3d-controls";
  const stage = document.createElement("div");
  stage.className = "plot-3d-stage";
  stage.tabIndex = 0;
  stage.setAttribute("role", "group");
  const status = document.createElement("p");
  status.className = "plot-3d-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  const fields = [
    ["rotation", 0, 360, 1, () => rotation, value => rotation = value],
    ["zoom", 70, 140, 5, () => zoom, value => zoom = value],
    ["depth", 12, 80, 2, () => depth, value => depth = value]
  ];
  const inputs = new Map();
  for (const [key, min, max, step, getter, setter] of fields) {
    const wrap = document.createElement("label");
    wrap.className = "plot-3d-control";
    const text = document.createElement("span");
    const input = document.createElement("input");
    input.type = "range";
    input.min = String(min);
    input.max = String(max);
    input.step = String(step);
    input.value = String(getter());
    input.addEventListener("input", () => { setter(Number(input.value)); render(); });
    wrap.append(text, input);
    controls.append(wrap);
    inputs.set(key, {text, input});
  }
  const partitionLabel = document.createElement("label");
  partitionLabel.className = "plot-3d-toggle";
  const partitionInput = document.createElement("input");
  partitionInput.type = "checkbox";
  partitionInput.checked = true;
  partitionInput.addEventListener("change", () => { partitions = partitionInput.checked; render(); });
  partitionLabel.append(partitionInput, document.createTextNode(" "));
  const partitionText = document.createElement("span");
  partitionLabel.append(partitionText);
  const reset = document.createElement("button");
  reset.type = "button";
  reset.className = "secondary-button";
  reset.addEventListener("click", () => {
    rotation = 35; zoom = 100; depth = 42; partitions = true;
    for (const [key, item] of inputs) item.input.value = String(({rotation, zoom, depth})[key]);
    partitionInput.checked = true;
    render();
  });
  controls.append(partitionLabel, reset);
  stage.addEventListener("keydown", event => {
    let handled = true;
    if (event.key === "ArrowLeft") rotation = (rotation - 5 + 360) % 360;
    else if (event.key === "ArrowRight") rotation = (rotation + 5) % 360;
    else if (event.key === "ArrowUp") zoom = Math.min(140, zoom + 5);
    else if (event.key === "ArrowDown") zoom = Math.max(70, zoom - 5);
    else if (event.key === "+" || event.key === "=") depth = Math.min(80, depth + 2);
    else if (event.key === "-") depth = Math.max(12, depth - 2);
    else if (event.key === "Home") { rotation = 35; zoom = 100; depth = 42; partitions = true; partitionInput.checked = true; }
    else handled = false;
    if (!handled) return;
    event.preventDefault();
    for (const [key, item] of inputs) item.input.value = String(({rotation, zoom, depth})[key]);
    render();
  });
  shell.append(heading, hint, controls, stage, status);
  container.replaceChildren(shell);

  function render() {
    const t = labels();
    heading.textContent = t.heading;
    hint.textContent = t.hint;
    stage.setAttribute("aria-label", t.heading + ". " + t.keyHelp);
    inputs.get("rotation").text.textContent = t.rotation + ": " + rotation + "°";
    inputs.get("zoom").text.textContent = t.zoom + ": " + zoom + "%";
    inputs.get("depth").text.textContent = t.depth + ": " + depth + "%";
    partitionText.textContent = t.partitions;
    reset.textContent = t.reset;
    const points = getPoints();
    if (!Array.isArray(points) || points.length < 3 || points.length > 12 ||
        points.some(point => !Number.isFinite(point.x) || !Number.isFinite(point.y)) ||
        (typeof validatePoints === "function" && !validatePoints(points))) {
      stage.replaceChildren();
      status.textContent = t.empty;
      return;
    }
    const xs = points.map(point => point.x), ys = points.map(point => point.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const spanX = maxX - minX, spanY = maxY - minY;
    if (!(spanX > 0) || !(spanY > 0)) {
      stage.replaceChildren();
      status.textContent = t.empty;
      return;
    }
    const angle = rotation * Math.PI / 180;
    const cos = Math.cos(angle), sin = Math.sin(angle), iso = Math.cos(Math.PI / 6);
    const normalized = points.map(point => {
      const x = (point.x - (minX + maxX) / 2) / Math.max(spanX, spanY);
      const y = (point.y - (minY + maxY) / 2) / Math.max(spanX, spanY);
      return {x:(x*cos-y*sin)*iso, y:(x*sin+y*cos)*0.5};
    });
    const extent = Math.max(...normalized.map(point => Math.abs(point.x) + Math.abs(point.y)), 0.25);
    const scale = 205 * (zoom / 100) / extent;
    const base = normalized.map(point => ({x:300 + point.x * scale, y:185 + point.y * scale}));
    const top = base.map(point => ({x:point.x, y:point.y - depth}));
    const polygonPoints = list => list.map(point => safeNumber(point.x) + "," + safeNumber(point.y)).join(" ");
    const svg = svgNode("svg", {viewBox:"0 0 600 330", role:"img", "aria-labelledby":"plot-3d-svg-title plot-3d-svg-desc"});
    svg.append(svgNode("title", {id:"plot-3d-svg-title"}, t.heading));
    svg.append(svgNode("desc", {id:"plot-3d-svg-desc"}, t.hint));
    svg.append(svgNode("ellipse", {cx:300, cy:268, rx:190, ry:28, class:"plot-3d-shadow"}));
    svg.append(svgNode("polygon", {points:polygonPoints(base.map(point => ({x:point.x,y:point.y+depth}))), class:"plot-3d-bottom"}));
    for (let i=0;i<base.length;i++) {
      const next=(i+1)%base.length;
      svg.append(svgNode("polygon", {points:polygonPoints([base[i],base[next],top[next],top[i]]), class:"plot-3d-side"}));
    }
    svg.append(svgNode("polygon", {points:polygonPoints(top), class:"plot-3d-top"}));
    const turns = points.map((point,index) => {
      const next = points[(index+1)%points.length], after = points[(index+2)%points.length];
      return (next.x-point.x)*(after.y-next.y)-(next.y-point.y)*(after.x-next.x);
    }).filter(value => Math.abs(value) > 1e-9);
    const convex = turns.length > 0 && (turns.every(value => value > 0) || turns.every(value => value < 0));
    if (partitions && convex) {
      const center = top.reduce((sum,point)=>({x:sum.x+point.x/top.length,y:sum.y+point.y/top.length}),{x:0,y:0});
      const colors=["plot-3d-part-a","plot-3d-part-b","plot-3d-part-c","plot-3d-part-d"];
      for(let i=0;i<top.length;i++) svg.append(svgNode("polygon",{points:polygonPoints([center,top[i],top[(i+1)%top.length]]),class:colors[i%colors.length]}));
    }
    top.forEach((point,index)=>{
      svg.append(svgNode("circle",{cx:safeNumber(point.x),cy:safeNumber(point.y),r:4,class:"plot-3d-vertex"}));
      svg.append(svgNode("text",{x:safeNumber(point.x+8),y:safeNumber(point.y-8),class:"plot-3d-label"},String(index+1)));
    });
    const areaText = String(getAreaText() || "").trim();
    if (areaText && areaText !== "—") svg.append(svgNode("text",{x:300,y:28,"text-anchor":"middle",class:"plot-3d-area-label"},areaText));
    svg.append(svgNode("text",{x:18,y:312,class:"plot-3d-dimension-label"},t.dimensions + ": " + safeNumber(spanX) + " × " + safeNumber(spanY) + " " + t.metres));
    stage.replaceChildren(svg);
    status.textContent = t.dimensions + ": " + safeNumber(spanX) + " × " + safeNumber(spanY) + " " + t.metres +
      (areaText && areaText !== "—" ? " · " + t.area + ": " + areaText : "");
  }
  form.addEventListener("input", render);
  window.addEventListener("landcalc:polygonchange", render);
  render();
  return () => {
    form.removeEventListener("input", render);
    window.removeEventListener("landcalc:polygonchange", render);
    container.replaceChildren();
  };
}
