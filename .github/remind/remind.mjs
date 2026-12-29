// Хатм — ежедневные напоминания. Запускается GitHub Actions раз в день.
// Доступ к Firebase — без ключей, через Workload Identity Federation (google-github-actions/auth).
import admin from 'firebase-admin';

const SITE = 'https://hatm-group.github.io/';
const DRY = process.env.DRY_RUN === '1';
admin.initializeApp({ credential: process.env.FIREBASE_SA ? admin.credential.cert(JSON.parse(process.env.FIREBASE_SA)) : admin.credential.applicationDefault(), projectId: 'hatm-group' });
const db = admin.firestore();

// даты — как в приложении (календарные периоды 1–10, 11–20, 21–конец месяца)
const now = new Date();
const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
const DAY = 864e5;
const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
const perIdx = d => (d.getUTCFullYear() * 12 + d.getUTCMonth()) * 3 + (d.getUTCDate() <= 10 ? 0 : d.getUTCDate() <= 20 ? 1 : 2);
const perStart = pi => { const m = Math.floor(pi / 3); return new Date(Date.UTC(Math.floor(m / 12), m % 12, [1, 11, 21][pi % 3])); };
const perEnd = pi => { const m = Math.floor(pi / 3), y = Math.floor(m / 12), mo = m % 12, s = pi % 3; return s < 2 ? new Date(Date.UTC(y, mo, s ? 20 : 10)) : new Date(Date.UTC(y, mo + 1, 0)); };
const juzOf = (p, h) => ((p + h - 2) % 30 + 30) % 30 + 1;
const MON = { ru: ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'], ky: ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'] };
const fmt = (d, L) => `${d.getUTCDate()} ${MON[L][d.getUTCMonth()]}`;

const TXT = {
  ky: {
    d3: (j, e) => ['Хатмдын бүтүшүнө 3 күн калды', `${j}-параны ${e} чейин окуп, белгилөөнү унутпа 🤍`],
    d1: j => ['Бүгүн хатмдын акыркы күнү', `${j}-параны окуп, тиркемеден белгилеп кой 🤍`],
    late: (j, h) => ['Мөөнөт өттү', `№${h} хатмдагы ${j}-пара белгиленген эмес. Окусаң белгиле, же топтун чатына жаз.`]
  },
  ru: {
    d3: (j, e) => ['До конца хатма 3 дня', `Не забудь прочитать и отметить джуз ${j} до ${e} 🤍`],
    d1: j => ['Сегодня последний день хатма', `Прочитай и отметь джуз ${j} в приложении 🤍`],
    late: (j, h) => ['Срок прошёл', `Джуз ${j} хатма №${h} не отмечен. Отметь, если прочитала, или напиши в чат группы.`]
  }
};

const queue = new Map(); // uid -> {kind, juz:[], h, end}
function add(uid, kind, juz, h, end) {
  if (!uid) return;
  const q = queue.get(uid) || { kind, juz: [], h, end };
  if (kind === 'late' && q.kind !== 'late') { queue.set(uid, { kind, juz: [juz], h, end }); return; }
  if (q.kind === kind) q.juz.push(juz);
  queue.set(uid, q);
}

const groups = await db.collection('groups').get();
for (const gd of groups.docs) {
  const g = gd.data();
  if (!g.baseDate || !Array.isArray(g.members)) continue;
  const p0 = perIdx(parseD(g.baseDate)), pi = perIdx(today), h = (g.baseH || 1) + pi - p0;
  const end = perEnd(pi), dl = Math.round((end - today) / DAY) + 1, first = +today === +perStart(pi);
  let kind = dl === 3 ? 'd3' : dl === 1 ? 'd1' : first ? 'late' : null;
  if (!kind) continue;
  const hh = kind === 'late' ? h - 1 : h;
  const marks = new Set((await gd.ref.collection('marks').where('h', '==', hh).get()).docs.map(d => d.id));
  if (kind === 'late' && marks.size === 0) continue; // хатм ещё не вели в приложении
  const exc = new Map((await gd.ref.collection('excuses').where('h', '==', hh).get()).docs.map(d => [d.id, d.data()]));
  g.members.forEach((m, i) => {
    const p = i + 1; if (!m || !m.name) return;
    const whole = marks.has(`h${hh}_p${p}`), x = exc.get(`h${hh}_p${p}`);
    if (whole || (x && !x.ok)) return;
    const j = juzOf(p, hh);
    if (/,/.test(m.name)) {
      if (!marks.has(`h${hh}_p${p}_1`)) add(m.uid, kind, j, hh, end);
      if (!marks.has(`h${hh}_p${p}_2`)) add(m.uid2, kind, j, hh, end);
    } else add(m.uid, kind, j, hh, end);
  });
}

let sent = 0, removed = 0;
for (const [uid, q] of queue) {
  const ud = await db.collection('users').doc(uid).get();
  const u = ud.exists ? ud.data() : {};
  const tokens = Array.isArray(u.tokens) ? u.tokens : [];
  if (!tokens.length) continue;
  const L = u.lang === 'ru' ? 'ru' : 'ky';
  const juz = q.juz.join(', ');
  const [title, body] = q.kind === 'd3' ? TXT[L].d3(juz, fmt(q.end, L)) : q.kind === 'd1' ? TXT[L].d1(juz) : TXT[L].late(juz, q.h);
  if (DRY) { console.log('DRY', uid, title, body); continue; }
  const res = await admin.messaging().sendEachForMulticast({
    tokens,
    notification: { title, body },
    webpush: { notification: { icon: SITE + 'icon-192.png', badge: SITE + 'icon-192.png' }, fcmOptions: { link: SITE } }
  });
  sent += res.successCount;
  const bad = res.responses.map((r, i) => !r.success && /registration-token-not-registered|invalid-registration-token|invalid-argument/.test(r.error?.code || '') ? tokens[i] : null).filter(Boolean);
  if (bad.length) { removed += bad.length; await ud.ref.update({ tokens: admin.firestore.FieldValue.arrayRemove(...bad) }); }
}
console.log(`date ${today.toISOString().slice(0, 10)} · users ${queue.size} · sent ${sent} · removed tokens ${removed}`);
