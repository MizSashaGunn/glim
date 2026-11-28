/*
  Glim's brain.
  - Everything is saved in this browser only (localStorage). Nothing is sent anywhere.
  - SAY (below) holds everything Glim says. Add your own lines anywhere in it.
    {x} is replaced with the habit or task name.
*/
(() => {
'use strict';

/* ================= Everything Glim says ================= */
const SAY = {
  firstHello: [
    "Hi, I'm Glim. I'm a little light, and I'll be here with you every day. Every kind thing you do for yourself helps me glow."
  ],
  morning: ["Good morning. I'm glad you're here.", "Morning! Let's take today gently.", "Hi, sleepyhead. Want to start with some water?"],
  afternoon: ["Hi again. How's your day going?", "There you are. I was hoping you'd stop by.", "Good afternoon. One small thing at a time."],
  evening: ["Good evening. Whatever today was, you made it here.", "Hi. Let's look at the good things you did today.", "Evening. Be soft with yourself tonight."],
  welcomeBack: [
    "I missed you. I'm so glad you're here.",
    "You came back. That matters more than any streak.",
    "Welcome back. No catching up needed. We start from right now."
  ],
  mood1: ["Thank you for telling me. Today we'll go very gently. Even tiny things count.", "That sounds hard. I'm right here with you. Let's do just one small thing."],
  mood2: ["Low days happen. Let's keep things small and kind today.", "Thanks for checking in. We'll go slow, and the tiny versions count."],
  mood3: ["Okay is a good place to start. Let's see what today needs.", "Thanks for checking in. A calm day sounds nice."],
  mood4: ["I love that. Let's use some of that good energy, and save some for you.", "Good! I'm glowing a little brighter already."],
  mood5: ["That makes me so happy! Let's make today a good one.", "Yay! Look at me glow. Let's do something nice for you today."],
  habitFull: [
    "You did it: {x}. I'm proud of you.",
    "{x}, done. That's you taking care of you.",
    "Look at that. {x}. I feel warmer already.",
    "{x}! See? You can do hard things, and easy things, and all the things.",
    "That's a light for the jar: {x}. Well done."
  ],
  habitTiny: [
    "The tiny version counts. {x}, and that's real.",
    "Small steps are still steps. {x}. I'm proud of you.",
    "You showed up for yourself: {x}. That's what matters.",
    "Tiny and mighty. {x}. Thank you for doing that."
  ],
  task: [
    "You finished \"{x}\". One less thing weighing on you.",
    "Done: \"{x}\". I knew you could.",
    "\"{x}\", checked off. You're doing better than you think."
  ],
  taskImportant: [
    "You did \"{x}\", and that one really mattered. I'm so proud of you.",
    "\"{x}\" is done! That was a big one. Take a moment to feel good about it."
  ],
  undo: ["No problem, I've taken that off.", "Okay, unchecked. No harm done."],
  planDone: [
    "You did everything we planned today. I'm so proud of you.",
    "That's the whole plan! Look how bright I am. That's all you.",
    "Plan complete. Rest is allowed now. You earned it."
  ],
  planLow: "Let's keep today gentle. Just these few things, and the tiny versions count.",
  planOkay: "Here's a calm plan for today. One thing at a time.",
  planGood: "You've got some energy today. Here's a plan. Don't forget to rest too.",
  planEmpty: "There's nothing left on your list. Maybe today is a rest day, and that's okay.",
  tap: [
    "Hi! I'm glowing for you.",
    "Did you drink some water today?",
    "I like spending time with you.",
    "You're doing better than you think.",
    "Remember to be kind to yourself today.",
    "Hehe, that tickles.",
    "Whatever you get done today, I'm still glad you're here."
  ],
  hard: [
    "I'm right here. You don't have to do much today.",
    "Even opening this was something. I'm proud of you for checking in.",
    "Hard days don't last forever. Let's just get through this one, gently."
  ],
  sit: "Breathe in as I get brighter... and out as I soften. I'm right here with you.",
  oneTiny: "Just this one tiny thing. That's the whole plan, and it's enough."
};

/* Surprises that appear in Glim's world as lights add up */
const SURPRISES = [
  {n: 5, id: 'stars', say: "Look up! The first stars came out for you."},
  {n: 15, id: 'string', say: "A string of lights appeared. Every one is something you did."},
  {n: 30, id: 'moon', say: "The moon rose tonight. Thirty lights. That's a lot of caring for yourself."},
  {n: 50, id: 'flowers', say: "Night flowers are blooming on the hill. Fifty lights!"},
  {n: 100, id: 'aurora', say: "One hundred lights. The whole sky is dancing for you."}
];

const DEFAULT_HABITS = [
  {name: 'Drink some water', tiny: 'A few sips'},
  {name: 'Eat something', tiny: 'A snack counts'},
  {name: 'Get some fresh air', tiny: 'Open a window, or step outside for 2 minutes'},
  {name: 'Move your body', tiny: 'Stretch for one minute'},
  {name: 'Wash up', tiny: 'Splash water on your face'}
];
const MOODS = ['Rough', 'Low', 'Okay', 'Good', 'Great'];

/* Glim's three worlds. Colours themselves live in style.css. swatch = colours shown on the picker. */
const THEMES = [
  {id: 'moon', name: 'Moonlit night', bar: '#0f1226', swatch: ['#0b1030', '#b9b4ff', '#c6ef7a']},
  {id: 'forest', name: 'Forest at dusk', bar: '#0f1a17', swatch: ['#0e1f22', '#7fd6b5', '#c9e57a']},
  {id: 'pastel', name: 'Soft pastel', bar: '#f7f3fb', swatch: ['#a796e0', '#f2c3d6', '#a8dcc6']}
];
function applyTheme() {
  const t = THEMES.find(x => x.id === S.theme) || THEMES[0];
  document.documentElement.dataset.palette = t.id;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t.bar);
}

/* ================= Helpers ================= */
const $ = s => document.querySelector(s);
const pad = n => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const daysBetween = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 86400000);
const niceDate = k => new Date(k + 'T12:00').toLocaleDateString(undefined, {weekday: 'short', month: 'short', day: 'numeric'});
const uid = () => Math.random().toString(36).slice(2, 10);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const fill = (t, x) => t.replace(/\{x\}/g, x);
const lastPick = {};
function pick(key) {
  const a = SAY[key];
  if (!Array.isArray(a)) return a;
  let i = Math.floor(Math.random() * a.length);
  if (a.length > 1 && i === lastPick[key]) i = (i + 1) % a.length;
  lastPick[key] = i;
  return a[i];
}

/* ================= Saving ================= */
const KEY = 'glim-v1';
function fresh() {
  return {v: 1, lastOpen: null, habits: DEFAULT_HABITS.map(h => ({id: uid(), ...h})), tasks: [], days: {}, lights: 0, jar: []};
}
function load() {
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.v === 1 && Array.isArray(o.habits)) return o; } catch (e) {}
  return null;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} updateWidget(); }

/* In the Android app, send a tiny summary to the home-screen widget. Does nothing on the web. */
function updateWidget() {
  const cap = window.Capacitor;
  if (!cap || !cap.isNativePlatform || !cap.isNativePlatform()) return;
  try {
    const W = (cap.Plugins && cap.Plugins.GlimWidget) || (cap.registerPlugin && cap.registerPlugin('GlimWidget'));
    const d = S.days[dayKey()] || {habits: {}};
    const n = Object.keys(d.habits || {}).length + S.tasks.filter(t => t.doneOn === dayKey()).length;
    const line = d.planCelebrated ? "You finished today's plan! I'm so proud of you."
      : n === 0 ? (S.lights ? "I'm here whenever you're ready." : "Hi, I'm Glim. Tap to say hello.")
      : n < 3 ? "You've already done something kind for yourself today."
      : "Look how bright I am. That's all you.";
    W.update({data: JSON.stringify({day: dayKey(), today: n, lights: S.lights, line})}).catch(() => {});
  } catch (e) {}
}

let S = load() || fresh();
const today = () => { const k = dayKey(); return S.days[k] || (S.days[k] = {mood: null, habits: {}, plan: null}); };

/* ================= Glim reacting ================= */
const scene = $('#scene'), stage = $('#stage');
let happyTimer = null, queued = null;
function say(text, happy) {
  const b = $('.bubble');
  $('#say').textContent = text;
  b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
  if (happy) {
    scene.classList.add('happy');
    clearTimeout(happyTimer);
    happyTimer = setTimeout(() => scene.classList.remove('happy'), 2600);
    sparkle();
  }
}
function sayLater(text) { clearTimeout(queued); queued = setTimeout(() => say(text, true), 2800); }
function sparkle() {
  const g = $('#sparkles');
  for (let i = 0; i < 6; i++) {
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('cx', 150 + Math.random() * 20);
    c.setAttribute('cy', 90 + Math.random() * 20);
    c.setAttribute('r', 1.5 + Math.random() * 1.5);
    c.setAttribute('fill', ['#ffe08a', '#fff6d8', '#ffb3c7'][i % 3]);
    c.style.setProperty('--dx', `${(Math.random() - .5) * 50}px`);
    c.style.animationDelay = `${i * 60}ms`;
    g.appendChild(c);
    setTimeout(() => c.remove(), 1400);
  }
}

/* ================= Lights and the jar ================= */
const doneCountToday = () => Object.keys(today().habits).length + S.tasks.filter(t => t.doneOn === dayKey()).length;
function addLight(ref, text) {
  S.lights++;
  S.jar.unshift({d: dayKey(), t: text, ref});
  if (S.jar.length > 400) S.jar.length = 400;
  const s = SURPRISES.find(x => x.n === S.lights);
  if (s) sayLater(s.say);
}
function removeLight(ref) {
  const i = S.jar.findIndex(j => j.ref === ref);
  if (i >= 0) S.jar.splice(i, 1);
  S.lights = Math.max(0, S.lights - 1);
}
function checkPlanDone() {
  const d = today();
  if (!d.plan || !d.plan.length || d.planCelebrated) return;
  if (planItems().every(isDone)) { d.planCelebrated = true; sayLater(pick('planDone')); }
}

/* ================= Doing things ================= */
function doHabit(id, kind) {
  const d = today(), h = S.habits.find(x => x.id === id);
  if (!h) return;
  const ref = 'h:' + id + ':' + dayKey();
  if (d.habits[id] === kind) {
    delete d.habits[id]; removeLight(ref); say(pick('undo'));
  } else {
    const label = kind === 'tiny' ? `${h.name} (tiny version)` : h.name;
    if (d.habits[id]) { const j = S.jar.find(x => x.ref === ref); if (j) j.t = label; }
    else addLight(ref, label);
    d.habits[id] = kind;
    say(fill(pick(kind === 'tiny' ? 'habitTiny' : 'habitFull'), h.name), true);
    checkPlanDone();
  }
  save(); render();
}
function doTask(id) {
  const t = S.tasks.find(x => x.id === id);
  if (!t) return;
  const ref = 't:' + id;
  if (t.doneOn) { t.doneOn = null; removeLight(ref); say(pick('undo')); }
  else {
    t.doneOn = dayKey(); addLight(ref, t.title);
    say(fill(pick(t.important ? 'taskImportant' : 'task'), t.title), true);
    checkPlanDone();
  }
  save(); render();
}

/* ================= Plan my day =================
   How it chooses:
   - How you feel sets the size: Rough 2, Low 3, Okay 4, Good or Great 5 things.
   - Overdue and due-today tasks come first, then important ones, then quick wins.
   - On Rough or Low days, big tasks are skipped unless they're due today.
   - It always includes at least one habit, because looking after yourself counts. */
function taskScore(t, k) {
  let s = 0;
  if (t.due) {
    const diff = daysBetween(k, t.due);
    s += diff < 0 ? 120 : diff === 0 ? 100 : diff <= 2 ? 50 : diff <= 7 ? 15 : 0;
  }
  if (t.important) s += 30;
  s += t.size === 'quick' ? 12 : t.size === 'big' ? -8 : 0;
  return s;
}
function makePlan() {
  const d = today(), k = dayKey(), mood = d.mood || 3;
  const size = [2, 3, 4, 5, 5][mood - 1], habitSlots = mood <= 2 ? 1 : 2;
  const tasks = S.tasks
    .filter(t => !t.doneOn && !(mood <= 2 && t.size === 'big' && !(t.due && daysBetween(k, t.due) <= 0)))
    .sort((a, b) => taskScore(b, k) - taskScore(a, k));
  const habits = S.habits.filter(h => !d.habits[h.id]);
  const urgent = tasks.filter(t => taskScore(t, k) >= 100);
  const items = [];
  urgent.slice(0, size - 1).forEach(t => items.push({type: 't', id: t.id}));
  habits.slice(0, habitSlots).forEach(h => { if (items.length < size) items.push({type: 'h', id: h.id}); });
  tasks.filter(t => !urgent.includes(t)).forEach(t => { if (items.length < size) items.push({type: 't', id: t.id}); });
  habits.slice(habitSlots).forEach(h => { if (items.length < size) items.push({type: 'h', id: h.id}); });
  d.plan = items; d.planCelebrated = false;
  say(items.length ? (mood <= 2 ? SAY.planLow : mood === 3 ? SAY.planOkay : SAY.planGood) : SAY.planEmpty, true);
  save(); render();
}
function planItems() {
  const d = today();
  return (d.plan || []).filter(p => p.type === 'h' ? S.habits.some(h => h.id === p.id) : S.tasks.some(t => t.id === p.id));
}
function isDone(p) {
  return p.type === 'h' ? !!today().habits[p.id] : !!(S.tasks.find(t => t.id === p.id) || {}).doneOn;
}

/* ================= Drawing the page ================= */
function dueLabel(t) {
  if (!t.due) return '';
  const diff = daysBetween(dayKey(), t.due);
  if (diff < 0) return '<span class="tag urgent">Overdue</span>';
  if (diff === 0) return '<span class="tag urgent">Due today</span>';
  if (diff === 1) return '<span class="tag">Due tomorrow</span>';
  return `<span class="tag">Due ${esc(niceDate(t.due))}</span>`;
}
const SIZE = {quick: 'Quick', medium: 'Medium', big: 'Big'};
function habitItem(h, lowDay) {
  const st = today().habits[h.id];
  return `<li class="item${st ? ' is-done' : ''}">
    <div class="item-text"><div class="item-title">${esc(h.name)}</div>${h.tiny ? `<div class="item-sub">${lowDay ? 'Try the tiny version: ' : 'Tiny version: '}${esc(h.tiny)}</div>` : ''}</div>
    <div class="item-actions">
      <button type="button" class="btn small" data-habit="${h.id}" data-kind="full" aria-pressed="${st === 'full'}">Did it</button>
      ${h.tiny ? `<button type="button" class="btn small" data-habit="${h.id}" data-kind="tiny" aria-pressed="${st === 'tiny'}">Tiny version</button>` : ''}
    </div></li>`;
}
function taskItem(t, withDelete) {
  const done = !!t.doneOn;
  return `<li class="item${done ? ' is-done' : ''}">
    <div class="item-text"><div class="item-title">${esc(t.title)}</div>
      <div class="item-sub">${t.important ? '<span class="tag">Matters a lot</span>' : ''}${done ? '' : dueLabel(t)}${SIZE[t.size] || ''}${done ? ` · done ${esc(niceDate(t.doneOn))}` : ''}</div></div>
    <div class="item-actions">
      <button type="button" class="btn small" data-task="${t.id}" aria-pressed="${done}">${done ? 'Done' : 'Mark done'}</button>
      ${withDelete ? `<button type="button" class="btn small danger" data-del-task="${t.id}" aria-label="Delete ${esc(t.title)}">Delete</button>` : ''}
    </div></li>`;
}

let editing = null, confirmRemove = null;
function render() {
  const d = today(), k = dayKey();
  $('#today-date').textContent = new Date().toLocaleDateString(undefined, {weekday: 'long', month: 'long', day: 'numeric'});

  // Glim's glow and world
  stage.style.setProperty('--glow', Math.min(1, .42 + doneCountToday() * .1).toFixed(2));
  SURPRISES.forEach(s => scene.classList.toggle('has-' + s.id, S.lights >= s.n));
  const ff = Math.min(S.lights, 30);
  let h = '';
  for (let i = 0; i < ff; i++) {
    const x = 14 + ((i * 97) % 292), y = 40 + ((i * 53) % 110);
    if (x > 120 && x < 200 && y > 50) continue;
    h += `<circle cx="${x}" cy="${y}" r="1.7" style="animation-delay:${-(i * .7).toFixed(1)}s;animation-duration:${5 + (i % 4)}s"/>`;
  }
  $('#fireflies').innerHTML = h;
  $('#light-count').textContent = S.lights;
  const next = SURPRISES.find(s => s.n > S.lights);
  $('#next-surprise').textContent = next ? `a surprise at ${next.n}` : 'the whole sky is yours';

  // Mood
  $('#mood-buttons').innerHTML = MOODS.map((m, i) => `<button type="button" data-mood="${i + 1}" aria-pressed="${d.mood === i + 1}">${m}</button>`).join('');
  $('#mood-q').textContent = d.mood ? 'How you feel today' : 'How are you feeling today?';
  $('#mood-set').hidden = !d.mood;
  $('#mood-set').textContent = d.mood ? 'You can change this any time. Plan my day will adjust.' : '';

  // Today's plan
  const plan = planItems(), low = (d.mood || 3) <= 2;
  $('#plan-btn').textContent = plan.length ? 'Plan again' : 'Plan my day';
  $('#plan-list').innerHTML = plan.length
    ? plan.map(p => p.type === 'h' ? habitItem(S.habits.find(x => x.id === p.id), low) : taskItem(S.tasks.find(x => x.id === p.id), false)).join('')
    : `<li><p class="empty">${d.plan ? SAY.planEmpty : d.mood ? 'Press Plan my day and Glim will pick a few gentle things.' : 'Tell Glim how you feel first, then press Plan my day.'}</p></li>`;

  // Habits
  $('#habit-list').innerHTML = S.habits.length ? S.habits.map(x => editing === x.id
    ? `<li class="item"><form class="edit-form" data-edit="${x.id}">
        <label for="e-name">Habit</label><input id="e-name" type="text" maxlength="60" value="${esc(x.name)}" required>
        <label for="e-tiny">Tiny version</label><input id="e-tiny" type="text" maxlength="80" value="${esc(x.tiny || '')}">
        <div class="item-actions"><button type="submit" class="btn small primary">Save</button><button type="button" class="btn small" data-cancel="1">Cancel</button>
        <button type="button" class="btn small danger" data-remove="${x.id}">${confirmRemove === x.id ? 'Tap again to remove' : 'Remove'}</button></div></form></li>`
    : habitItem(x, false).replace('</div></li>', `<button type="button" class="btn small" data-edit-habit="${x.id}">Edit</button></div></li>`)
  ).join('') : '<li><p class="empty">No habits yet. Add one below.</p></li>';

  // Tasks
  const open = S.tasks.filter(t => !t.doneOn).sort((a, b) => taskScore(b, k) - taskScore(a, k));
  const done = S.tasks.filter(t => t.doneOn).sort((a, b) => b.doneOn.localeCompare(a.doneOn));
  $('#task-list').innerHTML = open.length ? open.map(t => taskItem(t, true)).join('') : '<li><p class="empty">Nothing to do. Enjoy it.</p></li>';
  $('#done-list').innerHTML = done.length ? done.slice(0, 30).map(t => taskItem(t, true)).join('') : '<li><p class="empty">Finished tasks will show up here.</p></li>';
  $('#clear-done').hidden = !done.length;

  // Light jar
  const days = new Set(S.jar.map(j => j.d));
  Object.keys(S.days).forEach(x => { if (S.days[x].mood) days.add(x); });
  $('#jar-summary').textContent = S.jar.length
    ? `${S.lights} lights collected, and you've shown up on ${days.size} ${days.size === 1 ? 'day' : 'days'}. Every light here is something good you did.`
    : 'Every time you do something kind for yourself, a light goes in the jar. Your first one is waiting.';
  // Theme picker
  applyTheme();
  $('#themes').innerHTML = THEMES.map(t => `<button type="button" class="theme-btn" data-theme="${t.id}" aria-pressed="${(S.theme || 'moon') === t.id}">
    <span class="swatch" aria-hidden="true">${t.swatch.map(c => `<span style="background:${c}"></span>`).join('')}</span>${t.name}</button>`).join('');

  const byDay = {};
  S.jar.slice(0, 150).forEach(j => { (byDay[j.d] = byDay[j.d] || []).push(j.t); });
  $('#jar-list').innerHTML = Object.keys(byDay).map(x =>
    `<div class="jar-day"><h3>${x === k ? 'Today' : esc(niceDate(x))}</h3><ul>${byDay[x].map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`).join('');
}

/* ================= Tabs ================= */
const TABS = ['today', 'habits', 'tasks', 'jar'];
function showTab(name) {
  TABS.forEach(t => {
    $('#tab-' + t).setAttribute('aria-selected', String(t === name));
    $('#panel-' + t).hidden = t !== name;
  });
}
document.querySelector('.tabs').addEventListener('click', e => {
  const b = e.target.closest('[role="tab"]'); if (b) showTab(b.id.replace('tab-', ''));
});
document.querySelector('.tabs').addEventListener('keydown', e => {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  const cur = TABS.findIndex(t => $('#tab-' + t).getAttribute('aria-selected') === 'true');
  const next = TABS[(cur + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length];
  showTab(next); $('#tab-' + next).focus();
});

/* ================= Clicks and forms ================= */
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const ds = b.dataset;
  if (ds.theme) { S.theme = ds.theme; save(); render(); say(ds.theme === 'forest' ? "Ooh, the forest. I love the smell of moss." : ds.theme === 'pastel' ? "So soft and cosy. I feel like a little marshmallow." : "Back under the moon. My favourite night sky."); }
  else if (ds.mood) { today().mood = +ds.mood; say(pick('mood' + ds.mood), +ds.mood >= 4); save(); render(); }
  else if (ds.habit) doHabit(ds.habit, ds.kind);
  else if (ds.task) doTask(ds.task);
  else if (ds.delTask) { S.tasks = S.tasks.filter(x => x.id !== ds.delTask); save(); render(); } // lights already earned stay in the jar
  else if (ds.editHabit) { editing = ds.editHabit; confirmRemove = null; render(); const i = $('#e-name'); if (i) i.focus(); }
  else if (ds.cancel) { editing = null; confirmRemove = null; render(); }
  else if (ds.remove) {
    if (confirmRemove === ds.remove) { S.habits = S.habits.filter(h => h.id !== ds.remove); editing = null; confirmRemove = null; save(); }
    else confirmRemove = ds.remove;
    render();
  }
});
$('#plan-btn').addEventListener('click', makePlan);
$('#glim').addEventListener('click', () => say(pick('tap'), true));
$('#glim').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); say(pick('tap'), true); } });

$('#habit-list').addEventListener('submit', e => {
  e.preventDefault();
  const h = S.habits.find(x => x.id === e.target.dataset.edit); if (!h) return;
  h.name = $('#e-name').value.trim() || h.name; h.tiny = $('#e-tiny').value.trim();
  editing = null; save(); render();
});
$('#habit-form').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#habit-name').value.trim(); if (!name) return;
  S.habits.push({id: uid(), name, tiny: $('#habit-tiny').value.trim()});
  e.target.reset(); say(`New habit: ${name}. I'll cheer you on.`); save(); render();
});
$('#task-form').addEventListener('submit', e => {
  e.preventDefault();
  const title = $('#task-title').value.trim(); if (!title) return;
  S.tasks.push({id: uid(), title, size: $('#task-size').value, due: $('#task-due').value || null, important: $('#task-important').checked, doneOn: null});
  e.target.reset(); $('#task-size').value = 'medium';
  say(`Added "${title}". We'll fit it in when the time is right.`); save(); render();
});
$('#clear-done').addEventListener('click', () => { S.tasks = S.tasks.filter(t => !t.doneOn); save(); render(); });

/* ================= Hard day ================= */
const dlg = $('#hard-day');
$('#hard-day-btn').addEventListener('click', () => {
  $('#hard-say').textContent = pick('hard');
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
});
const closeDlg = () => { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); };
$('#hard-close').addEventListener('click', closeDlg);
$('#one-tiny').addEventListener('click', () => {
  const d = today(), h = S.habits.find(x => !d.habits[x.id] && x.tiny) || S.habits.find(x => !d.habits[x.id]);
  if (!d.mood) d.mood = 1;
  d.plan = h ? [{type: 'h', id: h.id}] : []; d.planCelebrated = false;
  closeDlg(); showTab('today'); save(); render();
  say(h ? SAY.oneTiny : "You've already done so much today. Rest is the plan now.", true);
});
let breatheTimer = null;
$('#sit-with').addEventListener('click', () => {
  closeDlg();
  scene.classList.add('breathe'); say(SAY.sit);
  clearTimeout(breatheTimer);
  breatheTimer = setTimeout(() => { scene.classList.remove('breathe'); say("Thank you for sitting with me. However you feel, I'm glad you're here."); }, 64000);
  stage.scrollIntoView({behavior: 'smooth', block: 'start'});
});

/* ================= Your data ================= */
const msg = t => { $('#data-msg').textContent = t; };
$('#backup-btn').addEventListener('click', () => {
  const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
  const ta = $('#restore-code');
  navigator.clipboard && navigator.clipboard.writeText(code).then(() => msg('Backup code copied. Paste it somewhere safe.'), () => { ta.value = code; ta.select(); msg('Copy the code in the box by hand.'); });
  if (!navigator.clipboard) { ta.value = code; ta.select(); msg('Copy the code in the box by hand.'); }
});
$('#restore-btn').addEventListener('click', () => {
  try {
    const o = JSON.parse(decodeURIComponent(escape(atob($('#restore-code').value.trim()))));
    if (!o || o.v !== 1 || !Array.isArray(o.habits)) throw 0;
    S = o; save(); render(); msg('Restored. Welcome back!'); say(pick('welcomeBack'), true);
  } catch (err) { msg("That code didn't work. Make sure you pasted the whole thing."); }
});
let resetArmed = false;
$('#reset-btn').addEventListener('click', e => {
  if (!resetArmed) { resetArmed = true; e.target.textContent = 'Tap again to erase everything'; return; }
  S = fresh(); save(); resetArmed = false; e.target.textContent = 'Start fresh'; render(); msg('Everything was erased.'); say(SAY.firstHello[0]);
});

/* ================= Start ================= */
function greet() {
  const k = dayKey();
  if (!S.lastOpen) return SAY.firstHello[0];
  if (daysBetween(S.lastOpen, k) >= 2) return pick('welcomeBack');
  const hr = new Date().getHours();
  return pick(hr < 12 ? 'morning' : hr < 18 ? 'afternoon' : 'evening');
}
say(greet());
S.lastOpen = dayKey(); save(); render();

// A new day can start while the app is open
let shownDay = dayKey();
setInterval(() => { if (dayKey() !== shownDay) { shownDay = dayKey(); render(); } }, 60000);

// Lets the app work offline and be installed (only on a real website or localhost)
// (Skipped inside the Android app, which already has everything built in.)
if ('serviceWorker' in navigator && !window.Capacitor && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
})();
