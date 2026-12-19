const PAIRS = [
["Download", "تحميل"],
["ABOUT", "عن اللعبة"],
["WHAT'S NEW", "الجديد"],
["DEVELOPMENT", "التطوير"],
["PATATA", "بطاطس"],
["MAN", "مان"],
["Run, jump, dodge and shoot", "اجري ونط وراوغ واضرب"],
["Take down General Spud", "واهزم الجنرال سبود"],
["Share your opinion", "قول رأيك"],
["Download now", "تحميل الآن"],
["Exit", "خروج"],

["Your mission", "مهمتك"],
["Fight through five stages, from the sunny farm to the city rooftops under robot lasers, and face General Spud.",
 "قاتل عبر خمس مراحل، من المزرعة المشمسة لأسطح المدينة تحت ليزر الروبوتات، وواجه الجنرال سبود."],
["Jump, dodge and shoot your way through, unlock new weapons in the shop, and watch your hearts.",
 "نط وراوغ واضرب عشان تعدّي، وافتح أسلحة جديدة من المحل، وخلي بالك من قلوبك."],

["Meet the cast", "اتعرف على الشخصيات"],
["patataman", "بوتيتو مان"],
["Red bandana, dark shades and a pistol. He runs, jumps, shoots and dashes through danger with five hearts.",
 "عصابة حمرا ونضارة سودا ومسدس. بيجري وينط ويضرب ويعدّي من الخطر بخمس قلوب."],
["Spud soldier", "الجندي البطاطس"],
["Guards the path with a pistol. Stay on the move.", "حارس الطريق بمسدس. خليك دايماً بتتحرك."],
["Laser robot", "روبوت الليزر"],
["The red line shows that it is aiming at you. Move or dodge before it fires.",
 "الخط الأحمر معناه إنه بينشن عليك. اتحرك أو راوغ قبل ما يضرب."],
["General Spud", "الجنرال سبود"],
["A giant with a minigun. Keep moving and keep shooting.", "عملاق برشاش. فضل اتحرك واضرب."],

["Screenshots", "صور من اللعبة"],
["Farm stage firefight", "معركة في مرحلة المزرعة"],
["The portal to the next stage", "البوابة للمرحلة الجاية"],
["Robot laser on the rooftops", "ليزر الروبوت فوق الأسطح"],
["Dodging under fire", "مراوغة تحت الضرب"],
["Boss fight: General Spud", "معركة الزعيم: الجنرال سبود"],

["PATATAMAN is a 2D action-platformer built as a solo passion project. Version v2 expands the game with five full stages, a reworked aiming system, multiple weapons and an in-game shop, varied enemy types, boss encounters, and device/control options.",
 "PATATAMAN لعبة أكشن ومنصات ثنائية الأبعاد، ومشروع شغف عمله شخص واحد. الإصدار v2 وسّع اللعبة بخمس مراحل كاملة، ونظام تنشين معاد بناؤه، وأسلحة متعددة ومحل جوه اللعبة، وأنواع أعداء متنوعة، ومعارك زعماء، وخيارات للأجهزة والتحكم."],
["What’s new in v2", "إيه الجديد في v2"],
["5 Stages (Level1 – Level5):", "5 مراحل (Level1 – Level5):"],
["Progress through five distinct levels with fresh environments and escalating challenges.",
 "اتقدم عبر خمس مستويات مختلفة ببيئات جديدة وتحديات بتزيد صعوبة."],
["Reworked Aiming System:", "نظام تنشين معاد بناؤه:"],
["Updated aiming mechanics for smoother, more responsive action.",
 "ميكانيكيات تنشين محدّثة لأكشن أسلس وأسرع استجابة."],
["Weapon Shop & Arsenal:", "محل الأسلحة والترسانة:"],
["Unlock and switch between multiple weapons, including pistol, shotgun, rifle, and rocket launcher, using in-game currency.",
 "افتح أسلحة كتير وبدّل بينها، منها المسدس والشوتجن والبندقية وقاذف الصواريخ، بعملة اللعبة."],
["Enemy Variety & Bosses:", "تنوع الأعداء والزعماء:"],
["Face different enemy archetypes, such as grunts, heavies, snipers, flamers, bombers, and jetpack enemies, along with boss battles.",
 "واجه أنواع أعداء مختلفة زي الجنود العاديين والتقال والقناصة وأصحاب اللهب والمفجّرين وأعداء الجيت باك، مع معارك الزعماء."],
["Device & Control Support:", "دعم الأجهزة والتحكم:"],
["Includes device selection and touch control support alongside standard controls.",
 "فيها اختيار الجهاز ودعم التحكم باللمس جنب التحكم العادي."],

["AI & development disclosure", "إفصاح عن التطوير والذكاء الاصطناعي"],
["Solo Development:", "تطوير فردي:"],
["Gameplay systems, level progression, and overall project development are built personally.",
 "أنظمة اللعب وتدرج المراحل وتطوير المشروع كله شغل شخصي."],
["AI-Assisted Assets:", "عناصر بمساعدة الذكاء الاصطناعي:"],
["Some visual assets and sprites in the project were generated using AI tools and may continue to evolve in future updates.",
 "بعض العناصر البصرية والسبرايتات في المشروع اتعملت بأدوات ذكاء اصطناعي وممكن تفضل تتطور في التحديثات الجاية."],

["Your opinion", "رأيك"],
["Send", "إرسال"],
["These three are examples, not real player reviews.", "التلاتة دول أمثلة، مش آراء لاعبين حقيقيين."],
["Example: Ahmed", "مثال: أحمد"],
["The pixel art looks great and the boss is huge!", "رسم البيكسل شكله حلو والزعيم ضخم!"],
["Example: Sara", "مثال: سارة"],
["I like the night city. I want more stages.", "مدينة الليل عجبتني. عايز مراحل أكتر."],
["Example: Omar", "مثال: عمر"],
["Waiting for the weapon shop in the next version.", "مستني محل الأسلحة في النسخة الجاية."]
];
let lang = 'ar';
try { if (localStorage.getItem('patataman_lang') === 'en') lang = 'en'; } catch {}

function setLang(next) {
  lang = next;
  const i = lang === 'en' ? 0 : 1;
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelector('.intro').dir = root.dir;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement.closest('[data-user]')) continue; // كلام الزوار ما يتغيرش
    const t = node.textContent.trim().replace(/\s+/g, ' ');
    const pair = PAIRS.find(p => p.includes(t));
    if (pair) node.textContent = node.textContent.replace(node.textContent.trim(), () => pair[i]);
  }
  // alt للصور: من الكابشن لو موجود، وإلا اسم عام مرقّم
  let n = 0;
  document.querySelectorAll('figure img').forEach(img => {
    const cap = img.nextElementSibling;
    if (cap) img.alt = cap.textContent;
    else img.alt = (lang === 'en' ? 'Gameplay screenshot ' : 'لقطة من اللعبة ') + (++n);
  });
  document.getElementById('lang').setAttribute('aria-checked', lang === 'en');
  if (typeof reviewLabels === 'function') reviewLabels();
  try { localStorage.setItem('patataman_lang', lang); } catch {}
}
document.getElementById('lang').onclick = () => setLang(lang === 'ar' ? 'en' : 'ar');
setLang(lang);
