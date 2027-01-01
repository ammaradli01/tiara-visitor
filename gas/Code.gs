/**
 * Tiara Imperio visitor system: Google side (database, email passes, photo reading).
 * The screens are on GitHub Pages (SITE). This script only answers them.
 * Install: paste Code + Qr + manifest, run setup() once, then deploy as a Web app
 * (Execute as: Me, Access: Anyone).
 */
const SITE = 'https://tiaraimperio.github.io/tiara-visitor/';
const TZ = 'Asia/Kuala_Lumpur';
const UNITS = {"A-05":["02","03","03A","05","06","07","08","09","10","11","12"],"A-06":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-07":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-08":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-09":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-10":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-11":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-12":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-13":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-13A":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-15":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-16":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-17":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16"],"A-18":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16"],"A-19":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-20":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-21":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-22":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-23":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-23A":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-25":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-26":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-27":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-28":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-29":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-30":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-31":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20"],"A-32":["01","02","03","03A","05","06","07","08","09","10"],"B-06":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20","21","22","23","23A","25"],"B-07":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20","21","22","23","23A","25"],"B-08":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20","21","22","23","23A","25"],"B-09":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20","21","22","23","23A","25"],"B-10":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20","21","22","23","23A","25"],"B-11":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20","21","22","23","23A","25"],"B-12":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20","21","22","23","23A","25"],"B-13":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20","21","22","23","23A","25"],"B-13A":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20","21","22","23","23A","25"],"B-15":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20","21","22","23","23A","25"],"B-16":["01","02","03","03A","05","06","07","08","09","10","11","12","13","13A","15","16","17","18","19","20","21","22","23","23A","25"]};
const PLACES = ['Management Office', 'Global Ark International School'];
const TABS = {
  'Visitors': ['Code', 'Time In', 'Time Out', 'Status', 'Name', 'NRIC / Passport', 'Contact', 'Vehicle No', 'Unit', 'Visitor Type', 'Parking Bay', 'Overnight', 'Remark', 'Source', 'Recorded By', 'Closed By', 'Queue No', 'Key', 'Card No', 'Email'],
  'Short Stay': ['Code', 'Created', 'Status', 'Unit', 'Limit', 'Guest', 'NRIC / Passport', 'Vehicle No', 'Email', 'Booking ID', 'Check In', 'Check Out', 'First Checked', 'Inside', 'Last Movement', 'Last Guard', 'Emails Sent', 'Key', 'Host Key', 'Card No', 'People', 'People In'],
  'Movements': ['Time', 'Code', 'Unit', 'Guest', 'Direction', 'Guard', 'People'],
  'Passes': ['No', 'Code', 'Type', 'Status', 'Ref', 'Name', 'Unit', 'Vehicle No', 'Given', 'Given By'],
  'Pass Log': ['Time', 'No', 'Type', 'Action', 'Name', 'Unit', 'Vehicle No', 'Guard'],
  'Permits': ['Id', 'Unit', 'From', 'To', 'Added', 'Pages'],
  'Permit Files': ['Id', 'Page', 'Part', 'Data'],
  'Watch List': ['Match', 'Instruction', 'Added'],
  'Hosts': ['Unit', 'Host Name', 'Email'],
  'Guards': ['Name', 'Shift'],
  'Devices': ['Id', 'Role', 'Name', 'Token Hash', 'Created', 'Last Seen', 'Active', 'Guard'],
  'Settings': ['Name', 'Value', 'What it does'],
};
const TIMES = ['Time In', 'Time Out', 'Created', 'First Checked', 'Last Movement', 'Time', 'Added', 'Last Seen', 'Given'];
const TYPES = ['Visitor / family', 'Delivery', 'E-hailing', 'Home services', 'Contractor', 'Mover', 'Others', 'Short-stay guest', 'Airbnb guest'];
const BAYS = ['Visitor parking', 'Motorcycle parking', 'Drop-off only', 'Loading area'];

// ---------------------------------------------------------------- set up
function setup() {
  const ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone(TZ);
  Object.keys(TABS).forEach(n => {
    const sh = sheet_(n);
    const last = TABS[n].length; if (String(sh.getRange(1, last).getValues()[0][0]) !== TABS[n][last - 1]) { sh.getRange(1, last).setValues([[TABS[n][last - 1]]]).setFontWeight('bold').setBackground('#40145b').setFontColor('#ffffff'); sh.getRange(2, last, sh.getMaxRows() - 1, 1).setNumberFormat('@'); }
    if (n === 'Permit Files' || n === 'Devices') sh.hideSheet();
  });
  const have = read_('Settings').map(r => r.Name);
  [['OFFICE_PIN', String(num_(6)), 'PIN for the Office screen. Change it here any time.'],
   ['OFFICE_PHONE', '03-8733 7032', 'Shown to guards and in emails'],
   ['SECURITY_PHONE', '017-829 8311', 'Shown in emails'],
   ['LISTED_UNITS_ONLY', 'NO', 'YES = only units in the Hosts tab get a short-stay pass'],
   ['KEEP_DAYS', '', 'Delete visitor and short-stay records after this many days. Empty = keep.'],
  ].forEach(r => { if (have.indexOf(r[0]) < 0) add_('Settings', { 'Name': r[0], 'Value': r[1], 'What it does': r[2] }); });
  if (!read_('Guards').length) ['Guard 1', 'Guard 2'].forEach((g, i) => add_('Guards', { Name: g, Shift: i ? 'Night' : 'Day' }));
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'nightly').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('nightly').timeBased().everyDays(1).atHour(1).inTimezone(TZ).create();
}

/** Runs every night: removes old permits and their files, closes waiting entries, applies KEEP_DAYS. */
function nightly() {
  const today = day_(new Date());
  const gone = read_('Permits').filter(p => p.To < today).map(p => p.Id);
  gone.forEach(dropPermit_);
  const live = {}; read_('Permits').forEach(p => live[p.Id] = 1);
  drop_('Permit Files', r => !live[r.Id]);
  read_('Visitors', 3000).filter(v => v.Status === 'Waiting' && Date.now() - ms_(v['Time In']) > 36e5).forEach(v => set_('Visitors', v._r, { Status: 'Expired' }));
  const keep = Number(setting_('KEEP_DAYS')) || 0;
  if (keep > 0) {
    const cut = Date.now() - keep * 864e5;
    drop_('Visitors', r => ms_(r['Time In']) < cut && r.Status !== 'Inside');
    drop_('Short Stay', r => ms_(r.Created) < cut && r.Inside !== 'Yes' && r['Check Out'] < day_(new Date(cut)));
    drop_('Movements', r => ms_(r.Time) < cut); drop_('Pass Log', r => ms_(r.Time) < cut);
  }
}

// ---------------------------------------------------------------- web
function doGet() {
  return HtmlService.createHtmlOutput('<p style="font:18px Arial;padding:30px">Tiara Imperio visitor system: <a target="_top" href="' + SITE + '">open</a></p>');
}

function doPost(e) {
  let out;
  try {
    const q = JSON.parse(e.postData.contents), c = CacheService.getScriptCache();
    const act = ACTIONS[q.a];
    if (!act) throw err_('bad');
    const ridKey = q.rid && act.write ? 'rid' + txt_(q.rid, 40) : '';
    const old = ridKey && c.get(ridKey);
    if (old) return json_(JSON.parse(old));
    const who = act.role ? auth_(q.t, act.role) : null;
    if (who && who.name) q.by = who.name;
    let lock = null;
    if (act.write) { lock = LockService.getScriptLock(); if (!lock.tryLock(25000)) throw err_('busy'); }
    try {
      const again = ridKey && c.get(ridKey);
      if (again) return json_(JSON.parse(again));
      out = Object.assign({ ok: true }, act.run(q, who));
      if (act.write) { SpreadsheetApp.flush(); const s = JSON.stringify(out); if (ridKey && s.length < 90000) c.put(ridKey, s, 600); }
    } finally { if (lock) lock.releaseLock(); }
  } catch (x) {
    if (!x.code) console.error(x && x.stack || x);
    out = { ok: false, e: x.code || 'server', d: x.detail };
  }
  return json_(out);
}

const ACTIONS = {
  // ---- anyone
  walk: { write: true, run: q => {
    rate_('walk', 150);
    const v = person_(q), mail = q.mail ? mail_(q.mail) : '', key = Utilities.getUuid(), today = day_(new Date());
    const n = read_('Visitors', 600).filter(r => r['Queue No'] && day_(r['Time In']) === today).length + 1;
    add_('Visitors', { Code: '', 'Time In': new Date(), Status: 'Waiting', Name: v.name, 'NRIC / Passport': v.ic, Contact: v.tel, 'Vehicle No': plate_(q.plate), Unit: v.unit, 'Visitor Type': v.type, Overnight: 'No', Source: 'Walk-in QR', 'Queue No': String(n), Key: key, Email: mail });
    return { key: key, no: n };
  } },
  walkStatus: { run: q => {
    const r = read_('Visitors', 800).find(x => x.Key && x.Key === q.key);
    if (!r) return { st: 'Expired' };
    const late = r.Status === 'Waiting' && Date.now() - ms_(r['Time In']) > 18e5;
    return { st: late ? 'Expired' : r.Status, code: r.Status === 'Inside' || r.Code && again_(r) ? r.Code : '', no: r['Queue No'], car: !!r['Vehicle No'], pass: r['Card No'] || '' };
  } },
  stay: { write: true, run: q => {
    rate_('stay', 60);
    const v = person_(q), mail = mail_(q.mail), from = date_(q.from), to = date_(q.to), today = day_(new Date());
    if (!UNITS_()[v.unit]) throw err_('unit');
    if (from < add1_(today, -30) || to <= from || to < today || to > add1_(from, 90)) throw err_('dates');
    if (setting_('LISTED_UNITS_ONLY').toUpperCase() === 'YES' && !read_('Hosts').some(h => h.Unit === v.unit)) throw err_('unlisted');
    const book = String(q.book || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(-5); if (book.length < 5) throw err_('book');
    const limit = Number(q.size) === 6 ? 6 : 4, people = Math.min(limit, Math.max(1, Math.floor(Number(q.people)) || 1));
    const same = read_('Short Stay').filter(s => s.Status === 'Active' && s.Unit === v.unit && s['Check In'] < to && s['Check Out'] > from);
    const mine = same.find(s => s['NRIC / Passport'] === v.ic);
    const taken = same.reduce((n, x) => n + (x === mine ? 0 : people_(x)), 0);
    if (taken + people > limit && !(mine && mine['First Checked'])) throw err_('full', { n: taken, max: limit });
    if (mine) {
      if (!mine['First Checked']) { set_('Short Stay', mine._r, { Email: mail, Guest: v.name, 'Vehicle No': plate_(q.plate), 'Booking ID': book, 'Check In': from, 'Check Out': to, People: String(people) }); }
      const now = row_('Short Stay', mine._r), sent = sendPass_(now);
      return { key: now['First Checked'] ? '' : now.Key, mail: now['First Checked'] ? hideMail_(now.Email) : now.Email, sent: sent, code: '' };
    }
    const s = { Code: code_(), Created: new Date(), Status: 'Active', Unit: v.unit, Limit: String(limit), Guest: v.name, 'NRIC / Passport': v.ic, 'Vehicle No': plate_(q.plate), Email: mail, 'Booking ID': book, 'Check In': from, 'Check Out': to, Inside: 'No', People: String(people), 'People In': '0', 'Emails Sent': '0', Key: Utilities.getUuid(), 'Host Key': Utilities.getUuid() };
    s._r = add_('Short Stay', s);
    const sent = sendPass_(s);
    sendHost_(s);
    return { key: s.Key, mail: mail, sent: sent, code: sent ? '' : s.Code };
  } },
  stayFix: { write: true, run: q => {
    rate_('stay', 60);
    const s = read_('Short Stay', 1500).find(x => x.Key && x.Key === q.key);
    if (!s || s['First Checked'] || s.Status !== 'Active') throw err_('gone');
    set_('Short Stay', s._r, { Email: mail_(q.mail) });
    const now = row_('Short Stay', s._r), sent = sendPass_(now);
    return { key: now.Key, mail: now.Email, sent: sent, code: '' };
  } },
  host: { run: q => { const s = host_(q.key); return { unit: s.Unit, guest: s.Guest, from: s['Check In'], to: s['Check Out'], st: s.Status }; } },
  hostCancel: { write: true, run: q => { const s = host_(q.key); if (s.Status === 'Active') set_('Short Stay', s._r, { Status: 'Cancelled by host' }); return {}; } },

  // ---- sign in
  login: { write: true, run: q => { tries_(); if (String(q.pin || '') !== setting_('OFFICE_PIN') || !setting_('OFFICE_PIN')) { tries_(true); throw err_('pin'); } return device_('office', 'Office'); } },
  pair: { write: true, run: q => {
    tries_();
    const c = CacheService.getScriptCache(), k = 'pair' + String(q.code || '').replace(/\D/g, ''), n = c.get(k);
    if (!n) { tries_(true); throw err_('pin'); }
    c.remove(k); const own = n.slice(0, 2) === 'G:', name = n.slice(2); return Object.assign(device_('guard', name, own ? name : ''), { me: own ? name : '' });
  } },

  // ---- guard post
  gstate: { role: 'guard', run: (q, w) => {
    const now = Date.now(), today = day_(new Date()), v = read_('Visitors', 3000);
    const ps = read_('Passes'), held = held_(ps); return { passes: true, pk: ps.map(p => ({ no: p.No, type: p.Type, st: p.Status, ref: p.Ref, at: ms_(p.Given), plate: p['Vehicle No'], h: hash_(p.Code).slice(0, 16) })), // lets the phone recognise a pass at once; the codes themselves stay here
      gone: v.filter(r => r.Status.indexOf('Left') === 0 && again_(r)).map(visitor_), today: today, now: now, phone: setting_('OFFICE_PHONE'), guards: guards_(), me: w.name,
      inside: v.filter(r => r.Status === 'Inside').map(visitor_),
      queue: v.filter(r => r.Status === 'Waiting' && now - ms_(r['Time In']) < 18e5).map(r => ({ key: r.Key, no: r['Queue No'], name: r.Name, ic: r['NRIC / Passport'], tel: r.Contact, unit: r.Unit, type: r['Visitor Type'], mail: r.Email || '', plate: r['Vehicle No'] || '' })),
      stays: read_('Short Stay', 3000).filter(s => s.Inside === 'Yes' || held[s.Code] || s['Check Out'] >= today).filter(s => s.Status === 'Active' || s.Inside === 'Yes' || held[s.Code] || s['Check In'] <= today).map(s => Object.assign(stay_(s, !s['First Checked']), { cards: held[s.Code] || [] })),
      permits: read_('Permits').filter(p => p.To >= today).map(permit_), watch: read_('Watch List').map(w => ({ k: w.Match, m: w.Instruction })) };
  } },
  ocr: { role: 'guard', run: q => { rate_('ocr', 400); const text = readPhoto_(q.img); return q.kind === 'plate' ? { plate: findPlate_(text) } : findId_(text); } },
  // unit, IC and name are checked while the pass camera is open, so a mistake shows before a pass is given
  check: { role: 'guard', run: q => { person_(q); return {}; } },
  enter: { role: 'guard', write: true, run: (q, w) => {
    const refuse = !!q.refuse, v = refuse ? loose_(q) : person_(q);
    const o = { Code: code_(), 'Time In': new Date(), Status: refuse ? 'Refused' : 'Inside', Name: v.name, 'NRIC / Passport': v.ic, Contact: v.tel, 'Vehicle No': plate_(q.plate), Unit: v.unit, 'Visitor Type': v.type, 'Parking Bay': BAYS.indexOf(q.bay) >= 0 ? q.bay : '', Overnight: q.night ? 'Yes' : 'No', Remark: txt_(q.rem, 200), Source: q.key ? 'Walk-in QR' : q.plate ? 'Guard post, vehicle' : 'Guard post, on foot', 'Recorded By': txt_(q.by, 40), 'Card No': '' };
    if (!refuse && q.mail) o.Email = mail_(q.mail);
    const p = q.pass && !refuse ? free_(q.pass, passKind_(v.type)) : null; if (p) o['Card No'] = p.No;
    if (q.key) {
      const r = read_('Visitors', 800).find(x => x.Key === q.key);
      if (!r || r.Status !== 'Waiting') throw err_('gone');
      set_('Visitors', r._r, o);
    } else add_('Visitors', o);
    if (p) give_(p, o.Code, v.name, v.unit, o['Vehicle No'], o['Recorded By']);
    return { v: visitor_(o), sent: o.Email ? sendWalk_(o) : null, mail: hideMail_(o.Email || '') };
  } },
  // the emailed pass of a visitor on foot is shown at the guard house: who is it, and may they come in again today?
  code: { role: 'guard', run: q => {
    const r = read_('Visitors', 3000).filter(x => x.Code && x.Code === String(q.code) && x.Status !== 'Refused').pop();
    return r ? { v: visitor_(r), again: again_(r) } : {};
  } },
  // a wrong category is put right from the visitor's details; the remark keeps what it was and who changed it
  retype: { role: 'guard', write: true, run: q => {
    const r = read_('Visitors', 3000).filter(x => x.Code && x.Code === String(q.code) && x.Status === 'Inside').pop(), to = String(q.type || '');
    if (!r) throw err_('gone'); if (TYPES.indexOf(to) < 0) throw err_('bad');
    if (to !== r['Visitor Type']) { const rem = [r.Remark, 'Type changed from ' + r['Visitor Type'] + ' to ' + to + ' by ' + txt_(q.by, 40)].filter(String).join('. ').slice(-400); set_('Visitors', r._r, { 'Visitor Type': to, Remark: rem }); r['Visitor Type'] = to; r.Remark = rem; }
    return { v: visitor_(r) };
  } },
  again: { role: 'guard', write: true, run: q => {
    const r = read_('Visitors', 3000).filter(x => x.Code && x.Code === String(q.code) && x.Status !== 'Refused').pop(), by = txt_(q.by, 40);
    if (!r || !again_(r)) throw err_('gone');
    if (r.Status === 'Inside') set_('Visitors', r._r, { Status: 'Left, time not recorded', 'Closed By': by });
    const o = Object.assign({}, r, { 'Time In': new Date(), 'Time Out': '', Status: 'Inside', Remark: 'Came in again', 'Recorded By': by, 'Closed By': '', 'Queue No': '', Key: '' }); delete o._r;
    // after leaving, the car pass was handed back: a new one is given if they drive in, none if they walk in
    const p = r.Status !== 'Inside' && q.pass ? free_(q.pass, passKind_(r['Visitor Type'])) : null;
    if (r.Status !== 'Inside') { o['Card No'] = p ? p.No : ''; if (q.foot) o['Vehicle No'] = ''; }
    add_('Visitors', o); if (p) give_(p, o.Code, o.Name, o.Unit, o['Vehicle No'], by);
    return { v: visitor_(o) };
  } },
  // a physical pass is scanned: is it ours, and who has it?
  pass: { role: 'guard', run: q => {
    const p = pass_(q.pass); if (!p || p.Status === 'Cancelled') return { st: 'bad', no: p ? p.No : '' };
    const o = { no: p.No, type: p.Type, st: p.Status === 'Free' ? 'free' : 'out', name: p.Name, unit: p.Unit, plate: p['Vehicle No'], at: ms_(p.Given) };
    if (p.Status === 'Free') return o;
    const v = visit_(p.Ref); if (v) { o.v = visitor_(v); if (v.Status !== 'Inside') o.st = 'ended'; return o; }
    const s = read_('Short Stay', 3000).find(r => r.Code === p.Ref); if (s) { o.s = s.Code; if (s.Inside !== 'Yes' && (s.Status !== 'Active' || s['Check Out'] <= day_(new Date()))) o.st = 'ended'; } else o.st = 'ended';
    return o;
  } },
  passStay: { role: 'guard', write: true, run: q => {
    const s = read_('Short Stay', 3000).find(x => x.Code === String(q.code)); if (!s || s.Status !== 'Active') throw err_('gone');
    const p = free_(q.pass, 'S'); give_(p, s.Code, s.Guest, s.Unit, plate_(q.plate) || s['Vehicle No'], txt_(q.by, 40)); return { no: p.No };
  } },
  // the stay is over: everyone is out, the emailed pass ends and the car passes are taken back (q.got = the numbers handed in)
  stayEnd: { role: 'guard', write: true, run: q => {
    const s = read_('Short Stay', 3000).find(x => x.Code === String(q.code)); if (!s || s.Status === 'Checked out') throw err_('gone');
    const now = new Date(), by = txt_(q.by, 40), n = in_(s), o = { Inside: 'No', 'People In': '0', 'Last Movement': now, 'Last Guard': by };
    if (s.Status === 'Active') o.Status = 'Checked out';
    set_('Short Stay', s._r, o);
    read_('Passes').filter(p => p.Ref === s.Code && p.Status === 'Out').forEach(p => { if ((q.got || []).indexOf(p.No) >= 0) back_(p, by); else { set_('Passes', p._r, { Status: 'Missing' }); plog_(p, 'Not returned', by); } });
    add_('Movements', { Time: now, Code: s.Code, Unit: s.Unit, Guest: s.Guest, Direction: 'Check out', Guard: by, People: String(n) });
    return {};
  } },
  passBack: { role: 'guard', write: true, run: q => { const p = read_('Passes').find(x => x.No === String(q.no)); if (!p || p.Status === 'Cancelled') throw err_('gone'); if (p.Status !== 'Free') back_(p, txt_(q.by, 40)); return {}; } },
  out: { role: 'guard', write: true, run: q => {
    const r = read_('Visitors', 3000).find(x => x.Code === String(q.code) && x.Status === 'Inside');
    if (!r) throw err_('gone');
    set_('Visitors', r._r, q.unknown ? { Status: 'Left, time not recorded', 'Closed By': txt_(q.by, 40) } : { Status: 'Left', 'Time Out': new Date(), 'Closed By': txt_(q.by, 40) });
    const p = r['Card No'] && read_('Passes').find(x => x.No === r['Card No'] && x.Ref === r.Code && x.Status === 'Out');
    if (p) { if (q.kept) { set_('Passes', p._r, { Status: 'Missing' }); plog_(p, 'Not returned', txt_(q.by, 40)); } else back_(p, txt_(q.by, 40)); }
    return {};
  } },
  move: { role: 'guard', write: true, run: q => {
    const s = read_('Short Stay', 3000).find(x => x.Code === String(q.code));
    if (!s) throw err_('gone');
    const dir = q.dir === 'in' ? 'In' : 'Out';
    const all = people_(s), was = in_(s), most = dir === 'In' ? all - was : was, n = Math.min(most, Math.max(1, Math.floor(Number(q.n)) || most)), left = dir === 'In' ? was + n : was - n; // one pass for the whole group
    if (dir === 'In' && (most < 1 || s.Status !== 'Active' || !open_(s))) throw err_('gone');
    if (dir === 'Out' && s.Inside !== 'Yes') throw err_('gone');
    const now = new Date(), by = txt_(q.by, 40), o = { Inside: left > 0 ? 'Yes' : 'No', 'People In': String(left), 'Last Movement': now, 'Last Guard': by };
    if (!s['First Checked']) o['First Checked'] = now;
    set_('Short Stay', s._r, o);
    add_('Movements', { Time: now, Code: s.Code, Unit: s.Unit, Guest: s.Guest, Direction: dir, Guard: by, People: String(n) });
    return { in: left };
  } },
  permitFile: { role: 'guard', run: q => {
    const pages = {};
    read_('Permit Files').filter(r => r.Id === q.id).forEach(r => { (pages[r.Page] = pages[r.Page] || [])[Number(r.Part)] = r.Data; });
    return { pages: Object.keys(pages).sort((a, b) => a - b).map(k => pages[k].join('')) };
  } },

  // ---- office
  ostate: { role: 'office', run: q => {
    const from = date_(q.from), to = date_(q.to), today = day_(new Date());
    return { today: today, now: Date.now(), passes: read_('Passes').map(p => ({ no: p.No, type: p.Type, st: p.Status, name: p.Name, unit: p.Unit, plate: p['Vehicle No'], at: ms_(p.Given) })), plog: read_('Pass Log', 3000).filter(x => day_(x.Time) === today).map(x => ({ no: x.No, type: x.Type, a: x.Action })),
      log: read_('Visitors').filter(r => { const d = day_(r['Time In']); return d >= from && d <= to && r.Status !== 'Waiting' && r.Status !== 'Expired' || r.Status === 'Inside'; }).map(r => Object.assign(visitor_(r), { ic: r['NRIC / Passport'] })),
      stays: read_('Short Stay').filter(s => s['Check Out'] >= from || s.Inside === 'Yes').map(s => Object.assign(stay_(s, true), { mail: s.Email })),
      permits: read_('Permits').filter(p => p.To >= today).map(permit_), watch: read_('Watch List').map(w => ({ k: w.Match, m: w.Instruction })),
      guards: guards_(), hosts: read_('Hosts').map(h => ({ unit: h.Unit, name: h['Host Name'], mail: h.Email })), listed: setting_('LISTED_UNITS_ONLY').toUpperCase() === 'YES',
      devices: read_('Devices').filter(d => d.Active === 'Yes' && d.Role === 'guard').map(d => ({ id: d.Id, name: d.Name, own: !!d.Guard, seen: ms_(d['Last Seen']) })), quota: MailApp.getRemainingDailyQuota() };
  } },
  permitAdd: { role: 'office', write: true, run: q => {
    const unit = unit_(q.unit), from = date_(q.from), to = date_(q.to), today = day_(new Date());
    if (!UNITS_()[unit]) throw err_('unit');
    if (to < from || to < today) throw err_('dates');
    const pages = (q.pages || []).slice(0, 10);
    if (!pages.length || pages.join('').length > 45e5 || pages.some(p => !/^[A-Za-z0-9+/=]+$/.test(p))) throw err_('file');
    const id = Utilities.getUuid(), rows = [];
    pages.forEach((p, i) => { for (let k = 0, n = 0; k < p.length; k += 45000, n++) rows.push([id, String(i + 1), String(n), p.slice(k, k + 45000)]); });
    const sh = SpreadsheetApp.getActive().getSheetByName('Permit Files'), at = sh.getLastRow() + 1;
    if (at + rows.length > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), rows.length + 50);
    sh.getRange(at, 1, rows.length, 4).setNumberFormat('@').setValues(rows);
    add_('Permits', { Id: id, Unit: unit, From: from, To: to, Added: new Date(), Pages: String(pages.length) });
    return {};
  } },
  passOff: { role: 'office', write: true, run: q => { const p = read_('Passes').find(x => x.No === String(q.no)); if (!p) throw err_('gone'); set_('Passes', p._r, { Status: q.on ? 'Free' : 'Cancelled', Ref: '', Name: '', Unit: '', 'Vehicle No': '', Given: '', 'Given By': '' }); plog_(p, q.on ? 'In use again' : 'Cancelled', 'Office'); return {}; } },
  permitDel: { role: 'office', write: true, run: q => { dropPermit_(q.id); return {}; } },
  watchAdd: { role: 'office', write: true, run: q => { const k = txt_(q.k, 40).toUpperCase(), m = txt_(q.m, 300); if (!k || !m) throw err_('bad'); add_('Watch List', { Match: k, Instruction: m, Added: new Date() }); return {}; } },
  watchDel: { role: 'office', write: true, run: q => { drop_('Watch List', r => r.Match === q.k && r.Instruction === q.m); return {}; } },
  guards: { role: 'office', write: true, run: q => {
    const n = (q.names || []).map(x => ({ Name: txt_(x.n, 40), Shift: x.s === 'Night' ? 'Night' : 'Day' })).filter(x => x.Name).slice(0, 40); if (!n.length) throw err_('bad');
    drop_('Guards', () => true); n.forEach(x => add_('Guards', x)); return {};
  } },
  hostAdd: { role: 'office', write: true, run: q => { const u = unit_(q.unit); if (!UNITS_()[u]) throw err_('unit'); const m = mail_(q.mail); drop_('Hosts', r => r.Unit === u); add_('Hosts', { Unit: u, 'Host Name': txt_(q.name, 80), Email: m }); return {}; } },
  hostDel: { role: 'office', write: true, run: q => { drop_('Hosts', r => r.Unit === q.unit); return {}; } },
  listed: { role: 'office', write: true, run: q => { const r = read_('Settings').find(x => x.Name === 'LISTED_UNITS_ONLY'); set_('Settings', r._r, { Value: q.on ? 'YES' : 'NO' }); return {}; } },
  stayCancel: { role: 'office', write: true, run: q => { const s = read_('Short Stay').find(x => x.Code === String(q.code) && x.Status === 'Active'); if (!s) throw err_('gone'); set_('Short Stay', s._r, { Status: 'Cancelled by office' }); return {}; } },
  pairCode: { role: 'office', write: true, run: q => { const n = String(num_(8)), g = txt_(q.guard, 40); if (g && !guards_().some(x => x.n === g)) throw err_('gone'); CacheService.getScriptCache().put('pair' + n, g ? 'G:' + g : 'T:Guard post tablet', 900); return { code: n }; } },
  deviceDel: { role: 'office', write: true, run: q => { const d = read_('Devices').find(x => x.Id === q.id); if (d) { set_('Devices', d._r, { Active: 'No' }); CacheService.getScriptCache().remove('tok' + d['Token Hash']); } return {}; } },
};

// ---------------------------------------------------------------- shapes sent to the screens
function guards_() { return read_('Guards').map(g => ({ n: g.Name, s: g.Shift === 'Night' ? 'Night' : 'Day' })); }
function mask_(s) { return s ? '•••• ' + String(s).slice(-4) : ''; }
function visitor_(r) { return { code: r.Code, at: ms_(r['Time In']), out: ms_(r['Time Out']), st: r.Status, name: r.Name, ic: mask_(r['NRIC / Passport']), tel: r.Contact || '', plate: r['Vehicle No'] || '', unit: r.Unit, type: r['Visitor Type'], bay: r['Parking Bay'] || '', night: r.Overnight === 'Yes', rem: r.Remark || '', src: r.Source, by: r['Recorded By'], close: r['Closed By'] || '', card: r['Card No'] || '' }; }
function visit_(code) { return read_('Visitors', 3000).filter(r => r.Code === code).pop(); } // the latest entry with this code
// an emailed visitor pass is good for the day it was given (the next day too when overnight was allowed)
function again_(r) { const d = day_(r['Time In']), t = day_(new Date()); return (r.Status === 'Inside' || r.Status.indexOf('Left') === 0) && (d === t || r.Overnight === 'Yes' && add1_(d, 1) === t); }
function people_(s) { return Math.max(1, Number(s.People) || 1); }
function in_(s) { return s.Inside !== 'Yes' ? 0 : Math.max(1, Number(s['People In']) || 1); }
function stay_(s, full) { return { n: people_(s), in: in_(s), code: s.Code, unit: s.Unit, name: s.Guest, ic: full ? s['NRIC / Passport'] : mask_(s['NRIC / Passport']), plate: s['Vehicle No'] || '', book: s['Booking ID'], from: s['Check In'], to: s['Check Out'], st: s.Status, ok: !!s['First Checked'], inside: s.Inside === 'Yes', first: ms_(s['First Checked']), last: ms_(s['Last Movement']), lastBy: s['Last Guard'] || '' }; }
function permit_(p) { return { id: p.Id, unit: p.Unit, from: p.From, to: p.To, at: ms_(p.Added), n: Number(p.Pages) }; }
function open_(s) { const n = new Date(), d = day_(n); return d >= s['Check In'] && (d < s['Check Out'] || d === s['Check Out'] && Number(Utilities.formatDate(n, TZ, 'H')) < 12); }
function dropPermit_(id) { drop_('Permit Files', r => r.Id === id); drop_('Permits', r => r.Id === id); }
function host_(k) { const s = k && read_('Short Stay', 3000).find(x => x['Host Key'] === k); if (!s) throw err_('gone'); return s; }

// ---------------------------------------------------------------- checks
function err_(code, detail) { const e = new Error(code); e.code = code; e.detail = detail; return e; }
function txt_(s, n) { return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/^[\s=+\-@']+/, '').trim().slice(0, n || 100); }
function tel_(s) { return String(s || '').replace(/[^\d\s-]/g, '').trim().slice(0, 25); }
function plate_(s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12).replace(/^([A-Z]+)(\d+)/, '$1 $2'); }
// ---- physical passes. The QR holds a random code; the number and the holder are only in the sheet.
function pass_(c) { c = String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); return c.length >= 8 ? read_('Passes').find(p => p.Code === c) : null; }
function passKind_(t) { return t === 'Contractor' || t === 'Mover' || t === 'Home services' ? 'C' : t === 'Short-stay guest' || t === 'Airbnb guest' ? 'S' : 'V'; }
function free_(c, want) {
  const p = pass_(c); if (!p || p.Status === 'Cancelled') throw err_('pbad');
  if (p.Type !== want) throw err_('ptype', { no: p.No, want: want });
  if (p.Status === 'Out') { const v = visit_(p.Ref); if (!v || v.Status === 'Inside') throw err_('pused', { no: p.No, name: p.Name, unit: p.Unit }); }
  if (p.Status !== 'Free') back_(p, 'Found again');
  return p;
}
function plog_(p, a, by, o) { o = o || { Name: p.Name, Unit: p.Unit, 'Vehicle No': p['Vehicle No'] }; add_('Pass Log', Object.assign({ Time: new Date(), No: p.No, Type: p.Type, Action: a, Guard: by }, o)); }
function give_(p, ref, name, unit, plate, by) { const o = { Name: name, Unit: unit, 'Vehicle No': plate }; set_('Passes', p._r, Object.assign({ Status: 'Out', Ref: ref, Given: new Date(), 'Given By': by }, o)); plog_(p, 'Given', by, o); }
function back_(p, by) { set_('Passes', p._r, { Status: 'Free', Ref: '', Name: '', Unit: '', 'Vehicle No': '', Given: '', 'Given By': '' }); plog_(p, 'Returned', by); }
function held_(ps) { const o = {}; ps.forEach(p => { if (p.Status === 'Out' && p.Ref) (o[p.Ref] = o[p.Ref] || []).push(p.No); }); return o; }
function unit_(s) {
  s = txt_(s, 40);
  const m = s.toUpperCase().match(/^([A-C])[\s-]*(\d{1,2}[A-Z]?)[\s-]+(\d{1,2}[A-Z]?)$/) || s.toUpperCase().match(/^([A-C])(\d{2}[A-Z]?)(\d{2}[A-Z]?)$/), z = x => x.replace(/^\d(?!\d)/, d => '0' + d);
  return m ? m[1] + '-' + z(m[2]) + '-' + z(m[3]) : s;
}
function UNITS_() { if (!UNITS_.m) { UNITS_.m = {}; Object.keys(UNITS).forEach(f => UNITS[f].forEach(n => UNITS_.m[f + '-' + n] = 1)); } return UNITS_.m; }
function ic_(s) {
  const d = String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (/^\d{12}$/.test(d) && +d.slice(2, 4) >= 1 && +d.slice(2, 4) <= 12 && +d.slice(4, 6) >= 1 && +d.slice(4, 6) <= 31) return d.slice(0, 6) + '-' + d.slice(6, 8) + '-' + d.slice(8);
  return /^(?=.*\d)(?=.*[A-Z])[A-Z0-9]{6,15}$/.test(d) ? d : '';
}
function loose_(q) { return { name: txt_(q.name, 80).toUpperCase() || '-', ic: ic_(q.ic), tel: tel_(q.tel), unit: unit_(q.unit), type: TYPES.indexOf(q.type) >= 0 ? q.type : TYPES[0] }; }
function person_(q) {
  const v = loose_(q);
  if (v.name === '-') throw err_('name');
  if (!v.ic) throw err_('ic');
  if (!UNITS_()[v.unit] && PLACES.indexOf(v.unit) < 0) throw err_('unit');
  return v;
}
function mail_(s) { s = String(s || '').trim().toLowerCase(); if (s.length > 120 || !/^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/.test(s)) throw err_('mail'); return s; }
function date_(s) { if (!/^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(String(s))) throw err_('dates'); return s; }
function hideMail_(m) { return m.replace(/^(.).*(@.*)$/, '$1•••$2'); }

// ---------------------------------------------------------------- sign-in and limits
function hash_(s) { return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(s))); }
function auth_(t, role) {
  if (!t) throw err_('auth');
  const c = CacheService.getScriptCache(), h = hash_(t);
  let r = c.get('tok' + h);
  if (!r) {
    const d = read_('Devices').find(x => x['Token Hash'] === h && x.Active === 'Yes');
    if (!d) throw err_('auth');
    set_('Devices', d._r, { 'Last Seen': new Date() });
    r = d.Role + '|' + (d.Guard || ''); c.put('tok' + h, r, 1800);
  }
  const p = r.split('|');
  if (p[0] !== role && p[0] !== 'office') throw err_('auth');
  return { role: p[0], name: p[1] || '' };
}
function device_(role, name, guard) {
  const t = Utilities.getUuid() + Utilities.getUuid();
  add_('Devices', { Id: Utilities.getUuid(), Role: role, Name: name, 'Token Hash': hash_(t), Created: new Date(), 'Last Seen': new Date(), Active: 'Yes', Guard: guard || '' });
  return { token: t };
}
function tries_(add) { const c = CacheService.getScriptCache(), n = Number(c.get('tries')) || 0; if (add) c.put('tries', String(n + 1), 900); else if (n >= 10) throw err_('locked'); }
function rate_(k, max) { const c = CacheService.getScriptCache(), key = k + Utilities.formatDate(new Date(), TZ, 'yyyyMMddHH'), n = Number(c.get(key)) || 0; if (n >= max) throw err_('busy'); c.put(key, String(n + 1), 3600); }
function num_(d) { return Math.pow(10, d - 1) + parseInt(Utilities.getUuid().replace(/-/g, '').slice(0, 11), 16) % (9 * Math.pow(10, d - 1)); }
function code_() { const used = {}; read_('Visitors', 3000).forEach(r => used[r.Code] = 1); read_('Short Stay', 3000).forEach(r => used[r.Code] = 1); let c; do c = String(num_(6)); while (used[c]); return c; }

// ---------------------------------------------------------------- sheet
function sheet_(n) {
  const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName(n); if (sh) return sh;
  try { sh = ss.insertSheet(n); } catch (x) { return ss.getSheetByName(n); }
  sh.getRange(1, 1, 1, TABS[n].length).setValues([TABS[n]]).setFontWeight('bold').setBackground('#40145b').setFontColor('#ffffff');
  sh.setFrozenRows(1);
  TABS[n].forEach((h, i) => sh.getRange(2, i + 1, sh.getMaxRows() - 1, 1).setNumberFormat(TIMES.indexOf(h) >= 0 ? 'dd/MM/yyyy HH:mm' : '@'));
  return sh;
}
function read_(n, last) {
  const sh = sheet_(n), H = TABS[n], end = sh.getLastRow();
  if (end < 2) return [];
  const from = last ? Math.max(2, end - last + 1) : 2;
  return sh.getRange(from, 1, end - from + 1, H.length).getValues().map((r, i) => { const o = { _r: from + i }; H.forEach((h, k) => o[h] = r[k] instanceof Date ? r[k] : String(r[k])); return o; }).filter(o => H.some(h => o[h] !== ''));
}
function row_(n, r) { return read_(n).find(o => o._r === r); }
function add_(n, o) {
  const sh = sheet_(n), H = TABS[n], r = sh.getLastRow() + 1;
  if (r > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 200);
  const top = sh.getRange(1, 1, 1, H.length); if (top.getValues()[0].join() !== H.join()) sh.getRange(1, 1, 1, H.length).setValues([H]).setFontWeight('bold').setBackground('#40145b').setFontColor('#ffffff');
  sh.getRange(r, 1, 1, H.length).setNumberFormats([H.map(h => TIMES.indexOf(h) >= 0 ? 'dd/MM/yyyy HH:mm' : '@')]).setValues([H.map(h => o[h] == null ? '' : o[h])]);
  return r;
}
function set_(n, r, o) { const sh = sheet_(n), H = TABS[n], g = sh.getRange(r, 1, 1, H.length), v = g.getValues()[0]; H.forEach((h, i) => { if (h in o) v[i] = o[h] == null ? '' : o[h]; else if (!(v[i] instanceof Date)) v[i] = String(v[i]); }); g.setValues([v]); }
function drop_(n, test) {
  const sh = sheet_(n), hit = read_(n).filter(test).map(r => r._r).sort((a, b) => b - a);
  for (let i = 0; i < hit.length;) { let j = i; while (j + 1 < hit.length && hit[j + 1] === hit[j] - 1) j++; const first = hit[j], count = hit[i] - first + 1; if (count >= sh.getMaxRows() - 1) sh.insertRowsAfter(sh.getMaxRows(), 50); sh.deleteRows(first, count); i = j + 1; }
}
function setting_(k) { const r = read_('Settings').find(x => x.Name === k); return r ? String(r.Value).trim() : ''; }
function ms_(d) { return d instanceof Date ? d.getTime() : 0; }
function day_(d) { return d instanceof Date ? Utilities.formatDate(d, TZ, 'yyyy-MM-dd') : ''; }
function add1_(s, n) { const p = s.split('-'); return Utilities.formatDate(new Date(Date.UTC(+p[0], p[1] - 1, +p[2] + n, 4)), TZ, 'yyyy-MM-dd'); }
function dm_(s) { return s.split('-').reverse().join('/'); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function esc_(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'); }

// ---------------------------------------------------------------- email
function sendPass_(s) {
  const n = Number(s['Emails Sent']) || 0;
  if (n >= 5) throw err_('mails');
  try {
    if (MailApp.getRemainingDailyQuota() < 1) return false;
    const qr = qrcode(0, 'M'); qr.addData(s.Code); qr.make();
    const gif = Utilities.newBlob(Utilities.base64Decode(qr.createDataURL(10, 20).split(',')[1]), 'image/gif', 'pass-' + s.Code + '.gif');
    MailApp.sendEmail({ to: s.Email, name: 'Tiara Imperio Management Office', subject: 'Your Tiara Imperio pass: unit ' + s.Unit + ', code ' + s.Code, htmlBody: passHtml_(s),
      body: 'Your Tiara Imperio visitor pass\n\nPass code: ' + s.Code + '\nUnit: ' + s.Unit + '\nValid until ' + dm_(s['Check Out']) + ', 12:00 noon\nPeople: ' + people_(s) + '\n\nShow this pass to the guard every time you enter. Bring your IC or passport when you first arrive.' + (people_(s) > 1 ? '\nShare this pass with the people staying with you.' : ''), inlineImages: { qr: gif } });
    set_('Short Stay', s._r, { 'Emails Sent': String(n + 1) });
    return true;
  } catch (x) { console.error(x); return false; }
}
// the same reminder on every emailed pass
function verify_() { return '<tr><td style="padding:0 28px 18px"><table width="100%" cellpadding="0" cellspacing="0" style="background:#fdf3d7;border-radius:10px"><tr><td style="padding:16px 18px;color:#1f1029"><b style="font-size:18px">Show this pass to the guard every time you enter</b><br>The guard scans it to verify your pass. Keep your IC or passport with you.<div style="margin-top:8px;color:#655570">Tunjuk pas ini kepada guard setiap kali masuk untuk pengesahan. Sediakan IC atau pasport.</div></td></tr></table></td></tr>'; }
// one person registers and shares the same pass with the rest of the group
function group_(s) {
  const n = people_(s), txt = 'Our Tiara Imperio pass\nUnit: ' + s.Unit + '\nPass code: ' + s.Code + '\nValid until ' + dm_(s['Check Out']) + ', 12:00 noon\nShow this code to the guard every time you enter.';
  return '<tr><td style="padding:10px 28px 8px"><b>' + (n > 1 ? 'One pass for your group of ' + n : 'This pass is for 1 person') + '</b><br>' + (n > 1 ? 'Share it with the people staying with you. Everyone shows this same pass to the guard.<div style="padding:12px 0 4px"><a href="https://wa.me/?text=' + encodeURIComponent(txt) + '" style="display:inline-block;background:#40145b;color:#ffffff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold">Share on WhatsApp</a></div>' : '') + '<div style="color:#655570;margin-top:4px">Wrong number of people? Fill in the form again before you arrive.</div></td></tr>';
}
function passHtml_(s) {
  const r = (a, b) => '<tr><td style="padding:9px 0;border-bottom:1px solid #e6dcec;color:#655570;width:38%">' + a + '</td><td style="padding:9px 0;border-bottom:1px solid #e6dcec;font-weight:bold;color:#1f1029">' + esc_(b) + '</td></tr>';
  const p = (a, b) => '<tr><td style="padding:10px 28px 8px"><b>' + a + '</b><br>' + b + '</td></tr>';
  return shell_('<tr><td style="padding:28px 28px 8px"><div style="font-size:26px;font-family:Georgia,serif;line-height:1.2">Your visitor pass is ready</div><p style="margin:14px 0 0">Hi ' + esc_(s.Guest) + ', welcome to Tiara Imperio Residence. Show this pass to the guard each time you go in or out.</p></td></tr>' +
    '<tr><td style="padding:20px 28px"><table width="100%" cellpadding="0" cellspacing="0" style="background:#40145b;color:#ffffff;border-radius:12px"><tr><td align="center" style="padding:26px 20px"><img src="cid:qr" width="210" height="210" alt="Pass QR code" style="display:block;background:#ffffff;border-radius:8px"><div style="margin-top:16px;font-size:15px">Pass code</div><div style="font-size:44px;line-height:1.1;font-weight:bold;letter-spacing:4px">' + s.Code + '</div><div style="margin-top:8px;color:#e7bd4a;font-weight:bold">Valid until ' + dm_(s['Check Out']) + ', 12:00 noon</div></td></tr></table></td></tr>' + verify_() +
    '<tr><td style="padding:0 28px 12px"><table width="100%" cellpadding="0" cellspacing="0">' + r('Unit', s.Unit) + r('Guest', s.Guest) + r('People', String(people_(s))) + r('IC / passport', 'ending ' + s['NRIC / Passport'].slice(-4)) + (s['Vehicle No'] ? r('Vehicle', s['Vehicle No']) : '') + (s['Booking ID'] ? r('Booking ID', 'ending ' + s['Booking ID']) : '') + r('Stay', dm_(s['Check In']) + ' to ' + dm_(s['Check Out'])) + r('Entry', 'In and out as often as you need') + '</table></td></tr>' +
    p('When you first arrive', 'Show your IC or passport together with this pass. The guard compares the two once.') + group_(s) +
    p('Need help?', 'Security, 24 hours: ' + esc_(setting_('SECURITY_PHONE')) + '<br>Management office: ' + esc_(setting_('OFFICE_PHONE'))));
}
function sendWalk_(r) {
  try {
    if (MailApp.getRemainingDailyQuota() < 15) return false; // the rest is kept for short-stay passes
    const qr = qrcode(0, 'M'); qr.addData(r.Code); qr.make();
    const gif = Utilities.newBlob(Utilities.base64Decode(qr.createDataURL(10, 20).split(',')[1]), 'image/gif', 'pass-' + r.Code + '.gif');
    MailApp.sendEmail({ to: r.Email, name: 'Tiara Imperio Management Office', subject: 'Your Tiara Imperio visitor pass: unit ' + r.Unit + ', code ' + r.Code, htmlBody: walkHtml_(r), inlineImages: { qr: gif },
      body: 'Your Tiara Imperio visitor pass\n\nPass code: ' + r.Code + '\nVisiting: ' + r.Unit + '\n' + walkEnd_(r) + (r['Card No'] ? '\nCar pass: ' + r['Card No'] + ' (keep it on your dashboard, return it when you leave)' : '') + '\n\nShow this pass to the guard every time you enter, for verification. Keep your IC or passport with you.\nTunjuk pas ini kepada guard setiap kali masuk untuk pengesahan.' });
    return true;
  } catch (x) { console.error(x); return false; }
}
function walkEnd_(r) { const d = day_(r['Time In']); return 'Valid until ' + dm_(r.Overnight === 'Yes' ? add1_(d, 1) : d) + ', 11:59 pm'; }
function walkHtml_(r) {
  const w = (a, b) => '<tr><td style="padding:9px 0;border-bottom:1px solid #e6dcec;color:#655570;width:38%">' + a + '</td><td style="padding:9px 0;border-bottom:1px solid #e6dcec;font-weight:bold;color:#1f1029">' + esc_(b) + '</td></tr>';
  const p = (a, b) => '<tr><td style="padding:10px 28px 8px"><b>' + a + '</b><br>' + b + '</td></tr>';
  return shell_('<tr><td style="padding:28px 28px 8px"><div style="font-size:26px;font-family:Georgia,serif;line-height:1.2">Your visitor pass</div><p style="margin:14px 0 0">Hi ' + esc_(r.Name) + ', welcome to Tiara Imperio Residence.</p></td></tr>' +
    '<tr><td style="padding:20px 28px"><table width="100%" cellpadding="0" cellspacing="0" style="background:#40145b;color:#ffffff;border-radius:12px"><tr><td align="center" style="padding:26px 20px"><img src="cid:qr" width="210" height="210" alt="Pass QR code" style="display:block;background:#ffffff;border-radius:8px"><div style="margin-top:16px;font-size:15px">Pass code</div><div style="font-size:44px;line-height:1.1;font-weight:bold;letter-spacing:4px">' + r.Code + '</div><div style="margin-top:8px;color:#e7bd4a;font-weight:bold">' + walkEnd_(r) + '</div></td></tr></table></td></tr>' + verify_() +
    '<tr><td style="padding:0 28px 12px"><table width="100%" cellpadding="0" cellspacing="0">' + w('Visiting', r.Unit) + w('Visitor', r.Name) + w('IC / passport', 'ending ' + r['NRIC / Passport'].slice(-4)) + (r['Vehicle No'] ? w('Vehicle', r['Vehicle No']) : '') + (r['Card No'] ? w('Car pass', r['Card No']) : '') + w('Entry', Utilities.formatDate(r['Time In'], TZ, 'dd/MM/yyyy HH:mm')) + '</table></td></tr>' +
    (r['Card No'] ? p('Your car pass, ' + r['Card No'], 'Keep it on your dashboard, facing out. Give it back to the guard when you leave.') : '') + p('When you leave', 'Show the pass to the guard again so your exit is recorded.') + p('One pass, one person', "Please don't share it.") +
    p('Need help?', 'Security, 24 hours: ' + esc_(setting_('SECURITY_PHONE')) + '<br>Management office: ' + esc_(setting_('OFFICE_PHONE'))));
}
function shell_(rows) { return '<div style="background:#e9e4ec;padding:16px 0"><table width="600" align="center" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#1f1029;font-size:16px;line-height:1.5"><tr><td style="background:#40145b;padding:14px 28px"><img src="' + SITE + 'logo.jpg" width="132" alt="Tiara Imperio Residence" style="display:block;color:#ffffff"></td></tr>' + rows + '<tr><td style="background:#f5eff8;padding:16px 28px;font-size:13px;color:#655570">Your details are used for building security only. Sent automatically by the Tiara Imperio Management Office.</td></tr></table></div>'; }
function sendHost_(s) {
  try {
    const h = read_('Hosts').find(x => x.Unit === s.Unit && x.Email);
    if (!h || MailApp.getRemainingDailyQuota() < 15) return;
    const link = SITE + '#h-' + s['Host Key'];
    MailApp.sendEmail({ to: h.Email, name: 'Tiara Imperio Management Office', subject: 'Guest registered for your unit ' + s.Unit, body: s.Guest + ' registered to stay in unit ' + s.Unit + ' from ' + dm_(s['Check In']) + ' to ' + dm_(s['Check Out']) + '. Not your guest? Cancel the pass: ' + link,
      htmlBody: shell_('<tr><td style="padding:28px"><div style="font-size:24px;font-family:Georgia,serif">A guest registered for unit ' + s.Unit + '</div><p>' + esc_(s.Guest) + (people_(s) > 1 ? ' and ' + (people_(s) - 1) + ' more' : '') + ' will stay from ' + dm_(s['Check In']) + ' to ' + dm_(s['Check Out']) + '. If you expect this guest, you don\'t need to do anything.</p><p><a href="' + link + '" style="display:inline-block;background:#b3202a;color:#ffffff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold">Not my guest</a></p></td></tr>') });
  } catch (x) { console.error(x); }
}

// ---------------------------------------------------------------- photo reading (Google Drive OCR; the temporary file is deleted at once)
function readPhoto_(b64) {
  if (!b64 || b64.length > 4e6 || !/^[A-Za-z0-9+/=]+$/.test(b64)) throw err_('file');
  const f = Drive.Files.create({ name: 'visitor-scan-temp', mimeType: 'application/vnd.google-apps.document' }, Utilities.newBlob(Utilities.base64Decode(b64), 'image/jpeg', 'scan.jpg'), { ocrLanguage: 'en', fields: 'id' });
  try { return UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/' + f.id + '/export?mimeType=text/plain', { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() } }).getContentText(); }
  finally { Drive.Files.remove(f.id); }
}
function findId_(text) {
  const L = String(text).toUpperCase().split(/\r?\n/).map(s => s.replace(/[^A-Z0-9@'\/.\- ]/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean);
  let id = '';
  L.some(l => (l.match(/\d{6}[ -]?\d{2}[ -]?\d{4}(?!\d)/g) || []).some(x => (id = ic_(x))));
  if (!id) L.some(l => { const m = l.match(/\b[A-Z]{1,2}\d{7,8}\b/); if (m) id = m[0]; return !!m; });
  const stop = /\b(LESEN|MEMANDU|DRIVING|LICEN[CS]E|MALAYSIA|KAD|PENGENALAN|IDENTITY|CARD|MYKAD|WARGANEGARA|NATIONALITY|KELAS|CLASS|TEMPOH|VALIDITY|ALAMAT|ADDRESS|JALAN|JLN|LORONG|TAMAN|KAMPUNG|KG|BANDAR|BLOK|BLOCK|NO|LOT|LELAKI|PEREMPUAN|ISLAM|SELANGOR|JOHOR|KEDAH|KELANTAN|MELAKA|PAHANG|PERAK|PERLIS|SABAH|SARAWAK|TERENGGANU|PUTRAJAYA|KUALA|LUMPUR|PASSPORT|PASPORT|JPJ|PENGARAH|KETUA|MSIA|COMPETENT|CDL|PDL|LDL|GDL|PSV|NAME|NAMA)\b/;
  const good = l => /^[A-Z][A-Z@'\/.\- ]+$/.test(l) && l.length >= 5 && !stop.test(l);
  const c = L.map((l, i) => ({ l: l, i: i })).filter(o => good(o.l));
  const kin = /\b(BIN|BINTI|BT|BTE|A\/L|A\/P|ANAK)\b/;
  const pick = c.find(o => kin.test(o.l) && o.l.split(' ').length > 1) || c.find(o => o.l.split(' ').length > 1);
  let name = pick ? pick.l : '';
  if (pick && L[pick.i + 1] && good(L[pick.i + 1])) name += ' ' + L[pick.i + 1];
  if (pick && kin.test(pick.l.split(' ')[0]) && L[pick.i - 1] && good(L[pick.i - 1])) name = L[pick.i - 1] + ' ' + pick.l;
  return { name: name.slice(0, 80), ic: id };
}
function findPlate_(text) {
  const t = ' ' + String(text).toUpperCase().replace(/[^A-Z0-9]+/g, ' ') + ' ', all = [];
  const re = /(?= ([A-Z]{1,3}) ?(\d{1,4}) ?([A-Z]?) )/g; let m;
  while ((m = re.exec(t))) { all.push(m[1] + ' ' + m[2] + m[3]); re.lastIndex++; }
  return all.sort((a, b) => b.length - a.length)[0] || '';
}
