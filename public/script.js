// ===== قسم الآراء =====
const MAX = 20, WAIT = 30000;
let reviews = [];
const $ = id => document.getElementById(id);
const tr = (ar, en) => document.documentElement.lang === 'en' ? en : ar;

// تنظيف النص: شيل رموز التحكم والمسافات الزيادة وحدد الطول
const clean = (v, max) => String(v)
  .replace(/[\u0000-\u001F\u007F\u200B\u202A-\u202E\u2066-\u2069]/g, ' ')
  .replace(/\s+/g, ' ').trim().slice(0, max);

const mapDoc = doc => ({
  name: clean(doc.name ?? '', 30),
  msg: clean(doc.review ?? doc.msg ?? '', 300),
  at: doc.createdAt ? new Date(doc.createdAt).getTime() : Date.now()
});

function add(parent, tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  el.dir = 'auto';
  parent.append(el);
  return el;
}

function show() {
  $('list').textContent = '';
  for (const r of reviews) {
    const card = add($('list'), 'article', '');
    add(card, 'h3', r.name);
    add(card, 'p', r.msg);
  }
}

let statusText = null;
function say(ar, en) { statusText = [ar, en]; $('status').textContent = tr(ar, en); }

function reviewLabels() {
  $('name').placeholder = tr('اسمك', 'Your name');
  $('msg').placeholder = tr('اكتب رأيك', 'Write your opinion');
  $('name').setAttribute('aria-label', $('name').placeholder);
  $('msg').setAttribute('aria-label', $('msg').placeholder);
  if (statusText) say(...statusText);
}

$('msg').oninput = () => $('count').textContent = `${$('msg').value.length}/300`;

$('form').onsubmit = async e => {
  e.preventDefault();
  if ($('trap').value) return;
  const name = clean($('name').value, 30), msg = clean($('msg').value, 300);
  if (name.length < 2 || msg.length < 3) return say('اكتب اسمك ورأيك الأول.', 'Enter your name and opinion first.');
  const newest = reviews[0]?.at || 0;
  if (Date.now() - newest >= 0 && Date.now() - newest < WAIT) return say('استنى نص دقيقة قبل ما تبعت تاني.', 'Wait 30 seconds before sending again.');
  if (reviews.some(r => r.msg === msg)) return say('الرأي ده اتبعت قبل كده.', 'You already sent this.');

  let saved;
  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, review: msg })
    });
    if (!res.ok) throw new Error(res.status);
    saved = await res.json();
  } catch (err) {
    console.error(err);
    return say('حصلت مشكلة، جرب تاني.', 'Something went wrong, try again.');
  }

  reviews = [mapDoc(saved), ...reviews].slice(0, MAX);
  show();
  $('form').reset(); $('count').textContent = '0/300';
  say('شكراً! رأيك اتضاف.', 'Thanks! Your opinion was added.');
};

async function initReviews() {
  try {
    const raw = $('initial-reviews')?.textContent;
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) {
        reviews = parsed.map(mapDoc).slice(0, MAX);
        show();
        return;
      }
    }
  } catch (err) {
    console.error(err);
  }

  try {
    const res = await fetch('/reviews');
    if (res.ok) {
      const data = await res.json();
      reviews = data.map(mapDoc).slice(0, MAX);
    }
  } catch (err) {
    console.error(err);
  }
  show();
}

reviewLabels();
initReviews();