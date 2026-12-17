{
  const FR = window.PORTFOLIO;
  const EN = window.PORTFOLIO_EN;
  const UI = {
    fr: {
      nav_proj: "Projets", nav_exp: "Expérience", nav_skills: "Compétences", nav_path: "Parcours",
      see_proj: "Voir mes projets", proj_lead: "Des systèmes d'IA construits de bout en bout, du modèle jusqu'au déploiement.",
      edu: "Formation", langs: "Langues", interests: "Centres d'intérêt", work: "Travaillons ensemble", top: "Haut de page ↑",
      svg_db: "Base vectorielle", svg_ans: "Réponse vérifiée", art: "Illustration : pipeline d'un agent IA RAG",
      done: "Ce que j'ai réalisé", demo: "Démo", rhythm: "Rythme :", write: "Écrivez-moi :", photo: "Photo de",
      preview: "Aperçu du projet", how: "Comment ça marche", c_pb: "Le problème", c_steps: "Le pipeline, étape par étape",
      c_res: "Résultats mesurés", c_choix: "Choix techniques et ce que les tests ont changé", c_lim: "Limites et pistes",
      close: "Fermer", code: "Voir le code sur GitHub", switch: "English", switch_label: "Read this site in English",
      desc: "Développeur IA & Machine Learning. LLM, RAG, agents IA, Deep Learning. Recherche un stage (dès maintenant) ou une alternance (dès janvier 2027), partout en France."
    },
    en: {
      nav_proj: "Projects", nav_exp: "Experience", nav_skills: "Skills", nav_path: "Background",
      see_proj: "See my projects", proj_lead: "AI systems built end to end, from the model to deployment.",
      edu: "Education", langs: "Languages", interests: "Interests", work: "Let's work together", top: "Back to top ↑",
      svg_db: "Vector database", svg_ans: "Verified answer", art: "Illustration: pipeline of a RAG AI agent",
      done: "What I built", demo: "Demo", rhythm: "Schedule:", write: "Email me:", photo: "Photo of",
      preview: "Project preview", how: "How it works", c_pb: "The problem", c_steps: "The pipeline, step by step",
      c_res: "Measured results", c_choix: "Technical choices and what testing changed", c_lim: "Limitations and next steps",
      close: "Close", code: "See the code on GitHub", switch: "Français", switch_label: "Voir le site en français",
      desc: "AI & Machine Learning Developer. LLMs, RAG, AI agents, deep learning. Looking for an internship (now) or a work-study position (from January 2027), anywhere in France."
    }
  };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = id => document.getElementById(id);
  const chips = list => `<ul class="chips">${list.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
  const icons = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 7 10-7"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3h7v7M10 14 21 3M21 14v7H3V3h7"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3"/></svg>'
  };
  const link = (href, icon, label) => `<a class="link" href="${esc(href)}" target="_blank" rel="noopener">${icons[icon]}${esc(label)}</a>`;

  // Fiche « Comment ça marche »
  const list = xs => `<ul>${xs.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const caseHTML = (p, T) => {
    const c = p.cas;
    return `
    <div class="case-head">
      <h2 id="case-title">${esc(p.titre)}</h2>
      <button class="case-close" type="button" aria-label="${esc(T.close)}">×</button>
    </div>
    ${chips(p.stack || [])}
    <h3>${esc(T.c_pb)}</h3><p>${esc(c.probleme)}</p>
    <h3>${esc(T.c_steps)}</h3>
    <ol class="steps">${c.etapes.map(s => `<li><strong>${esc(s.t)}</strong><span>${esc(s.d)}</span></li>`).join("")}</ol>
    <h3>${esc(T.c_res)}</h3>
    <p class="ctx">${esc(c.contexte)}</p>
    <div class="stats">${c.resultats.map(r => `<div><b>${esc(r.v)}</b><span>${esc(r.l)}</span></div>`).join("")}</div>
    ${c.image ? `<figure><img src="${esc(c.image)}" alt="${esc(c.legende)}" loading="lazy"><figcaption>${esc(c.legende)}</figcaption></figure>` : ""}
    <h3>${esc(T.c_choix)}</h3>${list(c.choix)}
    <h3>${esc(T.c_lim)}</h3>${list(c.limites)}
    ${p.github ? `<div class="links">${link(p.github, "github", T.code)}</div>` : ""}`;
  };
  const dlg = document.createElement("dialog");
  dlg.className = "case";
  dlg.setAttribute("aria-labelledby", "case-title");
  document.body.append(dlg);
  let current = null, P = null, T = null;
  const openCase = (id, push = true) => {
    const p = P.projets.find(x => x.cas?.id === id);
    if (!p) return;
    current = id;
    dlg.innerHTML = caseHTML(p, T);
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    if (push) history.replaceState(null, "", "#" + id);
  };
  dlg.addEventListener("click", e => {
    if (e.target === dlg || e.target.closest(".case-close")) dlg.close();
  });
  dlg.addEventListener("close", () => {
    current = null;
    history.replaceState(null, "", location.pathname + location.search + "#projets");
  });
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-case]");
    if (b) openCase(b.dataset.case);
  });

  const render = lang => {
  P = lang === "en" && EN ? { ...EN, contact: FR.contact } : FR;
  T = UI[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(el => { el.textContent = T[el.dataset.t]; });
  $("art").setAttribute("aria-label", T.art);
  document.querySelector(".photo").alt = `${T.photo} ${P.nom}`;
  document.querySelector('meta[name="description"]').content = `${P.nom} — ${T.desc}`;
  $("lang").innerHTML = icons.globe + `<span>${esc(T.switch)}</span>`;
  $("lang").setAttribute("aria-label", T.switch_label);
  $("lang").lang = lang === "en" ? "fr" : "en";

  // En-tête
  $("nom").textContent = P.nom;
  $("titre").textContent = P.titre;
  $("accroche").textContent = P.accroche;
  $("statut").textContent = P.statut;
  $("rythme").textContent = `${P.actuellement} · ${T.rhythm} ${P.rythme}`;
  $("cv-btn").href = P.contact.cv;
  $("cv-en-btn").href = P.contact.cv_en;

  // Projets
  $("projects").innerHTML = P.projets.map(p => `
    <article class="project">
      ${p.image ? `<img src="${esc(p.image)}" alt="${esc(T.preview)} ${esc(p.titre)}" loading="lazy">` : ""}
      <h3>${esc(p.titre)}</h3>
      <p>${esc(p.resume)}</p>
      ${chips(p.stack || [])}
      ${p.points?.length ? `<details><summary>${esc(T.done)}</summary><ul>${p.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul></details>` : ""}
      ${p.cas || p.github || p.demo ? `<div class="links">${p.cas ? `<button class="link how" type="button" data-case="${esc(p.cas.id)}">${esc(T.how)} →</button>` : ""}${p.github ? link(p.github, "github", "Code") : ""}${p.demo ? link(p.demo, "link", T.demo) : ""}</div>` : ""}
    </article>`).join("");

  // Expérience
  $("experiences").innerHTML = P.experiences.map(e => `
    <article class="exp">
      <div><h3>${esc(e.titre)}</h3><p class="where">${esc(e.lieu)}</p>${chips(e.stack || [])}</div>
      <ul>${e.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    </article>`).join("");

  // Compétences
  $("skills").innerHTML = P.competences.map(g => `<div><h3>${esc(g.groupe)}</h3>${chips(g.items)}</div>`).join("");

  // Formation & certifications
  $("formation").innerHTML = P.formation.map(f => `
    <li><span class="year">${esc(f.annee)}</span><strong>${esc(f.diplome)}</strong><span>${esc(f.ecole)}</span>${f.detail ? `<span class="d">${esc(f.detail)}</span>` : ""}</li>`).join("");
  $("certs").innerHTML = P.certifications.map(c => `
    <li><span class="badge">${esc(c.org.slice(0, 3).toUpperCase())}</span><div><strong>${esc(c.nom)}</strong><small>${esc(c.org)} · ${esc(c.date)}</small></div></li>`).join("");
  $("langues").textContent = P.langues.join(" · ");
  $("interets").innerHTML = P.interets.map(x => `<li>${esc(x)}</li>`).join("");

  // Contact
  const c = P.contact;
  $("contact-lead").textContent = `${P.statut} (${P.rythme}). ${T.write} ${c.email}`;
  $("links").innerHTML =
    link("mailto:" + c.email, "mail", c.email) + link(c.linkedin, "linkedin", "LinkedIn") +
    link(c.github, "github", "GitHub") + link(c.cv, "doc", "CV (Français)") + link(c.cv_en, "doc", "CV (English)");

  $("year").textContent = new Date().getFullYear();
  if (current) openCase(current, false);
  };

  // Langue : ?lang=en dans l'adresse, sinon le dernier choix, sinon la langue du navigateur
  const store = { get() { try { return localStorage.getItem("lang"); } catch { return null; } },
                  set(v) { try { localStorage.setItem("lang", v); } catch {} } };
  const pick = v => (v === "en" || v === "fr" ? v : null);
  let lang = pick(new URLSearchParams(location.search).get("lang")) || pick(store.get()) ||
             ((navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en");
  render(lang);
  const fromHash = location.hash.slice(1);
  if (fromHash) openCase(fromHash, false);
  $("lang").addEventListener("click", () => {
    lang = lang === "fr" ? "en" : "fr";
    store.set(lang);
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
    render(lang);
  });
}
