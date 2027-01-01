// Разовые админ-задачи: TASK=inspect (сводка по группам) или TASK=import (перенос зелёных отметок из таблиц).
// В лог выводятся только номера и количества — без имён участниц.
import admin from 'firebase-admin';
admin.initializeApp({ credential: admin.credential.applicationDefault(), projectId: 'hatm-group' });
const db = admin.firestore();
const TASK = process.env.TASK || 'inspect';

const now = new Date();
const idx = (y, m, d) => (y * 12 + m) * 3 + (d <= 10 ? 0 : d <= 20 ? 1 : 2);
const pi = idx(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
const curH = g => { if (!g.baseDate) return -1; const [y, mo, da] = g.baseDate.split('-').map(Number); return (g.baseH || 1) + pi - idx(y, mo - 1, da); };

const groups = (await db.collection('groups').get()).docs;
for (const gd of groups) {
  const g = gd.data(), m = g.members || [];
  const marks = (await gd.ref.collection('marks').count().get()).data().count;
  console.log(`GROUP ${gd.id} | current hatm ${curH(g)} | names ${m.filter(x => x && x.name).length} | linked ${m.filter(x => x && (x.uid || x.uid2)).length} | marks ${marks}`);
}

if (TASK === 'rename') {
  const MAP = { 'Куран Хатм 2-топ': 'Куран хатым 2-топ', 'Kuran Hatm 2': 'Куран хатым 3-топ' };
  for (const gd of groups) { const nm = (gd.data().name || '').trim(); if (MAP[nm]) { await gd.ref.update({ name: MAP[nm] }); console.log(`RENAMED ${gd.id}`); } }
}

if (TASK === 'import') {
  // Зелёные клетки из таблиц: [номер хатма, номер места]. Группа определяется по текущему номеру хатма.
  const SETS = [
    { hatm: 16, marks: [[16, 4], [16, 6], [16, 10], [16, 13], [16, 27], [17, 13], [17, 27], [18, 27], [19, 27], [20, 27], [21, 27]] },
    { hatm: 1, marks: [[1, 1], [1, 3], [1, 4], [1, 5], [1, 6], [1, 7], [1, 8], [1, 9], [1, 10], [1, 11], [1, 12], [1, 13], [1, 14], [1, 16], [1, 18], [1, 24], [2, 1], [2, 30], [3, 1]] }
  ];
  for (const set of SETS) {
    const found = groups.filter(d => [set.hatm, set.hatm + 1].includes(curH(d.data())) && (d.data().members || []).some(x => x && x.name));
    if (found.length !== 1) { console.log(`SKIP hatm ${set.hatm}: groups found ${found.length}`); continue; }
    const gd = found[0], m = gd.data().members;
    let n = 0;
    for (const [h, p] of set.marks) {
      const ref = gd.ref.collection('marks').doc(`h${h}_p${p}`);
      if ((await ref.get()).exists) continue;
      await ref.set({ h, p, half: 0, at: Date.now(), by: 'import', u: m[p - 1]?.uid || null, src: 'sheet' });
      n++;
    }
    console.log(`IMPORT ${gd.id}: added ${n}`);
  }
}
