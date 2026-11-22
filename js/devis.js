/* ---------- Formulaire de devis → CRM (file « website_requests » dans Firebase) ---------- */
const firebaseConfig = {
  apiKey: "AIzaSyCkFvmkdGzWRhNi2A5WOeQLj6sKS_pD71Q",
  authDomain: "diallo-conciergerie-9eab4.firebaseapp.com",
  projectId: "diallo-conciergerie-9eab4",
  storageBucket: "diallo-conciergerie-9eab4.firebasestorage.app",
  messagingSenderId: "192291227696",
  appId: "1:192291227696:web:6fe4c1a11739d85e2345f5"
};
const APP_ID = 'diallo-app-prod';
let fb = null, fbTried = false;
async function getFirebase() {
  if (fb || fbTried) return fb;
  fbTried = true;
  try {
    const appMod = await import('https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js');
    const fsMod = await import('https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js');
    const app = appMod.initializeApp(firebaseConfig);
    fb = { db: fsMod.getFirestore(app), ...fsMod };
  } catch (e) { fb = null; }
  return fb;
}

const form = document.getElementById('form-devis');
if (form) {
const msg = document.getElementById('form-msg');
const btn = document.getElementById('form-submit');
const tr = (k) => window.__t ? window.__t(k) : k;
const val = (id) => document.getElementById(id).value.trim();
const checked = (id) => [...document.querySelectorAll('#' + id + ' input:checked')].map(i => i.value);

function collect() {
  const besoins = checked('puces-besoins');
  const villes = checked('puces-villes');
  const pax = parseInt(val('f-pax'), 10);
  const lang = document.documentElement.lang;
  const d = {
    firstName: val('f-prenom'), lastName: val('f-nom'), phone: val('f-tel'), email: val('f-mail'),
    dateIn: val('f-arrivee'), dateOut: val('f-depart'), pax: Number.isFinite(pax) ? pax : 2,
    tripType: val('f-type'), dest: villes.length ? 'Maroc — ' + villes.join(', ') : 'Maroc',
    trans: besoins.includes('trans') ? 'Oui' : 'Non', car: besoins.includes('car') ? 'Oui' : 'Non',
    accom: besoins.includes('accom') ? 'Hébergement souhaité' : 'Non précisé',
    acts: besoins.includes('acts') ? 'Activités et excursions souhaitées' : '',
    celebration: besoins.includes('celebration') ? 'Oui' : 'Non',
    budget: val('f-budget'), requests: val('f-msg'), lang: lang
  };
  Object.keys(d).forEach(k => { if (d[k] === '') delete d[k]; });
  return d;
}
function waSummary(d) {
  const L = [ "Bonjour DI'ALLO Conciergerie, voici ma demande de séjour :",
    `• ${d.firstName || ''} ${d.lastName || ''}`.trim(), d.phone && `• Tél : ${d.phone}`, d.email && `• E-mail : ${d.email}`,
    (d.dateIn || d.dateOut) && `• Dates : ${d.dateIn || '?'} → ${d.dateOut || '?'}`, `• Voyageurs : ${d.pax} (${d.tripType})`,
    `• Destination : ${d.dest}`, d.budget && `• Budget : ${d.budget}`, d.requests && `• Projet : ${d.requests}` ];
  return 'https://wa.me/212640872736?text=' + encodeURIComponent(L.filter(Boolean).join('\n'));
}
function showError(text, d) {
  msg.className = 'msg err';
  msg.textContent = text + ' ';
  if (d) { const a = document.createElement('a'); a.href = waSummary(d); a.target = '_blank'; a.rel = 'noopener'; a.textContent = tr('d.err.wa'); msg.appendChild(a); }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  msg.className = 'msg'; msg.textContent = '';
  const d = collect();
  if (!d.firstName || !d.phone) { showError(tr('d.err.req')); (d.firstName ? document.getElementById('f-tel') : document.getElementById('f-prenom')).focus(); return; }
  if (d.dateIn && d.dateOut && d.dateOut < d.dateIn) { showError(tr('d.err.dates')); document.getElementById('f-depart').focus(); return; }
  btn.disabled = true; const label = btn.querySelector('span'); const old = label.textContent; label.textContent = tr('d.sending');
  try {
    const f = await getFirebase();
    if (!f) {
      const enLigne = /(^|\.)(github\.io|web\.app|firebaseapp\.com|dialloconciergerie\.com|di-alloconciergerie\.com)$|^localhost$/.test(location.hostname);
      showError(tr(enLigne ? 'd.err.send' : 'd.preview'), d); return;
    }
    const col = f.collection(f.db, 'artifacts', APP_ID, 'public', 'data', 'website_requests');
    const write = f.addDoc(col, { ...d, source: 'site', createdAt: f.serverTimestamp() });
    await Promise.race([write, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 12000))]);
    form.style.display = 'none';
    document.getElementById('merci').classList.add('show');
    document.getElementById('merci').scrollIntoView({ behavior: 'smooth', block: 'center' });
  } catch (err) {
    console.error(err);
    showError(tr('d.err.send'), d);
  } finally {
    btn.disabled = false; label.textContent = old;
  }
});

}
