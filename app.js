{
  const P = window.PORTFOLIO;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = id => document.getElementById(id);
  const chips = list => `<ul class="chips">${list.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
  const icons = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 7 10-7"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3h7v7M10 14 21 3M21 14v7H3V3h7"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3"/></svg>'
  };
  const link = (href, icon, label) => `<a class="link" href="${esc(href)}" target="_blank" rel="noopener">${icons[icon]}${esc(label)}</a>`;

  // En-tête
  $("nom").textContent = P.nom;
  $("titre").textContent = P.titre;
  $("accroche").textContent = P.accroche;
  $("statut").textContent = P.statut;
  $("rythme").textContent = `${P.actuellement} · Rythme : ${P.rythme}`;
  $("cv-btn").href = P.contact.cv;
  $("cv-en-btn").href = P.contact.cv_en;

  // Projets
  $("projects").innerHTML = P.projets.map(p => `
    <article class="project">
      ${p.image ? `<img src="${esc(p.image)}" alt="Aperçu du projet ${esc(p.titre)}" loading="lazy">` : ""}
      <h3>${esc(p.titre)}</h3>
      <p>${esc(p.resume)}</p>
      ${chips(p.stack || [])}
      ${p.points?.length ? `<details><summary>Ce que j'ai réalisé</summary><ul>${p.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul></details>` : ""}
      ${p.github || p.demo ? `<div class="links">${p.github ? link(p.github, "github", "Code") : ""}${p.demo ? link(p.demo, "link", "Démo") : ""}</div>` : ""}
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
  $("contact-lead").textContent = `${P.statut} (${P.rythme}). Écrivez-moi : ${c.email}`;
  $("links").innerHTML =
    link("mailto:" + c.email, "mail", c.email) + link(c.linkedin, "linkedin", "LinkedIn") +
    link(c.github, "github", "GitHub") + link(c.cv, "doc", "CV (Français)") + link(c.cv_en, "doc", "CV (English)");

  $("year").textContent = new Date().getFullYear();
}
