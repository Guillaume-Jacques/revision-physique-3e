/* =========================================================
   Chimie — module 6 (08/12/2026) : nouveaux cours du prof
   Sources : photos du cahier et des polycopiés du prof (référence), complétées par le livre
   « Physique-chimie 3e – Tout savoir ! » (chap. IX, l'origine de la matière et l'Univers).
   - Leçon C9 : 3 parties ajoutées à la FIN (la progression enregistrée ne bouge pas) :
     la charge d'un ion en coulombs, les isotopes de l'oxygène, la masse de l'atome d'oxygène
     particule par particule (mₚ, mₙ, mₑ du polycopié).
   - Leçon C10 « Les solutions ioniques » (cours du prof : nommer, écrire, équilibrer).
   - Leçon C11 « L'Univers et le système solaire » (polycopié « Thème : l'univers »).
   - Compétences K14 (charge en coulombs), K15 (formule d'une solution ionique),
     K16 (histoire de l'Univers), K17 (système solaire et distances), K18 (symboles chimiques).
   - Nouveaux exercices dans K4 (masse de l'atome, méthode du polycopié) et K11 (abondance des isotopes).
   Textes rédigés pour l'appli, sans recopie du manuel. Chargé après chimie5.js.
   ========================================================= */

/* ---------- Données ---------- */
const E6 = 1.6e-19; /* charge élémentaire, valeur du prof */
const MP6 = 1.67262e-27, MN6 = 1.67493e-27, ME6 = 9.109e-31; /* valeurs précises du polycopié */
const AQ = '<sub>(aq)</sub>';
const gcd6 = (a, b) => (b ? gcd6(b, a % b) : a);
const cap6 = (s) => s[0].toUpperCase() + s.slice(1);
/* Ions des solutions : formule, charge, nom (« de … » dans le nom de la solution) */
const CAT6 = {
  Na: ['Na⁺', 1, 'sodium'], K: ['K⁺', 1, 'potassium'], NH4: ['NH₄⁺', 1, 'ammonium'], Cu: ['Cu²⁺', 2, 'cuivre II'], Fe2: ['Fe²⁺', 2, 'fer II'],
  Fe3: ['Fe³⁺', 3, 'fer III'], Zn: ['Zn²⁺', 2, 'zinc'], Al: ['Al³⁺', 3, 'aluminium'], Mg: ['Mg²⁺', 2, 'magnésium'], Ca: ['Ca²⁺', 2, 'calcium'],
};
const AN6 = { Cl: ['Cl⁻', -1, 'chlorure'], SO4: ['SO₄²⁻', -2, 'sulfate'], NO3: ['NO₃⁻', -1, 'nitrate'], HO: ['HO⁻', -1, 'hydroxyde'] };
/* Solutions qui existent vraiment (sels solubles dans l'eau) */
const SOL6 = [
  ...['Na', 'K', 'NH4', 'Cu', 'Fe2', 'Fe3', 'Zn', 'Al', 'Mg', 'Ca'].map((c) => [c, 'Cl']),
  ...['Na', 'K', 'NH4', 'Cu', 'Fe2', 'Fe3', 'Zn', 'Al', 'Mg'].map((c) => [c, 'SO4']),
  ...['Na', 'K', 'Cu', 'Zn', 'Al', 'Mg', 'Ca', 'Fe3'].map((c) => [c, 'NO3']),
  ['Na', 'HO'], ['K', 'HO'],
];
function sol6(c, a) {
  const [cf, cq, cn] = CAT6[c], [af, aq, an] = AN6[a], g = gcd6(cq, -aq), nc = -aq / g, na = cq / g;
  const co = (n) => (n > 1 ? n : '');
  return { c, a, cf, cq, cn, af, aq, an, nc, na,
    name: `${an} ${dn(cn)}`,
    par: `(${co(nc)}${cf} + ${co(na)}${af})`,
    aqf: `${co(nc)}${cf}${AQ} + ${co(na)}${af}${AQ}`,
    balanced: nc === 1 && na === 1 };
}
const solPick6 = (filter) => { const pool = SOL6.map(([c, a]) => sol6(c, a)).filter(filter || (() => true)); return pick(pool); };
/* Écritures fausses typiques d'une formule de solution */
function solChoices6(s) {
  const co = (n) => (n > 1 ? n : '');
  const ch = [{ t: s.par, ok: true },
    { t: `(${co(s.na)}${s.af} + ${co(s.nc)}${s.cf})`, msg: 'Dans la formule, on écrit d’abord l’ion positif (le cation), puis l’ion négatif.', code: 'ordreIons' }];
  if (!s.balanced) {
    ch.push({ t: `(${s.cf} + ${s.af})`, msg: `Compte les charges : ${s.cf} apporte ${s.cq} charge${pl4(s.cq)} +, ${s.af} apporte ${-s.aq} charge${pl4(-s.aq)} −. Il faut des coefficients pour qu’il y en ait autant.`, code: 'equilib' });
    if (s.nc !== s.na) ch.push({ t: `(${co(s.na)}${s.cf} + ${co(s.nc)}${s.af})`, msg: 'Coefficients inversés : vérifie que les charges + et − sont en même nombre.', code: 'equilib' });
    if (s.nc === 1 && /^[A-Z][a-z]?⁻$/.test(s.af)) ch.push({ t: `(${s.cf} + ${s.af.replace('⁻', '')}${subN(s.na)}⁻)`, msg: 'Le nombre d’ions s’écrit devant l’ion, en grand : c’est un coefficient, pas un petit chiffre en bas.', code: 'coefIndice' });
  } else {
    ch.push({ t: `(${s.cf} + 2${s.af})`, msg: `${s.cf} et ${s.af} portent déjà autant de charges : la formule est équilibrée sans coefficient.`, code: 'equilib' });
  }
  return ch.filter((c, i) => ch.findIndex((d) => d.t === c.t) === i);
}

/* ---------- Compétences ---------- */
SKILLS.push(
  { id: 'K14', subj: 'chimie', ref: 'MAT-08', name: 'Calculer la charge d’un ion en coulombs', short: 'Charge en C', icon: '⚡', lesson: 'C9' },
  { id: 'K15', subj: 'chimie', ref: 'MAT-08/11', name: 'Nommer et écrire la formule d’une solution ionique', short: 'Solutions', icon: '💧', lesson: 'C10' },
  { id: 'K16', subj: 'chimie', ref: 'MAT-01/02', name: 'Raconter l’histoire de l’Univers et l’origine des éléments', short: 'Univers', icon: '🌌', lesson: 'C11' },
  { id: 'K17', subj: 'chimie', ref: 'MAT-03', name: 'Décrire le système solaire et calculer avec ses distances', short: 'Système solaire', icon: '🪐', lesson: 'C11' },
  { id: 'K18', subj: 'chimie', ref: 'MAT-02', name: 'Écrire le symbole chimique des éléments de l’Univers', short: 'Symboles', icon: '🔤', lesson: 'C11' },
);

Object.assign(ERR_LABELS, {
  chargeC: 'Calcule mal la charge d’un ion en coulombs',
  ordreIons: 'Écrit l’ion négatif en premier dans la formule d’une solution',
  equilib: 'Formule de solution ionique non équilibrée',
  symbole: 'Écrit mal le symbole chimique d’un élément',
  ordrePlan: 'Se trompe dans l’ordre ou le type des planètes',
});

Object.assign(FICHES, {
  K14: {
    title: 'La charge d’un ion en coulombs',
    points: [
      'L’unité de charge électrique est le <b>coulomb</b> (C).',
      'Un électron porte la charge −e ; un proton +e, avec <b>e = 1,6 × 10⁻¹⁹ C</b>.',
      'Charge d’un ion = nombre de charges en excès × e, avec le signe de l’ion.',
      'Al³⁺ : 3e = 3 × 1,6 × 10⁻¹⁹ = 4,8 × 10⁻¹⁹ C. Cl⁻ : −e = −1,6 × 10⁻¹⁹ C. SO₄²⁻ : −2e = −3,2 × 10⁻¹⁹ C.',
    ],
    formula: 'q = n × e (avec le signe de l’ion)',
    piege: 'Ion négatif : la charge est négative. Ne pas oublier le signe −.',
  },
  K15: {
    title: 'Écrire la formule d’une solution ionique',
    points: [
      'Une solution ionique est <b>électriquement neutre</b> : autant de charges + (cations) que de charges − (anions).',
      'Pour le <b>nom</b>, on cite l’anion d’abord : chlorure de sodium. Pour la <b>formule</b>, on écrit le cation d’abord : (Na⁺ + Cl⁻).',
      'Deux écritures : (Na⁺ + Cl⁻) avec parenthèses, ou Na⁺(aq) + Cl⁻(aq). (aq) veut dire « dissous dans l’eau ».',
      'Si les charges ne sont pas égales, on met des <b>coefficients</b> devant les ions : (Al³⁺ + 3Cl⁻), (2Al³⁺ + 3SO₄²⁻).',
    ],
    formula: 'charges + = charges − • cation d’abord dans la formule',
    piege: 'Le nombre d’ions s’écrit devant l’ion (3Cl⁻), jamais en petit en bas.',
  },
  K16: {
    title: 'L’histoire de l’Univers',
    points: [
      'Il y a environ <b>13,7 milliards d’années</b> : le Big Bang. Depuis, l’Univers s’étend.',
      'Une fraction de seconde après : les particules (protons, neutrons, électrons). Vers 3 minutes : les premiers <b>noyaux</b> légers (hydrogène, hélium).',
      'Vers 300 000 ans : les noyaux capturent des électrons, les premiers <b>atomes</b> apparaissent.',
      'Au cœur des <b>étoiles</b> se forment les éléments plus lourds, jusqu’au fer ; les plus lourds encore dans les <b>supernovas</b>.',
      'La matière est la même partout dans l’Univers et obéit aux mêmes lois.',
    ],
    formula: 'Big Bang → particules → noyaux (3 min) → atomes (300 000 ans) → étoiles et galaxies',
    piege: 'Les éléments lourds (oxygène, carbone, fer) ne viennent pas du Big Bang : ils sont fabriqués dans les étoiles.',
  },
  K17: {
    title: 'Le système solaire',
    points: [
      'Le Soleil, une étoile, est au centre. Il s’est formé il y a environ 4,6 milliards d’années et représente plus de 99 % de la masse du système solaire.',
      'Huit planètes : Mercure, Vénus, Terre, Mars (<b>telluriques</b>, rocheuses) puis Jupiter, Saturne, Uranus, Neptune (<b>géantes</b>, gazeuses).',
      'Ceinture d’astéroïdes entre Mars et Jupiter ; ceinture de Kuiper au-delà de Neptune ; Pluton est une planète naine.',
      '1 UA (distance Terre-Soleil) ≈ 150 millions de km. 1 année-lumière ≈ 9,46 × 10¹² km.',
    ],
    formula: 'd (en UA) = d (en millions de km) ÷ 150',
    piege: 'L’année-lumière est une distance, pas une durée.',
  },
  K18: {
    title: 'Les symboles chimiques',
    points: [
      'Un symbole commence par une <b>majuscule</b>, suivie parfois d’une minuscule : He, Ne, Fe, Si, Mg.',
      'Hydrogène H, hélium He, oxygène O, carbone C, néon Ne, fer Fe.',
      'Azote <b>N</b> (pas A !), silicium Si, magnésium <b>Mg</b> (pas M !), soufre S.',
      'Hydrogène (73,9 %) et hélium (24 %) forment presque tout l’Univers.',
    ],
    formula: 'Majuscule + minuscule éventuelle : Fe, Mg, Ne',
    piege: 'Azote = N (du latin nitrogenium), magnésium = Mg.',
  },
});

Object.assign(CARDS, {
  K14: { title: 'Charge en coulombs', body: 'e = 1,6 × 10⁻¹⁹ C<br>q = n × e (avec le signe)<br>Al³⁺ : 4,8 × 10⁻¹⁹ C' },
  K15: { title: 'Solutions ioniques', body: 'Nom : anion d’abord<br>Formule : cation d’abord<br>(Al³⁺ + 3Cl⁻) : charges égales' },
  K16: { title: 'Histoire de l’Univers', body: '13,7 milliards d’années<br>3 min : noyaux H, He<br>300 000 ans : atomes<br>Étoiles : jusqu’au fer' },
  K17: { title: 'Système solaire', body: 'Me Vé Te Ma : telluriques<br>Ju Sa Ur Ne : géantes<br>1 UA ≈ 150 millions de km' },
  K18: { title: 'Symboles', body: 'H He O C Ne Fe<br>Azote N • Magnésium Mg<br>Silicium Si • Soufre S' },
});
FICHES.K4.points.push('Méthode du polycopié : m(O) = 8 mₚ + 8 mₙ + 8 mₑ. Comme mₙ ≈ mₚ, cela fait 16 × 1,67 × 10⁻²⁷ + 8 × 9,11 × 10⁻³¹ ≈ 2,67 × 10⁻²⁶ kg.');
FICHES.K11.points.push('L’oxygène a 17 isotopes connus (de ¹²O à ²⁸O) mais seulement 3 stables : ¹⁶O (99,757 %), ¹⁷O (0,038 %), ¹⁸O (0,205 %). On les appelle « oxygène 16, 17, 18 ».');

/* ---------- Schémas ---------- */
const SVG6 = {
  frise: `
  <svg viewBox="0 0 330 150" class="svg" role="img" aria-label="Frise de l’Univers : Big Bang, particules, noyaux légers après 3 minutes, premiers atomes vers 300 000 ans, étoiles et galaxies, aujourd’hui 13,7 milliards d’années.">
    <path d="M14 70 H316" class="s-line arrow" marker-end="url(#ah6)"/>
    ${[[32, 'Big Bang', '0'], [88, 'particules', '< 1 s'], [146, 'noyaux H, He', '3 min'], [210, 'atomes', '300 000 ans'], [268, 'étoiles,', 'galaxies']].map(([x, a, b], i) => `
      <circle cx="${x}" cy="70" r="6" class="s-r2"/>
      <text x="${x}" y="${i % 2 ? 98 : 30}" class="s-txt b" text-anchor="middle">${a}</text>
      <text x="${x}" y="${i % 2 ? 114 : 46}" class="s-txt" text-anchor="middle">${b}</text>`).join('')}
    <text x="300" y="140" class="s-txt" text-anchor="end">aujourd’hui : 13,7 milliards d’années</text>
    <defs><marker id="ah6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="s-head"/></marker></defs>
  </svg>`,
  planetes: `
  <svg viewBox="0 0 330 132" class="svg" role="img" aria-label="Le Soleil puis les huit planètes dans l’ordre : Mercure, Vénus, Terre, Mars, la ceinture d’astéroïdes, Jupiter, Saturne, Uranus, Neptune. Tailles non respectées.">
    <circle cx="-30" cy="62" r="58" fill="#f6b73c"/>
    ${[[42, 4, '#9a8f86', 'Me'], [60, 6, '#e3b46b', 'Vé'], [80, 6, '#3a7bd5', 'Te'], [98, 5, '#d0543a', 'Ma'], [154, 17, '#c99a6b', 'Ju'], [202, 14, '#e2c98e', 'Sa'], [246, 10, '#7fd1df', 'Ur'], [286, 10, '#3b5bdb', 'Ne']].map(([x, r, c, n]) => `
      <circle cx="${x}" cy="62" r="${r}" fill="${c}"/><text x="${x}" y="${n === 'Sa' ? 104 : 96}" class="s-txt" text-anchor="middle">${n}</text>`).join('')}
    <ellipse cx="202" cy="62" rx="24" ry="5" fill="none" stroke="#b89b62" stroke-width="2"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${116 + (i % 3) * 5}" cy="${48 + i * 6}" r="1.4" fill="#8a8aa0"/>`).join('')}
    <text x="60" y="20" class="s-txt b" text-anchor="middle">telluriques</text><text x="222" y="20" class="s-txt b" text-anchor="middle">géantes</text>
    <text x="118" y="122" class="s-txt" text-anchor="middle">astéroïdes</text>
  </svg>`,
};

/* ---------- Leçon C9 : trois parties de plus, à la fin ---------- */
(function addSections6() {
  const L = COURS.find((c) => c.id === 'C9');
  if (!L) return;
  L.sections.push(
    { title: 'La charge d’un ion en coulombs',
      html: `<p>Ton polycopié va plus loin : il donne la <b>valeur</b> de la charge d’un ion. L’unité de charge électrique est le <b>coulomb</b> (symbole C).</p>
        <ul><li>Un électron porte la charge <b>−e</b>, un proton la charge <b>+e</b>.</li><li>e est la <b>charge élémentaire</b> : e = 1,6 × 10⁻¹⁹ C.</li></ul>
        <p>Pour un ion, on multiplie le nombre de charges en excès par e :</p>
        <table class="tbl c"><tr><th>Ion</th><th>Charges en excès</th><th>Charge de l’ion</th></tr>
          <tr><td><b>Al³⁺</b></td><td>3 positives</td><td>3e = 3 × 1,6 × 10⁻¹⁹ = 4,8 × 10⁻¹⁹ C</td></tr>
          <tr><td><b>Cl⁻</b></td><td>1 négative</td><td>−e = −1,6 × 10⁻¹⁹ C</td></tr>
          <tr><td><b>SO₄²⁻</b></td><td>2 négatives</td><td>−2e = −2 × 1,6 × 10⁻¹⁹ = −3,2 × 10⁻¹⁹ C</td></tr></table>
        <div class="ex">SO₄²⁻ vient d’un <b>groupe d’atomes</b> (un soufre et quatre oxygènes) qui a gagné 2 électrons.</div>
        <p>Ton prof utilise aussi les mots savants : un ion négatif est un <b>anion</b>, un ion positif un <b>cation</b>.</p>`,
      retenir: 'e = 1,6 × 10⁻¹⁹ C. Charge d’un ion = nombre de charges en excès × e, avec le signe : Al³⁺ → 4,8 × 10⁻¹⁹ C ; Cl⁻ → −1,6 × 10⁻¹⁹ C.',
      quiz: [{ q: 'Quelle est la charge de l’ion Mg²⁺ ?', choices: [{ t: '3,2 × 10⁻¹⁹ C', ok: true }, { t: '−3,2 × 10⁻¹⁹ C', msg: 'Mg²⁺ est un ion positif : sa charge est positive.' }, { t: '1,6 × 10⁻¹⁹ C', msg: 'Il y a 2 charges en excès : 2 × 1,6 × 10⁻¹⁹.' }] },
             { q: 'Un anion est un ion :', choices: [{ t: 'Négatif', ok: true }, { t: 'Positif', msg: 'Positif, c’est un cation. Astuce : a<b>N</b>ion = <b>N</b>égatif.' }] }] },
    { title: 'Les isotopes de l’oxygène',
      html: `<p>Ton polycopié précise : les <b>isotopes</b> ont le même numéro atomique (même nombre de protons, même case du tableau périodique) mais pas le même nombre de neutrons. Ils sont donc plus lourds ou plus légers.</p>
        <p>On connaît <b>17 isotopes</b> de l’oxygène, de ¹²O à ²⁸O. Certains sont stables ; les autres se désintègrent, parfois en quelques milliardièmes de seconde. Seuls <b>3 sont stables</b> :</p>
        <table class="tbl c"><tr><th>Isotope</th><th>Neutrons</th><th>Abondance</th></tr>
          <tr><td><b>oxygène 16</b> ¹⁶O</td><td>8</td><td>99,757 %</td></tr>
          <tr><td><b>oxygène 17</b> ¹⁷O</td><td>9</td><td>0,038 %</td></tr>
          <tr><td><b>oxygène 18</b> ¹⁸O</td><td>10</td><td>0,205 %</td></tr></table>
        <p>On les nomme par leur nombre de nucléons : « oxygène 17 », « oxygène 18 »…</p>
        <div class="ex">L’<b>abondance</b> dit quelle part des atomes d’oxygène est de chaque sorte : sur 100 000 atomes d’oxygène, environ 99 757 sont des ¹⁶O.</div>`,
      retenir: 'Oxygène : 17 isotopes connus, 3 stables. ¹⁶O est de loin le plus abondant (99,757 %). On dit « oxygène 16, 17, 18 ».',
      quiz: [{ q: 'L’isotope le plus abondant de l’oxygène est :', choices: [{ t: '¹⁶O', ok: true }, { t: '¹⁸O', msg: '¹⁸O ne représente que 0,205 % des atomes d’oxygène.' }, { t: '¹⁷O', msg: '¹⁷O est le plus rare des trois (0,038 %).' }] },
             { q: 'Combien de neutrons dans l’oxygène 18 ?', choices: [{ t: '10', ok: true }, { t: '18', msg: '18, ce sont les nucléons. 18 − 8 = 10.' }, { t: '8', msg: '8, ce sont les protons.' }] }] },
    { title: 'La masse de l’atome d’oxygène, particule par particule',
      html: `<p>Le polycopié donne des masses très précises :</p>
        <table class="tbl c"><tr><th>Particule</th><th>Masse</th></tr>
          <tr><td>électron mₑ</td><td>9,109 × 10⁻³¹ kg</td></tr><tr><td>proton mₚ</td><td>1,67262 × 10⁻²⁷ kg</td></tr><tr><td>neutron mₙ</td><td>1,67493 × 10⁻²⁷ kg</td></tr></table>
        <p>Le neutron est à peine plus lourd que le proton : on retient <b>mₙ ≈ mₚ ≈ 1,67 × 10⁻²⁷ kg</b>. L’électron est environ 1 800 fois plus léger.</p>
        <p>L’atome ${nuc(16, 8, 'O')} a 8 protons, 8 neutrons et 8 électrons. On additionne tout :</p>
        <div class="formula">m(O) = 8 mₚ + 8 mₙ + 8 mₑ</div>
        <div class="formula">m(O) = 16 × 1,67 × 10⁻²⁷ + 8 × 9,11 × 10⁻³¹ ≈ 2,67 × 10⁻²⁶ kg</div>
        <div class="ex"><b>Vérifie ton cahier :</b> le résultat est <b>2,67 × 10⁻²⁶ kg</b>. L’exposant est −26 : 16 × 1,67 × 10⁻²⁷ = 26,72 × 10⁻²⁷ = 2,672 × 10⁻²⁶. Un exposant comme 10⁻⁸ ou 10⁻⁹ serait faux : un atome serait alors presque aussi lourd qu’un grain de poussière !</div>`,
      retenir: 'm(atome) = Z × mₚ + N × mₙ + Z × mₑ, avec mₙ ≈ mₚ ≈ 1,67 × 10⁻²⁷ kg. Oxygène 16 : 2,67 × 10⁻²⁶ kg.',
      quiz: [{ q: '16 × 1,67 × 10⁻²⁷ kg vaut :', choices: [{ t: '2,67 × 10⁻²⁶ kg', ok: true }, { t: '2,67 × 10⁻²⁷ kg', msg: '16 × 1,67 = 26,72 : la virgule recule d’un rang, l’exposant monte de 1 (−27 + 1 = −26).' }, { t: '2,67 × 10⁻⁸ kg', msg: 'L’exposant ne peut pas sauter de −27 à −8 : il ne change que d’un rang ici.' }] },
             { q: 'Pourquoi peut-on écrire 16 × mₚ au lieu de 8 mₚ + 8 mₙ ?', choices: [{ t: 'Parce que mₙ ≈ mₚ', ok: true }, { t: 'Parce que les neutrons ne pèsent rien', msg: 'Le neutron pèse autant qu’un proton (presque exactement).' }] }] },
  );
  L.exos.push(
    { title: 'La charge de l’ion aluminium (polycopié)', enonce: 'L’ion aluminium s’écrit Al³⁺. Calcule sa charge électrique en coulombs. Donnée : e = 1,6 × 10⁻¹⁹ C.', ans: 4.8e-19, sci: true, unit: 'C',
      steps: ['3+ : 3 charges positives en excès.', 'q = 3 × e = 3 × 1,6 × 10⁻¹⁹.', 'q = 4,8 × 10⁻¹⁹ C.'], rep: 'La charge de l’ion Al³⁺ vaut 4,8 × 10⁻¹⁹ C.', piege: 'Oublier de multiplier par 3.' },
    { title: 'La charge de l’ion sulfate (polycopié)', enonce: 'L’ion sulfate s’écrit SO₄²⁻. Calcule sa charge électrique. Combien d’électrons le groupe d’atomes a-t-il gagnés ?', ans: 2, unit: 'électrons gagnés',
      steps: ['2− : 2 charges négatives en excès, donc 2 électrons gagnés.', 'q = −2 × e = −2 × 1,6 × 10⁻¹⁹ = −3,2 × 10⁻¹⁹ C.'], rep: 'L’ion sulfate porte la charge −3,2 × 10⁻¹⁹ C : il a gagné 2 électrons.', piege: 'Oublier le signe − : un anion a une charge négative.' },
    { title: 'La masse de l’atome d’oxygène (cahier)', enonce: `Calcule la masse de l’atome ${nuc(16, 8, 'O')}. Données : mₚ ≈ mₙ ≈ 1,67 × 10⁻²⁷ kg ; mₑ = 9,11 × 10⁻³¹ kg.`, ans: 16 * MP + 8 * ME, sci: true, unit: 'kg',
      steps: ['8 protons, 16 − 8 = 8 neutrons, 8 électrons.', 'm = 8 mₚ + 8 mₙ + 8 mₑ = 16 × 1,67 × 10⁻²⁷ + 8 × 9,11 × 10⁻³¹.', 'm = 2,672 × 10⁻²⁶ + 0,000 73 × 10⁻²⁶ ≈ 2,67 × 10⁻²⁶ kg.'],
      rep: 'L’atome d’oxygène a une masse d’environ 2,67 × 10⁻²⁶ kg.', piege: 'Perdre l’exposant en recopiant : c’est bien 10⁻²⁶.' },
    { title: 'Oxygène 18', enonce: 'Donne la composition de l’atome d’oxygène 18 (Z = 8). Est-il un ion ? Est-il plus lourd ou plus léger que l’oxygène 16 ?', ans: 10, unit: 'neutrons',
      steps: ['« Oxygène 18 » : 18 nucléons. Z = 8 : 8 protons et 8 électrons.', 'Neutrons : 18 − 8 = 10.', 'Autant de protons que d’électrons : c’est un atome neutre, pas un ion.'], rep: 'L’oxygène 18 a 8 protons, 10 neutrons et 8 électrons : c’est un isotope neutre, plus lourd que l’oxygène 16.' },
  );
})();

/* ---------- K14 : la charge d'un ion en coulombs ---------- */
const K14_BANK = [
  { level: 1, q: 'L’unité de la charge électrique est :', choices: [{ t: 'Le coulomb (C)', ok: true }, { t: 'Le kilogramme (kg)', msg: 'Le kilogramme mesure une masse.', code: 'unite' }, { t: 'Le volt (V)', msg: 'Le volt mesure une tension électrique.', code: 'unite' }],
    why: 'Une charge électrique se mesure en coulombs, symbole C.' },
  { level: 1, q: 'La charge élémentaire e vaut :', choices: [{ t: '1,6 × 10⁻¹⁹ C', ok: true }, { t: '1,67 × 10⁻²⁷ C', msg: '1,67 × 10⁻²⁷ kg, c’est la masse d’un proton.', code: 'notion' }, { t: '9,11 × 10⁻³¹ C', msg: '9,11 × 10⁻³¹ kg, c’est la masse d’un électron.', code: 'notion' }],
    why: 'e = 1,6 × 10⁻¹⁹ C : c’est la charge d’un proton (+e), et celle d’un électron au signe près (−e).' },
  { level: 1, q: 'La charge d’un électron vaut :', choices: [{ t: '−1,6 × 10⁻¹⁹ C', ok: true }, { t: '+1,6 × 10⁻¹⁹ C', msg: 'C’est la charge du proton. L’électron est négatif.', code: 'signeIon' }, { t: '0 C', msg: 'Le neutron n’a pas de charge, l’électron si.', code: 'notion' }],
    why: 'Électron : −e. Proton : +e. Neutron : 0.' },
  { level: 2, q: 'Un anion est :', choices: [{ t: 'Un ion négatif : il a gagné des électrons', ok: true }, { t: 'Un ion positif : il a perdu des électrons', msg: 'Ça, c’est un cation.', code: 'signeIon' }, { t: 'Un atome neutre', msg: 'Un anion est chargé.', code: 'notion' }],
    why: 'a<b>N</b>ion = <b>N</b>égatif. Cation = positif.' },
  { level: 2, q: 'Pourquoi la charge d’un atome vaut-elle 0 C ?', choices: [{ t: 'Il a autant de protons (+e) que d’électrons (−e)', ok: true }, { t: 'Ses neutrons annulent les charges', msg: 'Les neutrons n’ont pas de charge.', code: 'notion' }, { t: 'Il n’a pas d’électrons', msg: 'Il en a autant que de protons.', code: 'notion' }],
    why: 'Électroneutralité : Z charges +e et Z charges −e s’annulent.' },
];
function genK14(level) {
  const r = Math.random(), bank = (lv) => qcmFrom('K14', pickFresh(K14_BANK.filter((b) => b.level <= lv)));
  const poly = level > 1 && Math.random() < 0.35;
  const [I, iname, q] = poly ? pick(POLY) : (() => { const [X, qq, nm] = pick(IONS); return [ionTxt(X, qq), nm, qq]; })();
  const n = Math.abs(q), val = q * E6;
  const qTxt = (v) => (v < 0 ? '−' : '') + sciTxt(Math.abs(v), 1) + ' C';
  if (level === 1 && r < 0.4) return bank(1);
  if (level <= 2 && r < 0.7) {
    if (q > 0) return num({ skill: 'K14', level, sci: true, q: `Calcule la charge électrique de l’ion <b>${I}</b> (${iname}). Donnée : e = 1,6 × 10⁻¹⁹ C.`, unit: 'C', ans: val,
      errs: n > 1 ? [{ v: E6, code: 'chargeC', msg: `${I} porte ${n} charges en excès : multiplie e par ${n}.` }, { v: E6 / n, code: 'chargeC', msg: `On multiplie par ${n}, on ne divise pas.` }] : [{ v: 2 * E6, code: 'chargeC', msg: 'Une seule charge en excès : q = e.' }],
      hints: ['q = nombre de charges en excès × e.', `${n} × 1,6 × 10⁻¹⁹`],
      sol: [ST.formule('q = n × e'), ST.calc(`q = ${n} × 1,6 × 10⁻¹⁹ = ${sciTxt(val, 1)} C`), ST.phrase(`L’${iname} ${I} porte une charge de ${sciTxt(val, 1)} C.`)] });
    return qcmFrom('K14', { level, q: `Quelle est la charge électrique de l’ion <b>${I}</b> (${iname}) ? e = 1,6 × 10⁻¹⁹ C.`, choices: [
      { t: qTxt(val), ok: true },
      { t: qTxt(-val), msg: 'C’est un ion négatif (anion) : sa charge est négative.', code: 'signeIon' },
      ...(n > 1 ? [{ t: qTxt(-E6), msg: `Il y a ${n} charges en excès : multiplie e par ${n}.`, code: 'chargeC' }] : [{ t: qTxt(-2 * E6), msg: 'Une seule charge en excès : q = −e.', code: 'chargeC' }]),
      { t: `${q < 0 ? '−' : ''}${n} C`, msg: 'Il faut multiplier par la charge élémentaire e = 1,6 × 10⁻¹⁹ C.', code: 'chargeC' }],
      why: `q = −${n > 1 ? n + ' × ' : ''}e = ${qTxt(val)}.` });
  }
  if (r < 0.5) {
    const cand = IONS.filter(([, qq]) => qq > 0), [X, qq, nm] = pick(cand), v = qq * E6;
    return num({ skill: 'K14', level, q: `Un ion ${dn(nm.replace('ion ', ''))} porte la charge <b>${sciTxt(v, 1)} C</b>. Combien d’électrons l’atome a-t-il perdus ? e = 1,6 × 10⁻¹⁹ C.`, unit: 'électron(s)', ans: qq,
      errs: [{ v: atomOf(X)[2] - qq, code: 'question', msg: 'Ça, ce sont les électrons qui restent. On demande ceux qui sont partis.' }],
      hints: ['n = q ÷ e.', `${sciTxt(v, 1)} ÷ 1,6 × 10⁻¹⁹`],
      sol: [ST.formule('n = q ÷ e'), ST.calc(`n = ${sciTxt(v, 1)} ÷ (1,6 × 10⁻¹⁹) = ${qq}`), ST.phrase(`L’atome a perdu ${qq} électron${pl4(qq)} : l’ion s’écrit ${ionTxt(X, qq)}.`)] });
  }
  const [X, qq, nm] = pick(IONS), [, aname, Z] = atomOf(X), e = Z - qq, v = qq * E6;
  return qcmFrom('K14', { level, q: `Un ion possède <b>${Z} protons</b> (${aname}) et <b>${e} électrons</b>. Quelle est sa charge électrique ? e = 1,6 × 10⁻¹⁹ C.`, choices: [
    { t: qTxt(v), ok: true },
    { t: qTxt(-v), msg: qq > 0 ? 'Plus de protons que d’électrons : la charge est positive.' : 'Plus d’électrons que de protons : la charge est négative.', code: 'signeIon' },
    { t: qTxt((Z + e) * E6 * Math.sign(qq)), msg: 'Les + et les − se compensent : seules les charges en excès comptent.', code: 'chargeIon' },
    { t: '0 C', msg: 'Le nombre de protons et d’électrons n’est pas le même : l’ion est chargé.', code: 'chargeIon' }],
    why: `+${Z} − ${e} = ${qq > 0 ? '+' : '−'}${Math.abs(qq)} : q = ${qTxt(v)}. C’est l’ion ${ionTxt(X, qq)}.` });
}

/* ---------- K15 : solutions ioniques ---------- */
const K15_BANK = [
  { level: 1, q: 'Une solution ionique est électriquement neutre. Cela veut dire :', choices: [
    { t: 'Il y a autant de charges positives que de charges négatives', ok: true },
    { t: 'Il n’y a pas d’ions dedans', msg: 'Elle contient des ions, mais leurs charges se compensent.', code: 'notion' },
    { t: 'Il y a autant d’anions que de cations', msg: 'Pas forcément : dans (Al³⁺ + 3Cl⁻), il y a 3 anions pour 1 cation. Ce sont les CHARGES qui sont égales.', code: 'equilib' }],
    why: 'Les charges + portées par les cations compensent les charges − portées par les anions.' },
  { level: 1, q: 'Dans Na⁺(aq), que veut dire (aq) ?', choices: [
    { t: 'L’ion est dissous dans l’eau', ok: true },
    { t: 'L’ion est un acide', msg: '(aq) vient d’« aqueux » : dans l’eau.', code: 'notion' },
    { t: 'L’ion est solide', msg: 'Solide se note (s).', code: 'notion' }],
    why: '(aq) = aqueux : dissous dans l’eau. (s) solide, (l) liquide, (g) gaz.' },
  { level: 1, q: 'Dans le NOM « chlorure de sodium », on cite en premier :', choices: [
    { t: 'L’anion (l’ion négatif)', ok: true },
    { t: 'Le cation (l’ion positif)', msg: 'Chlorure, c’est Cl⁻ : un anion. Dans le nom, l’anion vient d’abord.', code: 'ordreIons' }],
    why: 'Nom : anion d’abord (chlorure de sodium). Formule : cation d’abord (Na⁺ + Cl⁻).' },
  { level: 1, q: 'Dans la FORMULE d’une solution ionique, on écrit en premier :', choices: [
    { t: 'Le cation (l’ion positif)', ok: true },
    { t: 'L’anion (l’ion négatif)', msg: 'C’est l’inverse du nom : dans la formule, le cation vient d’abord.', code: 'ordreIons' }],
    why: 'Chlorure de sodium s’écrit (Na⁺ + Cl⁻) : Na⁺ d’abord.' },
  { level: 1, q: 'Que veut dire (g) après une formule ?', choices: [{ t: 'Gaz', ok: true }, { t: 'Gramme', msg: 'Ici, la lettre entre parenthèses donne l’état : (g) = gaz.', code: 'notion' }, { t: 'Grand', msg: '(g) = gaz.', code: 'notion' }],
    why: '(s) solide, (l) liquide, (g) gaz, (aq) dissous dans l’eau.' },
  { level: 2, q: 'Pourquoi écrit-on (Al³⁺ + 3Cl⁻) et pas (Al³⁺ + Cl⁻) ?', choices: [
    { t: 'Pour avoir 3 charges + et 3 charges − : la solution est neutre', ok: true },
    { t: 'Parce que le chlore a 3 électrons', msg: 'Le 3 est un coefficient : il faut 3 ions Cl⁻ pour compenser les 3 charges + de Al³⁺.', code: 'equilib' },
    { t: 'Les deux écritures sont justes', msg: '(Al³⁺ + Cl⁻) a 3 charges + pour 1 charge − : elle n’est pas équilibrée.', code: 'equilib' }],
    why: 'Al³⁺ apporte 3 charges + ; chaque Cl⁻ une charge −. Il en faut 3.' },
  { level: 2, q: 'SO₄²⁻ est un ion :', choices: [{ t: 'Polyatomique (groupe d’atomes)', ok: true }, { t: 'Monoatomique', msg: 'S et O : plusieurs atomes.', code: 'notion' }],
    why: 'Un soufre et quatre oxygènes : un groupe d’atomes qui a gagné 2 électrons.' },
  { level: 2, q: 'Quelle écriture est juste pour la solution de sulfate de cuivre II ?', choices: [
    { t: 'Cu²⁺(aq) + SO₄²⁻(aq)', ok: true },
    { t: 'SO₄²⁻(aq) + Cu²⁺(aq)', msg: 'Dans la formule, le cation (Cu²⁺) vient d’abord.', code: 'ordreIons' },
    { t: 'Cu²⁺(aq) + 2SO₄²⁻(aq)', msg: 'Deux charges + et deux charges − : déjà équilibré, pas de coefficient.', code: 'equilib' }],
    why: 'Cu²⁺ (2 charges +) et SO₄²⁻ (2 charges −) se compensent.' },
  { level: 3, q: 'Dans (2Al³⁺ + 3SO₄²⁻), combien de charges positives en tout ?', choices: [{ t: '6', ok: true }, { t: '3', msg: 'Il y a 2 ions Al³⁺ : 2 × 3 = 6.', code: 'equilib' }, { t: '5', msg: 'On multiplie : 2 ions × 3 charges = 6.', code: 'equilib' }],
    why: '2 × 3 = 6 charges +, et 3 × 2 = 6 charges − : c’est équilibré.' },
];
function genK15(level) {
  const r = Math.random(), bank = (lv) => qcmFrom('K15', pickFresh(K15_BANK.filter((b) => b.level === lv)));
  if (level === 1) {
    if (r < 0.45) return bank(1);
    const s = solPick6();
    if (r < 0.75) return qcmFrom('K15', { level, q: `Quels ions contient la solution de <b>${s.name}</b> ?`, choices: [
      { t: `${s.cf} et ${s.af}`, ok: true },
      { t: `${s.cf.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻]$/, '')}${s.cq > 1 ? '' : '²'}⁺ et ${s.af}`, msg: `Revois la charge de l’ion ${s.cn} : ${s.cf}.`, code: 'formIon' },
      { t: `${s.cf} et ${s.a === 'SO4' ? 'S²⁻' : s.a === 'Cl' ? 'Cl⁺' : s.a === 'NO3' ? 'N³⁻' : 'H⁺'}`, msg: `L’ion ${s.an} s’écrit ${s.af}.`, code: 'formIon' }],
      why: `« ${s.an} » → ${s.af} (l’anion) ; « ${s.cn} » → ${s.cf} (le cation).` });
    return qcmFrom('K15', { level, q: `La formule (${s.cf} + ${s.af}) est-elle équilibrée ?`, choices: [
      { t: s.balanced ? 'Oui : autant de charges + que de charges −' : 'Non : les charges + et − ne sont pas en même nombre', ok: true },
      { t: s.balanced ? 'Non : il faut des coefficients' : 'Oui : il y a un cation et un anion', msg: s.balanced ? `${s.cf} et ${s.af} portent le même nombre de charges.` : `${s.cf} : ${s.cq} charge${pl4(s.cq)} + ; ${s.af} : ${-s.aq} charge${pl4(-s.aq)} −. Ce ne sont pas les mêmes.`, code: 'equilib' }],
      why: s.balanced ? `${s.cq} charge${pl4(s.cq)} de chaque signe : c’est équilibré.` : `Il faut écrire ${s.par}.` });
  }
  if (level === 2) {
    if (r < 0.2) return bank(2);
    if (r < 0.6) { const s = solPick6(); return qcmFrom('K15', { level, q: `Quelle est la formule de la solution de <b>${s.name}</b> ?`, choices: solChoices6(s),
      why: `${s.cf} (${s.cq} charge${pl4(s.cq)} +) et ${s.af} (${-s.aq} charge${pl4(-s.aq)} −) : ${s.balanced ? 'déjà équilibré' : `il faut ${s.nc > 1 ? s.nc + ' ' + s.cf + ' et ' : ''}${s.na} ${s.af}`} → ${s.par}.` }); }
    if (r < 0.8) {
      const s = solPick6((x) => !x.balanced && x.nc === 1);
      return num({ skill: 'K15', level, q: `Solution de <b>${s.name}</b> : ions ${s.cf} et ${s.af}. Combien d’ions ${s.af} faut-il pour un ion ${s.cf} ?`, unit: 'ions', ans: s.na,
        errs: [{ v: 1, code: 'equilib', msg: `Un seul ${s.af} n’apporte qu’une charge − : ${s.cf} en a ${s.cq} +.` }],
        hints: ['Il faut autant de charges − que de charges +.', `${s.cf} : ${s.cq} charges +`],
        sol: [ST.formule('charges + = charges −'), ST.calc(`${s.cf} apporte ${s.cq} charges + ; chaque ${s.af} apporte 1 charge − : il en faut ${s.na}`), ST.phrase(`La formule est ${s.par}.`)] });
    }
    const s = solPick6();
    return qcmFrom('K15', { level, q: `Comment s’appelle la solution <b>${s.aqf}</b> ?`, choices: [
      { t: `Solution de ${s.name}`, ok: true },
      { t: `Solution de ${s.cn} ${dn(s.an)}`, msg: 'Dans le nom, on cite l’anion en premier.', code: 'ordreIons' },
      ...(s.c === 'Fe2' || s.c === 'Fe3' ? [{ t: `Solution de ${s.an} de fer ${s.c === 'Fe2' ? 'III' : 'II'}`, msg: `Le chiffre romain donne la charge : ${s.cf} → fer ${s.c === 'Fe2' ? 'II' : 'III'}.`, code: 'formIon' }] : [])],
      why: `${s.af} = ion ${s.an}, ${s.cf} = ion ${s.cn} : solution de ${s.name}.` });
  }
  if (r < 0.15) return bank(3);
  if (r < 0.55) { const s = solPick6((x) => !x.balanced); return qcmFrom('K15', { level, q: `Écris la formule équilibrée de la solution de <b>${s.name}</b>.`, choices: solChoices6(s).map((c) => Object.assign({}, c, { t: c.t.replace(/^\((.*)\)$/, '$1').replace(/([⁺⁻])( \+|$)/g, `$1${AQ}$2`) })),
    why: `${s.nc} × ${s.cq} = ${s.nc * s.cq} charges + et ${s.na} × ${-s.aq} = ${s.nc * s.cq} charges − : ${s.aqf}.` }); }
  if (r < 0.8) {
    const s = solPick6((x) => x.nc > 1 || x.na > 1), which = Math.random() < 0.5 ? 'plus' : 'moins', tot = s.nc * s.cq;
    return num({ skill: 'K15', level, q: `Dans la formule ${s.par}, combien de charges <b>${which === 'plus' ? 'positives' : 'négatives'}</b> y a-t-il en tout ?`, unit: 'charges', ans: tot,
      errs: [{ v: which === 'plus' ? s.cq : -s.aq, code: 'equilib', msg: `N’oublie pas le coefficient : il y a ${which === 'plus' ? s.nc : s.na} ions.` }, { v: which === 'plus' ? s.nc : s.na, code: 'equilib', msg: 'Ça, c’est le nombre d’ions : multiplie par la charge de chacun.' }].filter((e) => e.v !== tot),
      hints: ['Nombre d’ions × charges de chaque ion.', which === 'plus' ? `${s.nc} × ${s.cq}` : `${s.na} × ${-s.aq}`],
      sol: [ST.calc(`charges + : ${s.nc} × ${s.cq} = ${tot} ; charges − : ${s.na} × ${-s.aq} = ${tot}`), ST.phrase(`Il y a ${tot} charges ${which === 'plus' ? 'positives' : 'négatives'} : autant que de l’autre signe, la solution est neutre.`)] });
  }
  const s = solPick6((x) => !x.balanced);
  return qcmFrom('K15', { level, q: `🕵️ Un élève écrit pour la solution de ${s.name} : <b>(${s.cf} + ${s.af})</b>. Qu’en penses-tu ?`, choices: [
    { t: `C’est faux : il faut ${s.par}`, ok: true },
    { t: 'C’est juste', msg: `${s.cq} charge${pl4(s.cq)} + pour ${-s.aq} charge${pl4(-s.aq)} − : pas équilibré.`, code: 'equilib' },
    { t: `C’est faux : il faut (${s.af} + ${s.cf})`, msg: 'L’ordre était bon (cation d’abord). Le problème, ce sont les charges.', code: 'ordreIons' }],
    why: `Il faut autant de charges + que de charges − : ${s.par}.` });
}

/* ---------- K16 : l'histoire de l'Univers ---------- */
const EVT6 = [['le Big Bang', 0], ['l’apparition des premières particules (protons, neutrons, électrons)', 1], ['la formation des premiers noyaux (hydrogène, hélium)', 2],
  ['l’apparition des premiers atomes', 3], ['la naissance des premières étoiles', 4], ['la formation du système solaire', 5], ['l’apparition de l’être humain', 6]];
const K16_BANK = [
  { level: 1, q: 'Le Big Bang a eu lieu il y a environ :', choices: [{ t: '13,7 milliards d’années', ok: true }, { t: '4,6 milliards d’années', msg: '4,6 milliards d’années, c’est l’âge du système solaire.', code: 'notion' }, { t: '20 milliards d’années', msg: 'L’Univers a environ 13,7 milliards d’années.', code: 'notion' }],
    why: 'Âge de l’Univers : environ 13,7 milliards d’années.' },
  { level: 1, q: 'Depuis le Big Bang, l’Univers :', choices: [{ t: 'S’étend (il est en expansion)', ok: true }, { t: 'Rétrécit', msg: 'Il grandit sans cesse : il est en expansion.', code: 'notion' }, { t: 'Ne change pas', msg: 'Sa taille et sa composition changent depuis le Big Bang.', code: 'notion' }],
    why: 'L’Univers n’a cessé de s’étendre et de voir sa composition changer.' },
  { level: 1, q: 'Les premiers noyaux formés après le Big Bang sont ceux :', choices: [{ t: 'Des atomes les plus légers (hydrogène, hélium)', ok: true }, { t: 'Du fer et de l’or', msg: 'Les éléments lourds se forment bien plus tard, dans les étoiles.', code: 'notion' }, { t: 'Du carbone et de l’oxygène', msg: 'Ils sont fabriqués au cœur des étoiles.', code: 'notion' }],
    why: 'Au bout de 3 minutes environ : les noyaux légers, hydrogène et hélium surtout.' },
  { level: 1, q: 'Où se forment les éléments plus lourds, jusqu’au fer ?', choices: [{ t: 'Au cœur des étoiles', ok: true }, { t: 'Juste après le Big Bang', msg: 'Juste après, seuls les noyaux légers se forment.', code: 'notion' }, { t: 'Sur la Terre', msg: 'Ils ont été fabriqués dans des étoiles, bien avant la Terre.', code: 'notion' }],
    why: 'Au cœur des étoiles, la température est énorme : les noyaux fusionnent jusqu’au fer.' },
  { level: 1, q: 'Notre galaxie s’appelle :', choices: [{ t: 'La Voie lactée', ok: true }, { t: 'Andromède', msg: 'Andromède est une galaxie voisine, vers laquelle la nôtre se déplace.', code: 'notion' }, { t: 'Le système solaire', msg: 'Le système solaire est une toute petite partie de la Voie lactée.', code: 'notion' }],
    why: 'La Voie lactée, une galaxie spirale d’environ 200 milliards d’étoiles.' },
  { level: 2, q: 'Pourquoi a-t-il fallu environ 300 000 ans pour que les premiers atomes apparaissent ?', choices: [
    { t: 'La température devait baisser pour que les noyaux capturent des électrons', ok: true },
    { t: 'Les électrons n’existaient pas encore', msg: 'Ils existaient dès la première seconde, mais l’agitation était trop forte.', code: 'notion' },
    { t: 'Les étoiles devaient d’abord se former', msg: 'Les étoiles sont arrivées après les premiers atomes.', code: 'notion' }],
    why: 'Il fallait que l’Univers refroidisse et que l’agitation diminue.' },
  { level: 2, q: 'Où se forment les éléments les plus lourds (plus lourds que le fer) ?', choices: [{ t: 'Lors de l’explosion d’étoiles en fin de vie (supernovas)', ok: true }, { t: 'Au centre de la Terre', msg: 'Ils viennent de l’explosion d’étoiles : les supernovas.', code: 'notion' }, { t: 'Juste après le Big Bang', msg: 'Juste après le Big Bang, seuls les noyaux légers apparaissent.', code: 'notion' }],
    why: 'En fin de vie, certaines étoiles explosent en supernova et fabriquent les éléments les plus lourds.' },
  { level: 2, q: 'La Voie lactée mesure environ :', choices: [{ t: '100 000 années-lumière', ok: true }, { t: '100 000 km', msg: 'Bien plus : la lumière met 100 000 ans à la traverser.', code: 'unite' }, { t: '1 année-lumière', msg: 'Bien plus : environ 100 000 années-lumière.', code: 'notion' }],
    why: 'Environ 100 000 al : la lumière met 100 000 ans pour la traverser.' },
  { level: 2, q: 'Dans quel bras de la Voie lactée se trouve le système solaire ?', choices: [{ t: 'Le bras d’Orion', ok: true }, { t: 'Au centre de la galaxie', msg: 'Il est sur un bras, loin du centre : le bras d’Orion.', code: 'notion' }, { t: 'Le bras d’Andromède', msg: 'Andromède est une autre galaxie.', code: 'notion' }],
    why: 'Le système solaire est dans le bras d’Orion de notre galaxie spirale.' },
  { level: 2, q: 'Des galaxies regroupées forment :', choices: [{ t: 'Un amas de galaxies', ok: true }, { t: 'Un système solaire', msg: 'Un système solaire, c’est une étoile et ses planètes.', code: 'notion' }, { t: 'Une nébuleuse', msg: 'On parle d’amas de galaxies.', code: 'notion' }],
    why: 'Étoiles → galaxies → amas de galaxies.' },
  { level: 3, q: 'Les atomes d’oxygène de ton corps ont été fabriqués :', choices: [{ t: 'Au cœur d’étoiles, il y a des milliards d’années', ok: true }, { t: 'Au moment du Big Bang', msg: 'Le Big Bang ne donne que les noyaux légers (hydrogène, hélium).', code: 'notion' }, { t: 'Par ton corps', msg: 'Le corps ne fabrique pas d’atomes : il les assemble en molécules.', code: 'notion' }],
    why: 'On dit que nous sommes faits de « poussières d’étoiles ».' },
  { level: 3, q: 'Les astronomes trouvent les mêmes éléments, dans les mêmes proportions, partout dans l’Univers. On en conclut que :', choices: [
    { t: 'La matière est partout de même nature et obéit aux mêmes lois', ok: true }, { t: 'Chaque galaxie a sa propre chimie', msg: 'C’est l’inverse : la composition est universelle.', code: 'notion' }, { t: 'La Terre est le centre de l’Univers', msg: 'Rien à voir : la matière est la même partout.', code: 'notion' }],
    why: 'C’est un attendu du programme : la matière est la même partout.' },
  { level: 3, q: 'On dit souvent que le Big Bang est une « grosse explosion ». Les scientifiques préfèrent dire :', choices: [
    { t: 'Une expansion extrêmement rapide d’un Univers très petit et très dense', ok: true }, { t: 'L’explosion d’une étoile', msg: 'Ça, c’est une supernova.', code: 'notion' }, { t: 'La naissance de la Terre', msg: 'La Terre est apparue 9 milliards d’années plus tard.', code: 'notion' }],
    why: 'Le Big Bang n’est pas une explosion dans l’espace : c’est l’espace lui-même qui se met à grandir très vite.' },
];
function genK16(level) {
  const r = Math.random();
  if (r < (level === 1 ? 0.75 : 0.55)) return qcmFrom('K16', pickFresh(K16_BANK.filter((b) => b.level === level || (level === 3 && b.level === 2 && Math.random() < 0.3))));
  const [a, b] = shuffle(EVT6.slice(0, level === 1 ? 5 : 7)).slice(0, 2);
  const first = a[1] < b[1] ? a : b, second = first === a ? b : a;
  return qcmFrom('K16', { level, q: 'Qu’est-ce qui est arrivé <b>en premier</b> ?', choices: [
    { t: cap6(first[0]), ok: true }, { t: cap6(second[0]), msg: `Non : ${first[0]} vient avant ${second[0]}.`, code: 'notion' }],
    why: 'Big Bang → particules → noyaux légers (3 min) → atomes (300 000 ans) → étoiles et galaxies → système solaire (il y a 4,6 milliards d’années) → êtres humains (il y a environ 2,5 millions d’années pour le genre humain).' });
}

/* ---------- K17 : le système solaire ---------- */
/* nom, type, distance au Soleil (millions de km), UA, période (jours), diamètre (km) — tableau du polycopié */
const PLAN6 = [['Mercure', 't', 58, 0.38, 88, 4800], ['Vénus', 't', 110, 0.72, 225, 12200], ['la Terre', 't', 150, 1, 365, 12750], ['Mars', 't', 230, 1.52, 687, 6700],
  ['Jupiter', 'g', 780, 5.21, 4333, 143000], ['Saturne', 'g', 1400, 9.54, 10760, 122000], ['Uranus', 'g', 2900, 19.18, 30600, 52000], ['Neptune', 'g', 4500, 30.11, 60190, 48000]];
const pn6 = (p) => p[0].replace('la ', '');
const ORD6 = ['première', 'deuxième', 'troisième', 'quatrième', 'cinquième', 'sixième', 'septième', 'huitième'];
const K17_BANK = [
  { level: 1, q: 'Combien de planètes compte le système solaire ?', choices: [{ t: '8', ok: true }, { t: '9', msg: 'Pluton n’est plus une planète : c’est une planète naine.', code: 'ordrePlan' }, { t: '7', msg: 'Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune : 8.', code: 'ordrePlan' }],
    why: '8 planètes. Pluton a été déclassée en planète naine.' },
  { level: 1, q: 'La Lune est :', choices: [{ t: 'Le satellite naturel de la Terre', ok: true }, { t: 'Une planète', msg: 'Elle tourne autour de la Terre, pas du Soleil : c’est un satellite.', code: 'notion' }, { t: 'Une étoile', msg: 'Elle ne produit pas de lumière : elle renvoie celle du Soleil.', code: 'notion' }],
    why: 'Un satellite naturel tourne autour d’une planète.' },
  { level: 1, q: 'Le Soleil est :', choices: [{ t: 'Une étoile de taille moyenne', ok: true }, { t: 'Une planète', msg: 'Le Soleil produit sa propre lumière : c’est une étoile.', code: 'notion' }, { t: 'La plus grosse étoile de l’Univers', msg: 'C’est une étoile parmi 200 milliards dans notre galaxie, de taille moyenne.', code: 'notion' }],
    why: 'Une étoile moyenne, au centre du système solaire, avec plus de 99 % de sa masse.' },
  { level: 1, q: 'Où se trouve la ceinture d’astéroïdes ?', choices: [{ t: 'Entre Mars et Jupiter', ok: true }, { t: 'Entre la Terre et Mars', msg: 'Elle sépare les planètes telluriques des géantes : entre Mars et Jupiter.', code: 'ordrePlan' }, { t: 'Au-delà de Neptune', msg: 'Au-delà de Neptune, c’est la ceinture de Kuiper.', code: 'ordrePlan' }],
    why: 'Ceinture d’astéroïdes : entre Mars et Jupiter. Ceinture de Kuiper : au-delà de Neptune.' },
  { level: 2, q: 'Pourquoi voit-on parfois une comète depuis la Terre ?', choices: [{ t: 'Sa trajectoire aplatie la rapproche du Soleil, elle forme alors une queue', ok: true }, { t: 'Elle produit sa propre lumière comme une étoile', msg: 'Elle est éclairée par le Soleil ; sa queue de poussière et de vapeur la rend visible.', code: 'notion' }],
    why: 'Une comète a une orbite très allongée ; près du Soleil, elle s’entoure d’une longue traînée.' },
  { level: 2, q: 'D’où viennent les comètes ?', choices: [{ t: 'Du nuage d’Oort (et de la ceinture de Kuiper), aux confins du système solaire', ok: true }, { t: 'Du Soleil', msg: 'Elles viennent des régions glacées les plus lointaines.', code: 'notion' }, { t: 'De la ceinture d’astéroïdes', msg: 'Les comètes viennent de beaucoup plus loin.', code: 'notion' }],
    why: 'Le nuage d’Oort, fait de roches et de gaz glacés, englobe tout le système solaire.' },
  { level: 2, q: 'Quelle phrase retient l’ordre des planètes ?', choices: [{ t: '« Mes vieilles tortues marchent justement sur un ninja »', ok: true }, { t: '« Mes tortues vieilles marchent sur un joli ninja »', msg: 'Il faut Me-Vé-Te-Ma-Ju-Sa-Ur-Ne : Vénus avant la Terre, Saturne avant Uranus.', code: 'ordrePlan' }],
    why: 'Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune.' },
  { level: 3, q: 'Plus une planète est loin du Soleil, plus sa période de révolution est :', choices: [{ t: 'Longue', ok: true }, { t: 'Courte', msg: 'Regarde le tableau : 88 jours pour Mercure, 60 190 jours pour Neptune.', code: 'notion' }],
    why: 'Elle a un plus grand tour à faire, et elle avance plus lentement.' },
];
function genK17(level) {
  const r = Math.random(), i = Math.floor(Math.random() * 8), P = PLAN6[i];
  if (level === 1) {
    if (r < 0.35) return qcmFrom('K17', pickFresh(K17_BANK.filter((b) => b.level === 1)));
    if (r < 0.7) return qcmFrom('K17', { level, q: `Quelle est la <b>${ORD6[i]}</b> planète en partant du Soleil ?`, choices: [
      { t: cap6(pn6(P)), ok: true }, ...shuffle([i - 1, i + 1, (i + 4) % 8].filter((j) => j >= 0 && j < 8 && j !== i)).slice(0, 2).map((j) => ({ t: cap6(pn6(PLAN6[j])), msg: `${cap6(pn6(PLAN6[j]))} est la ${ORD6[j]}.`, code: 'ordrePlan' }))],
      why: 'Mes Vieilles Tortues Marchent Justement Sur Un Ninja : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune.' });
    return qcmFrom('K17', { level, q: `${cap6(pn6(P))} est une planète :`, choices: [
      { t: P[1] === 't' ? 'Tellurique (rocheuse)' : 'Géante (gazeuse)', ok: true },
      { t: P[1] === 't' ? 'Géante (gazeuse)' : 'Tellurique (rocheuse)', msg: P[1] === 't' ? 'Les 4 premières (Mercure à Mars) sont telluriques.' : 'Les 4 dernières (Jupiter à Neptune) sont géantes.', code: 'ordrePlan' }],
      why: 'Telluriques : Mercure, Vénus, Terre, Mars. Géantes : Jupiter, Saturne, Uranus, Neptune.' });
  }
  if (level === 2) {
    if (r < 0.25) return qcmFrom('K17', pickFresh(K17_BANK.filter((b) => b.level === 2)));
    const Q = i === 2 ? PLAN6[3] : P;
    if (r < 0.6) { const P = Q, ans = P[2] / 150;
      return num({ skill: 'K17', level, tol: Math.max(ans * 0.02, 0.01), q: `${cap6(pn6(P))} est à <b>${fr(P[2], 0)} millions de km</b> du Soleil. Convertis cette distance en unités astronomiques (1 UA = 150 millions de km). Arrondis au centième.`, unit: 'UA', ans,
        errs: [{ v: P[2] * 150, code: 'inverse', msg: 'Une UA est plus grande qu’un million de km : en UA, le nombre devient plus petit. On divise.' }, { v: 150 / P[2], code: 'inverse', msg: 'Division à l’envers : distance ÷ 150.' }],
        hints: ['d (UA) = d (millions de km) ÷ 150.', `${fr(P[2], 0)} ÷ 150`],
        sol: [ST.formule('d (UA) = d (millions de km) ÷ 150'), ST.calc(`${fr(P[2], 0)} ÷ 150 ≈ ${fr(ans, 2)} UA`), ST.phrase(`${cap6(pn6(P))} est à environ ${fr(ans, 2)} UA du Soleil.`)] }); }
    if (r < 0.8) { const P = Q, ans = P[4] / 365;
      return num({ skill: 'K17', level, tol: Math.max(ans * 0.02, 0.02), q: `${cap6(pn6(P))} fait le tour du Soleil en <b>${fr(P[4], 0)} jours</b>. Combien d’années terrestres cela fait-il ? Arrondis au dixième.`, unit: 'ans', ans,
        errs: [{ v: P[4] * 365, code: 'inverse', msg: 'Une année est plus longue qu’un jour : on divise par 365.' }, { v: P[4] / 12, code: 'unite', msg: 'Une année compte 365 jours, pas 12.' }].filter((e) => Math.abs(e.v - ans) > 0.05),
        hints: ['1 an = 365 jours.', `${fr(P[4], 0)} ÷ 365`],
        sol: [ST.conv(`${fr(P[4], 0)} jours ÷ 365 ≈ ${fr(ans, 1)} ans`), ST.phrase(`Une année sur ${pn6(P)} dure environ ${fr(ans, 1)} années terrestres.`)] }); }
    const [a, b] = shuffle(PLAN6).slice(0, 2), what = pick(['loin', 'grosse']), k = what === 'loin' ? 2 : 5, best = a[k] > b[k] ? a : b, other = best === a ? b : a;
    return qcmFrom('K17', { level, q: `D’après le tableau, quelle planète est la plus ${what === 'loin' ? 'éloignée du Soleil' : 'grosse (diamètre)'} : ${pn6(a)} ou ${pn6(b)} ?`, choices: [
      { t: cap6(pn6(best)), ok: true }, { t: cap6(pn6(other)), msg: `${cap6(pn6(best))} : ${fr(best[k], 0)} ${k === 2 ? 'millions de km' : 'km'} contre ${fr(other[k], 0)}.`, code: 'ordrePlan' }],
      why: `${cap6(pn6(a))} : ${fr(a[k], 0)} ; ${pn6(b)} : ${fr(b[k], 0)} ${k === 2 ? 'millions de km' : 'km de diamètre'}.` });
  }
  if (r < 0.15) return qcmFrom('K17', pickFresh(K17_BANK.filter((b) => b.level >= 2)));
  if (r < 0.55) {
    const d = P[2] * 1e6, s = d / 300000, ans = s / 60;
    return num({ skill: 'K17', level, tol: ans * 0.02, q: `${cap6(pn6(P))} est à <b>${fr(P[2], 0)} millions de km</b> du Soleil. Combien de <b>minutes</b> met la lumière du Soleil pour l’atteindre ? (c = 300 000 km/s). Arrondis au dixième.`, unit: 'min', ans,
      errs: [{ v: s, code: 'conv60', msg: 'Ce résultat est en secondes : divise par 60 pour avoir des minutes.' }, { v: P[2] / 300000, code: 'p10', msg: `${fr(P[2], 0)} millions de km = ${fr(P[2], 0)} × 10⁶ km : n’oublie pas les millions.` }, { v: s * 60, code: 'conv60', msg: 'Pour passer des secondes aux minutes, on divise par 60.' }],
      hints: ['t = d ÷ v, puis ÷ 60 pour des minutes.', `${fr(P[2], 0)} × 10⁶ ÷ 300 000 = ${fr(s, 0)} s`],
      sol: [ST.formule('t = d ÷ v'), ST.conv(`d = ${fr(P[2], 0)} × 10⁶ km`), ST.calc(`t = ${fr(P[2], 0)} × 10⁶ ÷ 300 000 = ${fr(s, 0)} s = ${fr(s, 0)} ÷ 60 ≈ ${fr(ans, 1)} min`), ST.phrase(`La lumière met environ ${fr(ans, 1)} minutes pour aller du Soleil à ${pn6(P)}.`)] });
  }
  const [obj, al] = pick([['la Voie lactée (diamètre)', 100000], ['l’étoile Proxima du Centaure', 4.2], ['l’étoile Sirius', 8.6], ['la galaxie d’Andromède', 2500000], ['l’étoile Véga', 25]]), ans = al * 9.46e12;
  return num({ skill: 'K17', level, sci: true, q: `La distance de ${obj} est d’environ <b>${fr(al, 1)} années-lumière</b>. Convertis-la en km. 1 al = 9,46 × 10¹² km.`, unit: 'km', ans,
    errs: [{ v: al / 9.46e12, code: 'inverse', msg: 'Une année-lumière fait des milliers de milliards de km : on multiplie.' }, { v: al * 300000, code: 'notion', msg: '300 000 km, c’est ce que la lumière parcourt en 1 seconde, pas en un an.' }],
    hints: ['d (km) = nombre d’années-lumière × 9,46 × 10¹².', `${fr(al, 1)} × 9,46 × 10¹²`],
    sol: [ST.formule('d (km) = d (al) × 9,46 × 10¹²'), ST.calc(`${fr(al, 1)} × 9,46 × 10¹² ≈ ${sciTxt(ans)} km`), ST.phrase(`Cela fait environ ${sciTxt(ans)} km.`), ST.piege('l’année-lumière est une distance, pas une durée.')] });
}

/* ---------- K18 : symboles chimiques ---------- */
/* nom, symbole, % dans l'Univers (polycopié), faux symboles fréquents */
const EL6 = [['hydrogène', 'H', 73.9, ['Hy', 'h']], ['hélium', 'He', 24, ['H', 'HE']], ['oxygène', 'O', 1.1, ['Ox', 'o']], ['carbone', 'C', 0.46, ['Ca', 'Cb']],
  ['néon', 'Ne', 0.13, ['N', 'NE']], ['fer', 'Fe', 0.11, ['F', 'FE']], ['azote', 'N', 0.01, ['A', 'Az']], ['silicium', 'Si', 0.07, ['S', 'SI']],
  ['magnésium', 'Mg', 0.06, ['M', 'Ma']], ['soufre', 'S', 0.04, ['So', 'Si']]];
function genK18(level) {
  const r = Math.random(), E = pick(level === 1 ? EL6 : EL6.filter((x) => level === 3 || Math.random() < 0.7 || ['N', 'Mg', 'Si', 'S', 'Fe', 'Ne'].includes(x[1])));
  const [name, sym, , bad] = E;
  if (level === 1 && r < 0.6 || level === 2 && r < 0.45) {
    return qcmFrom('K18', { level, q: `Quel est le symbole chimique de l’élément <b>${name}</b> ?`, choices: [
      { t: sym, ok: true }, ...bad.map((b) => ({ t: b, msg: /[A-Z]{2}/.test(b) ? 'La deuxième lettre d’un symbole s’écrit en minuscule.' : name === 'azote' ? 'Piège : l’azote s’écrit N (de son nom latin, nitrogenium).' : name === 'magnésium' ? 'Le magnésium s’écrit Mg : M seul n’existe pas.' : `${b} n’est pas le symbole ${dn(name)} : c’est ${sym}.`, code: 'symbole' }))],
      why: `${cap6(name)} : ${sym}.` });
  }
  if (level <= 2) {
    const others = shuffle(EL6.filter((x) => x !== E)).slice(0, 2);
    return qcmFrom('K18', { level, q: `Quel élément a pour symbole <b>${sym}</b> ?`, choices: [{ t: cap6(name), ok: true }, ...others.map((o) => ({ t: cap6(o[0]), msg: `${cap6(o[0])}, c’est ${o[1]}.`, code: 'symbole' }))],
      why: `${sym} = ${name}.` });
  }
  if (r < 0.35) return qcmFrom('K18', { level, q: 'Quels sont les deux éléments les plus abondants de l’Univers ?', choices: [
    { t: 'L’hydrogène et l’hélium', ok: true }, { t: 'L’oxygène et le carbone', msg: 'Ils sont abondants sur Terre et dans notre corps, mais pas dans l’Univers : 1,1 % et 0,46 %.', code: 'notion' }, { t: 'Le fer et le silicium', msg: 'Ils sont rares dans l’Univers (0,11 % et 0,07 %).', code: 'notion' }],
    why: 'Hydrogène 73,9 % et hélium 24 % : presque 98 % de la matière de l’Univers.' });
  if (r < 0.7) return num({ skill: 'K18', level, q: 'D’après le tableau, hydrogène 73,9 % et hélium 24 %. Quel pourcentage reste-t-il pour <b>tous les autres éléments</b> ?', unit: '%', ans: 2.1,
    errs: [{ v: 97.9, code: 'question', msg: '97,9 %, c’est l’hydrogène et l’hélium ensemble. On demande ce qui reste.' }, { v: 26.1, code: 'notion', msg: 'On retire les deux pourcentages de 100 %.' }],
    hints: ['100 % − (hydrogène + hélium).', '100 − 97,9'],
    sol: [ST.calc('73,9 + 24 = 97,9 % ; 100 − 97,9 = 2,1 %'), ST.phrase('Tous les autres éléments réunis ne font qu’environ 2,1 % de l’Univers.')] });
  const ans = 73.9 / 24;
  return num({ skill: 'K18', level, tol: 0.05, q: 'Hydrogène : 73,9 % ; hélium : 24 %. Combien de fois plus d’hydrogène que d’hélium y a-t-il dans l’Univers ? Arrondis au dixième.', unit: 'fois', ans,
    errs: [{ v: 24 / 73.9, code: 'inverse', msg: 'Division à l’envers : grande valeur ÷ petite.' }, { v: 49.9, code: 'formule', msg: 'Une différence ne dit pas « combien de fois » : on divise.' }],
    hints: ['Combien de fois = grande valeur ÷ petite valeur.', '73,9 ÷ 24'],
    sol: [ST.formule('rapport = grande valeur ÷ petite'), ST.calc(`73,9 ÷ 24 ≈ ${fr(ans, 1)}`), ST.phrase(`Il y a environ ${fr(ans, 1)} fois plus d’hydrogène que d’hélium.`)] });
}

Object.assign(GENERATORS, { K14: genK14, K15: genK15, K16: genK16, K17: genK17, K18: genK18 });

/* ---------- K4 et K11 : exercices en plus ---------- */
const DONNEES6 = '<span class="small">Données : mₚ ≈ mₙ ≈ 1,67 × 10⁻²⁷ kg ; mₑ = 9,11 × 10⁻³¹ kg.</span>';
function genK4c(level) {
  if (level === 1) return qcmFrom('K4', pickFresh([
    { level, q: 'Le polycopié donne mₚ = 1,67262 × 10⁻²⁷ kg et mₙ = 1,67493 × 10⁻²⁷ kg. On en conclut :', choices: [{ t: 'mₙ ≈ mₚ : proton et neutron ont presque la même masse', ok: true }, { t: 'Le neutron est beaucoup plus lourd', msg: 'La différence est minuscule : 1,67262 contre 1,67493.', code: 'notion' }, { t: 'Le proton est plus lourd', msg: 'C’est le neutron qui est très légèrement plus lourd.', code: 'notion' }],
      why: 'On arrondit les deux à 1,67 × 10⁻²⁷ kg.' },
    { level, q: 'Pour calculer la masse de l’atome ¹⁶O (8 protons, 8 neutrons, 8 électrons), on écrit :', choices: [{ t: 'm = 8 mₚ + 8 mₙ + 8 mₑ', ok: true }, { t: 'm = 8 mₚ + 8 mₑ', msg: 'Il manque les 8 neutrons du noyau.', code: 'neutA' }, { t: 'm = 16 mₚ + 16 mₑ', msg: 'Il y a 16 nucléons mais seulement 8 électrons.', code: 'zA' }],
      why: 'On additionne la masse de toutes les particules.' },
    { level, q: 'La masse d’un électron (9,11 × 10⁻³¹ kg) comparée à celle d’un proton (1,67 × 10⁻²⁷ kg) est :', choices: [{ t: 'Environ 1 800 fois plus petite', ok: true }, { t: 'À peu près la même', msg: 'Regarde les exposants : 10⁻³¹ contre 10⁻²⁷.', code: 'notion' }, { t: 'Plus grande', msg: '10⁻³¹ est bien plus petit que 10⁻²⁷.', code: 'expSigne' }],
      why: '1,67 × 10⁻²⁷ ÷ 9,11 × 10⁻³¹ ≈ 1 833.' }]));
  const [X, name, Z, A] = pick(ATOMS.slice(1, 14)), N = A - Z, ans = Z * MP + N * MP + Z * ME;
  return num({ skill: 'K4', level, sci: true, q: `L’atome ${dn(name)} ${nuc(A, Z, X)} contient ${Z} protons, ${N} neutrons et ${Z} électrons. Calcule sa masse : m = ${Z} mₚ + ${N} mₙ + ${Z} mₑ.<br>${DONNEES6}`, unit: 'kg', ans,
    errs: [{ v: Z * MP + Z * ME, code: 'neutA', msg: 'Tu as oublié les neutrons.' }, { v: ans * 10, code: 'expSigne', msg: `Attention à l’exposant : ${A} × 1,67 = ${fr(A * 1.67, 2)}, donc ${fr(A * 1.67, 2)} × 10⁻²⁷ = ${sciTxt(A * MP)} kg.` }, { v: ans / 10, code: 'expSigne', msg: 'Vérifie l’exposant : quand le nombre devant devient plus petit, l’exposant monte.' }],
    hints: [`mₙ ≈ mₚ : ${Z} mₚ + ${N} mₙ = ${A} × 1,67 × 10⁻²⁷.`, `${A} × 1,67 × 10⁻²⁷ + ${Z} × 9,11 × 10⁻³¹`],
    sol: [ST.formule(`m = ${Z} mₚ + ${N} mₙ + ${Z} mₑ = ${A} × 1,67 × 10⁻²⁷ + ${Z} × 9,11 × 10⁻³¹`), ST.calc(`m = ${fr(A * 1.67, 2)} × 10⁻²⁷ + ${fr(Z * 9.11, 2)} × 10⁻³¹ ≈ ${sciTxt(ans)} kg`),
          ST.piege(`recopier l’exposant sans le changer : ${fr(A * 1.67, 2)} × 10⁻²⁷ s’écrit ${sciTxt(A * MP)}.`)] });
}
const K11_BANK6 = [
  { level: 1, q: 'Combien d’isotopes stables possède l’oxygène ?', choices: [{ t: '3', ok: true }, { t: '17', msg: '17, c’est le nombre d’isotopes connus. Seuls 3 sont stables.', code: 'isotope' }, { t: '1', msg: '¹⁶O, ¹⁷O et ¹⁸O sont stables.', code: 'isotope' }],
    why: '17 isotopes connus (de ¹²O à ²⁸O), dont 3 stables : 16, 17 et 18.' },
  { level: 1, q: 'On appelle « oxygène 17 » l’isotope qui a :', choices: [{ t: '17 nucléons', ok: true }, { t: '17 neutrons', msg: '17 = nombre de nucléons (A). Neutrons : 17 − 8 = 9.', code: 'neutA' }, { t: '17 protons', msg: 'Avec 17 protons, ce serait du chlore.', code: 'isotope' }],
    why: 'Le nombre du nom est A, le nombre de nucléons.' },
  { level: 2, q: 'Sur 100 000 atomes d’oxygène, environ combien sont des ¹⁶O (abondance 99,757 %) ?', choices: [{ t: '99 757', ok: true }, { t: '99', msg: '99,757 % de 100 000 = 99 757.', code: 'pct' }, { t: '16', msg: '16, c’est son nombre de nucléons.', code: 'notion' }],
    why: '100 000 × 99,757 ÷ 100 = 99 757.' },
  { level: 2, q: 'Certains isotopes de l’oxygène « vivent » quelques milliardièmes de seconde. Cela veut dire qu’ils sont :', choices: [{ t: 'Instables : ils se désintègrent très vite', ok: true }, { t: 'Stables', msg: 'Stable = qui ne se désintègre pas.', code: 'isotope' }],
    why: 'Isotope instable : il se transforme rapidement.' },
];
{
  const baseK4 = GENERATORS.K4, baseK11 = GENERATORS.K11;
  GENERATORS.K4 = (level) => (Math.random() < 0.3 ? genK4c(level) : baseK4(level));
  GENERATORS.K11 = (level) => (Math.random() < 0.25 ? qcmFrom('K11', pickFresh(K11_BANK6.filter((b) => b.level <= Math.min(level, 2)))) : baseK11(level));
}

/* ---------- Rédaction : écrire la formule d'une solution ionique ---------- */
function redacK15(lv) {
  const s = solPick6((x) => !x.balanced || Math.random() < 0.2);
  return stepsItem('K15', lv, `On dissout du <b>${s.name}</b> dans l’eau. Donne les ions présents, puis écris la formule de la solution, équilibrée.`, [
    { kind: 'qcm', label: 'Les ions', prompt: 'Quels ions contient la solution ?', choices: [{ t: `${s.cf} et ${s.af}`, ok: true }, { t: `${s.af} et ${s.cf.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]*([⁺⁻])$/, '$1')}`, msg: `Revois la charge de l’ion ${s.cn} : ${s.cf}.`, code: 'formIon' }, { t: `${s.cf} et ${s.af.replace('⁻', '⁺')}`, msg: `L’ion ${s.an} est négatif : ${s.af}.`, code: 'signeIon' }].filter((c, i, a) => a.findIndex((d) => d.t === c.t) === i),
      show: `🔎 ion ${s.cn} ${s.cf} (cation) et ion ${s.an} ${s.af} (anion)` },
    nStep('Coefficient du cation', `Combien d’ions ${s.cf} dans la formule équilibrée ?`, s.nc, '', null, [{ v: s.na, code: 'equilib', msg: 'Tu as inversé les coefficients.' }].filter((e) => e.v !== s.nc), `⚖️ ${s.nc} ${s.cf} → ${s.nc * s.cq} charges +`),
    nStep('Coefficient de l’anion', `Combien d’ions ${s.af} ?`, s.na, '', null, [{ v: s.nc, code: 'equilib', msg: 'Tu as inversé les coefficients.' }, { v: 1, code: 'equilib', msg: 'Compte les charges : il faut autant de − que de +.' }].filter((e) => e.v !== s.na), `⚖️ ${s.na} ${s.af} → ${s.na * -s.aq} charges −`),
    { kind: 'qcm', label: 'La formule', prompt: 'Quelle est la formule de la solution ?', choices: solChoices6(s), show: `💧 ${s.par} ou ${s.aqf}` },
    pStep(`La solution de ${s.name} s’écrit ${s.par} : autant de charges + que de charges −.`, [[`La solution de ${s.name} s’écrit (${s.cf} + ${s.af}).`, s.balanced ? 'C’est bien ça !' : 'Cette formule n’est pas équilibrée.'], [`La solution de ${s.name} contient ${s.cn} et ${s.an}.`, 'On demande la formule, pas seulement les noms.']].filter((b) => b[1] !== 'C’est bien ça !')),
  ]);
}
REDAC_SKILLS.push('K15');
(() => {
  const base = genRedac;
  genRedac = function (skill, level) {
    if (skill === 'K15') return redacK15(Math.max(1, Math.min(3, level || 1)));
    return base(skill, level);
  };
})();

/* ---------- « Bats ta note » ---------- */
if (typeof CHIM_BAT !== 'undefined') CHIM_BAT.push(
  { skill: 'K4', level: 2, q: '🕵️ Chasse à l’erreur : « m(O) = 16 × 1,67 × 10⁻²⁷ + 8 × 9,11 × 10⁻³¹ = 2,67 × 10⁻⁸ kg ». Où est l’erreur ?', choices: [
    { t: 'L’exposant : le résultat est 2,67 × 10⁻²⁶ kg', ok: true }, { t: 'Il fallait 8 × 1,67 × 10⁻²⁷', msg: 'Il y a 16 nucléons (8 protons et 8 neutrons) : 16 est juste.', code: 'neutA' }, { t: 'Il n’y a pas d’erreur', msg: '16 × 1,67 × 10⁻²⁷ = 26,72 × 10⁻²⁷ = 2,672 × 10⁻²⁶.', code: 'expSigne' }],
    why: '26,72 × 10⁻²⁷ = 2,672 × 10⁻²⁶ kg. L’exposant ne peut pas devenir −8.' },
  { skill: 'K15', level: 2, q: '🕵️ Chasse à l’erreur : « Solution de chlorure d’aluminium : (Cl⁻ + Al³⁺) ». Où sont les erreurs ?', choices: [
    { t: 'Le cation s’écrit d’abord, et il faut 3 Cl⁻ : (Al³⁺ + 3Cl⁻)', ok: true }, { t: 'Seulement l’ordre : (Al³⁺ + Cl⁻)', msg: 'Il reste un problème : 3 charges + pour 1 charge −.', code: 'equilib' }, { t: 'Il n’y a pas d’erreur', msg: 'Ordre et charges sont faux.', code: 'ordreIons' }],
    why: 'Cation d’abord, et autant de charges + que de charges −.' },
  { skill: 'K15', level: 3, q: '🕵️ Chasse à l’erreur : « Solution de sulfate d’aluminium : (Al₂³⁺ + (SO₄)₃²⁻) ». Où est l’erreur ?', choices: [
    { t: 'Les nombres d’ions se mettent devant : (2Al³⁺ + 3SO₄²⁻)', ok: true }, { t: 'Il faut (3Al³⁺ + 2SO₄²⁻)', msg: '3 × 3 = 9 charges + contre 2 × 2 = 4 charges − : faux.', code: 'equilib' }, { t: 'Il n’y a pas d’erreur', msg: 'Dans une solution, le nombre d’ions est un coefficient, écrit devant.', code: 'coefIndice' }],
    why: '2 × 3 = 6 charges + et 3 × 2 = 6 charges − : (2Al³⁺ + 3SO₄²⁻).' },
  { skill: 'K14', level: 2, q: '🕵️ Chasse à l’erreur : « L’ion chlorure Cl⁻ porte la charge 1,6 × 10⁻¹⁹ C ». Où est l’erreur ?', choices: [
    { t: 'Il manque le signe − : −1,6 × 10⁻¹⁹ C', ok: true }, { t: 'Il faut 3,2 × 10⁻¹⁹ C', msg: 'Une seule charge en excès : e, pas 2e.', code: 'chargeC' }, { t: 'Il n’y a pas d’erreur', msg: 'Un anion a une charge négative.', code: 'signeIon' }],
    why: 'Cl⁻ : une charge négative en excès, q = −e = −1,6 × 10⁻¹⁹ C.' },
  { skill: 'K18', level: 1, q: '🕵️ Chasse à l’erreur : dans un tableau, un élève a écrit « azote : A » et « magnésium : M ». Qu’en penses-tu ?', choices: [
    { t: 'Faux : azote N et magnésium Mg', ok: true }, { t: 'C’est juste', msg: 'Les symboles ne sont pas toujours la première lettre du nom français.', code: 'symbole' }, { t: 'Faux : azote Az et magnésium Ma', msg: 'Azote = N, magnésium = Mg.', code: 'symbole' }],
    why: 'Azote N (nitrogenium), magnésium Mg.' },
  { skill: 'K17', level: 2, q: '🕵️ Chasse à l’erreur : « Le système solaire compte 9 planètes, dont Pluton ». Où est l’erreur ?', choices: [
    { t: 'Il y a 8 planètes : Pluton est une planète naine', ok: true }, { t: 'Il y en a 10', msg: 'Il y en a 8.', code: 'ordrePlan' }, { t: 'Il n’y a pas d’erreur', msg: 'Pluton a été déclassée en planète naine.', code: 'ordrePlan' }],
    why: 'Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune.' },
);

/* ---------- Leçon C10 : les solutions ioniques ---------- */
const solRow6 = (c, a) => { const s = sol6(c, a); return `<tr><td><b>${cap6(s.name)}</b></td><td>${s.cf} et ${s.af}</td><td>${s.par}<br>${s.aqf}</td></tr>`; };
COURS.splice(COURS.findIndex((c) => c.id === 'C9') + 1, 0, {
  id: 'C10', subj: 'chimie', chap: 'Chimie — Les solutions ioniques', title: 'Les solutions ioniques', icon: '💧', examFirst: true,
  cahier: 'la page « Solution de chlorure de sodium » et le polycopié « Les solutions ioniques ».',
  skills: ['K15'],
  sections: [
    { title: 'Qu’est-ce qu’une solution ionique ?',
      html: `<p>Quand on met du sel dans l’eau, il disparaît : il s’est <b>dissous</b>. Il ne reste pas des « grains » de sel, mais des <b>ions</b> qui se promènent dans l’eau.</p>
        <p>Certaines espèces chimiques solides, liquides ou gazeuses se dissolvent ainsi dans l’eau en formant des ions. On obtient une <b>solution ionique</b>.</p>
        <p>Exemple : l’eau salée contient des ions sodium <b>Na⁺</b> et des ions chlorure <b>Cl⁻</b>.</p>
        <div class="ex">Rappel : un ion positif est un <b>cation</b> (Na⁺), un ion négatif un <b>anion</b> (Cl⁻).</div>`,
      retenir: 'Une solution ionique contient des ions dissous dans l’eau : des cations (+) et des anions (−).',
      quiz: [{ q: 'L’eau salée contient :', choices: [{ t: 'Des ions Na⁺ et Cl⁻', ok: true }, { t: 'Des atomes Na et Cl', msg: 'Dans l’eau, ce sont des ions : ils sont chargés.' }, { t: 'Rien, le sel a disparu', msg: 'Il est toujours là, sous forme d’ions : l’eau est salée !' }] }] },
    { title: 'Une solution est électriquement neutre',
      html: `<p>Une solution ionique contient des ions positifs et des ions négatifs, mais dans l’ensemble elle est <b>électriquement neutre</b>.</p>
        <p>Cela veut dire qu’il y a <b>autant de charges positives</b> (portées par les cations) <b>que de charges négatives</b> (portées par les anions).</p>
        <table class="tbl c"><tr><th>Eau salée</th><th>Charges +</th><th>Charges −</th></tr><tr><td>1 Na⁺ et 1 Cl⁻</td><td>1</td><td>1</td></tr></table>
        <p>Une charge + pour une charge − : c’est équilibré.</p>`,
      retenir: 'Solution ionique : autant de charges + (cations) que de charges − (anions). Elle est électriquement neutre.',
      quiz: [{ q: 'Une solution ionique est neutre car :', choices: [{ t: 'Les charges + compensent les charges −', ok: true }, { t: 'Elle ne contient que des molécules', msg: 'Elle contient des ions, mais leurs charges se compensent.' }] }] },
    { title: 'Le nom et la formule',
      html: `<p>Attention, il y a un piège d’ordre :</p>
        <ul><li>Dans le <b>nom</b>, on cite <b>d’abord l’anion</b> : chlorure (Cl⁻) de sodium (Na⁺).</li>
        <li>Dans la <b>formule</b>, on écrit <b>d’abord le cation</b> : Na⁺ puis Cl⁻.</li></ul>
        <p>La formule s’écrit de deux manières :</p>
        <div class="formula">(Na⁺ + Cl⁻)</div><p class="center small">avec des parenthèses</p>
        <div class="formula">Na⁺${AQ} + Cl⁻${AQ}</div><p class="center small">sans parenthèses, avec (aq)</p>
        <p>Dans ton cahier, ton prof montre aussi (Na⁺ ; Cl⁻) et (Na⁺ + Cl⁻)(aq) : ce sont des façons d’écrire la même solution.</p>`,
      retenir: 'Nom : l’anion d’abord (chlorure de sodium). Formule : le cation d’abord, (Na⁺ + Cl⁻) ou Na⁺(aq) + Cl⁻(aq).',
      quiz: [{ q: 'Comment écrit-on la formule de la solution de chlorure de sodium ?', choices: [{ t: '(Na⁺ + Cl⁻)', ok: true }, { t: '(Cl⁻ + Na⁺)', msg: 'Dans la formule, le cation (Na⁺) vient d’abord.' }, { t: '(Na⁻ + Cl⁺)', msg: 'Le sodium donne un ion positif, le chlore un ion négatif.' }] }] },
    { title: 'Les états : (s), (l), (g), (aq)',
      html: `<p>Une petite lettre entre parenthèses, après une formule, indique son <b>état</b> :</p>
        <table class="tbl c"><tr><th>Écriture</th><th>Veut dire</th><th>Exemple</th></tr>
          <tr><td><b>(s)</b></td><td>solide</td><td>NaCl(s) : le sel en grains</td></tr>
          <tr><td><b>(l)</b></td><td>liquide</td><td>H₂O(l) : l’eau</td></tr>
          <tr><td><b>(g)</b></td><td>gaz</td><td>O₂(g) : le dioxygène</td></tr>
          <tr><td><b>(aq)</b></td><td>aqueux : dissous dans l’eau</td><td>Na⁺(aq) : l’ion sodium dans l’eau salée</td></tr></table>`,
      retenir: '(s) solide, (l) liquide, (g) gaz, (aq) dissous dans l’eau.',
      quiz: [{ q: 'Cl⁻(aq) désigne :', choices: [{ t: 'L’ion chlorure dissous dans l’eau', ok: true }, { t: 'L’ion chlorure solide', msg: 'Solide se note (s).' }, { t: 'Du chlore gazeux', msg: 'Gaz se note (g), et Cl⁻ est un ion.' }] }] },
    { title: 'Quand les charges sont déjà égales',
      html: `<p>Pour chaque solution, on vérifie que la formule est <b>équilibrée</b> : autant de charges + que de charges −.</p>
        <table class="tbl c"><tr><th>Solution</th><th>Ions</th><th>Formule</th></tr>${solRow6('Na', 'Cl')}${solRow6('Cu', 'SO4')}</table>
        <p>Sulfate de cuivre : Cu²⁺ apporte 2 charges +, SO₄²⁻ apporte 2 charges −. C’est équilibré, pas besoin de coefficient.</p>
        <div class="ex">Le prof a noté : Cu²⁺ est <b>monoatomique</b> (un seul atome), SO₄²⁻ est <b>polyatomique</b> (un soufre et quatre oxygènes, qui ont gagné 2 électrons).</div>`,
      retenir: 'Si cation et anion portent autant de charges (Na⁺ et Cl⁻, Cu²⁺ et SO₄²⁻), la formule est équilibrée telle quelle.',
      quiz: [{ q: '(Zn²⁺ + SO₄²⁻) est-elle équilibrée ?', choices: [{ t: 'Oui : 2 charges + et 2 charges −', ok: true }, { t: 'Non', msg: 'Zn²⁺ : 2+, SO₄²⁻ : 2− : c’est équilibré.' }] }] },
    { title: 'Équilibrer avec des coefficients',
      html: `<p>Pour le <b>chlorure d’aluminium</b>, les ions sont Al³⁺ et Cl⁻. (Al³⁺ + Cl⁻) n’est <b>pas équilibrée</b> : 3 charges + pour 1 charge −.</p>
        <p>On « dose » chaque ion en mettant un <b>coefficient</b> devant : il faut 3 ions Cl⁻.</p>
        <div class="formula">(Al³⁺ + 3Cl⁻) ou Al³⁺${AQ} + 3Cl⁻${AQ}</div>
        <p>Pour le <b>sulfate d’aluminium</b> : Al³⁺ (3+) et SO₄²⁻ (2−). On cherche le plus petit nombre que 3 et 2 divisent : 6.</p>
        <ul><li>2 ions Al³⁺ → 2 × 3 = 6 charges + ;</li><li>3 ions SO₄²⁻ → 3 × 2 = 6 charges −.</li></ul>
        <div class="formula">(2Al³⁺ + 3SO₄²⁻)</div>
        <div class="ex"><b>Méthode :</b> 1) écris les deux ions ; 2) compte les charges de chacun ; 3) cherche le plus petit nombre commun ; 4) mets les coefficients devant ; 5) vérifie : charges + = charges −.</div>`,
      retenir: 'On équilibre en mettant UNIQUEMENT des coefficients devant les ions : (Al³⁺ + 3Cl⁻), (2Al³⁺ + 3SO₄²⁻).',
      quiz: [{ q: 'Formule équilibrée du chlorure de fer III (Fe³⁺ et Cl⁻) :', choices: [{ t: '(Fe³⁺ + 3Cl⁻)', ok: true }, { t: '(Fe³⁺ + Cl⁻)', msg: '3 charges + pour 1 charge − : pas équilibré.' }, { t: '(3Fe³⁺ + Cl⁻)', msg: 'Il faut plus d’ions Cl⁻, pas plus d’ions Fe³⁺.' }] },
             { q: 'Dans (2Al³⁺ + 3SO₄²⁻), combien de charges − en tout ?', choices: [{ t: '6', ok: true }, { t: '3', msg: '3 ions × 2 charges = 6.' }, { t: '2', msg: '3 ions × 2 charges = 6.' }] }] },
    { title: 'Les solutions à connaître',
      html: `<table class="tbl c"><tr><th>Solution</th><th>Ions</th><th>Formule</th></tr>
          ${[['Na', 'Cl'], ['Cu', 'SO4'], ['Al', 'Cl'], ['Al', 'SO4'], ['Fe2', 'Cl'], ['Fe3', 'Cl'], ['Na', 'HO'], ['Na', 'SO4']].map(([c, a]) => solRow6(c, a)).join('')}</table>
        <p>La soude est la solution d’hydroxyde de sodium (Na⁺ + HO⁻) : c’est elle qui sert aux tests des ions métalliques.</p>`,
      retenir: 'Toujours : ions présents → charges → coefficients → formule (cation d’abord) → vérification.',
      quiz: [{ q: 'Formule de la solution de sulfate de sodium (Na⁺ et SO₄²⁻) :', choices: [{ t: '(2Na⁺ + SO₄²⁻)', ok: true }, { t: '(Na⁺ + 2SO₄²⁻)', msg: 'SO₄²⁻ apporte 2 charges − : il faut 2 Na⁺.' }, { t: '(Na⁺ + SO₄²⁻)', msg: '1 charge + pour 2 charges − : pas équilibré.' }] }] },
  ],
  exos: [
    ...[['Na', 'Cl'], ['Cu', 'SO4'], ['Al', 'Cl'], ['Al', 'SO4']].map(([c, a]) => { const s = sol6(c, a); return { title: `Polycopié : ${s.name}`, enonce: `Donne les ions présents dans la solution de ${s.name}, puis sa formule chimique équilibrée, sous les deux écritures.`,
      steps: [`Ions : ${s.cf} (cation, ${s.cq} charge${pl4(s.cq)} +) et ${s.af} (anion, ${-s.aq} charge${pl4(-s.aq)} −).`, s.balanced ? 'Autant de charges + que de charges − : pas de coefficient.' : `On équilibre : ${s.nc} × ${s.cq} = ${s.nc * s.cq} charges + et ${s.na} × ${-s.aq} = ${s.na * -s.aq} charges −.`, `Formule : ${s.par} ou ${s.aqf}.`],
      rep: `La solution de ${s.name} s’écrit ${s.par}.`, piege: s.balanced ? 'Écrire l’anion d’abord dans la formule.' : 'Oublier les coefficients : la solution doit être neutre.' }; }),
    ...[['Fe3', 'Cl'], ['Cu', 'Cl'], ['Na', 'SO4'], ['Fe3', 'SO4']].map(([c, a]) => { const s = sol6(c, a); return { title: cap6(s.name), enonce: `Écris la formule équilibrée de la solution de ${s.name}. Combien d’ions ${s.af} faut-il ?`, ans: s.na, unit: `ion${pl4(s.na)} ${s.af}`,
      steps: [`Ions : ${s.cf} et ${s.af}.`, `Charges : ${s.nc} × ${s.cq} = ${s.nc * s.cq} (+) et ${s.na} × ${-s.aq} = ${s.na * -s.aq} (−).`], rep: `${s.par} ou ${s.aqf}.` }; }),
    { title: 'Retrouver le nom', enonce: `Quel est le nom de la solution 2Fe³⁺${AQ} + 3SO₄²⁻${AQ} ? Vérifie qu’elle est équilibrée.`, ans: 6, unit: 'charges + (et −)',
      steps: ['Fe³⁺ = ion fer III ; SO₄²⁻ = ion sulfate.', 'Nom : l’anion d’abord → sulfate de fer III.', 'Charges : 2 × 3 = 6 (+) et 3 × 2 = 6 (−) : équilibrée.'], rep: 'C’est la solution de sulfate de fer III ; elle porte 6 charges + et 6 charges − : elle est neutre.' },
  ],
});

/* ---------- Leçon C11 : l'Univers et le système solaire ---------- */
COURS.splice(COURS.findIndex((c) => c.id === 'C10') + 1, 0, {
  id: 'C11', subj: 'chimie', chap: 'Chimie — L’Univers', title: 'L’Univers et le système solaire', icon: '🌌',
  cahier: 'le polycopié « Thème : l’univers » (Big Bang, système solaire, les éléments de l’Univers).',
  skills: ['K16', 'K17', 'K18'],
  sections: [
    { title: 'Le Big Bang',
      html: `<p>Il y a environ <b>13,7 milliards d’années</b>, tout l’Univers était concentré, très petit, très chaud et très dense. Puis il s’est mis à grandir extrêmement vite : c’est le <b>Big Bang</b>.</p>
        <p>Depuis, l’Univers n’a jamais cessé de <b>s’étendre</b> (on dit qu’il est en expansion) et sa composition a changé.</p>
        <div class="ex">On parle souvent d’une « grosse explosion ». Les scientifiques précisent que ce n’est pas une explosion dans l’espace : c’est l’espace lui-même qui grandit très vite. Pourquoi ça a commencé ? On ne le sait pas.</div>`,
      retenir: 'Big Bang : il y a environ 13,7 milliards d’années. Depuis, l’Univers est en expansion.',
      quiz: [{ q: 'Quel âge a l’Univers ?', choices: [{ t: 'Environ 13,7 milliards d’années', ok: true }, { t: 'Environ 4,6 milliards d’années', msg: 'Ça, c’est l’âge du système solaire.' }, { t: 'Environ 300 000 ans', msg: 'C’est l’âge qu’il avait quand les premiers atomes sont apparus.' }] }] },
    { title: 'Des particules aux premiers atomes',
      html: `${SVG6.frise}
        <ul><li><b>Une fraction de seconde</b> après le Big Bang : la température est de plusieurs milliers de milliards de degrés. Les premières particules apparaissent : <b>protons, neutrons, électrons</b>.</li>
        <li><b>Au bout de 3 minutes</b> : les premiers <b>noyaux</b> se forment, ceux des atomes les plus légers (hydrogène, hélium… jusqu’au béryllium dans ton polycopié).</li>
        <li><b>Vers 300 000 ans</b> : la température a baissé, l’agitation diminue. Les noyaux peuvent enfin capturer des électrons : les premiers <b>atomes</b> apparaissent.</li></ul>`,
      retenir: 'Particules (< 1 s) → noyaux légers H, He (3 min) → premiers atomes (300 000 ans), quand l’Univers a refroidi.',
      quiz: [{ q: 'Pourquoi les atomes n’apparaissent-ils qu’au bout de 300 000 ans ?', choices: [{ t: 'Il fallait que la température baisse pour que les noyaux gardent leurs électrons', ok: true }, { t: 'Les électrons n’existaient pas', msg: 'Ils existaient dès la première seconde.' }] }] },
    { title: 'Les étoiles, usines à atomes',
      html: `<p>Ensuite, c’est une histoire de <b>temps</b>, de <b>température</b> et de <b>gravité</b>.</p>
        <p>Là où la matière était très concentrée, les premières <b>étoiles</b> sont nées. Au cœur des étoiles, il fait si chaud que les noyaux fusionnent : ils fabriquent des éléments plus lourds, <b>jusqu’au fer</b> (hélium, carbone, oxygène, néon, magnésium, silicium, soufre, fer…).</p>
        <p>En fin de vie, certaines étoiles explosent : ce sont des <b>supernovas</b>. Elles fabriquent les éléments les plus lourds et les dispersent dans l’espace.</p>
        <p>Puis les <b>galaxies</b> se sont formées, et les <b>amas de galaxies</b>.</p>
        <div class="ex">Le carbone, l’oxygène et le fer de ton corps ont été fabriqués dans des étoiles : nous sommes faits de « poussières d’étoiles » !</div>`,
      retenir: 'Cœur des étoiles : éléments jusqu’au fer. Supernovas (explosions d’étoiles) : éléments plus lourds.',
      quiz: [{ q: 'Où a été fabriqué l’oxygène que tu respires ?', choices: [{ t: 'Au cœur d’une étoile', ok: true }, { t: 'Juste après le Big Bang', msg: 'Le Big Bang n’a donné que les noyaux les plus légers.' }] }] },
    { title: 'Les éléments de l’Univers',
      html: `<p>Les astronomes ont constaté que les éléments chimiques se trouvent dans les <b>mêmes proportions partout</b> dans l’Univers. La matière est partout de même nature et obéit aux mêmes lois.</p>
        <table class="tbl c"><tr><th>Élément</th><th>Symbole</th><th>%</th></tr>
          ${EL6.map(([n, s, p]) => `<tr><td>${n}</td><td><b>${s}</b></td><td>${fr(p, 2)} %</td></tr>`).join('')}<tr><td>autres</td><td></td><td>0,07 %</td></tr></table>
        <p><b>Hydrogène</b> et <b>hélium</b> forment à eux deux presque 98 % de l’Univers.</p>
        <div class="ex"><b>Attention aux symboles :</b> une majuscule, puis parfois une minuscule. Azote, c’est <b>N</b> (pas A) ; magnésium, c’est <b>Mg</b> (pas M) ; fer, c’est <b>Fe</b>.</div>`,
      retenir: 'H 73,9 %, He 24 % : l’Univers est surtout de l’hydrogène et de l’hélium. Symboles : N pour l’azote, Mg pour le magnésium.',
      quiz: [{ q: 'Le symbole de l’azote est :', choices: [{ t: 'N', ok: true }, { t: 'A', msg: 'Piège classique : l’azote s’écrit N.' }, { t: 'Az', msg: 'L’azote s’écrit N.' }] },
             { q: 'Le symbole du magnésium est :', choices: [{ t: 'Mg', ok: true }, { t: 'M', msg: 'Il faut deux lettres : Mg.' }, { t: 'MG', msg: 'La deuxième lettre s’écrit en minuscule : Mg.' }] }] },
    { title: 'Notre galaxie, la Voie lactée',
      html: `<p>Les étoiles se regroupent en <b>galaxies</b>. La nôtre est la <b>Voie lactée</b> :</p>
        <ul><li>une galaxie <b>spirale</b> d’environ <b>100 000 années-lumière</b> de diamètre ;</li><li>elle contient environ <b>200 milliards d’étoiles</b> ; le Soleil n’est que l’une d’elles ;</li>
        <li>le système solaire se trouve dans le <b>bras d’Orion</b>, loin du centre ;</li><li>elle se déplace dans l’espace, vers la galaxie d’<b>Andromède</b>.</li></ul>
        <p>Les galaxies se regroupent elles-mêmes en <b>amas de galaxies</b>.</p>
        <div class="ex"><b>Rappel :</b> l’année-lumière est une <b>distance</b> : celle que parcourt la lumière en un an, environ 9,46 × 10¹² km.</div>`,
      retenir: 'Voie lactée : galaxie spirale, 100 000 al, 200 milliards d’étoiles. Système solaire : bras d’Orion.',
      quiz: [{ q: 'Combien d’étoiles environ dans la Voie lactée ?', choices: [{ t: '200 milliards', ok: true }, { t: '8', msg: '8, ce sont les planètes du système solaire.' }, { t: '1 seule, le Soleil', msg: 'Le Soleil est une étoile parmi des milliards.' }] }] },
    { title: 'Le système solaire',
      html: `${SVG6.planetes}<p class="small muted center">Tailles et distances non respectées.</p>
        <ul><li><b>Le Soleil</b> : une étoile de taille moyenne, au centre, formée il y a environ <b>4,6 milliards d’années</b>. Il représente à lui seul plus de <b>99 %</b> de la masse du système solaire.</li>
        <li><b>8 planètes</b> tournent autour : Mercure, Vénus, la Terre, Mars (<b>telluriques</b> : surface rocheuse) puis Jupiter, Saturne, Uranus, Neptune (<b>géantes</b>, gazeuses).</li>
        <li><b>Planètes naines</b> : plus petites, comme Pluton (déclassée), Cérès, Éris.</li>
        <li><b>Satellites naturels</b> : ils tournent autour des planètes. La Lune pour la Terre, Phobos et Déimos pour Mars.</li>
        <li><b>Astéroïdes</b> : de quelques mètres à des centaines de km, surtout dans la <b>ceinture d’astéroïdes</b> (entre Mars et Jupiter) et la <b>ceinture de Kuiper</b> (au-delà de Neptune).</li>
        <li><b>Comètes</b> : trajectoire très aplatie, longue queue de poussière et de vapeur d’eau près du Soleil. Elles viennent du <b>nuage d’Oort</b>, qui englobe tout le système solaire.</li></ul>
        <div class="ex">Pour l’ordre : « <b>Me</b>s <b>V</b>ieilles <b>T</b>ortues <b>Ma</b>rchent <b>J</b>ustement <b>S</b>ur <b>U</b>n <b>N</b>inja ».</div>`,
      retenir: 'Soleil (4,6 milliards d’années, 99 % de la masse). Telluriques : Mercure, Vénus, Terre, Mars. Géantes : Jupiter, Saturne, Uranus, Neptune.',
      quiz: [{ q: 'Jupiter est une planète :', choices: [{ t: 'Géante (gazeuse)', ok: true }, { t: 'Tellurique', msg: 'Les telluriques sont les 4 premières : Mercure, Vénus, Terre, Mars.' }] },
             { q: 'La ceinture de Kuiper se trouve :', choices: [{ t: 'Au-delà de Neptune', ok: true }, { t: 'Entre Mars et Jupiter', msg: 'Là, c’est la ceinture d’astéroïdes.' }] }] },
    { title: 'Lire le tableau des planètes',
      html: `<table class="tbl c"><tr><th>Planète</th><th>Distance au Soleil (millions de km)</th><th>en UA</th><th>Révolution (jours)</th></tr>
          ${PLAN6.map((p) => `<tr><td>${cap6(pn6(p))}</td><td>${fr(p[2], 0)}</td><td>${fr(p[3], 2)}</td><td>${fr(p[4], 0)}</td></tr>`).join('')}</table>
        <p>L’<b>unité astronomique</b> (UA) est la distance Terre-Soleil : <b>1 UA ≈ 150 millions de km</b>. Pour convertir :</p>
        <div class="formula">d (UA) = d (millions de km) ÷ 150</div>
        <p>Mars : 230 ÷ 150 ≈ 1,53 UA. Mars est une fois et demie plus loin du Soleil que la Terre.</p>
        <p>La <b>période de révolution</b> est la durée d’un tour autour du Soleil. Plus la planète est loin, plus son « année » est longue : Mars, 687 jours ≈ 1,9 an.</p>
        <div class="ex"><b>Temps de trajet de la lumière :</b> la lumière va à 300 000 km/s. Du Soleil à la Terre : 150 000 000 ÷ 300 000 = 500 s, soit environ 8 min 20 s.</div>`,
      retenir: '1 UA ≈ 150 millions de km. d (UA) = d (millions de km) ÷ 150. La lumière met environ 8 min pour venir du Soleil.',
      quiz: [{ q: 'Jupiter est à 780 millions de km du Soleil. En UA, cela fait environ :', choices: [{ t: '5,2 UA', ok: true }, { t: '117 000 UA', msg: 'On divise par 150, on ne multiplie pas.' }, { t: '0,19 UA', msg: 'Division à l’envers : 780 ÷ 150.' }] }] },
  ],
  exos: [
    { title: 'Vrai ou faux ? (1)', enonce: 'Le Big Bang a eu lieu il y a environ 20 milliards d’années. Vrai ou faux ? Corrige si besoin.', steps: ['L’Univers a environ 13,7 milliards d’années.'], rep: 'Faux : le Big Bang a eu lieu il y a environ 13,7 milliards d’années.' },
    { title: 'Vrai ou faux ? (2)', enonce: 'Le Soleil fait un tour autour de la Terre en 365 jours. Vrai ou faux ?', steps: ['C’est la Terre qui tourne autour du Soleil (révolution, 365 jours).', 'En 24 heures, la Terre fait un tour sur elle-même (rotation).'], rep: 'Faux : c’est la Terre qui tourne autour du Soleil en 365 jours.' },
    { title: 'Vrai ou faux ? (3)', enonce: 'La Lune est une planète. Vrai ou faux ?', steps: ['La Lune tourne autour de la Terre, pas directement autour du Soleil.'], rep: 'Faux : la Lune est le satellite naturel de la Terre.' },
    { title: 'Les planètes', enonce: 'Donne les huit planètes dans l’ordre, de la plus proche du Soleil à la plus éloignée, et classe-les en telluriques et géantes.', ans: 8, unit: 'planètes',
      steps: ['Phrase : Mes Vieilles Tortues Marchent Justement Sur Un Ninja.', 'Telluriques (rocheuses) : Mercure, Vénus, Terre, Mars.', 'Géantes (gazeuses) : Jupiter, Saturne, Uranus, Neptune.'], rep: 'Mercure, Vénus, Terre, Mars (telluriques), Jupiter, Saturne, Uranus, Neptune (géantes).' },
    { title: 'Mars en UA', enonce: 'Mars est à 230 millions de km du Soleil. Convertis cette distance en unités astronomiques (1 UA = 150 millions de km).', ans: 230 / 150, unit: 'UA',
      steps: ['📐 d (UA) = d (millions de km) ÷ 150.', '🧮 230 ÷ 150 ≈ 1,53.'], rep: 'Mars est à environ 1,53 UA du Soleil.', piege: 'Multiplier par 150 : on trouverait une distance énorme.' },
    { title: 'La lumière du Soleil', enonce: 'La Terre est à 150 millions de km du Soleil. Combien de temps met la lumière (300 000 km/s) pour nous parvenir ?', ans: 500, unit: 's',
      steps: ['📐 t = d ÷ v.', '🔁 d = 150 000 000 km.', '🧮 t = 150 000 000 ÷ 300 000 = 500 s = 8 min 20 s.'], rep: 'La lumière du Soleil met 500 s, soit environ 8 min 20 s, pour arriver sur Terre.' },
    { title: 'La Voie lactée en km', enonce: 'La Voie lactée mesure environ 100 000 années-lumière. Convertis en km (1 al = 9,46 × 10¹² km).', ans: 9.46e17, sci: true, unit: 'km',
      steps: ['🧮 100 000 × 9,46 × 10¹² = 10⁵ × 9,46 × 10¹² = 9,46 × 10¹⁷ km.'], rep: 'La Voie lactée mesure environ 9,46 × 10¹⁷ km.' },
    { title: 'Les symboles (polycopié)', enonce: 'Écris le symbole chimique de : hydrogène, hélium, oxygène, carbone, néon, fer, azote, silicium, magnésium, soufre.', steps: ['Majuscule, puis minuscule s’il y a une 2ᵉ lettre.', 'Pièges : azote N, magnésium Mg, fer Fe.'], rep: 'H, He, O, C, Ne, Fe, N, Si, Mg, S.' },
    { title: 'Hydrogène et hélium', enonce: 'L’Univers contient 73,9 % d’hydrogène et 24 % d’hélium. Quel pourcentage reste-t-il pour tous les autres éléments ?', ans: 2.1, unit: '%',
      steps: ['🧮 73,9 + 24 = 97,9 %.', '🧮 100 − 97,9 = 2,1 %.'], rep: 'Il reste environ 2,1 % pour tous les autres éléments.' },
  ],
});

/* ---------- Accroches qui ont besoin d'app.js ---------- */
window.addEventListener('DOMContentLoaded', () => {
  if (typeof COPY_TYPES !== 'undefined') COPY_TYPES.push(
    ['Chimie : charge d’un ion en coulombs', 'K14', 'chargeC'],
    ['Chimie : formule d’une solution ionique (ordre des ions)', 'K15', 'ordreIons'],
    ['Chimie : formule d’une solution ionique non équilibrée', 'K15', 'equilib'],
    ['Chimie : histoire de l’Univers', 'K16', 'notion'],
    ['Chimie : ordre ou type des planètes', 'K17', 'ordrePlan'],
    ['Chimie : symbole chimique mal écrit', 'K18', 'symbole'],
  );
  if (typeof ERR_ADVICE !== 'undefined') Object.assign(ERR_ADVICE, {
    chargeC: 'charge d’un ion = nombre de charges en excès × 1,6 × 10⁻¹⁹ C, avec le signe de l’ion.',
    ordreIons: 'dans le nom, l’anion d’abord (chlorure de sodium) ; dans la formule, le cation d’abord (Na⁺ + Cl⁻).',
    equilib: 'compter les charges de chaque ion et mettre des coefficients devant pour avoir autant de + que de −.',
    symbole: 'une majuscule puis une minuscule éventuelle ; azote N, magnésium Mg.',
    ordrePlan: 'Mes Vieilles Tortues Marchent Justement Sur Un Ninja : les 4 premières sont telluriques, les 4 dernières géantes.',
  });
});
