/* ---------- Blog : liste, filtres par rubrique, lecture d'un article (#slug) ----------
   Les articles viennent de Firebase (public_site/blog, publiés depuis le CRM) quand ils existent,
   sinon de js/blog-data.js. */
(function () {
  const CATS = window.BLOG_CATEGORIES || [];
  let ARTICLES = (window.BLOG_ARTICLES || []).slice();
  const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  const tx = (o) => (o ? (o[L()] || o.fr || '') : '');
  const catLabel = (id) => tx(CATS.find((c) => c.id === id)) || id;
  const fmtDate = (d) => {
    try { return new Date(d + 'T12:00:00').toLocaleDateString(L() === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); }
    catch (e) { return d; }
  };
  const sorted = () => ARTICLES.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const UI = {
    fr: { all: 'Tous les articles', read: "Lire l'article", back: '← Tous les articles', sources: 'Sources', cta: 'Préparer mon séjour', empty: 'Aucun article dans cette rubrique pour le moment.', more: 'Voir tous les articles', ctaText: 'Envie de vivre ça sur place ? Nous organisons votre séjour de A à Z.' },
    en: { all: 'All articles', read: 'Read the article', back: '← All articles', sources: 'Sources', cta: 'Plan my trip', empty: 'No articles in this category yet.', more: 'See all articles', ctaText: 'Want to experience it for yourself? We organise your whole stay.' }
  };
  const ui = (k) => UI[L()][k];

  /* Visuel : photo si disponible, sinon une couverture typographique (nom du lieu + région) */
  function couverture(a) {
    const c = a.cover || {};
    return `<span class="cv-lieu">${esc(c.lieu || tx(a.title))}</span>${c.region ? `<span class="cv-region">${esc(tx(c.region))}</span>` : ''}`;
  }
  function visuel(a, cls) {
    /* Si la photo ne se charge pas, on affiche la couverture typographique à la place */
    if (a.img) return `<div class="${cls}"><img src="${esc(a.img)}" alt="${esc(tx(a.title))}" loading="lazy" data-fb="${esc(couverture(a))}" onerror="var d=this.parentNode;d.classList.add('couverture');d.innerHTML=this.dataset.fb;"></div>`;
    return `<div class="${cls} couverture">${couverture(a)}</div>`;
  }
  function card(a, big) {
    return `<article class="blog-carte${big ? ' grande' : ''}">
      <a href="blog.html#${esc(a.slug)}" class="blog-lien" aria-label="${esc(tx(a.title))}">
        ${visuel(a, 'blog-img')}
        <div class="blog-corps">
          <p class="blog-meta"><span class="blog-cat">${esc(catLabel(a.cat))}</span><span>${esc(fmtDate(a.date))}</span></p>
          <h3>${esc(tx(a.title))}</h3>
          <p class="blog-extrait">${esc(tx(a.excerpt))}</p>
          <span class="lien-or">${esc(ui('read'))} →</span>
        </div>
      </a>
    </article>`;
  }

  /* --- Page blog --- */
  const liste = document.getElementById('blog-liste');
  const filtres = document.getElementById('blog-filtres');
  const vueArticle = document.getElementById('blog-article');
  const vueListe = document.getElementById('blog-vue-liste');
  let filtre = 'all';

  function renderFiltres() {
    if (!filtres) return;
    const items = [{ id: 'all', label: ui('all') }].concat(CATS.map((c) => ({ id: c.id, label: tx(c) })));
    filtres.innerHTML = items.map((c) => `<button type="button" class="chip" data-cat="${c.id}" aria-pressed="${c.id === filtre}">${esc(c.label)}</button>`).join('');
    filtres.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => { filtre = b.dataset.cat; renderFiltres(); renderListe(); }));
  }
  function renderListe() {
    if (!liste) return;
    const items = sorted().filter((a) => filtre === 'all' || a.cat === filtre);
    if (!items.length) { liste.innerHTML = `<p class="lead">${esc(ui('empty'))}</p>`; return; }
    liste.innerHTML = items.map((a, i) => card(a, i === 0 && filtre === 'all')).join('');
  }
  function corps(a) {
    let html = tx(a.body);
    if (a.video && a.video.id) {
      const v = `<div class="yt" data-yt="${esc(a.video.id)}" data-start="${+a.video.start || 0}"><img src="${esc(a.img)}" alt=""><button type="button" class="play" aria-label="Lancer la vidéo"><span><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg><b>${L() === 'en' ? 'Watch the video' : 'Regarder la vidéo'}</b></span></button></div>`;
      html = html.includes('{{VIDEO}}') ? html.replace('{{VIDEO}}', v) : v + html;
    }
    return html;
  }
  function renderArticle(slug) {
    const a = ARTICLES.find((x) => x.slug === slug);
    if (!a || !vueArticle) return false;
    const sources = (a.sources || []).length
      ? `<div class="article-sources"><h3>${esc(ui('sources'))}</h3><ul>${a.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join('')}</ul></div>` : '';
    const autres = sorted().filter((x) => x.slug !== slug && x.cat === a.cat).slice(0, 2);
    vueArticle.innerHTML = `
      <div class="wrap article-wrap">
        <a href="blog.html#tous" class="lien-or article-retour">${esc(ui('back'))}</a>
        <p class="blog-meta"><span class="blog-cat">${esc(catLabel(a.cat))}</span><span>${esc(fmtDate(a.date))}</span></p>
        <h1 class="article-titre">${esc(tx(a.title))}</h1>
        <p class="lead">${esc(tx(a.excerpt))}</p>
        ${a.video ? '' : visuel(a, 'article-img')}
        <div class="article-texte">${corps(a)}</div>
        ${sources}
        <div class="article-cta"><p>${esc(ui('ctaText'))}</p><a class="btn btn-or" href="contact.html#devis">${esc(ui('cta'))}</a></div>
        ${autres.length ? `<div class="article-autres">${autres.map((x) => card(x)).join('')}</div>` : ''}
      </div>`;
    if (window.initYT) window.initYT(vueArticle);
    document.title = tx(a.title) + " | DI'ALLO Conciergerie";
    return true;
  }
  function route() {
    if (!vueListe) return;
    const slug = location.hash.replace('#', '');
    const ok = slug && slug !== 'tous' && renderArticle(slug);
    vueArticle.hidden = !ok;
    vueListe.hidden = !!ok;
    if (ok) window.scrollTo({ top: 0 });
    else { document.title = L() === 'en' ? "Blog | DI'ALLO Conciergerie" : "Blog | DI'ALLO Conciergerie"; renderFiltres(); renderListe(); }
  }

  /* --- Accueil : 3 derniers articles --- */
  const recents = document.getElementById('blog-recents');
  function renderRecents() { if (recents) recents.innerHTML = sorted().slice(0, 3).map((a) => card(a)).join(''); }

  function renderAll() { route(); renderRecents(); }
  window.addEventListener('hashchange', route);
  document.addEventListener('langchange', renderAll);
  renderAll();

  /* --- Articles publiés depuis le CRM (Firebase) --- */
  (async function chargerDepuisCRM() {
    try {
      const appMod = await import('https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js');
      const fs = await import('https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js');
      const cfg = {
        apiKey: 'AIzaSyCkFvmkdGzWRhNi2A5WOeQLj6sKS_pD71Q',
        authDomain: 'diallo-conciergerie-9eab4.firebaseapp.com',
        projectId: 'diallo-conciergerie-9eab4',
        storageBucket: 'diallo-conciergerie-9eab4.firebasestorage.app',
        messagingSenderId: '192291227696',
        appId: '1:192291227696:web:6fe4c1a11739d85e2345f5'
      };
      const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(cfg);
      const db = fs.getFirestore(app);
      const snap = await Promise.race([
        fs.getDoc(fs.doc(db, 'artifacts', 'diallo-app-prod', 'public', 'data', 'public_site', 'blog')),
        new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 6000))
      ]);
      const list = snap.exists() ? snap.data().value : null;
      if (Array.isArray(list) && list.length) {
        ARTICLES = list.filter((a) => a && a.slug && a.published !== false);
        renderAll();
      }
    } catch (e) { /* hors ligne ou aperçu : on garde les articles intégrés */ }
  })();
})();
