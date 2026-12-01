(function () {
  "use strict";
  var D = window.PATHFORGE;
  var KEY = "pathforge.v1";
  var state = load();

  function blank() { return { version: 1, preset: null, ratings: {}, done: {}, plan: {} }; }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.version === 1) return normalize(s);
    } catch (e) { /* ignore corrupt storage */ }
    return blank();
  }
  function normalize(s) {
    var b = blank();
    b.preset = typeof s.preset === "string" ? s.preset : null;
    D.stages.forEach(function (st) {
      var r = Number(s.ratings && s.ratings[st.id]);
      if (isFinite(r)) b.ratings[st.id] = Math.max(0, Math.min(5, Math.round(r)));
    });
    Object.keys(s.done || {}).forEach(function (k) { if (s.done[k] === true) b.done[k] = true; });
    Object.keys(s.plan || {}).forEach(function (k) { if (s.plan[k] === true) b.plan[k] = true; });
    return b;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ } }

  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") el.textContent = attrs[k];
      else if (k === "class") el.className = attrs[k];
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), attrs[k]);
      else el.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  function link(text, url) { return h("a", { href: url, target: "_blank", rel: "noopener noreferrer", text: text }); }

  function itemIds(st) {
    var ids = [];
    st.resources.forEach(function (_, i) { ids.push(st.id + ":resource:" + i); });
    st.certs.forEach(function (_, i) { ids.push(st.id + ":cert:" + i); });
    ids.push(st.id + ":project");
    return ids;
  }
  function stageScore(st) {
    var ids = itemIds(st), n = 0;
    ids.forEach(function (id) { if (state.done[id]) n++; });
    var frac = n / ids.length;
    var rating = (state.ratings[st.id] || 0) / 5;
    return { frac: frac, rating: rating, score: 0.5 * rating + 0.5 * frac };
  }

  /* ---------- radar ---------- */
  function drawRadar() {
    var svg = document.getElementById("radar");
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var NS = "http://www.w3.org/2000/svg", R = 120, N = D.stages.length;
    function el(name, a) { var e = document.createElementNS(NS, name); Object.keys(a).forEach(function (k) { e.setAttribute(k, a[k]); }); return e; }
    function pt(i, r) { var ang = -Math.PI / 2 + i * 2 * Math.PI / N; return [Math.cos(ang) * R * r, Math.sin(ang) * R * r]; }
    [0.25, 0.5, 0.75, 1].forEach(function (r) {
      svg.appendChild(el("polygon", { points: D.stages.map(function (_, i) { return pt(i, r).join(","); }).join(" "), fill: "none", stroke: "#25304f", "stroke-width": 1 }));
    });
    D.stages.forEach(function (st, i) {
      var p = pt(i, 1), q = pt(i, 1.16);
      svg.appendChild(el("line", { x1: 0, y1: 0, x2: p[0], y2: p[1], stroke: "#25304f" }));
      var t = el("text", { x: q[0], y: q[1] + 3, "text-anchor": Math.abs(q[0]) < 8 ? "middle" : q[0] > 0 ? "start" : "end" });
      t.textContent = st.n + ". " + st.name.split(/[ ,&(]/)[0];
      svg.appendChild(t);
    });
    svg.appendChild(el("polygon", { points: D.stages.map(function (_, i) { return pt(i, 0.8).join(","); }).join(" "), fill: "none", stroke: "#34d399", "stroke-width": 1.5, "stroke-dasharray": "4 3" }));
    var pts = D.stages.map(function (st, i) { return pt(i, stageScore(st).score).join(","); }).join(" ");
    svg.appendChild(el("polygon", { points: pts, fill: "rgba(124,92,255,.35)", stroke: "#7c5cff", "stroke-width": 2 }));
    D.stages.forEach(function (st, i) { var p = pt(i, stageScore(st).score); svg.appendChild(el("circle", { cx: p[0], cy: p[1], r: 3, fill: "#22d3ee" })); });
  }

  /* ---------- stages ---------- */
  function checkRow(id, label, sub, extra) {
    var cb = h("input", { type: "checkbox", id: "c-" + id.replace(/:/g, "-") });
    cb.checked = !!state.done[id];
    cb.addEventListener("change", function () { state.done[id] = cb.checked || undefined; if (!cb.checked) delete state.done[id]; save(); refresh(); });
    var info = h("span", {}, [label, extra, h("small", { text: sub || "" })]);
    return h("label", { class: "item" }, [cb, info]);
  }
  function renderStages() {
    var root = document.getElementById("stages"), nav = document.getElementById("stageNav");
    var openIds = {};
    Array.prototype.forEach.call(root.querySelectorAll("details[open]"), function (d) { openIds[d.id] = true; });
    root.textContent = ""; nav.textContent = "";
    D.stages.forEach(function (st) {
      var sc = stageScore(st);
      nav.appendChild(h("a", { class: "chip", href: "#stage-" + st.id }, [h("b", { text: st.n + " " }), st.name.split(/[,&(]/)[0].trim()]));
      var sum = h("summary", {}, [
        h("div", { class: "num", text: st.icon }),
        h("div", { class: "stitle" }, [h("h3", { text: st.n + ". " + st.name }), h("p", { text: st.tagline })]),
        h("div", { class: "spct", text: Math.round(sc.score * 100) + "%" })
      ]);
      var body = h("div", { class: "sbody" });
      if (st.banner) body.appendChild(h("div", { class: "banner", text: "⚠ " + st.banner }));
      body.appendChild(h("p", { text: "Outcome: " + st.outcome }));
      var rate = h("div", { class: "rate" });
      var out = h("b", { text: (state.ratings[st.id] || 0) + "/5" });
      var rng = h("input", { type: "range", min: 0, max: 5, step: 1, value: state.ratings[st.id] || 0, "aria-label": "Self-rating for " + st.name });
      rng.addEventListener("input", function () { out.textContent = rng.value + "/5"; });
      rng.addEventListener("change", function () { state.ratings[st.id] = Number(rng.value); save(); refresh(); });
      rate.appendChild(h("span", { text: "Self-rating:" })); rate.appendChild(rng); rate.appendChild(out);
      body.appendChild(rate);
      var preset = state.preset && D.presets[state.preset];
      if (preset && preset.why[st.id]) body.appendChild(h("p", { class: "why", text: "Preset note: " + preset.why[st.id] }));
      var cols = h("div", { class: "cols" });
      var left = h("div"), right = h("div");
      left.appendChild(h("h4", { text: "Free hands-on platforms and resources" }));
      st.resources.forEach(function (r, i) {
        var flag = r.flag ? h("span", { class: "flag", text: "study only: authorized labs" }) : null;
        left.appendChild(checkRow(st.id + ":resource:" + i, link(r.name, r.url), r.note, flag));
      });
      right.appendChild(h("h4", { text: "Certification options (honest costs)" }));
      st.certs.forEach(function (c, i) { right.appendChild(checkRow(st.id + ":cert:" + i, link(c.name, c.url), c.cost)); });
      right.appendChild(h("h4", { text: "Proof-of-skill project" }));
      right.appendChild(h("div", { class: "project" }, [st.project, h("small", { class: "muted", text: " " + st.projectEvidence })]));
      right.appendChild(checkRow(st.id + ":project", h("b", { text: "Project completed" }), ""));
      cols.appendChild(left); cols.appendChild(right); body.appendChild(cols);
      var det = h("details", { class: "stage", id: "stage-" + st.id }, [sum, body]);
      if (openIds[det.id]) det.open = true;
      root.appendChild(det);
    });
    if (location.hash.indexOf("#stage-") === 0) { var t = document.getElementById(location.hash.slice(1)); if (t) t.open = true; }
  }

  /* ---------- plan ---------- */
  function renderPlan() {
    var g = document.getElementById("gaps"), p = document.getElementById("phases");
    g.textContent = ""; p.textContent = "";
    D.plan.gaps.forEach(function (x) { g.appendChild(h("div", { class: "gap" }, [h("b", { text: x.title }), h("p", { class: "muted", text: x.why })])); });
    D.plan.phases.forEach(function (ph, pi) {
      var box = h("div", { class: "phase" }, [h("h3", { text: ph.name })]);
      ph.goals.forEach(function (goal, gi) {
        var id = "plan:" + pi + ":" + gi;
        var cb = h("input", { type: "checkbox" }); cb.checked = !!state.plan[id];
        cb.addEventListener("change", function () { if (cb.checked) state.plan[id] = true; else delete state.plan[id]; save(); });
        box.appendChild(h("label", { class: "item" }, [cb, h("span", { text: goal })]));
      });
      p.appendChild(box);
    });
  }

  /* ---------- preset, io ---------- */
  function applyPreset(key) {
    var pr = D.presets[key]; if (!pr) return;
    state = blank(); state.preset = key;
    Object.keys(pr.ratings).forEach(function (k) { state.ratings[k] = pr.ratings[k]; });
    pr.done.forEach(function (id) { state.done[id] = true; });
    save(); refresh();
  }
  function renderPresetCard() {
    var c = document.getElementById("presetCard"), pr = state.preset && D.presets[state.preset];
    c.textContent = "";
    if (!pr) { c.hidden = true; return; }
    c.hidden = false;
    c.appendChild(h("b", { text: pr.label }));
    c.appendChild(h("div", { class: "muted", text: pr.role }));
    c.appendChild(h("div", { class: "muted", text: "Skills: " + pr.skills.join(", ") }));
    var ul = h("ul");
    pr.projects.forEach(function (p) { ul.appendChild(h("li", {}, [link(p.name, p.url), " — " + p.desc + " (stages: " + p.stages.join(", ") + ")"])); });
    c.appendChild(ul);
    c.appendChild(h("p", { class: "muted", text: pr.note }));
  }
  function exportJson() {
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "pathforge-progress.json";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 500);
    msg("Exported.");
  }
  function importJson(file) {
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var s = JSON.parse(fr.result);
        if (!s || s.version !== 1 || typeof s.ratings !== "object") throw new Error("not a Pathforge file");
        state = normalize(s); save(); refresh(); msg("Imported.");
      } catch (e) { msg("Import failed: " + e.message); }
    };
    fr.readAsText(file);
  }
  function msg(t) { document.getElementById("ioMsg").textContent = t; }

  function refresh() {
    renderStages(); drawRadar(); renderPresetCard();
    var tot = 0; D.stages.forEach(function (s) { tot += stageScore(s).score; });
    var pct = Math.round(tot / D.stages.length * 100);
    document.getElementById("overallPct").textContent = pct + "%";
    document.getElementById("overallBar").style.width = pct + "%";
  }

  document.getElementById("loadPreset").addEventListener("click", function () { applyPreset("drew"); });
  document.getElementById("resetAll").addEventListener("click", function () { if (confirm("Clear all progress on this device?")) { state = blank(); save(); renderPlan(); refresh(); } });
  document.getElementById("exportBtn").addEventListener("click", exportJson);
  document.getElementById("importFile").addEventListener("change", function (e) { if (e.target.files[0]) importJson(e.target.files[0]); e.target.value = ""; });
  var cl = document.getElementById("creditList");
  D.credits.forEach(function (c) { cl.appendChild(h("li", {}, [link(c.name, c.url), " — " + c.note])); });
  renderPlan(); refresh();
  window.__pathforge = { stageScore: stageScore, state: function () { return state; } };
})();
