// ظهور الأقسام مع النزول
const seen = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) { e.target.classList.remove('wait'); seen.unobserve(e.target); }
}), { threshold: 0.05 });
document.querySelectorAll('.reveal').forEach(el => { el.classList.add('wait'); seen.observe(el); });

// شرارات طالعة في أول الصفحة
for (let n = 0; n < 30; n++) {
  const s = document.createElement('i');
  s.style.left = Math.random() * 100 + '%';
  s.style.animationDuration = 4 + Math.random() * 6 + 's';
  s.style.animationDelay = -Math.random() * 8 + 's';
  document.getElementById('sparks').append(s);
}

// بطاطساية تطير مع كل ضغطة
addEventListener('click', e => {
  const p = new Image();
  p.src = 'assets/potato.png'; p.className = 'pop';
  p.style.left = e.clientX - 12 + 'px'; p.style.top = e.clientY - 12 + 'px';
  document.body.append(p);
  setTimeout(() => p.remove(), 700);
});