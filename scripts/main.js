(() => {
  "use strict";
  const data = window.SITE_DATA;
  const profile = data.profile;
  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  const systemTheme = matchMedia("(prefers-color-scheme: dark)");
  function stored(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch { /* Preferences last for this visit. */ }
  }
  let lang = stored("zs-language") === "zh" ? "zh" : "en";
  let filter = "";
  const labels = {
    about: ["About", "关于"], research: ["Research", "研究方向"], publications: ["Publications", "论文"],
    education: ["Education", "教育经历"], news: ["News", "动态"], honors: ["Honors & awards", "荣誉与奖项"],
    services: ["Academic service", "学术服务"], interests: ["Research interests", "研究方向"],
    all: ["All", "全部"], github: ["GitHub", "GitHub"], googleScholar: ["Google Scholar", "谷歌学术"],
    orcid: ["ORCID", "ORCID"], cvPdf: ["CV", "简历"], twitter: ["Twitter / X", "Twitter / X"],
    code: ["Code", "代码"], arxiv: ["arXiv", "arXiv"], pdf: ["PDF", "PDF"], project: ["Project", "项目主页"],
    video: ["Video", "视频"], dataset: ["Dataset", "数据集"], copy: ["Copy", "复制"],
    copyEmail: ["Copy email address", "复制电子邮箱"], copied: ["Copied!", "已复制！"],
    copyFailed: ["Select the text and copy it manually.", "请选中文字后手动复制。"],
    close: ["Close", "关闭"], enlarge: ["Enlarge figure", "放大图片"],
    scene: ["3D scene graph", "三维场景图"], filters: ["Filter publications by tag", "按标签筛选论文"],
    back: ["Back to top", "返回顶部"], skip: ["Skip to content", "跳到正文"],
    nav: ["Main navigation", "主导航"], dark: ["Switch to dark theme", "切换至深色模式"],
    light: ["Switch to light theme", "切换至浅色模式"], figure: ["Paper figure", "论文配图"],
    paperCount: ["publications shown", "篇论文"]
  };
  const zhTags = { "3D Scene Graph": "三维场景图", "Embodied Memory": "具身记忆", Benchmark: "基准", "Embodied Retrieval": "具身检索" };
  const label = key => labels[key]?.[lang === "zh" ? 1 : 0] ?? key;
  const local = value => (typeof value === "string" ? value : value?.[lang] || value?.en || "");
  const tagLabel = tag => lang === "zh" ? zhTags[tag] || tag : tag;
  const escape = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const rich = value => escape(local(value)).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const paths = {
    route: '<circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="6" r="2.5"/><path d="M5 15.5V12a4 4 0 0 1 4-4h2a3 3 0 0 1 0 6h-1m4 2h2a3 3 0 0 0 3-3V9"/>',
    layers: '<path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
    graph: '<path d="m6 6 11 2m-11-2 4 12 7-10"/><circle cx="5" cy="5" r="2.7"/><circle cx="18" cy="8" r="2.7"/><circle cx="10" cy="19" r="2.7"/>',
    moon: '<path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    pin: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    github: '<path fill="currentColor" stroke="none" d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.56.1.76-.24.76-.54v-2c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1-.7.08-.68.08-.68 1.11.08 1.7 1.14 1.7 1.14.99 1.7 2.6 1.2 3.24.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.14a10.7 10.7 0 0 1 5.58 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.29-2.62 5.23-5.11 5.51.41.35.76 1.03.76 2.08v2.97c0 .3.2.64.77.53A11.1 11.1 0 0 0 12 .9Z"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    check: '<path d="m4 12 5 5L20 6"/>', arrow: '<path d="M6 18 18 6M6 6h12v12"/>',
    up: '<path d="M12 20V4m-7 7 7-7 7 7"/>', close: '<path d="m5 5 14 14M19 5 5 19"/>',
    zoom: '<circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5M7 10h6m-3-3v6"/>',
    play: '<path d="m7 4 13 8-13 8z"/>',
    book: '<path d="M4 4h13a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2zm0 13a2 2 0 0 1 2-2h13M8 8h7"/>',
    cap: '<path d="m2 9 10-5 10 5-10 5zM6 11v6c4 3 8 3 12 0v-6m4-2v7"/>',
    down: '<path d="m6 9 6 6 6-6"/>'
  };
  function icon(key) {
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[key] || paths.graph) + '</svg>';
  }
  const navIds = ["about", "research", "publications", "education", "news"];
  function renderProfile() {
    const email = escape(profile.email);
    const buttons = Object.entries(profile.links).filter(([, url]) => url.trim()).map(([key, url]) =>
      `<a class="contact" href="${escape(url)}">${icon(key === "github" ? "github" : "arrow")}${label(key)}</a>`).join("");
    $("profile").innerHTML = `
      <div class="eyebrow"><i></i>${escape(local(profile.university))}</div>
      <h1 id="person">${escape(local(profile.name))} <span lang="${lang === "en" ? "zh-CN" : "en"}">${escape(profile.name[lang === "en" ? "zh" : "en"])}</span></h1>
      <p class="role">${escape(local(profile.role))}</p>
      <p class="affiliation">${escape(local(profile.affiliation))}</p>
      <p class="location">${icon("pin")}${escape(local(profile.location))}</p>
      <div class="bio">${local(profile.bio).split(/\n\s*\n/).map(p => `<p>${rich(p)}</p>`).join("")}</div>
      <div class="contacts">${email ? `<div class="mail-group"><a href="mailto:${email}">${icon("mail")}${email}</a><button type="button" class="copy-email" data-copy="email" aria-label="${label("copyEmail")}" title="${label("copyEmail")}">${icon("copy")}</button></div>` : ""}${buttons}</div>`;
    $("scene-caption").innerHTML = `<i></i>${label("scene")}`;
    $("avatar").alt = local(profile.name);
  }
  function setupAvatar() {
    const avatar = $("avatar");
    const setPhoto = visible => {
      avatar.hidden = !visible;
      $("portrait").classList.toggle("has-photo", visible);
    };
    avatar.onload = () => setPhoto(true);
    avatar.onerror = () => setPhoto(false);
    if (profile.avatar.trim()) avatar.src = profile.avatar;
  }
  function section(id, heading, content, className = "") {
    const el = $(id);
    el.hidden = !content;
    el.setAttribute("aria-labelledby", id + "-title");
    el.innerHTML = content ? `<h2 id="${id}-title">${heading}</h2><div class="${className}">${content}</div>` : "";
  }
  function bibtex(p) {
    const authors = p.authors.map(a => typeof a === "string" ? a : a.en).join(" and ");
    return `@article{${p.citationKey},
  title = {{${p.title}}},
  author = {${authors}},
  journal = {arXiv preprint arXiv:${p.arxivId}},
  year = {${p.year}},
  eprint = {${p.arxivId}},
  archivePrefix = {arXiv}${p.links.arxiv ? `,\n  url = {${p.links.arxiv}}` : ""}
}`;
  }
  function videoFormat(url) {
    return url?.split(/[?#]/, 1)[0].match(/\.(mp4|webm)$/i)?.[1].toUpperCase();
  }
  function paperCard(p, index) {
    const title = escape(p.title);
    const names = Object.values(profile.name);
    const authors = p.authors.map(author => {
      const name = local(author);
      return names.includes(name) || names.includes(author?.en) ? `<strong class="self">${escape(local(profile.name))}</strong>` : escape(name);
    }).join(", ");
    const links = Object.entries(p.links).filter(([, url]) => url.trim()).map(([key, url]) => {
      if (key === "video" && videoFormat(url)) {
        return `<a class="paper-link" href="#video=${escape(encodeURIComponent(p.citationKey))}" aria-haspopup="dialog">${icon("play")}${label(key)}</a>`;
      }
      return `<a class="paper-link" href="${escape(url)}">${label(key)} ${icon("arrow")}</a>`;
    }).join("");
    return `<article class="paper">
      <button class="teaser" type="button" data-zoom="${index}" aria-label="${label("enlarge")} · ${title}">
        <img src="${escape(p.teaser)}" alt="${label("figure")} · ${title}" loading="lazy"><span>${icon("zoom")}</span>
      </button>
      <div class="paper-body">
        <div class="paper-meta"><span class="venue">${escape(local(p.venue))}</span>${p.role ? `<span class="author-role">${escape(local(p.role))}</span>` : ""}</div>
        <h3>${title}</h3><p class="authors">${authors}</p>
        <p class="summary">${escape(local(p.summary))}</p>
        <div class="tags">${p.tags.map(tag => `<span>${escape(tagLabel(tag))}</span>`).join("")}</div>
        <div class="paper-links">${links}</div>
        <details class="citation"><summary>${icon("book")} BibTeX ${icon("down")}</summary>
          <div class="citation-content"><button type="button" data-copy="${index}" class="bib-copy">${icon("copy")} ${label("copy")}</button><pre><code>${escape(bibtex(p))}</code></pre></div>
        </details>
      </div></article>`;
  }
  function renderPapers() {
    const tags = [...new Set(data.publications.flatMap(p => p.tags))];
    const filters = ["", ...tags].map(tag =>
      `<button type="button" data-tag="${escape(tag)}" aria-pressed="${tag === filter}">${tag ? escape(tagLabel(tag)) : label("all")}</button>`).join("");
    const cards = data.publications.map((p, i) => !filter || p.tags.includes(filter) ? paperCard(p, i) : "").join("");
    section("publications", label("publications"), data.publications.length ? `<div class="filters" role="group" aria-label="${label("filters")}">${filters}</div><div class="papers">${cards}</div>` : "");
  }
  function renderLists() {
    section("research", label("interests"), data.interests.map(item => `
      <article class="interest"><div class="interest-icon">${icon(item.icon)}</div><h3>${escape(local(item.title))}</h3>
      <p>${escape(local(item.description))}</p></article>`).join(""), "interests");
    section("education", label("education"), data.education.map(e => `
      <article class="degree"><span class="degree-icon">${icon("cap")}</span><div><h3>${escape(local(e.institution))}</h3>
      <p>${escape(local(e.degree))}</p><p class="school">${escape(local(e.school))}</p></div>
      <span class="date">${escape(local(e.date))}</span></article>`).join(""), "degrees");
    for (const id of ["news", "honors", "services"]) {
      section(id, label(id), (data[id] || []).map(item => `
        <div class="event"><span class="date">${escape(local(item.date))}</span><div>${rich(item.title)}
        ${item.url ? `<a href="${escape(item.url)}">${escape(local(item.label) || item.url)} ${icon("arrow")}</a>` : ""}</div></div>`).join(""), "timeline");
    }
  }
  function renderTheme() {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : systemTheme.matches;
    $("theme").innerHTML = icon(dark ? "sun" : "moon");
    $("theme").setAttribute("aria-label", label(dark ? "light" : "dark"));
    $("theme").title = $("theme").getAttribute("aria-label");
    return dark;
  }
  function syncNav() {
    const threshold = document.querySelector(".topbar").offsetHeight + 32;
    const ids = navIds.filter(id => !$(id).hidden);
    const active = ids.filter(id => $(id).getBoundingClientRect().top <= threshold).pop() || ids[0];
    const atEnd = window.innerHeight + window.scrollY >= root.scrollHeight - 2;
    for (const a of $("navigation").children) {
      if (a.hash === "#" + (atEnd ? ids.at(-1) : active)) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    }
  }
  function render() {
    root.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = local(profile.name) + " · " + local(profile.university);
    $("brand-name").textContent = local(profile.name);
    $("language").setAttribute("aria-label", lang === "en" ? "切换为中文" : "Switch to English");
    $("skip").textContent = label("skip");
    renderProfile();
    renderPapers();
    renderLists();
    $("navigation").setAttribute("aria-label", label("nav"));
    $("navigation").innerHTML = navIds.filter(id => !$(id).hidden).map(id => `<a href="#${id}">${label(id)}</a>`).join("");
    $("credit").textContent = local(profile.name) + " · " + local(profile.university);
    $("back").innerHTML = label("back") + icon("up");
    $("close").innerHTML = icon("close");
    $("close").setAttribute("aria-label", label("close"));
    renderTheme();
    syncNav();
  }

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* Local-file fallback. */ }
    const area = document.createElement("textarea");
    area.className = "sr-only";
    area.value = text;
    const focus = document.activeElement;
    document.body.append(area);
    area.select();
    try { return document.execCommand("copy"); }
    catch { return false; }
    finally { area.remove(); focus?.focus({ preventScroll: true }); }
  }
  const copyTimers = new WeakMap();
  async function copy(button) {
    const email = button.dataset.copy === "email";
    const success = await copyText(email ? profile.email : bibtex(data.publications[button.dataset.copy]));
    const message = label(success ? "copied" : "copyFailed");
    $("announcement").textContent = message;
    clearTimeout(copyTimers.get(button));
    button.dataset.feedback = message;
    if (success) button.innerHTML = icon("check") + (email ? "" : " " + message);
    copyTimers.set(button, setTimeout(() => {
      delete button.dataset.feedback;
      button.innerHTML = icon("copy") + (email ? "" : " " + label("copy"));
      $("announcement").textContent = "";
    }, 1800));
  }
  $("language").onclick = () => {
    lang = lang === "en" ? "zh" : "en";
    save("zs-language", lang);
    render();
  };
  $("theme").onclick = () => {
    root.dataset.theme = renderTheme() ? "light" : "dark";
    save("zs-theme", root.dataset.theme);
    renderTheme();
  };
  systemTheme.addEventListener("change", renderTheme);
  const viewer = $("lightbox");
  const video = $("paper-video");
  const videoFile = $("video-file");
  const image = $("zoom-image");
  let videoHash = "";

  function syncVideoHash() {
    const hash = window.location.hash;
    const key = hash.startsWith("#video=") && new URLSearchParams(hash.slice(1)).get("video");
    const paper = data.publications.find(p => p.citationKey === key);
    const format = videoFormat(paper?.links.video);
    if (!format) {
      if (viewer.open && !video.hidden) viewer.close();
      return;
    }
    if (filter && !paper.tags.includes(filter)) {
      filter = "";
      renderPapers();
    }
    $("publications").scrollIntoView({ behavior: "instant" });
    $("lightbox-title").textContent = paper.title;
    image.hidden = true;
    videoHash = hash;
    video.src = paper.links.video;
    video.hidden = false;
    videoFile.href = paper.links.video;
    videoFile.textContent = format;
    videoFile.hidden = false;
    if (!viewer.open) viewer.showModal();
  }

  function resetVideo() {
    if (video.hidden) return;
    video.pause();
    video.removeAttribute("src");
    video.load();
    video.hidden = true;
    videoFile.hidden = true;
    image.hidden = false;
    if (window.location.hash === videoHash) {
      history.replaceState(history.state, "", "#publications");
    }
    videoHash = "";
  }
  viewer.addEventListener("close", () => {
    if (!viewer.open) resetVideo();
  });
  document.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.hasAttribute("data-copy")) copy(button);
    if (button.hasAttribute("data-tag")) {
      filter = button.dataset.tag;
      renderPapers();
      $("publications").querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
      $("announcement").textContent = document.querySelectorAll(".paper").length + " " + label("paperCount");
    }
    if (button.hasAttribute("data-zoom")) {
      const paper = data.publications[button.dataset.zoom];
      resetVideo();
      $("lightbox-title").textContent = paper.title;
      image.src = paper.teaser;
      image.alt = label("figure") + " · " + paper.title;
      viewer.showModal();
    }
  });
  $("close").onclick = () => viewer.close();
  viewer.onclick = event => {
    const rect = viewer.getBoundingClientRect();
    if (event.target === viewer && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) viewer.close();
  };
  let frame = 0;
  function scheduleNav() {
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; syncNav(); });
  }
  window.addEventListener("scroll", scheduleNav, { passive: true });
  window.addEventListener("resize", scheduleNav);
  render();
  setupAvatar();
  window.addEventListener("hashchange", syncVideoHash);
  syncVideoHash();
})();
