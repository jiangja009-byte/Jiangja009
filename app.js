'use strict';
const $ = selector => document.querySelector(selector);
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const copy = {
  zh: {
    nav: ['首頁', '肌膚保養', '彩妝靈感', '美髮護理'],
    lang: 'EN', search: '搜尋指南', saved: '我的收藏', all: '看全部', reset: '回到精選',
    empty: '還沒有收藏。點選愛心，把喜歡的指南留在這裡。', none: '找不到符合的指南，試試其他城市或主題。',
    save: '加入收藏', remove: '取消收藏', session: '此瀏覽器只允許暫時收藏，重新整理後會清除。',
    read: '閱讀指南', placeholder: '輸入城市、類別或關鍵字', close: '關閉', back: '回到搜尋',
    heading: '編輯精選', allTitle: '所有指南', footer: '全球美容指南　·　收藏儲存在這台裝置',
    site: 'MIRA — 全球美容指南', more: '切換主題', navigation: '主要選單'
  },
  en: {
    nav: ['Home', 'Skincare', 'Makeup', 'Haircare'],
    lang: '繁中', search: 'Search guides', saved: 'Saved guides', all: 'View all', reset: 'Featured',
    empty: 'Tap a heart to save a guide here.', none: 'No matches. Try a different city or topic.',
    save: 'Save guide', remove: 'Remove from saved', session: 'Your browser only allows saving until you reload.',
    read: 'Read the guide', placeholder: 'City, category or keyword', close: 'Close', back: 'Back to search',
    heading: 'Editor’s picks', allTitle: 'All guides', footer: 'Global beauty guide　·　Saved on this device',
    site: 'MIRA — Global beauty guide', more: 'Show feature', navigation: 'Main navigation'
  }
};

const stories = [
  {
    category: 1,
    zh: ['台北', '日常保養，<br>從輕盈開始', '台北的潮濕早晨，如何讓保養和底妝輕透貼合？從少量、分區的早晨習慣開始。', '台北晨間保養的輕盈提案',
      '把早晨留給三件事', '溫和清潔後，先觀察兩頰和額頭的感覺。容易乾燥的部位薄擦保濕乳，其他位置可以更輕薄。出門前依產品標示足量塗抹廣譜防曬，別忘了耳朵和頸部。',
      '給每一層一點時間', '等防曬均勻成膜，再用乾淨的海綿按壓底妝。若容易起屑，隔天先減少妝前產品的層數，每次只換一樣，觀察哪一種組合最適合自己。'],
    en: ['Taipei', 'A lighter<br> morning ritual', 'A gentle way to layer skincare and makeup on a humid Taipei morning.', 'Light layers for a Taipei morning',
      'Start with three steps', 'After a gentle cleanse, check how your cheeks and forehead feel. Apply a little more moisturizer where skin feels dry. Use a broad-spectrum sunscreen as directed, including on your ears and neck.',
      'Give each layer time', 'Allow the sunscreen to set before pressing on makeup with a clean sponge. If products pill, simplify your primer routine tomorrow. Change one thing at a time so you can tell what worked.']
  },
  {
    category: 1,
    zh: ['東京', '一滴精華，<br>一點留白', '東京之旅不必帶齊整張梳妝台。從熟悉的質地挑出一瓶精華，精簡旅行保養。', '東京旅行，精華液怎麼選？',
      '先看行程，再看質地', '在有暖氣的飯店過夜，若平常有乾燥感，可以選用已經習慣的保濕精華。白天在外步行時，則優先考慮容易和乳液、防曬搭配的輕薄質地。',
      '打包前試一次', '出發前用預計攜帶的產品完整保養一次，確認彼此不會起屑。按原包裝指示使用並鎖緊瓶蓋，把精華瓶單獨放進密封袋。'],
    en: ['Tokyo', 'One serum,<br> packed lightly', 'A pared-back travel kit for Tokyo, built around a texture you already know.', 'Packing one serum for Tokyo',
      'Start with your itinerary', 'If heated hotel rooms leave your skin feeling dry, pack a familiar hydrating serum. For long walks outdoors, look for a light texture that sits well under your usual moisturizer and sunscreen.',
      'Rehearse before packing', 'Try your travel routine at home once before leaving to check for pilling. Follow the original label, tighten the cap and slip the bottle into its own sealed pouch.']
  },
  {
    category: 2,
    zh: ['巴黎', '玫瑰色的<br>午後唇妝', '同一支唇膏，從柔和的薄霧到飽滿的玫瑰色，試試改變上色的位置。', '巴黎暖玫瑰，一支唇膏兩種妝感',
      '咖啡館裡的柔霧唇', '先用面紙輕抿多餘護唇膏。把玫瑰色點在唇中央，用乾淨的指腹輕拍到邊緣，讓外圈保留一點原本的唇色。',
      '傍晚再添一層', '沿著唇峰往嘴角描出輪廓，再填滿唇中央。輕抿面紙後薄疊一層，在自然光下確認兩側顏色平衡。'],
    en: ['Paris', 'An afternoon<br> in rose', 'Take one lipstick from a soft stain to a defined rose lip by changing where you start.', 'Paris in rose, one lipstick two ways',
      'A soft café stain', 'Blot any extra balm with a tissue. Dab rose lipstick onto the center of your lips and tap outward with a clean fingertip, letting a little natural color show at the edges.',
      'Add definition at dusk', 'Trace from the peaks of your upper lip toward the corners, then fill the center. Blot and add a thin coat. Check both sides in daylight.']
  },
  {
    category: 3,
    zh: ['里斯本', '海風過後，<br>溫柔理髮', '沿著海岸散步後，拿起寬齒梳，從髮尾慢慢解開被風吹亂的結。', '里斯本海風後的髮尾梳理術',
      '先讓髮尾鬆開', '用手輕握髮結上方，分出小束，從髮尾開始往上梳。遇到打結就停下，用手指先分開幾根髮絲，避免硬拉。',
      '配合自己的髮質', '捲髮可以試試在濕潤、已抹潤髮乳的狀態下用寬齒梳整理。細直髮則可以先用柔軟毛巾輕壓水分，等頭髮稍乾再梳。'],
    en: ['Lisbon', 'After the<br> sea breeze', 'Unwind the tangles of a coastal walk with a wide-tooth comb and a little patience.', 'Detangling after a Lisbon sea breeze',
      'Begin at the ends', 'Hold each section just above the knot. Start at the tips and work upward a little at a time. If the comb catches, stop and gently separate strands with your fingers.',
      'Follow your texture', 'For curls, try a wide-tooth comb while the hair is wet and coated with conditioner. For fine straight hair, blot with a soft towel and wait for it to dry a little before combing.']
  }
];

function recall(key, fallback) {
  try { return JSON.parse(localStorage.getItem('mira.' + key)) ?? fallback; }
  catch { return fallback; }
}
function persist(key, value) {
  try { localStorage.setItem('mira.' + key, JSON.stringify(value)); return true; }
  catch { return false; }
}
const initial = recall('saved', []);
const saved = new Set(Array.isArray(initial) ? initial.filter(id => Number.isInteger(id) && stories[id]) : []);
let lang = recall('lang', 'zh') === 'en' ? 'en' : 'zh';
let c = copy[lang];
let featured = 0;
let section = 'home';
let query = '';
let opener;
const dialog = $('dialog');
const photo = id => `<span class="photo art${id}" aria-hidden="true"></span>`;
const meta = id => `<span class="meta">${icon('pin')}${stories[id][lang][0]}<i>${c.nav[stories[id].category]}</i></span>`;

function showFeature(id) {
  featured = id;
  const [, headline, intro] = stories[id][lang];
  $('.hero-art').className = 'hero-art art' + id;
  $('#headline').innerHTML = headline;
  $('#intro').textContent = intro;
  $('#read').innerHTML = c.read + icon('arrow');
  $('.pages').innerHTML = stories.map((s, i) =>
    `<button aria-pressed="${i === id}" aria-label="${c.more} · ${s[lang][0]}" data-feature="${i}"></button>`).join('');
  $('.pages').querySelectorAll('button').forEach((b, i) => b.onclick = () => {
    showFeature(i);
    $('.pages').children[i].focus({preventScroll:true});
  });
}

function refreshHearts() {
  $('#favorites').classList.toggle('has-items', saved.size > 0);
  $('#favorites').setAttribute('aria-label', c.saved + ' (' + saved.size + ')');
  document.querySelectorAll('[data-save]').forEach(b => {
    const id = Number(b.dataset.save);
    const active = saved.has(id);
    const title = active ? c.remove : c.save;
    b.innerHTML = icon('heart') + (b.classList.contains('primary') ? title : '');
    b.setAttribute('aria-pressed', String(active));
    b.setAttribute('aria-label', title + ' · ' + stories[id][lang][3]);
    b.onclick = () => {
      if (saved.has(id)) saved.delete(id); else saved.add(id);
      const stored = persist('saved', [...saved]);
      if (!stored) {
        $('#status').textContent = c.session;
        $('#footer-copy').textContent = c.session;
      }
      refreshHearts();
    };
  });
}

function collection() {
  const home = section === 'home';
  $('nav').querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', String(section === (i || 'home'))));
  $('#section-title').textContent = home ? c.heading : (section === 'all' ? c.allTitle : c.nav[section]);
  $('#all').innerHTML = (home ? c.all : c.reset) + icon('arrow');
  const ids = home ? [1,2,3] : [0,1,2,3].filter(i => section === 'all' || stories[i].category === section);
  $('.grid').innerHTML = ids.map(id => `
    <article class="card">
      <button class="card-link" data-read="${id}">${photo(id)}${meta(id)}<span class="card-title">${stories[id][lang][3]}</span></button>
      <button class="save" data-save="${id}"></button>
    </article>`).join('');
  $('.grid').querySelectorAll('[data-read]').forEach(b => b.onclick = () => article(Number(b.dataset.read)));
  refreshHearts();
}

function select(next) {
  section = next;
  collection();
  if (section === 'home') {
    showFeature(0);
    window.scrollTo(0,0);
  } else {
    $('#section-title').focus({preventScroll:true});
    $('#explore').scrollIntoView();
  }
}

function modal(html) {
  if (!dialog.open) opener = document.activeElement;
  $('.inner').innerHTML = `<button class="close" aria-label="${c.close}">${icon('close')}</button>` + html;
  $('.close').onclick = () => dialog.close();
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $('.close').focus({preventScroll:true});
}

function article(id, from = '') {
  const [, , intro, title, first, body, second, end] = stories[id][lang];
  modal(`${photo(id)}${meta(id)}<h2 id="dialog-title">${title}</h2><p>${intro}</p>
    <h3>${first}</h3><p>${body}</p><h3>${second}</h3><p>${end}</p>
    <button class="primary" data-save="${id}"></button>
    ${from ? `<div><button id="back">${from === 'search' ? c.back : c.saved}</button></div>` : ''}`);
  if (from) $('#back').onclick = () => list(from);
  refreshHearts();
}

function list(mode) {
  const search = mode === 'search';
  modal(`<h2 id="dialog-title">${c[mode]}</h2>
    ${search ? `<input type="search" aria-label="${c.search}" placeholder="${c.placeholder}">` : ''}
    <div id="matches" aria-live="polite"></div>`);
  function filter() {
    const term = query.normalize('NFKC').trim().toLowerCase();
    const ids = search ? stories.flatMap((story, i) => {
      const words = [...story.en, ...story.zh, copy.en.nav[story.category], copy.zh.nav[story.category]];
      return words.join(' ').replaceAll('<br>', '').normalize('NFKC').toLowerCase().includes(term) ? [i] : [];
    }) : [...saved];
    $('#matches').innerHTML = ids.map(id => `
      <button class="match" data-id="${id}">${photo(id)}
      <span><small>${stories[id][lang][0]}</small>${stories[id][lang][3]}</span></button>`).join('') || `<p>${search ? c.none : c.empty}</p>`;
    document.querySelectorAll('.match').forEach(b => b.onclick = () => article(Number(b.dataset.id), mode));
  }
  if (search) {
    const input = $('input');
    input.value = query;
    input.oninput = () => { query = input.value; filter(); };
    input.focus();
  }
  filter();
}

function render() {
  c = copy[lang];
  document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
  document.title = c.site;
  $('nav').setAttribute('aria-label', c.navigation);
  $('nav').innerHTML = c.nav.map(n => `<button>${n}</button>`).join('');
  $('nav').querySelectorAll('button').forEach((b,i) => b.onclick = () => select(i || 'home'));
  $('#language').innerHTML = icon('globe') + c.lang;
  $('#open-search').innerHTML = icon('search');
  $('#open-search').setAttribute('aria-label', c.search);
  $('#favorites').innerHTML = icon('heart');
  $('#footer-copy').textContent = c.footer;
  showFeature(featured);
  collection();
}

dialog.onclose = () => {
  $('.inner').replaceChildren();
  opener?.focus({preventScroll:true});
};
dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
$('#language').onclick = () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  persist('lang', lang);
  render();
};
$('#favorites').onclick = () => list('saved');
$('#open-search').onclick = () => { query = ''; list('search'); };
$('#all').onclick = () => select(section === 'home' ? 'all' : 'home');
$('#read').onclick = () => article(featured);
render();
