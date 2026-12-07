(() => {
  const data = window.PORTFOLIO;
  if (!data) return;
  const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, character => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[character]));
  const safeExternalUrl = (value = "") => {
    const rawValue = String(value || "").trim();
    if (!rawValue) return "";
    try {
      const url = new URL(rawValue, window.location.href);
      return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  };
  const projectGrid = document.querySelector("#project-grid");
  if (projectGrid) projectGrid.innerHTML = data.projects.map(project => `<a class="project-card" data-tone="${escapeHtml(project.tone)}" href="./project.html?id=${encodeURIComponent(project.id)}"><span class="card-number">${escapeHtml(project.number)} / SELECTED PROJECT</span><span class="project-category">${escapeHtml(project.category)}</span><h3>${escapeHtml(project.title)}</h3>${project.subtitle ? `<span class="project-subtitle">${escapeHtml(project.subtitle)}</span>` : ""}<p>${escapeHtml(project.summary)}</p><span class="card-bottom"><span class="project-format">${escapeHtml(project.format)}</span><span class="project-arrow" aria-hidden="true">></span></span></a>`).join("");
  const topicContainer = document.querySelector("#research-topics");
  if (topicContainer) topicContainer.innerHTML = data.topics.map(topic => `<span class="topic-chip">${escapeHtml(topic)}</span>`).join("");
  const interestList = document.querySelector("#interest-list");
  if (interestList) interestList.innerHTML = [...document.querySelectorAll(".map-node")].map((node, index) => `<button type="button" data-map-index="${index}">${escapeHtml(node.dataset.node)}</button>`).join("");
  const mapNodes = [...document.querySelectorAll(".map-node")];
  const detailName = document.querySelector(".detail-name");
  const detailText = document.querySelector("#constellation-detail p");
  const relatedLink = document.querySelector("#constellation-related-link");
  function selectNode(index) {
    const node = mapNodes[index]; if (!node) return;
    mapNodes.forEach(item => item.setAttribute("aria-pressed", String(item === node)));
    if (detailName) detailName.textContent = node.dataset.node;
    if (detailText) detailText.textContent = node.dataset.detail;
    if (relatedLink) relatedLink.href = node.dataset.link || "#research";
  }
  mapNodes.forEach((node,index) => {
    node.addEventListener("click", () => selectNode(index));
    node.addEventListener("focus", () => selectNode(index));
    node.addEventListener("pointerenter", () => selectNode(index));
  });
  interestList?.querySelectorAll("button").forEach(button => button.addEventListener("click", () => { const node = mapNodes[Number(button.dataset.mapIndex)]; node?.focus(); selectNode(Number(button.dataset.mapIndex)); }));
  const communityGrid = document.querySelector("#community-grid");
  if (communityGrid) communityGrid.innerHTML = data.community.map(item => {
    const photoUrl = safeExternalUrl(item.photo);
    const photo = photoUrl && item.photoAlt
      ? `<img class="community-photo" src="${escapeHtml(photoUrl)}" alt="${escapeHtml(item.photoAlt)}" loading="lazy" decoding="async">`
      : `<figure class="community-photo-placeholder" role="img" aria-label="Placeholder for a permission-cleared photo from ${escapeHtml(item.name)}"><span>COMMUNITY / FIELD NOTE</span><figcaption>[Add an approved photo]</figcaption></figure>`;
    return `<article class="community-item">${photo}<span class="community-area">${escapeHtml(item.area)}</span><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.reflection)}</p>${item.impact ? `<p class="impact">${escapeHtml(item.impact)}</p>` : ""}</article>`;
  }).join("");
  const publications = data.publications;
  if (publications) {
    const renderPublication = item => {
      const doi = String(item.doi || "").trim().replace(/^https?:\/\/(dx\.)?doi\.org\//i, "");
      const doiUrl = /^10\.\d{4,9}\/\S+$/i.test(doi) ? `https://doi.org/${encodeURI(doi)}` : "";
      const paperUrl = safeExternalUrl(item.url);
      return `<article class="publication-item"><div class="publication-title">${escapeHtml(item.title)}</div><div class="publication-meta">${escapeHtml(item.authors)} · ${escapeHtml(item.date)}${item.venue ? ` · ${escapeHtml(item.venue)}` : ""}</div><span class="publication-status">${escapeHtml(item.status)}</span>${item.contribution ? `<div class="publication-contribution">Contribution: ${escapeHtml(item.contribution)}</div>` : ""}${paperUrl ? `<a class="publication-status" href="${escapeHtml(paperUrl)}" target="_blank" rel="noopener noreferrer">Read paper &gt;</a>` : ""}${doiUrl ? `<a class="publication-status" href="${escapeHtml(doiUrl)}" target="_blank" rel="noopener noreferrer">DOI: ${escapeHtml(doi)} &gt;</a>` : ""}</article>`;
    };
    [["conference", "#pub-conference"], ["preprint", "#pub-preprint"], ["accepted", "#pub-accepted"], ["ongoing", "#pub-ongoing"]].forEach(([key,selector]) => { const target=document.querySelector(selector); if(target) target.innerHTML=publications[key]?.length ? publications[key].map(renderPublication).join("") : `<p class="empty-state">[Add verified ${key === "conference" ? "conference papers" : key === "preprint" ? "preprints" : key === "accepted" ? "accepted abstracts" : "ongoing research"} here.]</p>`; });
  }
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  menuButton?.addEventListener("click", () => { const isOpen=menuButton.getAttribute("aria-expanded")==="true"; menuButton.setAttribute("aria-expanded",String(!isOpen)); nav?.classList.toggle("is-open",!isOpen); });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click",()=>{menuButton?.setAttribute("aria-expanded","false");nav.classList.remove("is-open")}));

  const story = document.querySelector("#story-board");
  if (story) {
    const labels=["It starts with a question.","Ideas become things you can try.","New tools, new questions.","Technology should bring us closer."];
    const sceneButtons=[...document.querySelectorAll(".story-progress button")];
    const caption=document.querySelector("#scene-caption");
    const indexLabel=document.querySelector(".scene-index");
    const pauseButton=document.querySelector("#story-pause");
    const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
    let current=0, timer=null, paused=reducedMotion.matches;
    function showScene(index){current=(index+labels.length)%labels.length;story.dataset.scene=String(current);if(caption)caption.textContent=labels[current];if(indexLabel)indexLabel.textContent=`0${current+1} / 04`;sceneButtons.forEach((button,i)=>button.setAttribute("aria-current",i===current?"step":"false"));}
    function stop(){if(timer){window.clearInterval(timer);timer=null}}
    function start(manual=false){stop();if(!paused&&(manual||!reducedMotion.matches))timer=window.setInterval(()=>showScene(current+1),2600)}
    function syncPause(){paused=true;stop();pauseButton?.setAttribute("aria-pressed","true");pauseButton?.querySelector(".control-label")&&(pauseButton.querySelector(".control-label").textContent="Play story");pauseButton?.querySelector(".pause-symbol")&&(pauseButton.querySelector(".pause-symbol").textContent="▶")}
    function syncPlay(){paused=false;pauseButton?.setAttribute("aria-pressed","false");pauseButton?.querySelector(".control-label")&&(pauseButton.querySelector(".control-label").textContent="Pause story");pauseButton?.querySelector(".pause-symbol")&&(pauseButton.querySelector(".pause-symbol").textContent="Ⅱ");start(true)}
    pauseButton?.addEventListener("click",()=>paused?syncPlay():syncPause());
    document.querySelector("#story-replay")?.addEventListener("click",()=>{showScene(0);syncPlay()});
    sceneButtons.forEach((button,index)=>button.addEventListener("click",()=>{showScene(index);syncPause()}));
    reducedMotion.addEventListener?.("change",event=>event.matches?syncPause():start());
    showScene(0);if(paused)syncPause();else start();
  }

  const params=new URLSearchParams(window.location.search);
  const project=data.projects.find(item=>item.id===params.get("id"));
  if(document.body.classList.contains("case-page")){
    const title=document.querySelector("#case-title");
    if(!project){if(title)title.textContent="Project not found";document.querySelector("#case-deck").textContent="Choose a project from Victoria's portfolio to read its case study.";document.querySelector(".case-content").innerHTML='<p class="case-empty">This project link does not match a published case study. <a href="./index.html#projects">Browse all projects</a>.</p>';return;}
    document.title=`${project.title} — Victoria Ofuasia`;
    document.body.dataset.tone=project.tone || "purple";
    document.querySelector("#case-kicker").textContent=`PROJECT ${project.number} / ${project.category}`;
    title.textContent=project.title+(project.subtitle?` — ${project.subtitle}`:"");
    document.querySelector("#case-deck").textContent=project.summary;
    document.querySelector("#case-meta").innerHTML=[project.category,project.format,"Case study / editable draft"].map(value=>`<span>${escapeHtml(value)}</span>`).join("");
    Object.entries({motivation:project.motivation,questions:project.questions,contribution:project.contribution,method:project.method,architecture:project.architecture,results:project.results,limitations:project.limitations,reflection:project.reflection,connections:project.connections}).forEach(([key,value])=>{const target=document.querySelector(`[data-case="${key}"]`);if(target)target.textContent=value});
    const resources=document.querySelector("#resource-links");if(resources)resources.innerHTML=project.resources.map(resource=>{const label=typeof resource==="string"?resource:resource.label;const url=typeof resource==="string"?"":safeExternalUrl(resource.url);return url?`<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} &gt;</a>`:`<span class="resource-placeholder">${escapeHtml(label)} <small>ADD LINK</small></span>`}).join("");
    const alignmentSection=document.querySelector("#alignment");
    const alignmentGroups=Array.isArray(project.alignmentGroups)?project.alignmentGroups.filter(group=>group&&String(group.name||"").trim()):[];
    if(alignmentSection&&alignmentGroups.length){
      alignmentSection.hidden=false;
      const alignmentList=document.querySelector("#alignment-groups");
      if(alignmentList)alignmentList.innerHTML=alignmentGroups.map(group=>{
        const groupUrl=safeExternalUrl(group.url);
        const references=Array.isArray(group.references)?group.references.map(reference=>{const url=safeExternalUrl(reference?.url);return url?`<li><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(reference.label||reference.url)}</a></li>`:""}).filter(Boolean).join(""):"";
        return `<article class="group-entry"><span class="micro-label">RESEARCH GROUP</span><h3>${escapeHtml(group.name)}</h3>${group.themes?`<p><strong>Relevant themes / work:</strong> ${escapeHtml(group.themes)}</p>`:""}${group.connection?`<p><strong>My connection:</strong> ${escapeHtml(group.connection)}</p>`:""}${group.extension?`<p><strong>Possible extension:</strong> ${escapeHtml(group.extension)}</p>`:""}${references?`<ul class="group-references">${references}</ul>`:""}${groupUrl?`<a class="group-link" href="${escapeHtml(groupUrl)}" target="_blank" rel="noopener noreferrer">Verified group page &gt;</a>`:""}</article>`;
      }).join("");
    }else document.querySelector('.case-toc a[href="#alignment"]')?.remove();
    const index=data.projects.findIndex(item=>item.id===project.id);
    [["#previous-project",data.projects[(index+data.projects.length-1)%data.projects.length]],["#next-project",data.projects[(index+1)%data.projects.length]]].forEach(([selector,target])=>{const link=document.querySelector(selector);if(link){link.href=`./project.html?id=${encodeURIComponent(target.id)}`;link.textContent=`${selector.includes("previous")?"←":""}${target.title}${selector.includes("next")?" →":""}`}});
  }
})();
