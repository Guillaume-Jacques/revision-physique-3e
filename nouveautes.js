/* Nouveautés : petite fenêtre affichée une seule fois par profil quand des cours sont ajoutés ou mis à jour.
   Pour annoncer une mise à jour : ajouter une entrée EN TÊTE de NEWS (id unique, date du jour AAAA-MM-JJ).
   - pour : 'eleve', 'parent' ou 'tous' ;
   - lecons : ids de COURS proposés en bouton « Voir la leçon » (côté élève).
   Un profil créé après la date d'une nouveauté ne la voit pas (rien à annoncer à un nouvel inscrit). */
const NEWS = [
  {
    id: '2026-12-08-chimie', date: '2026-12-08', pour: 'tous',
    titre: 'Nouveaux cours de chimie',
    eleve: 'De nouvelles leçons t’attendent, avec leurs exercices :',
    parent: 'De nouvelles leçons sont disponibles dans l’appli de votre enfant :',
    points: [
      '💧 <b>Les solutions ioniques</b>',
      '🌌 <b>L’Univers et le système solaire</b>',
      '⚛️ <b>Les ions</b> : charge en coulombs, isotopes, masse de l’atome d’oxygène',
    ],
    lecons: ['C10', 'C11'],
  },
];

(function () {
  const key = () => 'rv_news_' + (token || '').slice(0, 8);
  function pending(who) {
    if (PREVIEW || !token) return null;
    let st = LS.get(key(), null);
    if (!st) { st = { since: todayStr(), seen: [] }; LS.set(key(), st); }
    return NEWS.find((n) => (n.pour === 'tous' || n.pour === who) && n.date >= st.since && !st.seen.includes(n.id)) || null;
  }
  function markSeen(n) {
    const st = LS.get(key(), { since: todayStr(), seen: [] });
    if (!st.seen.includes(n.id)) st.seen.push(n.id);
    LS.set(key(), st);
  }
  let open = false;
  function show(who) {
    if (open || document.getElementById('ask')) return;
    const n = pending(who); if (!n) return;
    open = true; markSeen(n);
    const cours = who === 'eleve' && typeof COURS !== 'undefined' ? (n.lecons || []).map((id) => COURS.find((c) => c.id === id)).filter(Boolean) : [];
    const html = `<ul class="small" style="margin:4px 0 0;padding-left:18px">${n.points.map((p) => `<li style="margin:4px 0">${p}</li>`).join('')}</ul>
      ${cours.length ? `<div class="stack" style="margin-top:10px">${cours.map((c) => `<button class="btn ghost" data-nl="${c.id}">${c.icon || '📘'} Voir « ${esc(c.title)} »</button>`).join('')}</div>` : ''}`;
    ask({ title: '✨ ' + n.titre, text: who === 'eleve' ? n.eleve : n.parent, html, ok: who === 'eleve' ? 'Super !' : 'Compris', cancel: false }).then(() => { open = false; });
    document.querySelectorAll('[data-nl]').forEach((b) => b.onclick = () => {
      const m = document.getElementById('ask'); if (m) m.remove(); open = false;
      screenLesson(b.dataset.nl, 0);
    });
  }

  if (typeof screenHome === 'function') {
    const baseHome = screenHome;
    screenHome = function () {
      const r = baseHome.apply(this, arguments);
      if (S && (S.onboard || S.diagDone)) setTimeout(() => show('eleve'), 400);
      return r;
    };
  }
  if (typeof screenParent === 'function') {
    const baseParent = screenParent;
    screenParent = function () {
      const r = baseParent.apply(this, arguments);
      Promise.resolve(r).then(() => { if (role === 'parent') setTimeout(() => show('parent'), 400); });
      return r;
    };
  }
  // l'espace parent a pu s'ouvrir avant le chargement de ce fichier : on attend son tableau de bord
  if (role === 'parent' && token) {
    let k = 0; const t = setInterval(() => {
      if (typeof DASH !== 'undefined' && DASH && document.querySelector('#app')) { clearInterval(t); if (role === 'parent') show('parent'); }
      else if (++k > 40) clearInterval(t);
    }, 500);
  }
})();
