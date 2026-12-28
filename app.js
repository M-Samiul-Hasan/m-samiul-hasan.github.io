{
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ext = (u, l) => /^#/.test(u) ? `<a href="${esc(u)}">${esc(l)}</a>` : `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a>`;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ===== visuals: thermal fluctuations as Ornstein-Uhlenbeck modes ===== */
  const fit = cv => {
    const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const x = cv.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0); return [x, r.width, r.height];
  };

  /* graphene nanoribbon buckling under prescribed shortening */
  const LEN = 20, WID = 7, OY = 0.55, atoms = [], bonds = [];
  {
    const r3 = Math.sqrt(3);
    for (let n = -12; n < 30; n++) for (let m = -2; m < 10; m++) for (const by of [0, 1]) {
      const x = n * r3 + m * r3 / 2, y = m * 1.5 + by;
      if (x >= -0.01 && x <= LEN && y >= 0 && y <= WID) atoms.push([x, y]);
    }
    for (let i = 0; i < atoms.length; i++) for (let j = i + 1; j < atoms.length; j++) {
      const d = Math.hypot(atoms[i][0] - atoms[j][0], atoms[i][1] - atoms[j][1]); if (d > 0.9 && d < 1.1) bonds.push([i, j]);
    }
  }
  const ribbonAt = s => { const A = (2 * LEN / Math.PI) * Math.sqrt(s); return atoms.map(([x, y]) => [LEN / 2 + (x - LEN / 2) * (1 - s), -A * (1 - Math.cos(2 * Math.PI * x / LEN)) / 2 - y * OY]); };
  let ribbonT = 0;
  const drawRibbon = cv => {
    const [x, W, H] = fit(cv); x.clearRect(0, 0, W, H);
    const s = 0.16 * (0.5 - 0.5 * Math.cos(ribbonT)), p = ribbonAt(s);
    const k = Math.min(W / (LEN + 6), H / 13), ox = W / 2 - LEN / 2 * k, oy = H * 0.78;
    const X = q => [ox + q[0] * k, oy + q[1] * k];
    x.lineWidth = 1; x.strokeStyle = "rgba(43,49,52,.4)";
    x.beginPath(); for (const [i, j] of bonds) { const a = X(p[i]), b = X(p[j]); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); } x.stroke();
    x.fillStyle = "#3f7f86"; for (const q of p) { const [a, b] = X(q); x.beginPath(); x.arc(a, b, Math.max(1.5, k * 0.18), 0, 7); x.fill(); }
    const ar = (xe, dir) => { const [a, b] = X([xe, -WID * OY / 2]); x.beginPath(); x.moveTo(a - dir * k * 1.8, b); x.lineTo(a - dir * k * 0.6, b); x.moveTo(a - dir * k * 1.1, b - k * 0.5); x.lineTo(a - dir * k * 0.6, b); x.lineTo(a - dir * k * 1.1, b + k * 0.5); x.strokeStyle = "#2b3134"; x.lineWidth = 1.5; x.stroke(); };
    ar(LEN / 2 * s, 1); ar(LEN - LEN / 2 * s, -1);
  };
  ribbonT = 2.2; /* static drawing: a calm, buckled ribbon */

  /* ===== shared pieces ===== */
  const art = (it, cls) => it.img ? `<div class="${cls}"><img src="${esc(it.img)}" alt="" loading="lazy"></div>`
    : it.id === "gnr-compression" ? `<div class="${cls} art"><canvas class="ribbon" aria-label="Graphene nanoribbon buckling as its ends move closer"></canvas></div>`
    : `<div class="${cls} blank">No image yet</div>`;
  const card = (it, href) => `<a class="card" href="${href}">${art(it, "thumb")}<div class="cbody">
      <span class="meta">${esc(it.when)}${it.status ? ` · <span class="st">${esc(it.status)}</span>` : ""}</span>
      <h3>${esc(it.title)}</h3><p>${esc(it.summary)}</p>
      <div class="tags">${it.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div></div></a>`;
  const rCard = it => card(it, `#research-${it.id}`);
  const pCard = it => card(it, `#project-${it.id}`);
  const paperRow = p => `<a class="paper" href="#paper-${esc(p.id)}"><img src="${esc(p.img)}" alt="" loading="lazy"><div>
      <span class="meta">${esc(p.cat === "journal" ? "Journal article" : "Conference paper")} · ${esc(p.year)}</span>
      <h3>${esc(p.title)}</h3><p class="au">${esc(p.authors)}</p><p class="meta">${esc(p.venue)}</p></div></a>`;
  const journalEmpty = `<div class="empty"><span class="ph">Placeholder</span> <b>Journal articles will appear here.</b> Each will open its own page with the abstract, PDF, slides, code, data and BibTeX.</div>`;
  const docs = list => `<div class="docs">${list.map(d => d.url ? ext(d.url, d.label) : `<span>${esc(d.label)}</span>`).join("")}</div>`;

  /* ===== static fills ===== */
  $("#s-name").textContent = SITE.name;
  $("#s-role").textContent = SITE.role;
  const ICON = { GitHub: "fa-brands fa-github", LinkedIn: "fa-brands fa-linkedin", ResearchGate: "fa-brands fa-researchgate" };
  const iconLink = (url, label, cls, out) => `<li><a href="${esc(url)}"${out ? ' target="_blank" rel="noopener"' : ""} aria-label="${esc(label)}" title="${esc(label)}"><i class="${cls}" aria-hidden="true"></i></a></li>`;
  const byLabel = l => SITE.links.find(x => x.label === l);
  $("#s-links").innerHTML = iconLink("mailto:" + SITE.email, "Email " + SITE.email, "fa-solid fa-envelope", false)
    + ["LinkedIn", "ResearchGate", "GitHub"].filter(byLabel).map(l => iconLink(byLabel(l).url, l, ICON[l], true)).join("");
  $("#h-lede").textContent = SITE.lede;
  $("#h-about").innerHTML = SITE.about.map(p => `<p>${esc(p)}</p>`).join("") + `<p class="goal">${esc(SITE.goal)}</p><p class="small">Advisor: ${ext(SITE.advisor.url, SITE.advisor.label)}</p>`;
  $("#h-interests").innerHTML = SITE.interests.map(i => `<li><b>${esc(i.t)}</b>: ${esc(i.d)}</li>`).join("");
  $("#h-research").innerHTML = RESEARCH.filter(r => r.featured).map(rCard).join("");
  $("#h-projects").innerHTML = PROJECTS.filter(p => p.featured).map(pCard).join("");
  const fp = PAPERS.filter(p => p.featured);
  $("#h-papers").innerHTML = fp.length ? fp.map(paperRow).join("") : journalEmpty;

  $("#cv-role").textContent = SITE.role + " · " + SITE.line;
  $("#cv-pdf").href = SITE.cvPdf;
  const tl = list => list.map(e => `<li><span class="d">${esc(e.d)}</span><div><h3>${esc(e.t)}</h3><p class="p">${esc(e.p)}</p>
      ${e.n ? `<p class="n">${esc(e.n)}</p>` : ""}${e.pts ? `<ul>${e.pts.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${e.link ? `<a class="more" href="${esc(e.link)}">See the work →</a>` : ""}${e.img ? `<button type="button" class="viewcert" data-img="${esc(e.img)}" data-t="${esc(e.t)}">View certificate</button>` : ""}</div></li>`).join("");
  $("#cv-edu").innerHTML = tl(CV.education);
  $("#cv-exp").innerHTML = tl(CV.experience);
  $("#cv-certs").innerHTML = tl(CV.certs);
  /* certificate pop-up */
  const dlg = $("#certdlg");
  $("#cv-certs").addEventListener("click", e => {
    const b = e.target.closest(".viewcert"); if (!b) return;
    $("#certimg").src = b.dataset.img; $("#certimg").alt = b.dataset.t + " certificate"; $("#certcap").textContent = b.dataset.t;
    dlg.showModal();
  });
  $("#certclose").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  $("#cv-skills").innerHTML = CV.skills.map(s => `<div><h3>${esc(s.t)}</h3><p>${s.items.map(esc).join(" · ")}</p>${s.link ? `<a href="${esc(s.link)}">See projects →</a>` : ""}</div>`).join("");
  $("#f-mail").textContent = `© 2027 ${SITE.name} · ${SITE.email}`;
  $("#f-links").innerHTML = SITE.links.map(l => ext(l.url, l.label)).join("");

  /* ===== filtered lists ===== */
  const lists = {
    research: { cats: RESEARCH_CATS, items: RESEARCH, sel: "all", draw: its => its.map(rCard).join("") , out: "#l-research" },
    projects: { cats: PROJECT_CATS, items: PROJECTS, sel: "all", draw: its => its.map(pCard).join(""), out: "#l-projects" },
    papers: { cats: PAPER_CATS, items: PAPERS, sel: "all", out: "#l-papers",
      draw: (its, sel) => ((sel !== "conference" && !its.some(p => p.cat === "journal")) ? journalEmpty : "") + its.map(paperRow).join("") }
  };
  const drawList = k => {
    const L = lists[k], its = L.items.filter(i => L.sel === "all" || i.cat === L.sel);
    document.querySelector(`.filters[data-list="${k}"]`).innerHTML = L.cats.map(([c, l]) =>
      `<button type="button" data-c="${c}" aria-pressed="${c === L.sel}">${esc(l)}<span class="n">${L.items.filter(i => c === "all" || i.cat === c).length}</span></button>`).join("");
    $(L.out).innerHTML = its.length ? L.draw(its, L.sel) : `<p class="small">Nothing here yet.</p>`;
  };
  document.querySelectorAll(".filters").forEach(f => f.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const k = f.dataset.list;
    if (k === "projects") { location.hash = b.dataset.c === "all" ? "projects" : "projects-" + b.dataset.c; return; }
    lists[k].sel = b.dataset.c; drawList(k);
  }));
  Object.keys(lists).forEach(drawList);

  /* ===== detail pages ===== */
  const gallery = figs => figs.length ? `<h2>Figures</h2><div class="gallery">${figs.map(f => `<figure><img src="${esc(f.src)}" alt="${esc(f.cap)}" loading="lazy"><figcaption>${esc(f.cap)}</figcaption></figure>`).join("")}</div>
      ${figs.length > 1 ? `<div class="gnav"><button type="button" data-d="-1" aria-label="Previous figure">←</button><button type="button" data-d="1" aria-label="Next figure">→</button></div>` : ""}` : "";
  const showItem = (kind, it) => {
    const back = { research: ["#research", "All research"], project: ["#projects", "All projects"] }[kind];
    const paper = it.paper && PAPERS.find(p => p.id === it.paper);
    return `<a class="back" href="${back[0]}">← ${back[1]}</a>
      <div class="dhead${it.topGallery ? " solo" : ""}"><div><span class="meta">${esc(it.when)}${it.status ? ` · <span class="st">${esc(it.status)}</span>` : ""}</span>
        <h1>${esc(it.title)}</h1><div class="tags">${it.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
        <p class="lede">${esc(it.summary)}</p>${it.link ? `<p class="golink">${ext(it.link.url, it.link.label + " →")}</p>` : ""}
        ${it.placeholder ? `<p class="small mt14"><span class="ph">Placeholder</span> Work in progress. This page fills in as results come.</p>` : ""}</div>
        ${it.topGallery ? "" : art(it, "dart")}</div>
      ${it.topGallery ? `<div class="mosaic">${it.figures.map((f, i) => `<figure${i ? "" : ' class="main"'}><img src="${esc(f.src)}" alt="${esc(f.cap)}" loading="lazy"><figcaption>${esc(f.cap)}</figcaption></figure>`).join("")}</div>` : ""}
      ${it.results.length ? `<div class="figs">${it.results.map(r => `<div><b>${esc(r.v)}</b><span>${esc(r.l)}</span></div>`).join("")}</div>` : ""}
      ${it.body.length || (it.sections || []).length ? `<section class="sec"><h2>About</h2><div class="prose">${it.body.map(b => `<p>${esc(b)}</p>`).join("")}${(it.sections || []).map(x => `<div class="part"><h3>${esc(x.h)}</h3><p>${esc(x.t)}</p></div>`).join("")}</div></section>` : ""}
      ${it.timelineImg ? `<section class="sec"><h2>Timeline</h2><figure class="tlimg"><img src="${esc(it.timelineImg.src)}" alt="${esc(it.timelineImg.cap)}" loading="lazy"><figcaption>${esc(it.timelineImg.cap)}</figcaption></figure></section>` : ""}
      ${it.timeline ? `<section class="sec"><h2>Timeline</h2><ol class="tl">${it.timeline.map(e => `<li><span class="d">${esc(e.d)}</span><div><p>${esc(e.t)}</p></div></li>`).join("")}</ol></section>` : ""}
      ${it.video ? `<section class="sec"><h2>Video</h2><video class="vid" controls preload="metadata" playsinline poster="${esc(it.video.poster)}"><source src="${esc(it.video.src)}" type="video/mp4">Your browser cannot play this video.</video></section>` : ""}
      ${it.figures.length && !it.topGallery ? `<section class="sec">${gallery(it.figures)}</section>` : ""}
      ${paper ? `<section class="sec"><h2>Paper</h2>${paperRow(paper)}</section>` : ""}
      ${it.docs.filter(d => !(paper && d.url && d.url.startsWith("#paper"))).length ? `<section class="sec"><h2>${it.docsNote ? "Products" : "Documents and code"}</h2>${it.docsNote ? `<p class="prose mb14">${esc(it.docsNote)}</p>` : ""}${docs(it.docs.filter(d => !(paper && d.url && d.url.startsWith("#paper"))))}</section>` : ""}`;
  };
  const showPaper = p => {
    return `<a class="back" href="#papers">← All papers</a>
      <div class="dhead"><div><span class="meta">${esc(p.cat === "journal" ? "Journal article" : "Conference paper")} · ${esc(p.where)}</span>
        <h1>${esc(p.title)}</h1><p class="lede">${esc(p.authors)}</p><p class="small mt8">${esc(p.venue)}</p>${p.published ? `<p class="small">Published in ${esc(p.published)}</p>` : ""}</div>
        <div class="dart"><img src="${esc(p.img)}" alt=""></div></div>
      <section class="sec"><h2>Documents</h2>${docs(p.docs)}</section>
      ${p.bibtex ? `<section class="sec"><div class="sec-head"><h2>BibTeX</h2><button type="button" class="copy" data-copy="bib">Copy</button></div><pre class="bib" id="bib">${esc(p.bibtex)}</pre></section>` : ""}
      <section class="sec"><h2>Abstract</h2><p class="abstract">${esc(p.abstract)}</p></section>
      <section class="sec">${gallery(p.figures)}</section>`;
  };
  $("#detail").addEventListener("click", e => {
    const cp = e.target.closest(".copy");
    if (cp) {
      const t = document.getElementById(cp.dataset.copy)?.textContent || "";
      navigator.clipboard?.writeText(t).then(() => { cp.textContent = "Copied"; setTimeout(() => cp.textContent = "Copy", 1500); }, () => { cp.textContent = "Select and copy"; });
      return;
    }
    const b = e.target.closest(".gnav button"); if (!b) return;
    const g = b.closest("section").querySelector(".gallery");
    g.scrollBy({ left: +b.dataset.d * g.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  });

  /* ===== routing ===== */
  const views = [...document.querySelectorAll(".view")];
  const route = () => {
    const h = location.hash.slice(1) || "home";
    let view = "home", nav = "", html = null;
    const pick = (pre, arr) => h.startsWith(pre) && arr.find(x => x.id === h.slice(pre.length));
    if (["research", "projects", "papers", "cv", "home"].includes(h)) { view = h; nav = h; if (h === "projects") { lists.projects.sel = "all"; drawList("projects"); } }
    else if (h.startsWith("projects-") && PROJECT_CATS.some(c => c[0] === h.slice(9))) { view = "projects"; nav = "projects"; lists.projects.sel = h.slice(9); drawList("projects"); }
    else if (pick("research-", RESEARCH)) { view = "detail"; nav = "research"; html = showItem("research", pick("research-", RESEARCH)); }
    else if (pick("project-", PROJECTS)) { view = "detail"; nav = "projects"; html = showItem("project", pick("project-", PROJECTS)); }
    else if (pick("paper-", PAPERS)) { view = "detail"; nav = "papers"; html = showPaper(pick("paper-", PAPERS)); }
    if (html !== null) $("#detail").innerHTML = html;
    views.forEach(v => v.classList.toggle("on", v.dataset.view === view));
    const titled = { research: "Research", projects: "Projects", papers: "Papers", cv: "CV" };
    const dt = view === "detail" ? ($("#detail h1")?.textContent || "") : (titled[view] || "");
    document.title = dt ? `${dt} · ${SITE.name}` : SITE.name;
    document.querySelectorAll("#nav a").forEach(a => a.getAttribute("href") === "#" + nav ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    window.scrollTo(0, 0);
    paint(true);
  };

  /* ===== animation loop: only visible canvases ===== */
  const paint = advance => {
    document.querySelectorAll(".view.on canvas.ribbon").forEach(drawRibbon);
  };
  const sizeObs = new ResizeObserver(() => paint(false));
  sizeObs.observe(document.body);
  addEventListener("hashchange", route);
  route();
}
