// ===== ART (all drawn in code) =====
const ART = (() => {
const ICON = {
 silver:'<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="#9aa0a8" stroke="#e8ecf0" stroke-width="1"/><circle cx="10" cy="10" r="5.5" fill="none" stroke="#5a6068" stroke-width="1"/><path d="M10 6v8M8 8l2-2 2 2" stroke="#3a4048" stroke-width="1.2" fill="none"/></svg>',
 iron:'<svg viewBox="0 0 20 20"><path d="M3 13l3-6h8l3 6z" fill="#5a5560" stroke="#a8a0b0" stroke-width="1"/><path d="M6 7h8" stroke="#d0c8d8" stroke-width="1"/></svg>',
 runes:'<svg viewBox="0 0 20 20"><path d="M6 2h8l2 4v8l-2 4H6l-2-4V6z" fill="#e8dcc0" stroke="#fff6e0" stroke-width=".8"/><path d="M10 5v10M10 7l3 2M10 10l-3 2" stroke="#7a0c1a" stroke-width="1.6" fill="none"/></svg>',
 book:'<svg viewBox="0 0 24 24"><path d="M4 5c3-1.5 6-1.5 8 .5v14c-2-2-5-2-8-.5z M20 5c-3-1.5-6-1.5-8 .5v14c2-2 5-2 8-.5z" fill="none" stroke="#c9b38f" stroke-width="1.3"/><path d="M8 9l1 2 1-2M15 8v4" stroke="#e0334a" stroke-width="1.2" fill="none"/></svg>',
 gear:'<svg viewBox="0 0 24 24"><path d="M12 2l2 3 3.5-.8.6 3.5 3.2 1.6-1.5 3.2 1.5 3.2-3.2 1.6-.6 3.5L14 19l-2 3-2-3-3.5.8-.6-3.5-3.2-1.6 1.5-3.2-1.5-3.2 3.2-1.6.6-3.5L10 5z" fill="none" stroke="#c9b38f" stroke-width="1.3"/><circle cx="12" cy="12" r="3.4" fill="none" stroke="#e0334a" stroke-width="1.4"/></svg>',
};

function sceneSVG(R, opts){
 opts = opts || {};
 const [a, b, c] = R.sky, moon = R.moon;
 const id = 's' + Math.random().toString(36).slice(2, 7);
 const village = opts.village;
 return `<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient id="${id}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset=".72" stop-color="${c}"/><stop offset="1" stop-color="#030203"/></linearGradient>
 <radialGradient id="${id}mg"><stop offset="0" stop-color="${moon}" stop-opacity=".55"/><stop offset=".45" stop-color="${moon}" stop-opacity=".15"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
 <radialGradient id="${id}mn" cx=".4" cy=".35"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".25" stop-color="${moon}"/><stop offset="1" stop-color="#1a0508"/></radialGradient>
 <radialGradient id="${id}vg" cx=".5" cy=".45" r=".78"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".92"/></radialGradient>
 <filter id="${id}fog" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".008 .03" numOctaves="4" seed="7"/><feColorMatrix values="0 0 0 0 .75  0 0 0 0 .7  0 0 0 0 .75  0 0 0 .9 -.25"/></filter>
 <filter id="${id}gr"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .06 0"/></filter>
 <linearGradient id="${id}ff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".35" stop-color="#fff"/><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
 <mask id="${id}fm" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#${id}ff)"/></mask>
 <linearGradient id="${id}gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050304" stop-opacity="0"/><stop offset=".3" stop-color="#050304" stop-opacity=".85"/><stop offset="1" stop-color="#050304"/></linearGradient>
</defs>
<rect width="390" height="844" fill="url(#${id}sky)"/>
<circle cx="285" cy="200" r="${opts && opts.full ? 210 : 160}" fill="url(#${id}mg)" style="animation:pulse 6s ease-in-out infinite"/>
<circle cx="285" cy="200" r="${opts && opts.full ? 72 : 58}" fill="url(#${id}mn)"/>
<defs><linearGradient id="${id}ry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${moon}" stop-opacity=".5"/><stop offset=".6" stop-color="${moon}" stop-opacity="0"/></linearGradient></defs><g class="rays" fill="url(#${id}ry)" opacity=".16" style="mix-blend-mode:screen"><path d="M285 200 L-40 900 L20 900z"/><path d="M285 200 L60 900 L100 900z"/><path d="M285 200 L150 900 L220 900z"/><path d="M285 200 L250 900 L295 900z"/><path d="M285 200 L330 900 L390 900z"/></g>
<g fill="#000" opacity=".35"><path d="M250 190 q20 -8 30 4 q-14 4 -30 -4z M300 228 q12 -2 18 6 q-10 2 -18 -6z"/></g>
<g fill="#050305"><path d="M120 140 q8 -6 14 0 q6 -6 14 0 q-7 -2 -14 3 q-7 -5 -14 -3z"/><path d="M165 112 q5 -4 9 0 q4 -4 9 0 q-4 -1 -9 2 q-5 -3 -9 -2z"/><path d="M335 112 q6 -5 11 0 q5 -5 11 0 q-5 -1 -11 2 q-6 -3 -11 -2z"/></g>
<path d="M0 420 L40 360 L70 390 L120 320 L160 380 L210 340 L260 395 L300 350 L350 400 L390 360 L390 540 L0 540z" fill="#120a0e" opacity=".9"/>
${village ? villageSil() : churchSil()}
<g stroke="#050305" stroke-width="5" fill="none" stroke-linecap="round"><path d="M355 540 L350 400 M351 450 L330 420 M352 430 L372 395 M350 410 L340 380"/><path d="M140 540 L144 455 M143 480 L125 460 M144 468 L160 444" stroke-width="3"/></g>
<g fill="#0a0709"><path d="M300 540 L302 485 q10 -10 20 0 L324 540z"/><path d="M110 545 L111 505 q8 -8 15 0 L127 545z"/></g>
<g class="fogdrift" mask="url(#${id}fm)"><rect x="-60" y="400" width="510" height="320" filter="url(#${id}fog)" opacity=".55"/></g>
<rect y="520" width="390" height="324" fill="url(#${id}gd)"/>
<rect width="390" height="844" fill="url(#${id}vg)"/>
<rect width="390" height="844" filter="url(#${id}gr)"/>
</svg>`;
}
function churchSil(){
 return `<g fill="#07040a"><rect x="22" y="400" width="70" height="90"/><path d="M14 405 L57 370 L100 405z"/><rect x="30" y="355" width="54" height="22"/><path d="M24 360 L57 328 L90 360z"/><rect x="40" y="310" width="34" height="20"/><path d="M34 314 L57 280 L80 314z"/><rect x="54" y="242" width="6" height="40"/><path d="M14 405 q-8 -14 -2 -22 q4 6 2 22z M100 405 q8 -14 2 -22 q-4 6 -2 22z M24 360 q-8 -12 -2 -19 q4 5 2 19z M90 360 q8 -12 2 -19 q-4 5 -2 19z"/></g><rect x="52" y="446" width="10" height="26" fill="#d9792a" opacity=".45"/>`;
}
function villageSil(){
 return `<g fill="#07040a">
 <path d="M10 470 L60 420 L110 470z"/><rect x="18" y="468" width="84" height="40"/>
 <path d="M150 460 L215 400 L280 460z"/><rect x="160" y="458" width="110" height="50"/>
 <path d="M150 460 q-10 -16 -2 -24 q5 6 2 24z M280 460 q10 -16 2 -24 q-5 6 -2 24z"/>
 <path d="M300 480 L335 448 L370 480z"/><rect x="306" y="478" width="58" height="30"/></g>
 <rect x="208" y="478" width="14" height="30" fill="#d9792a" opacity=".55"/><rect x="54" y="486" width="9" height="22" fill="#d9792a" opacity=".45"/><rect x="330" y="490" width="8" height="18" fill="#d9792a" opacity=".4"/>
 <g fill="#3a3036" opacity=".35"><circle cx="230" cy="380" r="10"/><circle cx="238" cy="356" r="13"/><circle cx="232" cy="328" r="16"/></g>`;
}

// ---------- hero portraits (viewBox 0 0 110 120) ----------
const ACC = {spear:'#c9b38f', axe:'#b3182a', witch:'#5ff0c0', bow:'#9fbf7a', hammer:'#a8a0b0', raven:'#8fa6c8', horn:'#d9a441', drowned:'#3fa8a0'};
function heroArt(look){
 const acc = ACC[look] || '#c9b38f', body = '#2e1c20', dark = '#1a1014';
 const bust = `<path d="M18 120 C18 88 32 72 55 68 C78 72 92 88 92 120z" fill="${body}"/><path d="M40 70 q15 8 30 0 l2 6 q-17 8 -34 0z" fill="${dark}"/>`;
 const head = `<path d="M41 50 C39 28 71 28 69 50 C69 64 41 64 41 50z" fill="${body}"/>`;
 const eyes = (c) => `<circle cx="49.5" cy="49" r="1.6" fill="${c}"/><circle cx="60.5" cy="49" r="1.6" fill="${c}"/>`;
 let x = '';
 switch (look){
  case 'spear': x = `${bust}${head}<path d="M39 44 L33 20 L45 37z M71 44 L77 20 L65 37z" fill="${dark}"/><path d="M42 40 q13 -10 26 0 l-2 4 q-11 -6 -22 0z" fill="#6b5a44"/>${eyes('#e8dcc8')}<path d="M90 16 L90 120" stroke="#6b5a44" stroke-width="2.5"/><path d="M86 18 L90 2 L94 18z" fill="${acc}"/><circle cx="24" cy="98" r="15" fill="${dark}" stroke="#6b5a44" stroke-width="2"/><circle cx="24" cy="98" r="3" fill="${acc}"/>`; break;
  case 'axe': x = `${bust}${head}<path d="M36 42 C30 26 42 14 55 16 C68 14 80 26 74 42 C70 34 62 30 55 30 C48 30 40 34 36 42z" fill="#3a2a24"/><path d="M38 30 l-6 -8 l9 4z M72 30 l6 -8 l-9 4z" fill="#d8c8b0"/>${eyes('#ff5a4a')}<path d="M16 66 L34 100" stroke="#6b5a44" stroke-width="3.5"/><path d="M10 58 Q22 52 26 66 Q14 72 10 58z" fill="${acc}"/>`; break;
  case 'witch': x = `<path d="M24 120 C24 84 34 64 55 58 C76 64 86 84 86 120z" fill="${body}"/><path d="M36 60 C28 32 82 32 74 60 L77 88 L33 88z" fill="${dark}"/><circle cx="55" cy="51" r="9" fill="#0a0608"/>${eyes(acc)}<circle cx="88" cy="62" r="7" fill="${acc}" opacity=".9"/><circle cx="88" cy="62" r="15" fill="${acc}" opacity=".15"/><path d="M40 92 q15 6 30 0" stroke="${acc}" stroke-width="1" fill="none" opacity=".6"/>`; break;
  case 'bow': x = `${bust}${head}<path d="M38 50 C34 30 48 22 55 24 C62 22 76 30 72 50 L76 70 C66 60 44 60 34 70z" fill="#4a3a30"/><path d="M40 34 l-4 -10 l8 6z M70 34 l4 -10 l-8 6z" fill="#4a3a30"/>${eyes('#f0e0a0')}<path d="M92 14 Q74 64 92 114" stroke="#6b5a44" stroke-width="2.5" fill="none"/><path d="M92 14 L92 114" stroke="${acc}" stroke-width=".8" opacity=".7"/>`; break;
  case 'hammer': x = `${bust}${head}<path d="M38 46 C36 26 74 26 72 46 L72 52 L38 52z" fill="#3a3640"/><path d="M53 30 L57 30 L57 58 L53 58z" fill="#3a3640"/><path d="M42 52 q13 6 26 0 l0 10 q-13 6 -26 0z" fill="#8a8a90" opacity=".5"/>${eyes('#e8dcc8')}<path d="M20 64 L20 120" stroke="#6b5a44" stroke-width="3.5"/><rect x="8" y="52" width="24" height="16" fill="${acc}" stroke="#2a2630"/>`; break;
  case 'raven': x = `${bust}<path d="M36 64 C30 40 40 28 55 26 C70 28 80 40 74 64 L72 80 L38 80z" fill="#120a10"/>${head}<path d="M42 40 q13 -6 26 0 q-4 -10 -13 -12 q-9 2 -13 12z" fill="#120a10"/>${eyes('#d8e8ff')}<path d="M80 44 q8 -10 18 -6 q-2 4 -6 6 l8 4 q-10 4 -18 2z" fill="#0a0608"/><circle cx="91" cy="41" r="1" fill="${acc}"/><path d="M14 56 q8 -10 18 -6 q-2 4 -6 6 l8 4 q-10 4 -18 2z" fill="#0a0608" opacity=".6"/><circle cx="25" cy="53" r="1" fill="#fff" opacity=".6"/>`; break;
  case 'horn': x = `${bust}${head}<path d="M38 48 C34 30 50 22 55 24 C62 22 78 30 72 48 L78 96 L68 96 L66 56 L44 56 L42 96 L32 96z" fill="#5a2a20"/>${eyes('#f0e0c0')}<path d="M80 64 C92 60 100 50 100 40 L94 40 C92 50 86 56 78 58z" fill="${acc}"/><path d="M42 82 q13 8 26 0" stroke="${acc}" stroke-width="1.5" fill="none"/>`; break;
  case 'drowned': x = `${bust}${head}<path d="M40 44 C38 30 72 30 70 44 L74 90 L66 70 L64 92 L58 72 L55 94 L52 72 L46 92 L44 70 L36 90z" fill="#1a3030" opacity=".9"/>${eyes(acc)}<circle cx="49.5" cy="49" r="4" fill="${acc}" opacity=".25"/><circle cx="60.5" cy="49" r="4" fill="${acc}" opacity=".25"/><path d="M30 100 q4 -8 0 -16 M84 104 q-4 -8 0 -16" stroke="#2a5050" stroke-width="2" fill="none"/>`; break;
 }
 return `<svg class="art" viewBox="0 0 110 120" preserveAspectRatio="xMidYMax meet"><defs><radialGradient id="hg${look}" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="${acc}" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs><rect width="110" height="120" fill="url(#hg${look})"/>${x}</svg>`;
}

// ---------- foes (viewBox 0 0 260 300, feet at bottom) ----------
function eyeG(id, c){ return `<radialGradient id="${id}"><stop offset="0" stop-color="#ffffff"/><stop offset=".3" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`; }
function foeArt(shape, eye, boss, rim){
 const id = 'f' + Math.random().toString(36).slice(2, 7);
 const body = '#0c070a', limb = '#100a0d', r = rim || '#7a1424';
 let g = '';
 switch (shape){
  case 'draugr': g = `<g transform="translate(130 300)">
   <path d="M-112 0 C-104 -50 -88 -110 -62 -150 C-48 -180 -36 -200 -28 -226 L-20 -262 C-12 -282 12 -282 20 -262 L28 -226 C36 -200 48 -180 62 -150 C88 -110 104 -50 112 0 L96 -8 L82 6 L70 -12 L52 10 L40 -16 L22 12 L5 -14 L-14 12 L-32 -14 L-50 10 L-66 -12 L-82 6 L-96 -10z" fill="${body}"/>
   <path d="M-54 -168 C-88 -140 -108 -96 -122 -44 L-130 -10 L-126 -6 L-121 -32 L-117 -2 L-113 -4 L-114 -34 L-105 -6 L-101 -9 L-107 -42 C-95 -88 -78 -122 -48 -146z" fill="${limb}"/>
   <path d="M54 -168 C88 -140 108 -96 122 -44 L130 -10 L126 -6 L121 -32 L117 -2 L113 -4 L114 -34 L105 -6 L101 -9 L107 -42 C95 -88 78 -122 48 -146z" fill="${limb}"/>
   ${boss ? `<path d="M-20 -258 C-46 -262 -64 -290 -60 -322 C-52 -298 -40 -282 -16 -272z" fill="${body}"/><path d="M20 -258 C46 -262 64 -290 60 -322 C52 -298 40 -282 16 -272z" fill="${body}"/><path d="M22 -258 C46 -262 64 -290 60 -322" stroke="${r}" stroke-width="1.6" fill="none"/>` : `<path d="M-18 -262 l-8 -14 l14 6z M18 -262 l8 -14 l-14 6z" fill="${body}"/>`}
   <path d="M-16 -262 C-16 -278 16 -278 16 -262 L14 -236 L7 -226 L-7 -226 L-14 -236z" fill="#2a2024"/>
   <path d="M-13 -253 q5 -5 10 0 q-5 5 -10 0z M3 -253 q5 -5 10 0 q-5 5 -10 0z" fill="#000"/>
   <path d="M-6 -233 L6 -233 M-4 -233 L-4 -228 M0 -233 L0 -227 M4 -233 L4 -228" stroke="#000" stroke-width="1.2"/>
   <g stroke="#1c1418" stroke-width="2" fill="none"><path d="M-18 -246 q-9 36 -4 80 M-22 -250 q-14 44 -10 98 M18 -246 q9 36 4 80 M22 -250 q14 44 10 98"/></g>
   <circle cx="-8" cy="-253" r="10" fill="url(#${id}e)"/><circle cx="8" cy="-253" r="10" fill="url(#${id}e)"/>
   <g stroke="${eye}" stroke-width="1.6" fill="none" opacity=".85"><path d="M-5 -178 L-5 -152 M-5 -178 L5 -170 M-5 -170 L5 -162"/>${boss ? '<path d="M-20 -142 L-20 -124 M-26 -136 L-14 -130"/><path d="M20 -142 L20 -124 L27 -133"/>' : ''}</g>
   <g stroke="#2a1a1e" stroke-width="2" fill="none" opacity=".8"><path d="M-26 -116 q26 9 52 0 M-30 -100 q30 10 60 0 M-32 -84 q32 10 64 0"/></g>
  </g>`; break;
  case 'beast': g = `<g transform="translate(130 300)">
   <path d="M-120 0 C-118 -40 -110 -70 -96 -96 C-110 -110 -112 -132 -100 -150 C-86 -168 -60 -176 -40 -168 C-24 -186 24 -186 40 -168 C60 -176 86 -168 100 -150 C112 -132 110 -110 96 -96 C110 -70 118 -40 120 0 L100 0 L92 -30 L80 0 L50 0 L44 -40 L-44 -40 L-50 0 L-80 0 L-92 -30 L-100 0z" fill="${body}"/>
   <path d="M-60 -170 C-56 -210 -36 -236 0 -240 C36 -236 56 -210 60 -170 C50 -150 30 -136 0 -134 C-30 -136 -50 -150 -60 -170z" fill="${limb}"/>
   <path d="M-48 -214 L-66 -262 L-30 -230z M48 -214 L66 -262 L30 -230z" fill="${body}"/>
   ${boss ? `<path d="M-30 -120 C-20 -90 20 -90 30 -120 C20 -100 -20 -100 -30 -120z" fill="#7a0c1a"/><path d="M-40 -150 q40 30 80 0" stroke="#7a0c1a" stroke-width="4" fill="none"/>` : ''}
   <path d="M-34 -160 L-26 -146 L-20 -160 L-12 -144 L-4 -160 L4 -144 L12 -160 L20 -146 L26 -160 L34 -150 L0 -140z" fill="#d8ccb8"/>
   <circle cx="-24" cy="-196" r="11" fill="url(#${id}e)"/><circle cx="24" cy="-196" r="11" fill="url(#${id}e)"/>
   <g stroke="${r}" stroke-width="1.5" fill="none" opacity=".8"><path d="M60 -170 C56 -210 36 -236 0 -240"/></g>
  </g>`; break;
  case 'bird': g = `<g transform="translate(130 260)">
   <path d="M0 -90 C-40 -120 -90 -140 -128 -120 C-110 -110 -100 -100 -96 -86 C-112 -84 -122 -76 -126 -64 C-104 -70 -84 -64 -70 -56 C-80 -46 -84 -36 -82 -24 C-60 -40 -30 -46 -14 -40 L-16 10 L-6 -6 L0 14 L6 -6 L16 10 L14 -40 C30 -46 60 -40 82 -24 C84 -36 80 -46 70 -56 C84 -64 104 -70 126 -64 C122 -76 112 -84 96 -86 C100 -100 110 -110 128 -120 C90 -140 40 -120 0 -90z" fill="${body}"/>
   <path d="M-16 -100 C-18 -130 18 -130 16 -100 C12 -86 -12 -86 -16 -100z" fill="${limb}"/>
   <path d="M-4 -102 L0 -84 L4 -102z" fill="#3a3036"/>
   <circle cx="-7" cy="-110" r="7" fill="url(#${id}e)"/><circle cx="7" cy="-110" r="7" fill="url(#${id}e)"/>
   <path d="M-6 14 L-10 30 M6 14 L10 30" stroke="#2a2024" stroke-width="2"/>
  </g>`; break;
  case 'troll': g = `<g transform="translate(130 300)">
   <path d="M-96 0 C-104 -40 -100 -90 -84 -130 C-74 -158 -50 -178 -20 -184 L20 -184 C50 -178 76 -160 88 -128 C100 -92 104 -40 98 0 L70 0 L62 -34 L48 0 L20 0 L14 -40 L-14 -40 L-20 0 L-48 0 L-60 -32 L-70 0z" fill="${body}"/>
   <path d="M-84 -128 C-108 -100 -118 -60 -120 -20 L-124 6 L-112 4 L-108 -14 L-102 6 L-94 4 L-98 -24 C-92 -60 -82 -92 -66 -112z" fill="${limb}"/>
   <path d="M84 -128 C108 -100 118 -60 120 -20 L124 6 L112 4 L108 -14 L102 6 L94 4 L98 -24 C92 -60 82 -92 66 -112z" fill="${limb}"/>
   <path d="M-46 -176 C-60 -206 -50 -246 -16 -258 C10 -266 44 -254 52 -224 C58 -200 50 -182 40 -174z" fill="${body}"/>
   <path d="M-6 -222 C4 -210 14 -196 12 -180 C6 -184 0 -192 -6 -200z" fill="#2a2024"/>
   <path d="M-50 -236 C-70 -246 -84 -238 -92 -226 C-76 -230 -64 -226 -52 -220z M50 -236 C70 -246 84 -238 92 -226 C76 -230 64 -226 52 -220z" fill="${limb}"/>
   ${boss ? `<path d="M-30 -254 C-44 -280 -40 -300 -24 -312 C-30 -292 -24 -276 -16 -262z M30 -254 C44 -280 40 -300 24 -312 C30 -292 24 -276 16 -262z" fill="${body}"/><path d="M30 -254 C44 -280 40 -300 24 -312" stroke="${r}" stroke-width="1.6" fill="none"/>
   <g fill="${body}"><path d="M86 -40 C110 -30 126 -6 122 4 L114 2 C114 -10 104 -24 88 -30z"/><path d="M80 -20 C100 -6 106 6 100 10 L94 6 C94 0 88 -8 78 -12z"/><path d="M-86 -40 C-110 -30 -126 -6 -122 4 L-114 2 C-114 -10 -104 -24 -88 -30z"/></g>` : `<path d="M56 -150 C84 -170 110 -150 112 -118 C114 -92 98 -76 76 -80 C64 -96 58 -120 56 -150z" fill="#1a1216"/><path d="M60 -150 C80 -160 96 -152 104 -136" stroke="#3a2a22" stroke-width="2" fill="none"/>`}
   <g stroke="#1c1418" stroke-width="2" fill="none"><path d="M-36 -250 q-16 20 -12 54 M-24 -258 q-22 34 -18 70 M30 -254 q14 24 8 60"/></g>
   <path d="M-18 -188 L-12 -176 L-6 -188 L0 -174 L6 -188 L12 -176 L18 -188 L14 -170 L-14 -170z" fill="#d8ccb8"/>
   <circle cx="-18" cy="-226" r="10" fill="url(#${id}e)"/><circle cx="16" cy="-226" r="10" fill="url(#${id}e)"/>
   <g stroke="${r}" stroke-width="1.5" fill="none" opacity=".8"><path d="M52 -224 C58 -200 50 -182 40 -174"/><path d="M88 -128 C100 -92 104 -40 98 0"/></g>
  </g>`; break;
  case 'rider': g = `<g transform="translate(130 300)">
   <path d="M-110 -150 C-118 -170 -112 -196 -96 -208 C-86 -214 -74 -210 -70 -200 C-56 -170 -40 -150 -10 -146 L70 -146 C96 -146 112 -128 112 -104 C112 -88 104 -76 94 -70 L100 -30 L104 0 L94 0 L88 -32 L80 -66 L56 -70 L54 -30 L58 0 L48 0 L42 -32 L36 -72 L-40 -72 L-46 -34 L-40 0 L-50 0 L-58 -36 L-62 -78 C-74 -86 -82 -100 -84 -118 C-92 -126 -104 -136 -110 -150z" fill="${body}"/>
   <path d="M-104 -196 L-114 -224 L-94 -206z M-90 -206 L-94 -232 L-80 -210z" fill="${body}"/>
   <path d="M-84 -200 C-70 -194 -60 -178 -54 -160 C-66 -166 -78 -178 -84 -200z" fill="#2a2024"/>
   <path d="M112 -110 C128 -100 136 -70 128 -40 C122 -60 116 -78 108 -88z" fill="${limb}"/>
   <path d="M-6 -150 C-12 -190 -6 -224 14 -240 C32 -254 52 -250 62 -232 C70 -212 66 -180 56 -150z" fill="${limb}"/>
   <path d="M20 -236 C14 -258 26 -276 42 -276 C58 -276 66 -258 60 -238 C52 -228 30 -226 20 -236z" fill="${body}"/>
   <path d="M60 -232 C90 -226 112 -196 118 -150 C104 -176 86 -196 62 -206z" fill="#140d10" opacity=".95"/>
   <path d="M2 -200 L-70 -290 L-64 -292 L8 -206z" fill="#2a2024"/><path d="M-70 -290 L-78 -300 L-62 -296z" fill="#8fa6c8"/>
   ${boss ? `<path d="M26 -270 L14 -296 L22 -294 L18 -312 L30 -284z M54 -270 L66 -296 L58 -294 L62 -312 L50 -284z" fill="${body}"/><path d="M54 -270 L66 -296 L58 -294 L62 -312" stroke="${r}" stroke-width="1.4" fill="none"/>
   <g fill="${body}"><path d="M20 -72 L16 -30 L22 0 L14 0 L8 -32 L10 -72z"/><path d="M-20 -72 L-24 -32 L-18 0 L-26 0 L-32 -34 L-28 -72z"/></g>` : ''}
   <circle cx="34" cy="-252" r="7" fill="url(#${id}e)"/><circle cx="50" cy="-252" r="7" fill="url(#${id}e)"/><circle cx="-92" cy="-190" r="6" fill="url(#${id}e)"/>
   <g stroke="${r}" stroke-width="1.5" fill="none" opacity=".8"><path d="M70 -146 C96 -146 112 -128 112 -104"/><path d="M62 -232 C70 -212 66 -180 56 -150"/></g>
   <g stroke="#8fa6c8" stroke-width="1" fill="none" opacity=".35"><path d="M100 -30 q14 10 22 24 M-50 -10 q-16 6 -28 14 M54 -20 q10 8 14 20"/></g>
  </g>`; break;
  case 'cat': g = `<g transform="translate(130 300)">
   <path d="M-112 0 C-118 -30 -112 -70 -96 -100 C-80 -132 -56 -150 -24 -154 C10 -158 40 -150 62 -134 C84 -118 100 -92 104 -60 C108 -30 104 -12 100 0 L80 0 L76 -24 L66 0 L40 0 L36 -30 L-30 -30 L-36 0 L-62 0 L-72 -26 L-80 0z" fill="${body}"/>
   <path d="M100 -40 C124 -50 132 -84 122 -116 C116 -136 100 -150 86 -150 C100 -136 106 -118 104 -98 C102 -74 96 -58 92 -48z" fill="${limb}"/>
   <g stroke="#1c1418" stroke-width="2.4" fill="none"><path d="M30 -150 l2 -12 M50 -144 l4 -12 M70 -132 l6 -10 M84 -118 l8 -8"/></g>
   ${boss ? `<g fill="${body}"><path d="M-6 -152 L4 -176 L10 -150z M14 -152 L28 -174 L30 -146z M34 -146 L52 -164 L50 -138z M54 -138 L72 -150 L68 -128z"/></g>` : ''}
   <g stroke="${r}" stroke-width="1.5" fill="none" opacity=".8"><path d="M16 -153 C42 -151 70 -136 86 -116 C98 -100 104 -80 104 -60"/></g>
   <path d="M-102 -100 C-114 -130 -106 -166 -82 -186 C-62 -202 -32 -202 -12 -186 C8 -168 10 -136 0 -114 C-10 -98 -30 -90 -52 -90 C-72 -90 -92 -94 -102 -100z" fill="${body}"/>
   <path d="M-90 -170 L-100 -228 L-66 -192z M-14 -188 L-4 -244 L-34 -198z" fill="${body}"/><path d="M-88 -178 L-94 -212 L-74 -192z M-16 -194 L-10 -226 L-28 -200z" fill="#3a1418"/>
   <path d="M-102 -138 C-112 -128 -112 -114 -104 -104 M-2 -138 C8 -128 8 -114 0 -104" stroke="#1c1418" stroke-width="2" fill="none"/>
   <circle cx="-70" cy="-150" r="15" fill="url(#${id}e)" opacity=".7"/><circle cx="-28" cy="-150" r="15" fill="url(#${id}e)" opacity=".7"/>
   <path d="M-85 -157 C-76 -161 -62 -155 -55 -147 C-66 -141 -79 -146 -85 -157z" fill="${eye}"/><path d="M-13 -157 C-22 -161 -36 -155 -43 -147 C-32 -141 -19 -146 -13 -157z" fill="${eye}"/>
   <path d="M-82 -157 C-74 -159 -64 -155 -59 -150" stroke="#ffffff" stroke-width="1.2" fill="none" opacity=".7"/><path d="M-16 -157 C-24 -159 -34 -155 -39 -150" stroke="#ffffff" stroke-width="1.2" fill="none" opacity=".7"/>
   <ellipse cx="-69" cy="-151" rx="2" ry="7" fill="#000" transform="rotate(-12 -69 -151)"/><ellipse cx="-29" cy="-151" rx="2" ry="7" fill="#000" transform="rotate(12 -29 -151)"/>
   <path d="M-94 -166 L-52 -153 L-55 -149 L-92 -159z M-4 -166 L-46 -153 L-43 -149 L-6 -159z" fill="${body}"/>
   <path d="M-54 -134 L-44 -134 L-49 -128z" fill="#3a1418"/><path d="M-49 -128 L-49 -122" stroke="#2a1a1e" stroke-width="1.6"/>
   <path d="M-66 -122 C-60 -120 -54 -120 -49 -122 C-44 -120 -38 -120 -32 -122 C-34 -108 -42 -100 -49 -100 C-56 -100 -64 -108 -66 -122z" fill="#3a080e"/>
   <path d="M-63 -121 L-58 -121 L-60 -108z M-40 -121 L-35 -121 L-38 -108z" fill="#ece2d0"/><path d="M-56 -102 L-53 -102 L-54.5 -108z M-45 -102 L-42 -102 L-43.5 -108z" fill="#ece2d0"/>
   <g stroke="#cfc4b4" stroke-width="1" opacity=".6"><path d="M-66 -126 l-42 -8 M-66 -122 l-44 2 M-64 -118 l-38 10 M-32 -126 l42 -8 M-32 -122 l44 2 M-34 -118 l38 10"/></g>
   ${boss ? `<path d="M-84 -92 C-60 -80 -30 -80 -10 -92" stroke="#b3182a" stroke-width="5" fill="none"/><g fill="#c9b38f"><circle cx="-66" cy="-84" r="4"/><circle cx="-46" cy="-82" r="4"/><circle cx="-26" cy="-85" r="4"/></g>` : ''}
  </g>`; break;
  case 'wraith': g = `<g transform="translate(130 300)">
   <path d="M-90 -6 C-96 -60 -80 -130 -50 -180 C-40 -220 -30 -250 0 -262 C30 -250 40 -220 50 -180 C80 -130 96 -60 90 -6 L76 -26 L64 4 L50 -30 L34 0 L20 -34 L4 -2 L-10 -36 L-26 0 L-40 -32 L-56 2 L-68 -28 L-80 4z" fill="${body}"/>
   <path d="M-30 -230 C-36 -180 -60 -120 -70 -60 M30 -230 C36 -180 60 -120 70 -60 M-22 -236 C-26 -170 -40 -100 -46 -40 M22 -236 C26 -170 40 -100 46 -40" stroke="#1c1418" stroke-width="3" fill="none"/>
   <path d="M-18 -220 C-18 -246 18 -246 18 -220 C18 -196 -18 -196 -18 -220z" fill="#000"/>
   ${boss ? `<path d="M-26 -250 L-20 -276 L-10 -256 L0 -284 L10 -256 L20 -276 L26 -250 C10 -258 -10 -258 -26 -250z" fill="#2a2024"/><path d="M0 -284 L0 -256" stroke="${eye}" stroke-width="1"/><path d="M0 -196 C30 -190 46 -170 60 -150 L58 -6" stroke="#3a3036" stroke-width="1.5" fill="none" opacity=".6"/>` : ''}
   <circle cx="-7" cy="-222" r="8" fill="url(#${id}e)"/><circle cx="7" cy="-222" r="8" fill="url(#${id}e)"/>
   <path d="M-56 -150 C-76 -130 -96 -110 -110 -84 L-104 -82 L-100 -96 L-98 -80 L-92 -82 L-94 -96 L-86 -82" stroke="${limb}" stroke-width="7" fill="none"/>
   <path d="M56 -150 C76 -130 96 -110 110 -84" stroke="${limb}" stroke-width="7" fill="none"/>
   <g stroke="${r}" stroke-width="1.4" fill="none" opacity=".7"><path d="M50 -180 C80 -130 96 -60 90 -6"/></g>
  </g>`; break;
  case 'serpent': g = `<g transform="translate(130 300)">
   <path d="M-120 0 C-120 -40 -60 -50 0 -46 C60 -42 120 -40 116 -10 C112 10 60 6 0 6 C-60 6 -120 14 -120 0z" fill="${limb}"/>
   <path d="M-70 -30 C-100 -80 -60 -120 -10 -118 C40 -116 70 -140 60 -180 C52 -214 20 -226 -6 -224 L-4 -204 C16 -206 36 -196 38 -176 C40 -150 10 -136 -20 -138 C-60 -140 -80 -100 -50 -46z" fill="${body}"/>
   <path d="M-34 -230 C-30 -262 30 -270 46 -246 C56 -230 40 -206 12 -204 C-14 -202 -38 -210 -34 -230z" fill="${body}"/>
   <path d="M-10 -206 L-6 -190 L-2 -206 M14 -205 L16 -190 L20 -206" stroke="#d8ccb8" stroke-width="2" fill="none"/>
   ${boss ? `<path d="M-30 -240 L-50 -270 L-22 -250z M40 -244 L62 -272 L32 -252z" fill="${body}"/><g stroke="#2a3a3a" stroke-width="1.5" fill="none" opacity=".7"><path d="M-80 -60 q10 -10 20 0 q10 -10 20 0 M20 -120 q10 -10 20 0 q10 -10 20 0 M-40 -10 q10 -8 20 0 q10 -8 20 0 q10 -8 20 0"/></g>` : ''}
   <circle cx="-8" cy="-232" r="8" fill="url(#${id}e)"/><circle cx="22" cy="-234" r="8" fill="url(#${id}e)"/>
   <path d="M38 -176 C40 -150 10 -136 -20 -138" stroke="${r}" stroke-width="1.4" fill="none" opacity=".7"/>
  </g>`; break;
  case 'dragon': g = `<g transform="translate(130 300)">
   <path d="M-40 -150 C-80 -170 -120 -220 -126 -270 C-108 -250 -96 -246 -86 -248 C-94 -232 -92 -220 -84 -210 C-74 -224 -64 -228 -54 -226 C-58 -210 -56 -196 -46 -186z" fill="${limb}"/>
   <path d="M40 -150 C80 -170 120 -220 126 -270 C108 -250 96 -246 86 -248 C94 -232 92 -220 84 -210 C74 -224 64 -228 54 -226 C58 -210 56 -196 46 -186z" fill="${limb}"/>
   <path d="M-96 0 C-90 -60 -60 -120 -30 -160 C-26 -190 -20 -206 0 -210 C20 -206 26 -190 30 -160 C60 -120 90 -60 96 0 L70 0 L60 -30 L46 0 L-46 0 L-60 -30 L-70 0z" fill="${body}"/>
   <path d="M-26 -196 C-30 -240 -16 -262 0 -266 C16 -262 30 -240 26 -196 C18 -180 -18 -180 -26 -196z" fill="${body}"/>
   <path d="M-18 -246 L-36 -284 L-10 -258z M18 -246 L36 -284 L10 -258z" fill="${body}"/>
   ${boss ? '<path d="M-24 -256 L-44 -270 L-22 -264z M24 -256 L44 -270 L22 -264z" fill="' + body + '"/>' : ''}
   <path d="M-14 -196 L-10 -184 L-6 -196 L-2 -184 L2 -196 L6 -184 L10 -196 L14 -184" stroke="#d8ccb8" stroke-width="1.5" fill="none"/>
   <circle cx="-10" cy="-226" r="8" fill="url(#${id}e)"/><circle cx="10" cy="-226" r="8" fill="url(#${id}e)"/>
   <path d="M30 -160 C60 -120 90 -60 96 0" stroke="${r}" stroke-width="1.5" fill="none" opacity=".7"/>
  </g>`; break;
 }
 return `<svg class="fart" viewBox="0 0 260 300" preserveAspectRatio="xMidYMax meet"><defs>${eyeG(id + 'e', eye)}</defs>${g}</svg>`;
}

function raven(){ // logo mark
 return `<svg viewBox="0 0 200 120" width="160" height="96"><defs><radialGradient id="rvm"><stop offset="0" stop-color="#ff6a5a"/><stop offset=".6" stop-color="#b3182a"/><stop offset="1" stop-color="#3a0508"/></radialGradient></defs>
 <circle cx="100" cy="60" r="46" fill="url(#rvm)" opacity=".9"/>
 <path d="M100 74 C78 58 48 50 18 58 C34 62 42 68 46 76 C34 76 26 82 22 90 C40 84 56 86 68 92 C62 98 60 104 62 112 C74 100 88 94 96 94 L94 112 L100 102 L106 112 L104 94 C112 94 126 100 138 112 C140 104 138 98 132 92 C144 86 160 84 178 90 C174 82 166 76 154 76 C158 68 166 62 182 58 C152 50 122 58 100 74z" fill="#050305"/>
 <path d="M92 70 C90 52 110 52 108 70 C106 78 94 78 92 70z" fill="#050305"/><path d="M98 72 L100 84 L102 72z" fill="#2a2024"/><circle cx="96" cy="64" r="2" fill="#5ff0c0"/><circle cx="104" cy="64" r="2" fill="#5ff0c0"/></svg>`;
}

function seer(){ // the guide: a hooded seer with a raven on her shoulder
 return `<svg viewBox="0 0 80 90" width="100%" height="100%"><defs><radialGradient id="seg" cx=".5" cy=".4"><stop offset="0" stop-color="#5ff0c0" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
 <rect width="80" height="90" fill="url(#seg)"/>
 <path d="M10 90 C12 62 24 50 40 46 C56 50 68 62 70 90z" fill="#1a1014"/>
 <path d="M22 52 C16 22 64 22 58 52 L62 78 L18 78z" fill="#24161a"/><path d="M22 52 C16 22 64 22 58 52" fill="none" stroke="#8a6f4a" stroke-width="1"/>
 <path d="M28 44 C28 30 52 30 52 44 C52 56 28 56 28 44z" fill="#070406"/>
 <circle cx="35" cy="44" r="2.2" fill="#5ff0c0"><animate attributeName="opacity" values="1;1;.1;1" keyTimes="0;.9;.95;1" dur="4s" repeatCount="indefinite"/></circle>
 <circle cx="45" cy="44" r="2.2" fill="#5ff0c0"><animate attributeName="opacity" values="1;1;.1;1" keyTimes="0;.9;.95;1" dur="4s" repeatCount="indefinite"/></circle>
 <path d="M38 60 l2 6 l2 -6" stroke="#d9a441" stroke-width="1" fill="none"/><circle cx="40" cy="68" r="2.4" fill="#d9a441"/>
 <path d="M58 40 q6 -9 15 -5 q-2 3 -5 5 l7 3 q-9 4 -16 1z" fill="#050305"/><circle cx="67" cy="37" r="1" fill="#e0334a"/>
 </svg>`;
}
// ---------- v1.5: troops, buildings, village map ----------
function band(type, cls){ // three silhouettes holding their weapons
 const w = {spear:(x) => `<path d="M${x + 10} 18 L${x + 10} 96" stroke="#6b5a44" stroke-width="2"/><path d="M${x + 7} 20 L${x + 10} 8 L${x + 13} 20z" fill="#c9b38f"/>`,
  bow:(x) => `<path d="M${x + 12} 30 Q${x + 2} 56 ${x + 12} 82" stroke="#6b5a44" stroke-width="2" fill="none"/><path d="M${x + 12} 30 L${x + 12} 82" stroke="#9fbf7a" stroke-width=".7"/>`,
  berserk:(x) => `<path d="M${x - 2} 44 L${x + 12} 70" stroke="#6b5a44" stroke-width="3"/><path d="M${x - 8} 38 Q${x + 2} 32 ${x + 4} 46 Q${x - 6} 50 ${x - 8} 38z" fill="#b3182a"/>`}[type] || (() => '');
 const man = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 60 C-14 34 -8 26 0 24 C8 26 14 34 14 60z" fill="#2e1c20"/><path d="M-8 14 C-9 2 9 2 8 14 C8 24 -8 24 -8 14z" fill="#2e1c20"/>${type === 'berserk' ? '<path d="M-9 10 l-6 -8 l9 4z M9 10 l6 -8 l-9 4z" fill="#d8c8b0"/>' : '<path d="M-9 9 q9 -8 18 0 l-1 3 q-8 -5 -16 0z" fill="#6b5a44"/>'}<circle cx="-3" cy="14" r="1.2" fill="#e8dcc8"/><circle cx="3" cy="14" r="1.2" fill="#e8dcc8"/></g>`;
 return `<svg class="${cls || 'art'}" viewBox="0 0 110 120" preserveAspectRatio="xMidYMax meet">${w(18)}${man(26, 50, .9)}${w(80)}${man(84, 50, .9)}${w(48)}${man(55, 44, 1.1)}</svg>`;
}
const BCOL = {hall:'#d9792a', mead:'#d9a441', mine:'#ffb347', lookout:'#f0603a', forge:'#ff6a3a', altar:'#5ff0c0', barracks:'#c9b38f', camp:'#c9b38f', infirmary:'#9fd8a0', wall:'#8a6f4a', tower:'#f0c060', pits:'#b3182a'};
// v1.7 detailed buildings: texture, a light source, motion, and visible upgrades per level
// (torches at 2, stone footing at 3, banners at 4, gold trim at 5)
const BK = {wood:'#3a2822', wood2:'#2e201b', line:'#1a100d', roof:'#24161a', roofl:'#150c0f', rim:'#6a4c3c', stone:'#3d373b', stone2:'#2c272a', sline:'#1b1719', gold:'#d9a441'};
function bGl(cx, cy, r, col, cls){ const k = 'bg' + col.slice(1); return `<defs><radialGradient id="${k}"><stop offset="0" stop-color="${col}" stop-opacity=".75"/><stop offset=".45" stop-color="${col}" stop-opacity=".25"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${k})" class="${cls || 'sglow'}"/>`; }
function bTorch(x, y, lit){ return `<g transform="translate(${x} ${y})"><rect x="-1" y="0" width="2" height="12" fill="#2a1c14"/><rect x="-2.2" y="-1" width="4.4" height="2.5" fill="#4a3424"/>${lit ? `${bGl(0, -4, 9, '#ff8a3a')}<path class="flame" d="M0 -10 C3 -6 3 -3 0 -1 C-3 -3 -3 -6 0 -10z" fill="#ffb347"/><path class="flame f2" d="M0 -7 C1.6 -5 1.6 -3 0 -2 C-1.6 -3 -1.6 -5 0 -7z" fill="#fff0b0"/>` : ''}</g>`; }
function bSmoke(x, y, n){ let s = ''; for (let i = 0; i < (n || 3); i++) s += `<circle cx="${x}" cy="${y}" r="${3 + i}" fill="url(#bsmk)" class="smk" style="animation-delay:-${(i * 1.3).toFixed(1)}s"/>`; return `<defs><radialGradient id="bsmk"><stop offset="0" stop-color="#a89ca6" stop-opacity=".7"/><stop offset="1" stop-color="#a89ca6" stop-opacity="0"/></radialGradient></defs><g opacity=".6">${s}</g>`; }
function bEmbers(x, y, n, col){ let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${x + ((i * 7) % 9) - 4}" cy="${y}" r="${i % 2 ? .9 : 1.3}" fill="${col || '#ffb347'}" class="emb" style="animation-delay:-${(i * .55).toFixed(2)}s;--dx:${((i * 13) % 11) - 5}px"/>`; return s; }
function bPlanks(x, y, w, h, step){ let s = ''; for (let px = x + (step || 6); px < x + w; px += (step || 6)) s += `M${px} ${y} L${px} ${y + h} `; return `<path d="${s}" stroke="${BK.line}" stroke-width=".7" opacity=".8"/>`; }
function bStones(x, y, w, h){ let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${BK.stone}"/>`, d = ''; const rows = Math.max(1, Math.round(h / 5)); for (let r = 0; r < rows; r++){ const yy = y + r * h / rows; if (r) d += `M${x} ${yy} L${x + w} ${yy} `; for (let px = x + (r % 2 ? 4 : 8); px < x + w; px += 8) d += `M${px} ${yy} L${px} ${yy + h / rows} `; } return s + `<path d="${d}" stroke="${BK.sline}" stroke-width=".7"/>`; }
function bRoof(hw, apexY, baseY, gold){ // a shingled gable roof centered on 0
 let d = ''; const H = baseY - apexY;
 for (let t = 1; t < 5; t++){ const yy = apexY + t * H / 5, w = hw * (yy - apexY) / H; d += `M${-w} ${yy} L${w} ${yy} `; }
 return `<path d="M${-hw} ${baseY} L0 ${apexY} L${hw} ${baseY}z" fill="${BK.roof}"/><path d="${d}" stroke="${BK.roofl}" stroke-width="1"/><path d="M0 ${apexY} L${hw} ${baseY}" stroke="${gold ? BK.gold : BK.rim}" stroke-width="${gold ? 1.6 : 1}" opacity="${gold ? 1 : .7}"/>${gold ? `<path d="M0 ${apexY} L${-hw} ${baseY}" stroke="${BK.gold}" stroke-width="1.6"/>` : ''}`;
}
function bBanner(x, y, col){ return `<g transform="translate(${x} ${y})"><rect x="-.8" y="-4" width="1.6" height="24" fill="#2a1c14"/><path class="flag" d="M.8 -3 L10 -3 L10 9 L5.4 6 L.8 9z" fill="${col}"/><path d="M3 1 l4 0 M5 -1 l0 5" stroke="#f1e6d2" stroke-width=".7" opacity=".7"/></g>`; }
function bWin(x, y, w, h, col, lit){ return `<rect x="${x - .8}" y="${y - .8}" width="${w + 1.6}" height="${h + 1.6}" fill="${BK.line}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" opacity="${lit ? .85 : .15}" class="${lit ? 'wglow' : ''}"/>`; }
function bShield(x, y, col){ return `<circle cx="${x}" cy="${y}" r="4.2" fill="${col}" stroke="#1a100d" stroke-width=".8"/><circle cx="${x}" cy="${y}" r="1.2" fill="#c9b38f"/><path d="M${x - 4} ${y} L${x + 4} ${y}" stroke="#1a100d" stroke-width=".6"/>`; }
// v2.0 gear icons, 40x40, metal in greys, accents in the rarity color
function item(slot, kind, col){
 col = col || '#c9b38f';
 const M = '#b8b0b8', Md = '#6a6470', W = '#6a4a30', Wd = '#3a2618', L = '#2a1c14';
 const P = {
  axe:`<path d="M11 34 L27 9" stroke="${W}" stroke-width="3" stroke-linecap="round"/><path d="M22 8 Q32 6 34 16 Q30 13 26 15z" fill="${M}" stroke="${Md}"/><path d="M26 15 L23 11" stroke="${col}" stroke-width="1.4"/><path d="M12 31 l3 2" stroke="${col}" stroke-width="2"/>`,
  sword:`<path d="M20 4 L23 8 L22 26 L18 26 L17 8z" fill="${M}" stroke="${Md}"/><path d="M20 7 L20 25" stroke="#e8e4ec" stroke-width=".8"/><rect x="13" y="25" width="14" height="3" rx="1" fill="${col}"/><rect x="18.5" y="28" width="3" height="7" fill="${W}"/><circle cx="20" cy="36" r="2" fill="${col}"/>`,
  spear:`<path d="M10 35 L28 10" stroke="${W}" stroke-width="2.6" stroke-linecap="round"/><path d="M26 12 L33 4 L31 14z" fill="${M}" stroke="${Md}"/><path d="M24 15 l4 2 M23 16 l2 4" stroke="${col}" stroke-width="1.6"/>`,
  hammer:`<path d="M12 34 L24 14" stroke="${W}" stroke-width="3" stroke-linecap="round"/><rect x="17" y="6" width="16" height="10" rx="1" transform="rotate(30 25 11)" fill="${M}" stroke="${Md}"/><path d="M22 9 l6 4" stroke="${col}" stroke-width="1.6" transform="rotate(0)"/>`,
  seax:`<path d="M8 30 L30 9 Q33 10 32 13 L14 32z" fill="${M}" stroke="${Md}"/><path d="M11 30 L30 11" stroke="#e8e4ec" stroke-width=".7"/><path d="M8 30 L14 32 L10 36 L5 34z" fill="${W}"/><circle cx="9" cy="33" r="1.4" fill="${col}"/>`,
  staff:`<path d="M13 36 L25 8" stroke="${W}" stroke-width="2.6" stroke-linecap="round"/><circle cx="26" cy="7" r="5" fill="none" stroke="${col}" stroke-width="1.6"/><circle cx="26" cy="7" r="2" fill="${col}"/><path d="M17 26 l4 2 M19 21 l4 2" stroke="${col}" stroke-width="1.2"/>`,
  mail:`<path d="M10 9 L16 6 Q20 9 24 6 L30 9 L33 20 L28 21 L28 35 L12 35 L12 21 L7 20z" fill="${Md}" stroke="${L}"/>${[12, 17, 22, 27, 32].map(y => `<path d="M13 ${y} L27 ${y}" stroke="${M}" stroke-width=".8" stroke-dasharray="1.5 1"/>`).join('')}<path d="M16 6 Q20 11 24 6" stroke="${col}" stroke-width="1.6" fill="none"/>`,
  furs:`<path d="M9 10 L16 6 Q20 9 24 6 L31 10 L33 22 L28 22 L29 35 L11 35 L12 22 L7 22z" fill="${W}" stroke="${Wd}"/><path d="M9 10 Q6 16 9 20 M31 10 Q34 16 31 20 M12 35 l2 -4 l2 4 l2 -4 l2 4 l2 -4 l2 4 l2 -4 l2 4" stroke="#8a6a48" stroke-width="1" fill="none"/><circle cx="20" cy="13" r="2" fill="${col}"/>`,
  lamellar:`<path d="M10 9 L16 6 Q20 9 24 6 L30 9 L32 21 L28 21 L28 35 L12 35 L12 21 L8 21z" fill="${Md}" stroke="${L}"/>${[10, 15, 20, 25, 30].map((y, i) => [13, 17, 21, 25].map(x => `<rect x="${x + (i % 2) * 2}" y="${y}" width="3" height="4" fill="${M}" stroke="${L}" stroke-width=".4"/>`).join('')).join('')}<path d="M12 21 L28 21" stroke="${col}" stroke-width="1.4"/>`,
  bone:`<path d="M10 9 L16 6 Q20 9 24 6 L30 9 L32 21 L28 21 L28 35 L12 35 L12 21 L8 21z" fill="#3a3034" stroke="${L}"/>${[12, 17, 22, 27].map(y => `<path d="M14 ${y} Q20 ${y + 3} 26 ${y}" stroke="#e8dcc8" stroke-width="1.6" fill="none"/>`).join('')}<path d="M20 9 L20 34" stroke="#e8dcc8" stroke-width="1.4"/><circle cx="20" cy="9" r="1.8" fill="${col}"/>`,
  shield:`<circle cx="20" cy="20" r="14" fill="${W}" stroke="${Wd}" stroke-width="1.4"/><circle cx="20" cy="20" r="14" fill="none" stroke="${M}" stroke-width="1.6"/><path d="M20 6 L20 34 M6 20 L34 20" stroke="${col}" stroke-width="2.2"/><circle cx="20" cy="20" r="4" fill="${M}" stroke="${Md}"/>`,
  amulet:`<path d="M12 6 Q20 18 28 6" stroke="${M}" stroke-width="1.2" fill="none"/><path d="M20 14 L28 24 L20 34 L12 24z" fill="${Md}" stroke="${M}"/><path d="M20 18 L25 24 L20 30 L15 24z" fill="${col}"/>`,
  ring:`<circle cx="20" cy="24" r="10" fill="none" stroke="${M}" stroke-width="3.2"/><circle cx="20" cy="24" r="10" fill="none" stroke="#e8e4ec" stroke-width=".8"/><path d="M15 12 L20 7 L25 12 L20 16z" fill="${col}" stroke="${Md}"/>`,
  totem:`<rect x="14" y="6" width="12" height="29" rx="2" fill="${W}" stroke="${Wd}"/><circle cx="17.5" cy="12" r="1.6" fill="${col}"/><circle cx="22.5" cy="12" r="1.6" fill="${col}"/><path d="M16 17 L24 17 M17 24 Q20 27 23 24 M16 30 L24 30" stroke="${Wd}" stroke-width="1.4" fill="none"/><path d="M14 9 L9 6 M26 9 L31 6" stroke="${W}" stroke-width="2"/>`,
  stone:`<path d="M12 35 L10 14 Q20 2 30 14 L28 35z" fill="#4a444a" stroke="#2a2428"/><path d="M20 10 L20 30 M16 15 L24 21 M24 15 L16 21" stroke="${col}" stroke-width="1.8"/>`,
  scroll:`<path d="M10 12 Q8 8 12 8 L28 8 Q32 8 30 12 L30 30 Q32 34 28 34 L12 34 Q8 34 10 30z" fill="#d8c8a8" stroke="#8a7458"/><path d="M14 14 L26 14 M14 19 L24 19 M14 24 L26 24 M14 29 L22 29" stroke="#6a5438" stroke-width="1"/><circle cx="25" cy="28" r="3.4" fill="${col}"/>`,
 };
 return `<svg class="iico" viewBox="0 0 40 40" aria-hidden="true"><defs><radialGradient id="ig${col.slice(1)}"><stop offset="0" stop-color="${col}" stop-opacity=".45"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs><circle cx="20" cy="20" r="19" fill="url(#ig${col.slice(1)})"/>${P[kind] || P.amulet}</svg>`;
}
function building(id, l){ // drawn around 0,0, about 90 wide, y from about -52 to 30
 const glow = BCOL[id] || '#d9792a', lit = l > 0, t2 = l >= 2, t3 = l >= 3, t4 = l >= 4, gold = l >= 5;
 let g = '';
 switch (id){
  case 'hall': g = `${bSmoke(0, -36, 3)}
   ${t3 ? bStones(-46, 24, 92, 6) : `<rect x="-44" y="24" width="88" height="5" fill="${BK.wood2}"/>`}
   <rect x="-42" y="2" width="84" height="23" fill="${BK.wood}"/>${bPlanks(-42, 2, 84, 23, 6)}
   <rect x="-44" y="1" width="5" height="25" fill="${BK.wood2}"/><rect x="39" y="1" width="5" height="25" fill="${BK.wood2}"/>
   ${bRoof(50, -34, 4, gold)}
   <path d="M0 -34 q-12 -12 -20 -6 q8 0 13 9z M0 -34 q12 -12 20 -6 q-8 0 -13 9z" fill="${BK.roof}" stroke="${gold ? BK.gold : BK.rim}" stroke-width=".8"/>
   <path d="M-50 4 q-9 -12 -3 -19 q4 7 3 19z M50 4 q9 -12 3 -19 q-4 7 -3 19z" fill="${BK.roof}"/>
   <path d="M-8 25 L-8 12 Q0 4 8 12 L8 25z" fill="${BK.line}"/><path d="M-6 25 L-6 13 Q0 7 6 13 L6 25z" fill="${glow}" opacity="${lit ? .8 : .15}" class="${lit ? 'wglow' : ''}"/>
   ${bWin(-31, 10, 7, 6, glow, lit)}${bWin(24, 10, 7, 6, glow, lit)}${bWin(-20, 10, 5, 6, glow, lit && t3)}${bWin(15, 10, 5, 6, glow, lit && t3)}
   ${t2 ? bTorch(-50, 12, true) + bTorch(50, 12, true) : ''}${t4 ? bBanner(-30, -16, '#7a0c1a') + bBanner(22, -16, '#7a0c1a') : ''}`; break;
  case 'mead': g = `${bSmoke(18, -32, 3)}<rect x="15" y="-30" width="7" height="14" fill="${BK.stone2}"/>
   ${t3 ? bStones(-34, 18, 68, 6) : ''}<rect x="-30" y="-2" width="60" height="${t3 ? 21 : 25}" fill="${BK.wood}"/>${bPlanks(-30, -2, 60, t3 ? 21 : 25, 6)}
   ${bRoof(36, -24, 0, gold)}
   <path d="M-6 ${t3 ? 19 : 23} L-6 8 Q0 3 6 8 L6 ${t3 ? 19 : 23}z" fill="${glow}" opacity="${lit ? .8 : .15}" class="${lit ? 'wglow' : ''}"/>${bWin(-22, 6, 7, 6, glow, lit)}${bWin(15, 6, 7, 6, glow, lit)}
   <g transform="translate(-40 14)"><ellipse rx="7" ry="9" fill="#4a3020"/><path d="M-7 -4 L7 -4 M-7 4 L7 4" stroke="#8a6f4a" stroke-width="1.2"/></g>${t2 ? '<g transform="translate(-40 -2)"><ellipse rx="5.5" ry="7" fill="#4a3020"/><path d="M-5.5 -3 L5.5 -3 M-5.5 3 L5.5 3" stroke="#8a6f4a" stroke-width="1"/></g>' : ''}
   <path d="M32 -6 q8 -2 10 6 q-6 -2 -10 0z" fill="#d9c49a" opacity=".9"/>${t2 ? bTorch(36, 10, true) : ''}${t4 ? bBanner(-26, -20, '#a87a1a') : ''}`; break;
  case 'mine': g = `<path d="M-46 28 Q-38 -18 -8 -26 Q24 -30 44 -4 L48 28z" fill="#2a2428"/><path d="M-30 -2 l10 -6 l6 8 M18 -14 l10 4 l2 10 M-38 18 l8 -4" stroke="#1a1618" stroke-width="1.2" fill="none"/>
   <path d="M-40 -6 Q-30 -20 -8 -26" stroke="#5a5058" stroke-width="1" fill="none" opacity=".7"/>
   <path d="M-14 28 L-14 4 Q0 -8 14 4 L14 28z" fill="#050304"/><path d="M-17 28 L-17 2 L17 2 L17 28 M-19 1 L19 1" stroke="${BK.wood}" stroke-width="3.5" fill="none"/>
   ${lit ? `${bGl(0, 14, 10, glow)}` : ''}
   ${[[-30, 6], [28, -2], [-22, -14], [34, 14], [8, -20]].slice(0, 1 + l).map(([x, y], i) => `<path d="M${x} ${y - 3} l2.5 3 l-2.5 3 l-2.5 -3z" fill="#c8c0e0" class="glint" style="animation-delay:-${i * .7}s"/>`).join('')}
   <path d="M-46 26 L48 26" stroke="#4a4048" stroke-width="1.5"/><g transform="translate(26 18)"><path d="M-9 -6 L9 -6 L7 4 L-7 4z" fill="#4a3424"/><circle cx="-5" cy="6" r="2.5" fill="#1a1618" stroke="#6b5a44"/><circle cx="5" cy="6" r="2.5" fill="#1a1618" stroke="#6b5a44"/><path d="M-6 -6 l3 -4 l4 2 l3 -3 l3 5" fill="#8a8a98"/></g>
   ${t2 ? bTorch(-21, 6, true) : ''}${t3 ? bTorch(21, 6, true) : ''}<path d="M30 -12 L44 -28 M38 -30 L48 -22" stroke="#8a8a90" stroke-width="2.5"/>${gold ? '<path d="M-17 1 L17 1" stroke="#d9a441" stroke-width="2"/>' : ''}`; break;
  case 'lookout': g = `<path d="M-15 28 L-9 -22 M15 28 L9 -22" stroke="${BK.wood}" stroke-width="4.5"/><path d="M-13 14 L12 -2 M13 14 L-12 -2 M-11 -4 L10 -18 M11 -4 L-10 -18" stroke="${BK.wood2}" stroke-width="2.5"/>
   <path d="M4 28 L2 -20 M8 28 L6 -20" stroke="${BK.line}" stroke-width="1"/>${[24, 18, 12, 6, 0, -6, -12].map(y => `<path d="M2 ${y} L7 ${y}" stroke="${BK.line}" stroke-width="1"/>`).join('')}
   <rect x="-18" y="-28" width="36" height="6" fill="${BK.wood}"/>${bPlanks(-18, -28, 36, 6, 4)}<path d="M-18 -28 L-18 -36 M18 -28 L18 -36 M-18 -35 L18 -35 M-9 -28 L-9 -35 M0 -28 L0 -35 M9 -28 L9 -35" stroke="${BK.wood2}" stroke-width="1.6"/>
   ${t3 ? bRoof(22, -50, -38, gold) : ''}
   ${lit ? `${bGl(0, -38, 10 + l * 2, glow)}<path class="flame" d="M0 -46 C5 -40 5 -36 0 -33 C-5 -36 -5 -40 0 -46z" fill="#ff8a3a"/><path class="flame f2" d="M0 -42 C2.5 -39 2.5 -36 0 -35 C-2.5 -36 -2.5 -39 0 -42z" fill="#ffe08a"/>${bEmbers(0, -44, 3, '#ffb347')}` : ''}
   ${t4 ? bBanner(18, -50, '#7a0c1a') : ''}`; break;
  case 'forge': g = `${lit ? bEmbers(20, -32, 4 + l, '#ff9a4a') : ''}${bSmoke(20, -34, 2)}<rect x="15" y="-32" width="10" height="20" fill="${BK.stone2}"/>${bStones(15, -32, 10, 20)}
   <rect x="-28" y="0" width="56" height="24" fill="${BK.wood}"/>${bPlanks(-28, 0, 56, 24, 7)}${t3 ? bStones(-30, 20, 60, 6) : ''}
   ${bRoof(32, -18, 2, gold)}
   <path d="M-22 22 L-22 6 Q-14 -1 -6 6 L-6 22z" fill="#1a0806"/><path d="M-20 22 L-20 8 Q-14 2 -8 8 L-8 22z" fill="#ff6a3a" opacity="${lit ? .9 : .15}" class="${lit ? 'forgeglow' : ''}"/>
   ${lit ? bGl(-14, 14, 14, '#ff6a3a') : ''}
   <g transform="translate(14 18)"><path d="M-9 -4 L9 -4 L7 0 L4 0 L4 6 L-4 6 L-4 0 L-7 0z" fill="#4a4652"/><path d="M-9 -4 L9 -4" stroke="#8a8698" stroke-width=".8"/></g>
   <path d="M22 14 l8 -10 l3 2 l-8 10z" fill="#5a4a3a"/>${t2 ? bTorch(-32, 10, true) : ''}${t4 ? bBanner(-24, -14, '#a83a1a') : ''}`; break;
  case 'altar': g = `${[[-28, -16, 12, 42], [16, -16, 12, 42], [-5, -26, 10, 20]].map(([x, y, w, h], i) => `<path d="M${x} ${y + h} L${x + 1} ${y + 3} Q${x + w / 2} ${y - 3} ${x + w - 1} ${y + 3} L${x + w} ${y + h}z" fill="${i === 2 ? BK.stone : BK.stone2}"/><path d="M${x + 2} ${y + 6} L${x + 2} ${y + h - 4}" stroke="#4a4448" stroke-width=".8"/>`).join('')}
   <rect x="-32" y="-20" width="64" height="8" fill="${BK.stone}"/><path d="M-32 -16 L32 -16" stroke="${BK.sline}" stroke-width=".7"/>
   <rect x="-12" y="8" width="24" height="18" fill="${BK.stone}"/><path d="M-12 12 L12 12" stroke="${BK.sline}" stroke-width=".7"/>
   ${lit ? `<path d="M-22 -8 L-22 6 M-25 -4 L-19 0 M22 -8 L22 6 M19 -4 L25 0 M0 -22 L0 -12 M-3 -19 L3 -16" stroke="${glow}" stroke-width="1.4" class="runeglow"/>
    ${bGl(0, 2, 12 + l * 2, glow)}<g class="orbit"><circle cx="0" cy="-6" r="1.6" fill="${glow}"/><circle cx="10" cy="4" r="1.2" fill="${glow}"/><circle cx="-10" cy="4" r="1.2" fill="${glow}"/></g>
    <path class="flame" d="M0 0 C3 4 3 6 0 8 C-3 6 -3 4 0 0z" fill="${glow}"/>` : ''}
   ${gold ? '<rect x="-32" y="-20" width="64" height="8" fill="none" stroke="#d9a441" stroke-width="1.2"/>' : ''}${t4 ? bTorch(-36, 12, true) + bTorch(36, 12, true) : ''}`; break;
  case 'barracks': g = `${t3 ? bStones(-42, 20, 84, 6) : ''}<rect x="-38" y="0" width="76" height="${t3 ? 21 : 25}" fill="${BK.wood}"/>${bPlanks(-38, 0, 76, t3 ? 21 : 25, 6)}
   ${bRoof(44, -20, 2, gold)}
   ${bShield(-26, 10, '#7a0c1a')}${bShield(-14, 10, '#2a4a6a')}${l >= 2 ? bShield(14, 10, '#6a5a1a') : ''}${l >= 3 ? bShield(26, 10, '#7a0c1a') : ''}
   <path d="M-5 ${t3 ? 20 : 24} L-5 8 L5 8 L5 ${t3 ? 20 : 24}z" fill="${glow}" opacity="${lit ? .6 : .12}" class="${lit ? 'wglow' : ''}"/>
   <g transform="translate(44 4)"><path d="M-3 22 L-3 -14 M2 22 L2 -18 M7 22 L7 -12" stroke="#6b5a44" stroke-width="1.4"/><path d="M-5 -14 l2 -5 l2 5z M0 -18 l2 -5 l2 5z M5 -12 l2 -5 l2 5z" fill="#c9b38f"/><path d="M-6 10 L10 10" stroke="${BK.wood2}" stroke-width="2"/></g>
   ${t2 ? bTorch(-44, 10, true) : ''}${t4 ? bBanner(-6, -32, '#7a0c1a') : ''}`; break;
  case 'camp': g = `${[[-28, -4, 15], [2, -10, 17], [26, 2, 12]].map(([x, y, w], i) => `<path d="M${x - w} 24 L${x} ${y} L${x + w} 24z" fill="${i % 2 ? '#4a3a2c' : '#3e3024'}"/><path d="M${x} ${y} L${x} 24" stroke="#1a100d" stroke-width=".8"/><path d="M${x - 3} 24 L${x} 14 L${x + 3} 24z" fill="#120a08"/><path d="M${x} ${y} L${x + w} 24" stroke="#6a5444" stroke-width=".8"/>`).join('')}
   ${lit ? `${bGl(-8, 24, 11, '#ff8a3a')}<path d="M-13 27 L-3 23 M-13 23 L-3 27" stroke="#3a2418" stroke-width="2"/><path class="flame" d="M-8 15 C-4 20 -4 23 -8 25 C-12 23 -12 20 -8 15z" fill="#ff8a3a"/><path class="flame f2" d="M-8 19 C-6 21 -6 23 -8 24 C-10 23 -10 21 -8 19z" fill="#ffe08a"/>${bEmbers(-8, 16, 3)}` : ''}
   ${t2 ? bBanner(38, -14, '#7a0c1a') : ''}${t4 ? bBanner(-42, -10, '#2a4a6a') : ''}${gold ? '<path d="M2 -10 L19 24 M2 -10 L-15 24" stroke="#d9a441" stroke-width="1.2"/>' : ''}`; break;
  case 'infirmary': g = `${bSmoke(-12, -24, 2)}${t3 ? bStones(-30, 20, 60, 6) : ''}<rect x="-26" y="0" width="52" height="${t3 ? 21 : 25}" fill="${BK.wood}"/>${bPlanks(-26, 0, 52, t3 ? 21 : 25, 6)}
   ${bRoof(32, -20, 2, gold)}
   ${[-18, -12, 14, 20].map((x, i) => `<path d="M${x} 2 L${x} 7" stroke="#6b5a44" stroke-width=".6"/><path d="M${x - 2} 7 q2 6 4 0z" fill="${i % 2 ? '#6a8a4a' : '#8aa85a'}"/>`).join('')}
   <path d="M-5 ${t3 ? 20 : 24} L-5 9 Q0 5 5 9 L5 ${t3 ? 20 : 24}z" fill="${glow}" opacity="${lit ? .75 : .15}" class="${lit ? 'wglow' : ''}"/>
   <path d="M0 -14 L0 -4 M-4 -9 L4 -9" stroke="${glow}" stroke-width="2" opacity="${lit ? 1 : .3}" class="${lit ? 'runeglow' : ''}"/>
   ${lit ? `<g transform="translate(30 6)"><path d="M0 -8 L0 -2" stroke="#2a1c14"/><rect x="-3" y="-2" width="6" height="7" fill="${glow}" opacity=".85" class="wglow"/>${bGl(0, 1, 8, glow)}</g>` : ''}${t4 ? bBanner(-34, -8, '#2a5a3a') : ''}`; break;
  case 'tower': g = `<path d="M-13 28 L-10 -20 L10 -20 L13 28z" fill="${BK.stone}"/>${(() => { let d = ''; for (let y = -16; y < 28; y += 6){ const w = 10 + (y + 20) * 3 / 48; d += `M${-w} ${y} L${w} ${y} `; for (let x = -8 + ((y / 6) % 2 ? 4 : 0); x < 10; x += 8) d += `M${x} ${y} L${x} ${y + 6} `; } return `<path d="${d}" stroke="${BK.sline}" stroke-width=".7"/>`; })()}
   <path d="M10 -20 L13 28" stroke="#6a6266" stroke-width="1"/>
   <rect x="-17" y="-30" width="34" height="11" fill="${BK.stone2}"/><path d="M-17 -30 L-17 -37 L-11 -37 L-11 -30 M-4 -30 L-4 -37 L4 -37 L4 -30 M11 -30 L11 -37 L17 -37 L17 -30" fill="${BK.stone2}"/><path d="M-17 -24 L17 -24" stroke="${BK.sline}" stroke-width=".7"/>
   <rect x="-1.5" y="-12" width="3" height="10" fill="${glow}" opacity="${lit ? .85 : .15}" class="${lit ? 'wglow' : ''}"/><rect x="-1.5" y="6" width="3" height="8" fill="${glow}" opacity="${lit && t2 ? .85 : .15}"/>
   ${lit ? `${bGl(0, -36, 8 + l * 2, '#ffb347')}<path class="flame" d="M-3 -38 C1 -34 1 -32 -3 -30 C-7 -32 -7 -34 -3 -38z" fill="#ff8a3a"/>` : ''}
   ${t3 ? bBanner(10, -50, '#7a0c1a') : ''}${gold ? '<path d="M-17 -30 L17 -30" stroke="#d9a441" stroke-width="1.4"/>' : ''}${t4 ? bTorch(-17, 8, true) : ''}`; break;
  case 'pits': g = `<ellipse cx="0" cy="18" rx="38" ry="11" fill="#2a1c14"/><ellipse cx="0" cy="18" rx="34" ry="9" fill="#000"/><ellipse cx="0" cy="20" rx="26" ry="5" fill="#2a0508" opacity="${l ? .7 : .2}"/>
   ${[-26, -17, -8, 1, 10, 19, 27].map((x, i) => `<path d="M${x - 3} 20 L${x} ${l ? -4 - (i % 3) * 5 - l : 12} L${x + 3} 20z" fill="#6b5a44"/><path d="M${x} ${l ? -4 - (i % 3) * 5 - l : 12} L${x + 3} 20" stroke="#2a1c14" stroke-width=".6"/>${l >= 2 && i % 2 ? `<path d="M${x - .6} ${l ? -1 - (i % 3) * 5 - l : 13} L${x} ${l ? 4 - (i % 3) * 5 : 15}" stroke="#8a0a1a" stroke-width="1.2"/>` : ''}`).join('')}
   ${t3 ? '<path d="M-30 24 q4 -3 8 0 M20 25 q3 -2 7 0" stroke="#d8c8b0" stroke-width="1.6" fill="none"/><circle cx="-14" cy="25" r="2.4" fill="#d8c8b0"/>' : ''}
   ${t2 ? bTorch(-40, 8, true) + bTorch(40, 8, true) : ''}${gold ? '<ellipse cx="0" cy="18" rx="38" ry="11" fill="none" stroke="#d9a441" stroke-width="1"/>' : ''}`; break;
 }
 return g;
}
// slots on the village map (viewBox 0 0 390 430)
const SLOTS = {hall:[195, 208], mead:[88, 168], forge:[302, 168], lookout:[195, 88], barracks:[84, 262], altar:[306, 270], camp:[195, 322], infirmary:[100, 356], mine:[292, 362], tower:[57, 80], pits:[333, 80]};
function villageMap(vil, badges, claws){
 const wl = vil.wall || 0;
 let stakes = '';
 const N = 46;
 for (let i = 0; i < N; i++){
  const a = (i / N) * Math.PI * 2, x = 195 + Math.cos(a) * 178, y = 225 + Math.sin(a) * 175;
  if (Math.abs(a - Math.PI / 2) < 0.12) continue; // the gate
  stakes += wl ? `<path d="M${x - 3} ${y + 6} L${x} ${y - 8 - wl * 3} L${x + 3} ${y + 6}z" fill="#3a2a20" stroke="#6b5a44" stroke-width=".6"/>` : `<circle cx="${x}" cy="${y}" r="1.4" fill="#6b5a44" opacity=".5"/>`;
 }
 let b = '';
 for (const id of Object.keys(SLOTS).sort((a, c) => SLOTS[a][1] - SLOTS[c][1])){
  const [x, y] = SLOTS[id], l = vil[id] || 0, s = 0.95 + 0.07 * l, bd = badges[id] || {};
  b += `<g class="bld ${l ? '' : 'empty'}" data-b="${id}" transform="translate(${x} ${y})"><rect x="-38" y="-44" width="76" height="78" fill="transparent"/>
   <g transform="scale(${s})" ${l ? 'filter="url(#bglow)"' : 'opacity=".3"'}>${building(id, l)}</g>
   ${l ? '' : '<circle cx="0" cy="0" r="12" fill="#0a0608" stroke="#d9a441" stroke-dasharray="3 2"/><text x="0" y="5" text-anchor="middle" font-size="16" fill="#f0c060">+</text>'}
   ${l ? `<g transform="translate(28 -26)"><circle r="9" fill="#120608" stroke="${bd.up ? '#f0c060' : '#6b5a44'}"/><text y="4" text-anchor="middle" font-size="10" fill="${bd.up ? '#f0c060' : '#c9b38f'}" font-family="cinzel">${l}</text></g>` : ''}
   ${l && bd.up ? '<g class="upar" transform="translate(28 -44)"><path d="M0 -6 L6 2 L2 2 L2 6 L-2 6 L-2 2 L-6 2z" fill="#f0c060"/></g>' : ''}
   <text y="46" text-anchor="middle" font-size="9" fill="#c9b38f" font-family="cinzel" letter-spacing="1">${bd.name || ''}</text></g>`;
 }
 return `<svg viewBox="0 0 390 430" width="100%" class="vmapsvg"><defs><radialGradient id="vgr" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#1e140f"/><stop offset="1" stop-color="#060405"/></radialGradient><filter id="bglow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="2" flood-color="#d9792a" flood-opacity=".45"/></filter><radialGradient id="vfire"><stop offset="0" stop-color="#d9792a" stop-opacity=".35"/><stop offset="1" stop-color="#d9792a" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="195" cy="225" rx="190" ry="186" fill="url(#vgr)"/><circle cx="195" cy="225" r="120" fill="url(#vfire)"/>
 <path d="M195 400 L195 300 M195 300 Q120 260 88 190 M195 300 Q270 260 302 190 M195 245 L195 120" stroke="#2a1e18" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>
 ${stakes}${claws ? [[60, 300, -20], [328, 290, 15], [300, 120, 30]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})" opacity=".85">${[0, 7, 14].map(d => `<path d="M${d} -16 Q${d + 3} 0 ${d - 1} 16" stroke="#8a0a1a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join('')}</g>`).join('') : ''}<g class="bld" data-b="wall" transform="translate(195 424)"><rect x="-30" y="-14" width="60" height="26" fill="transparent"/><text y="2" text-anchor="middle" font-size="9" fill="${wl ? '#c9b38f' : '#8a6f4a'}" font-family="cinzel" letter-spacing="1">GATE · PALISADE ${wl}</text></g>
 ${b}</svg>`;
}

// ---------- v3.0 BLOCKS: every village building built from boxes, 5 visible steps per building ----------
// A box is [x, y, z, w, d, h, mat] in tiles, x/y across the footprint (0..fw, 0..fh), z up. Lights are [x, y, z, radius]; smoke is [x, y, z].
// Steps: 1 sod, wattle and thatch. 2 torches and a fence. 3 stone footing, plank roofs. 4 banners and carved posts. 5 gold trim and dragon-head gables.
const MATS = [ // [r, g, b, glow 0..1]
 [46, 56, 34, 0], [38, 48, 30, 0], [70, 54, 38, 0], [92, 72, 50, 0],        // 0 grass, 1 grass dark, 2 dirt, 3 path
 [74, 50, 34, 0], [104, 74, 48, 0], [128, 106, 62, 0], [104, 104, 112, 0],  // 4 wood, 5 light wood, 6 thatch, 7 stone
 [64, 64, 74, 0], [214, 164, 64, .3], [132, 18, 30, 0], [255, 150, 50, 1], // 8 dark stone, 9 gold, 10 crimson cloth, 11 fire
 [70, 220, 200, 1], [52, 50, 56, 0], [34, 58, 40, 0], [22, 40, 30, 0],      // 12 rune teal, 13 iron, 14 pine, 15 pine dark
 [222, 210, 182, 0], [58, 52, 58, 0], [10, 8, 10, 0], [150, 120, 90, 0],    // 16 bone, 17 slate shingle, 18 void, 19 ore
 [58, 92, 46, 0], [150, 130, 104, 0], [140, 34, 30, .9], [44, 30, 22, 0],   // 20 herb, 21 tent canvas, 22 ember coal, 23 dark wood
 [128, 124, 130, 0], [176, 132, 104, 0], [40, 28, 22, 0], [118, 98, 78, 0],    // 24 smoke, 25 skin, 26 hair, 27 fur
 [96, 22, 32, 0], [86, 60, 42, 0], [58, 68, 88, 0], [54, 72, 50, 0],      // 28 dark red robe, 29 leather apron, 30 blue-grey tunic, 31 green tunic
 [80, 230, 120, .85], [240, 64, 52, .85],                                 // 32 fits (green), 33 blocked (red)
 [226, 236, 246, 0], [150, 220, 255, .7], [196, 160, 90, 0], [26, 64, 46, 0] // 34 snow, 35 ice glow, 36 straw, 37 evergreen (v3.6.2)
];
// v3.6.3 Yule decorations, as blocks (1x1 or 2x2 tiles)
function decor(k){
 const B = [], L = [], S = [], box = (x, y, z, w, d, h, m) => B.push([x, y, z, w, d, h, m]);
 if (k === 'd_log'){ box(.2, .4, 0, .6, .2, .16, 4); box(.4, .2, 0, .2, .6, .14, 23); box(.36, .36, .14, .28, .28, .1, 22); box(.42, .42, .22, .16, .16, .16, 11); L.push([.5, .5, .5, 2.4]); S.push([.5, .5, .7]); return {boxes:B, lights:L, smoke:S, top:.4}; }
 if (k === 'd_bough'){ [[.15, .2], [.5, .15], [.3, .55], [.6, .55]].forEach(([x, y], i) => { box(x, y, 0, .3, .3, .12 + (i % 2) * .06, 37); box(x + .08, y + .08, .12 + (i % 2) * .06, .14, .14, .08, 14); }); box(.42, .42, .26, .1, .1, .06, 10); return {boxes:B, lights:L, smoke:S, top:.34}; }
 if (k === 'd_lantern'){ box(.44, .44, 0, .12, .12, .7, 23); box(.36, .36, .7, .28, .28, .04, 13); box(.39, .39, .74, .22, .22, .2, 35); box(.36, .36, .94, .28, .28, .05, 13); box(.46, .46, .99, .08, .08, .06, 13); L.push([.5, .5, .85, 2.6]); return {boxes:B, lights:L, smoke:S, top:1.05}; }
 if (k === 'd_wreath'){ box(.46, .46, 0, .08, .08, .55, 23); [[.24, .4], [.4, .24], [.6, .3], [.66, .5], [.5, .66], [.3, .6]].forEach(([x, y]) => box(x, y, .5, .12, .12, .07, 16)); [[.32, .32], [.62, .62]].forEach(([x, y]) => { box(x, y, .57, .05, .05, .1, 16); box(x, y, .67, .05, .05, .04, 11); }); L.push([.5, .5, .75, 1.6]); return {boxes:B, lights:L, smoke:S, top:.75}; }
 if (k === 'd_goat'){ const st = 36; box(.5, .7, .55, .9, .55, .45, st); [[.55, .75], [1.25, .75], [.55, 1.1], [1.25, 1.1]].forEach(([x, y]) => box(x, y, 0, .12, .12, .58, st)); box(1.3, .78, .9, .32, .4, .32, st); box(1.55, .85, 1.0, .25, .25, .2, st);
  box(1.3, .76, 1.22, .06, .08, .28, st); box(1.3, 1.1, 1.22, .06, .08, .28, st); box(1.36, .72, 1.42, .04, .2, .04, st); box(1.36, 1.0, 1.42, .04, .2, .04, st); box(.42, .9, .85, .12, .12, .22, st);
  [.62, .92, 1.22].forEach(x => box(x, .69, .78, .06, .57, .05, 10)); return {boxes:B, lights:L, smoke:S, top:1.5}; }
 if (k === 'd_tree'){ box(.92, .92, 0, .16, .16, .3, 23); [[.2, .3, .5], [.38, .7, .45], [.55, 1.1, .4], [.72, 1.45, .35]].forEach(([o, z, h]) => box(o, o, z, 2 - 2 * o, 2 - 2 * o, h, 37)); box(.9, .9, 1.8, .2, .2, .3, 37);
  [[.4, .4, .7], [1.5, .6, .8], [.7, 1.5, 1.1], [1.3, 1.3, 1.2], [.9, .6, 1.5], [1.1, 1.2, 1.6]].forEach(([x, y, z], i) => box(x, y, z, .08, .08, .1, i % 2 ? 16 : 11)); L.push([1, 1, 1.2, 2.2]); return {boxes:B, lights:L, smoke:S, top:2.1}; }
 box(.3, .3, 0, .4, .4, .3, 36); return {boxes:B, lights:L, smoke:S, top:.3};
}
function blocks(id, l){
 const B = [], L = [], S = [];
 const box = (x, y, z, w, d, h, m) => { B.push([x, y, z, w, d, h, m]); };
 const lv = Math.max(0, Math.min(5, l || 0));
 const roofM = lv >= 3 ? 17 : 6, wallM = lv >= 3 ? 4 : 5;
 // a stepped gable roof, ridge along x (ax 0) or y (ax 1)
 function gable(x, y, z, w, d, rise, ax, m, gold){
  const n = Math.max(3, Math.round(rise / .12)), dh = rise / n;
  for (let i = 0; i < n; i++){
   const t = i / n;
   if (ax === 0){ const half = d / 2 * (1 - t); box(x - .1, y + d / 2 - half - .1 * (1 - t), z + i * dh, w + .2, half * 2 + .2 * (1 - t), dh, m); }
   else { const half = w / 2 * (1 - t); box(x + w / 2 - half - .1 * (1 - t), y - .1, z + i * dh, half * 2 + .2 * (1 - t), d + .2, dh, m); }
  }
  if (gold){ if (ax === 0) box(x - .1, y + d / 2 - .05, z + rise, w + .2, .1, .06, 9); else box(x + w / 2 - .05, y - .1, z + rise, .1, d + .2, .06, 9); }
 }
 // a house: walls, door, roof. Door faces +y (south) unless ax says otherwise
 function house(x, y, z, w, d, h, rise, ax, opt){
  opt = opt || {};
  box(x, y, z, w, d, h, opt.wall || wallM);
  if (lv >= 4) [[x - .04, y - .04], [x + w - .08, y - .04], [x - .04, y + d - .08], [x + w - .08, y + d - .08]].forEach(([px, py]) => box(px, py, z, .12, .12, h + .05, 23)); // carved corner posts
  box(x + w / 2 - .14, y + d - .02, z, .28, .06, h * .62, 23);   // door
  gable(x, y, z + h, w, d, rise, ax, opt.roof || roofM, lv >= 5);
  if (lv >= 5){ // dragon heads on the gable ends
   if (ax === 0){ box(x - .3, y + d / 2 - .06, z + h + rise - .1, .26, .12, .12, 9); box(x + w + .04, y + d / 2 - .06, z + h + rise - .1, .26, .12, .12, 9); box(x - .36, y + d / 2 - .04, z + h + rise + .02, .1, .08, .14, 9); box(x + w + .26, y + d / 2 - .04, z + h + rise + .02, .1, .08, .14, 9); }
   else { box(x + w / 2 - .06, y - .3, z + h + rise - .1, .12, .26, .12, 9); box(x + w / 2 - .06, y + d + .04, z + h + rise - .1, .12, .26, .12, 9); }
  }
 }
 function torch(x, y, z){ box(x - .03, y - .03, z, .06, .06, .42, 23); box(x - .05, y - .05, z + .42, .1, .1, .1, 11); L.push([x, y, z + .5, 2.7]); }
 function banner(x, y, z, h){ box(x - .02, y - .02, z, .04, .04, h, 23); box(x + .02, y - .015, z + h - .42, .22, .03, .36, 10); box(x + .02, y - .016, z + h - .2, .22, .032, .04, 9); }
 function pad(fw, fh){ box(.1, .1, 0, fw - .2, fh - .2, lv >= 3 ? .16 : .05, lv >= 3 ? 8 : 2); return lv >= 3 ? .16 : .05; }
 function fence(fw, fh, z){ if (lv < 2) return; for (let i = .2; i < fw - .1; i += .45){ box(i, .12, z, .07, .07, .26, 5); box(i, fh - .2, z, .07, .07, .26, 5); }
  box(.2, .14, z + .16, fw - .4, .03, .04, 5); }
 function barrel(x, y, z){ box(x, y, z, .22, .22, .28, 4); box(x - .01, y - .01, z + .08, .24, .24, .03, 13); box(x - .01, y - .01, z + .2, .24, .24, .03, 13); }
 function plot(fw, fh){ // not built: a staked-out plot
  box(.15, .15, 0, fw - .3, fh - .3, .03, 2);
  for (let i = 0; i < 4; i++){ const px = i % 2 ? fw - .3 : .2, py = i > 1 ? fh - .3 : .2; box(px, py, 0, .08, .08, .3, 5); }
  return {boxes:B, lights:L, smoke:S, top:.4};
 }
 if (lv === 0 && id !== 'wall') return plot(id === 'hall' ? 4 : (id === 'tower' || id === 'pits') ? 2 : 3, id === 'hall' ? 4 : (id === 'tower' || id === 'pits') ? 2 : 3);
 let top = 1;
 if (id === 'hall'){ // the longhouse grows longer and taller
  const z = pad(4, 4), len = 2.2 + .35 * lv, x = 2 - len / 2, h = .62 + .07 * lv;
  house(x, 1.05, z, len, 1.7, h, .95 + .08 * lv, 0);
  if (lv >= 2){ torch(x - .2, 2.95, z); torch(x + len + .2, 2.95, z); }
  if (lv >= 3){ box(x + len * .25, 2.75, z, len * .5, .12, .12, 7); } // stone step
  if (lv >= 4){ banner(x + .2, 3.2, z, 1.2); banner(x + len - .2, 3.2, z, 1.2); }
  S.push([x + len * .7, 1.9, z + h + .9]);
  top = z + h + 1.1 + .08 * lv;
 } else if (id === 'mead'){
  const z = pad(3, 3);
  house(.45, .6, z, 2.1, 1.3, .6 + .05 * lv, .7 + .05 * lv, 0);
  barrel(.3, 2.25, z); if (lv >= 2){ barrel(.6, 2.35, z); torch(2.6, 2.4, z); }
  if (lv >= 3){ house(2.1, 1.95, z, .7, .7, .4, .35, 1); }
  if (lv >= 4) banner(.3, 1.9, z, 1.1);
  if (lv >= 5){ barrel(1.0, 2.4, z); box(1.35, 2.42, z, .2, .2, .2, 9); }
  S.push([2.2, 1.2, z + 1.4]); top = z + 1.5;
 } else if (id === 'mine'){
  const z = .05, hh = .7 + .14 * lv;
  box(.2, .2, 0, 2.6, 1.8, hh * .55, 8); box(.45, .3, hh * .55, 2.1, 1.4, hh * .3, 7); box(.8, .45, hh * .85, 1.3, 1, hh * .2, 8);
  box(1.15, 1.95, 0, .7, .08, .55, 18);                         // the dark cave mouth
  if (lv >= 2){ box(1.05, 1.98, 0, .1, .12, .65, 23); box(1.85, 1.98, 0, .1, .12, .65, 23); box(1.05, 1.98, .6, .9, .12, .1, 23); torch(.85, 2.3, z); }
  box(1.3, 2.35, z, .45, .3, .2, 4); box(1.35, 2.4, z + .2, .35, .2, .1, 19);   // ore cart
  if (lv >= 3){ box(1.42, 2.1, 0, .04, .8, .03, 13); box(1.62, 2.1, 0, .04, .8, .03, 13); }
  if (lv >= 4) banner(2.5, 2.4, z, 1.1);
  if (lv >= 5){ box(1.4, 2.42, z + .3, .1, .1, .08, 9); box(.6, .5, hh * .55, .12, .12, .1, 9); box(2.3, .9, hh * .5, .12, .12, .1, 9); }
  top = hh + .3;
 } else if (id === 'lookout'){
  const z = pad(3, 3), ht = 1.3 + .38 * lv;
  [[.9, .9], [1.9, .9], [.9, 1.9], [1.9, 1.9]].forEach(([x, y]) => box(x, y, z, .14, .14, ht, lv >= 3 ? 23 : 4));
  for (let k = .5; k < ht - .2; k += .55) box(.9, .95, z + k, 1.14, .04, .05, 5);
  box(.7, .7, z + ht, 1.6, 1.6, .12, 5);                           // platform
  box(.7, .7, z + ht + .12, 1.6, .05, .3, 5); box(.7, 2.25, z + ht + .12, 1.6, .05, .3, 5); box(.7, .7, z + ht + .12, .05, 1.6, .3, 5); box(2.25, .7, z + ht + .12, .05, 1.6, .3, 5);
  gable(.65, .65, z + ht + .55, 1.7, 1.7, .45, 1, roofM, lv >= 5);
  [[.75, .75], [2.15, .75], [.75, 2.15], [2.15, 2.15]].forEach(([x, y]) => box(x, y, z + ht + .12, .08, .08, .45, 4));
  if (lv >= 2) torch(1.5, 2.5, z);
  if (lv >= 4) banner(2.2, 2.2, z + ht + .12, .9);
  if (lv >= 5){ box(1.4, 1.4, z + ht + .12, .2, .2, .12, 9); box(1.43, 1.43, z + ht + .24, .14, .14, .14, 11); L.push([1.5, 1.5, z + ht + .5, 3]); }
  top = z + ht + 1.1;
 } else if (id === 'forge'){
  const z = pad(3, 3), h = .7 + .05 * lv;
  [[.4, .5], [2.45, .5], [.4, 1.9], [2.45, 1.9]].forEach(([x, y]) => box(x, y, z, .12, .12, h, 23));
  gable(.3, .4, z + h, 2.4, 1.7, .55, 0, roofM, lv >= 5);
  box(.6, .6, z, .8, .7, .45 + .04 * lv, 7); box(.72, .7, z + .4 + .04 * lv, .56, .5, .06, 22); L.push([1, .95, z + .7, 2.6]);  // hearth
  box(1.7, 1.2, z, .18, .18, .25, 23); box(1.6, 1.18, z + .25, .4, .22, .1, 13); box(1.95, 1.22, z + .27, .12, .14, .06, 13); // anvil
  if (lv >= 2){ box(2.0, .6, z, .5, .06, .55, 4); for (let i = 0; i < 3; i++) box(2.05 + i * .15, .66, z + .1, .04, .04, .4, 13); }
  if (lv >= 3){ box(.7, .65, z + .5, .35, .35, h + .6, 8); S.push([.87, .82, z + h + 1.2]); } else S.push([1, .95, z + h + .5]);
  if (lv >= 2) torch(2.6, 2.45, z);
  if (lv >= 4) banner(.35, 2.45, z, 1.1);
  if (lv >= 5) box(1.62, 1.2, z + .35, .36, .02, .02, 9);
  top = z + h + .9;
 } else if (id === 'altar'){
  const z = pad(3, 3), n = 2 + lv, r = 1.05, sh = .55 + .1 * lv;
  for (let i = 0; i < n; i++){ const a = i / n * Math.PI * 2 - Math.PI / 2, x = 1.5 + Math.cos(a) * r - .11, y = 1.5 + Math.sin(a) * r - .11;
   box(x, y, z, .22, .22, sh, 7); box(x + .04, y - .005, z + sh * .5, .14, .01, .16, 12); if (lv >= 5) box(x, y, z + sh, .22, .22, .06, 9); }
  box(1.2, 1.25, z, .6, .5, .32, 8); box(1.25, 1.3, z + .32, .5, .4, .03, 12); L.push([1.5, 1.5, z + .6, 1.6 + .25 * lv]);
  if (lv >= 2){ box(1.15, 1.2, z + .35, .06, .06, .1, 16); box(1.75, 1.2, z + .35, .06, .06, .1, 16); }
  if (lv >= 4) banner(.3, 2.6, z, 1.1);
  top = z + sh + .3;
 } else if (id === 'barracks'){
  const z = pad(3, 3);
  house(.35, .4, z, 2.3, 1.05, .5 + .04 * lv, .6, 0);
  box(.35, 1.75, z, .9, .06, .5, 4); for (let i = 0; i < 4; i++) box(.42 + i * .2, 1.8, z + .08, .04, .04, .62, 13); // spear rack
  if (lv >= 2) torch(2.6, 2.6, z);
  if (lv >= 3) [[1.7, 2.2], [2.2, 2.2]].forEach(([x, y]) => { box(x, y, z, .07, .07, .5, 4); box(x - .12, y, z + .32, .31, .07, .06, 4); box(x - .05, y - .03, z + .45, .17, .13, .14, 6); });
  if (lv >= 4){ banner(.4, 2.5, z, 1.2); banner(1.2, 2.5, z, 1.2); }
  if (lv >= 5) box(.35, 1.74, z + .5, .9, .07, .04, 9);
  top = z + 1.3;
 } else if (id === 'camp'){
  const z = pad(3, 3), spots = [[.25, .3], [1.6, .3], [.25, 1.55], [1.6, 1.55], [.95, .9]];
  for (let i = 0; i < Math.min(5, lv); i++){ const [x, y] = spots[i];
   for (let k = 0; k < 5; k++){ const s = .12 * k; box(x + s, y + s * .2, z + k * .14, 1.1 - 2 * s, .95 - s * .4, .14, 21); }
   box(x + .5, y + .9, z, .1, .04, .3, 23); }
  box(2.55, 2.55, z, .3, .3, .06, 7); box(2.62, 2.62, z + .06, .16, .16, .1, 11); L.push([2.7, 2.7, z + .3, 2]);
  if (lv >= 4) banner(.15, 2.75, z, 1.1);
  if (lv >= 5) box(.95, 2.75, z, .24, .2, .3, 9);
  top = z + .9;
 } else if (id === 'infirmary'){
  const z = pad(3, 3);
  house(.5, .5, z, 1.9, 1.3, .55 + .04 * lv, .55, 0, {roof:lv >= 3 ? 17 : 6});
  for (let i = 0; i < 1 + lv; i++) box(.4 + i * .3, 2.2, z, .16, .16, .18 + .03 * (i % 2), 20);   // herb beds
  if (lv >= 2) torch(2.6, 2.4, z);
  if (lv >= 3){ box(2.45, 1.4, z, .05, .05, .7, 23); box(2.42, 1.37, z + .6, .11, .11, .1, 11); L.push([2.47, 1.42, z + .65, 1.6]); }
  if (lv >= 4) banner(.35, 2.65, z, 1.1);
  if (lv >= 5) box(1.35, 1.82, z + .62, .2, .04, .2, 9);
  top = z + 1.3;
 } else if (id === 'tower'){
  const z = .05, ht = 1.1 + .3 * lv;
  [[.3, .3], [1.55, .3], [.3, 1.55], [1.55, 1.55]].forEach(([x, y]) => box(x, y, z, .15, .15, ht, lv >= 3 ? 23 : 4));
  if (lv >= 3) box(.25, .25, 0, 1.5, 1.5, .25, 8);
  box(.15, .15, z + ht, 1.7, 1.7, .1, 5);
  [[.15, .15, 1.7, .05], [.15, 1.8, 1.7, .05], [.15, .15, .05, 1.7], [1.8, .15, .05, 1.7]].forEach(([x, y, w, d]) => box(x, y, z + ht + .1, w, d, .28, 5));
  gable(.1, .1, z + ht + .65, 1.8, 1.8, .4, 1, roofM, lv >= 5);
  [[.18, .18], [1.72, .18], [.18, 1.72], [1.72, 1.72]].forEach(([x, y]) => box(x, y, z + ht + .1, .08, .08, .55, 4));
  if (lv >= 2) torch(1, 1.95, z);
  if (lv >= 4) banner(1.75, 1.75, z + ht + .1, .9);
  top = z + ht + 1.1;
 } else if (id === 'pits'){
  box(.25, .25, 0, 1.5, 1.5, .02, 18);
  const n = 2 + lv;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++){ const x = .32 + i * (1.3 / n), y = .32 + j * (1.3 / n); box(x, y, 0, .06, .06, .16 + .03 * lv, lv >= 5 ? 9 : lv >= 3 ? 13 : 16); }
  if (lv >= 2) [[.15, .15], [1.75, .15], [.15, 1.75], [1.75, 1.75]].forEach(([x, y]) => box(x, y, 0, .1, .1, .22, 5));
  if (lv >= 4) banner(.12, 1.85, 0, .9);
  top = .5;
 } else if (id === 'wall'){
  // one wall tile; shape bits (1 N, 2 E, 4 S, 8 W) are joined by the caller through wallBlocks
 }
 return {boxes:B, lights:L, smoke:S, top};
}
// a palisade tile joined to its neighbours. lv 0 = not built (marker stones only)
function wallBlocks(lv, shape){
 const B = [], L = [], box = (x, y, z, w, d, h, m) => B.push([x, y, z, w, d, h, m]);
 if (!lv){ box(.42, .42, 0, .16, .16, .06, 8); return {boxes:B, lights:L, smoke:[], top:.1}; }
 const h = .55 + .14 * lv, m = lv >= 3 ? 23 : 4, tip = lv >= 5 ? 9 : m;
 if (lv >= 3){ box(.3, .3, 0, .4, .4, .18, 8); if (shape & 1) box(.3, 0, 0, .4, .3, .18, 8); if (shape & 4) box(.3, .7, 0, .4, .3, .18, 8); if (shape & 2) box(.7, .3, 0, .3, .4, .18, 8); if (shape & 8) box(0, .3, 0, .3, .4, .18, 8); }
 const stake = (x, y) => { box(x - .07, y - .07, 0, .14, .14, h, m); box(x - .04, y - .04, h, .08, .08, .1, tip); };
 stake(.5, .5);
 if (shape & 1){ stake(.5, .17); } if (shape & 4){ stake(.5, .83); } if (shape & 2){ stake(.83, .5); } if (shape & 8){ stake(.17, .5); }
 if (lv >= 2){ if (shape & 5) box(.46, (shape & 1) ? 0 : .5, h * .55, .08, (shape & 1) && (shape & 4) ? 1 : .5, .05, 23); if (shape & 10) box((shape & 8) ? 0 : .5, .46, h * .7, (shape & 8) && (shape & 2) ? 1 : .5, .08, .05, 23); }
 return {boxes:B, lights:L, smoke:[], top:h + .1};
}
// ---------- v3.1 FIGURES: villagers, guards and troops as little block people ----------
// A figure faces +y (south) with its feet at the origin. frame 0..3 walks, mode 'work' swings the tool arm, 'idle' stands.
const FIG = {  // [tunic, legs, head-top, tool]
 elder:[27, 23, 16, 'staff'], smith:[29, 23, 26, 'hammer'], miner:[29, 23, 26, 'pick'], priest:[28, 28, 28, 'none'], brewer:[31, 23, 26, 'keg'],
 healer:[31, 23, 26, 'herb'], scout:[30, 23, 30, 'bow'], trainer:[30, 23, 13, 'spear'], guard:[30, 13, 13, 'spear'], villager:[27, 23, 26, 'none'],
 spear:[30, 13, 13, 'spear'], bow:[31, 23, 30, 'bow'], axe:[29, 13, 13, 'axe'], shield:[30, 13, 13, 'shield'],
 // v3.3 defenders in a raid: your warriors wear crimson with a gold crown band, troops keep their kit
 h_spear:[10, 13, 9, 'spear'], h_axe:[10, 23, 27, 'axe'], h_witch:[28, 28, 9, 'none'], h_bow:[10, 23, 9, 'bow'], h_raven:[10, 26, 9, 'none'],
 h_horn:[10, 23, 9, 'staff'], h_hammer:[10, 13, 9, 'hammer'], h_drowned:[10, 13, 9, 'spear'], t_spear:[30, 13, 13, 'spear'], t_bow:[31, 23, 30, 'bow'], t_berserk:[29, 13, 27, 'axe']
};
function figure(kind, frame, mode, torch){
 if (kind && kind.slice(0, 2) === 'r_') return raider(kind.slice(2), frame, mode);
 // v3.5 Arena attackers ('x_'): the same kit in slate and iron with black cloaks, so raiders and defenders read apart
 const alt = !!kind && kind.slice(0, 2) === 'x_'; if (alt) kind = kind.slice(2);
 const f0 = FIG[kind] || FIG.villager, f = alt ? [17, f0[1], 13, f0[3]] : f0, B = [], box = (x, y, z, w, d, h, m) => B.push([x, y, z, w, d, h, m]);
 const walk = mode === 'walk', sw = walk ? [0, .05, 0, -.05][frame & 3] : 0, work = mode === 'work', up = work && (frame & 2);
 const hero = kind && kind.slice(0, 2) === 'h_', robe = kind === 'priest' || kind === 'h_witch', iron = f[2] === 13, crown = f[2] === 9;
 const beard = {elder:16, smith:26, miner:26, trainer:27, guard:27, axe:27, t_berserk:27, h_axe:27, h_hammer:26, h_horn:16, brewer:26, spear:26, shield:27}[kind];
 const hairM = crown ? 26 : f[2];
 // v3.4: more kit so a close look reads: boots, belt, hands, faces, beards, helmet rims, cloaks
 if (robe){ box(-.08, -.05, 0, .16, .1, .2, f[1]); box(-.09, -.06, 0, .18, .12, .03, 18); }
 else { box(-.07, -.03 + sw, .04, .055, .06, .11, f[1]); box(.015, -.03 - sw, .04, .055, .06, .11, f[1]);
  box(-.075, -.035 + sw, 0, .065, .08, .045, 23); box(.01, -.035 - sw, 0, .065, .08, .045, 23); }          // boots
 box(-.085, -.055, .14, .17, .11, .17, f[0]);                                                           // body
 box(-.088, -.058, .19, .176, .116, .028, robe ? 9 : 23); if (!robe) box(-.018, .056, .19, .036, .006, .028, 9);  // belt and buckle
 if (iron) box(-.07, .056, .23, .14, .004, .07, 13);                                                     // mail on the chest
 if (kind === 'priest' || kind === 'h_witch') box(-.02, .056, .24, .04, .004, .04, 12);                 // rune on the robe
 if (hero){ const fl = walk ? [0, .015, .03, .015][frame & 3] : 0; box(-.09, -.075 - fl, .07, .18, .02, .26, alt ? 18 : 28); box(-.095, -.07, .29, .19, .03, .03, alt ? 13 : 9); }  // crimson cloak, gold clasp line
 box(-.05, -.045, .31, .1, .09, .09, 25);                                                               // head
 box(-.034, .045, .345, .02, .006, .016, 18); box(.014, .045, .345, .02, .006, .016, 18);               // eyes
 box(-.009, .045, .325, .018, .014, .022, 25);                                                          // nose
 if (beard) box(-.045, .04, .29, .09, .02, .045, beard), box(-.025, .045, .27, .05, .015, .03, beard);
 if (iron){ box(-.056, -.051, .37, .112, .102, .045, 13); box(-.06, -.055, .365, .12, .11, .012, 8); box(-.012, .045, .32, .024, .02, .06, 13); }  // helm, rim, nose guard
 else if (robe){ box(-.06, -.055, .33, .12, .11, .1, f[0]); box(-.04, -.03, .43, .08, .07, .04, f[0]); }  // hood
 else { box(-.055, -.05, .38, .11, .1, .035, hairM); box(-.056, -.05, .32, .012, .08, .07, hairM); box(.044, -.05, .32, .012, .08, .07, hairM); box(-.05, -.054, .31, .1, .012, .08, hairM); }
 if (crown){ box(-.058, -.053, .405, .116, .106, .022, 9); [-.045, -.008, .03].forEach(x => box(x, .04, .425, .016, .012, .025, 9)); }
 // arms with hands: the left swings with the walk, the right holds the tool
 box(-.12, -.03 - sw, .17, .035, .06, .13, f[0]); box(-.118, -.025 - sw, .14, .03, .05, .035, 25);
 const ra = up ? .24 : .17; box(.085, -.03 + (work ? .04 : sw), ra, .035, .06, .13, f[0]); box(.087, -.025 + (work ? .04 : sw), ra - .03, .03, .05, .035, 25);
 if (iron){ box(-.13, -.04, .27, .05, .08, .04, 13); box(.08, -.04, .27, .05, .08, .04, 13); }          // pauldrons
 const hx = .1, hy = work ? .06 : .02, hz = ra + (up ? .14 : .02);
 const t = f[3];
 if (t === 'hammer'){ box(hx, hy, hz, .02, .02, .12, 23); box(hx - .03, hy - .015, hz + (up ? .12 : -.02), .08, .05, .045, 13); box(hx - .032, hy - .017, hz + (up ? .155 : .015), .084, .054, .008, 7); }
 else if (t === 'pick'){ box(hx, hy, hz, .02, .02, .14, 23); box(hx - .06, hy, hz + (up ? .13 : .12), .14, .025, .025, 13); box(hx - .075, hy + .003, hz + (up ? .125 : .115), .02, .02, .02, 7); }
 else if (t === 'spear'){ const sy = hy + (work && up ? .1 : 0); box(hx, sy, .1, .02, .02, .5, 23); box(hx - .008, sy - .004, .6, .036, .028, .03, 13); box(hx - .002, sy, .63, .024, .02, .035, 13); box(hx + .002, sy + .004, .665, .016, .012, .02, 7); box(hx - .004, sy - .003, .58, .028, .026, .02, 10); }
 else if (t === 'axe'){ box(hx, hy, hz, .02, .02, .17, 23); box(hx - .01, hy - .05, hz + .1, .04, .08, .07, 13); box(hx - .012, hy - .06, hz + .09, .044, .02, .09, 7); }
 else if (t === 'bow'){ box(hx + .01, hy - .01, .2, .015, .02, .2, 23); box(hx + .01, hy - .03, .1, .015, .02, .1, 23); box(hx + .01, hy - .03, .4, .015, .02, .1, 23); box(hx + .022, hy - .045, .1, .004, .004, .4, 16);
  box(-.09, -.09, .18, .05, .04, .16, 29); box(-.085, -.085, .34, .01, .01, .05, 16); box(-.065, -.085, .34, .01, .01, .05, 16); }  // quiver with fletching
 else if (t === 'staff'){ box(hx, hy, .02, .025, .025, .48, 23); box(hx - .01, hy - .01, .48, .045, .045, .04, 9); box(hx, hy, .52, .025, .025, .025, 12); }
 else if (t === 'keg'){ if (!walk){ box(hx - .02, hy, hz - .02, .08, .07, .08, 4); box(hx - .022, hy - .002, hz + .01, .084, .074, .01, 13); } }
 else if (t === 'herb'){ box(hx - .01, hy + .02, hz + .06, .05, .04, .05, 20); box(hx, hy + .03, hz + .1, .02, .02, .03, 20); }
 else if (t === 'shield'){ box(-.16, -.07, .13, .03, .16, .18, 10); box(-.165, -.075, .13, .008, .17, .18, 4); box(-.17, -.01, .2, .012, .04, .04, 9); }
 if (kind === 'priest' && work) box(-.02, .08, .3 + (up ? .06 : 0), .04, .02, .04, 12);
 if (torch){ box(-.14, .02, .2, .025, .025, .2, 23); box(-.15, .01, .4, .045, .045, .05, 11); box(-.14, .02, .45, .025, .025, .03, 11); }
 const K = 1.35; return B.map(b => [b[0] * K, b[1] * K, b[2] * K, b[3] * K, b[4] * K, b[5] * K, b[6]]);  // a touch bigger than life so they read on a phone
}
// the raiding dead, as blocks: pale grave-flesh, rags, teal eye-glow
function raider(shape, frame, mode){
 const B = [], box = (x, y, z, w, d, h, m) => B.push([x, y, z, w, d, h, m]), walk = mode === 'walk', hit = mode === 'work' && (frame & 2);
 const sw = walk ? [0, .05, 0, -.05][frame & 3] : 0, skin = 16, rag = 13, eye = 12;
 if (shape === 'beast'){ // a gaunt wolf on four legs, ribs showing, ears up
  const hy = hit ? .04 : 0;
  box(-.07, -.17, .14, .14, .34, .13, 26); [-.08, -.03, .02].forEach(y => box(-.072, y, .17, .144, .018, .06, 16));      // ribs
  for (let i = 0; i < 5; i++) box(-.012, -.15 + i * .07, .27, .024, .03, .025 + (i % 2) * .015, 18);                      // hackles
  box(-.06, .14 + hy, .2, .12, .13, .1, 26); box(-.05, .25 + hy, .2, .1, .08, .05, 26); box(-.03, .32 + hy, .21, .06, .02, .03, 18);  // head, snout, nose
  box(-.04, .315 + hy, .19, .012, .01, .018, 16); box(.028, .315 + hy, .19, .012, .01, .018, 16);                            // fangs
  box(-.04, .2 + hy, .27, .03, .03, .02, eye); box(.01, .2 + hy, .27, .03, .03, .02, eye); box(-.05, .17, .3, .03, .03, .06, 26); box(.02, .17, .3, .03, .03, .06, 26);
  [[-.07, .1], [.03, .1], [-.07, -.15], [.03, -.15]].forEach(([x, y], i) => { box(x, y + (i % 2 ? sw : -sw), .02, .04, .04, .13, 26); box(x - .003, y + (i % 2 ? sw : -sw), 0, .046, .05, .025, 18); });
  box(-.02, -.26, .2, .04, .1, .03, 26); box(-.015, -.33, .17, .03, .07, .03, 27);                                           // tail
 } else if (shape === 'bird'){ // a corpse crow, flying high
  const fl = [0, .06, .1, .06][frame & 3]; box(-.05, -.08, .9, .1, .18, .08, 18); box(-.03, .1, .93, .06, .06, .05, 18); box(-.01, .15, .94, .02, .06, .02, 9);
  box(-.22, -.04, .94 + fl, .17, .1, .02, 18); box(.05, -.04, .94 + fl, .17, .1, .02, 18); box(-.3, -.03, .94 + fl * 1.6, .09, .08, .015, 18); box(.21, -.03, .94 + fl * 1.6, .09, .08, .015, 18);
  [-.17, -.11, .1, .16].forEach(x => box(x, -.06, .935 + fl, .012, .04, .01, 16));                                         // bare wing bones
  box(-.04, -.15, .9, .08, .08, .02, 18); box(-.025, -.2, .9, .05, .05, .015, 18);                                         // tail
  box(-.03, .02, .86, .01, .01, .04, 9); box(.02, .02, .86, .01, .01, .04, 9);                                             // claws
  box(-.02, .12, .97, .02, .02, .02, eye); box(.01, .12, .97, .02, .02, .02, eye);
 } else if (shape === 'wraith'){ // a floating shade with a torn hem and long claws
  const bob = [0, .02, .04, .02][frame & 3]; box(-.09, -.06, .06 + bob, .18, .12, .3, 18); box(-.11, -.07, .02 + bob, .22, .14, .06, 18);
  [-.1, -.05, 0, .05].forEach((x, i) => box(x, -.06 + (i % 2) * .03, -.03 + bob + (i % 2) * .02, .04, .04, .06, 18));      // torn hem
  box(-.07, -.06, .33 + bob, .14, .12, .14, 18); box(-.05, -.035, .36 + bob, .1, .09, .09, 26);                             // hood, sunken face
  box(-.035, .055, .39 + bob, .025, .01, .02, eye); box(.01, .055, .39 + bob, .025, .01, .02, eye);
  box(.09, -.02, .2 + bob + (hit ? .08 : 0), .04, .1, .03, 18); [0, .025, .05].forEach(d => box(.1 + d * .4, .08, .19 + bob + (hit ? .08 : 0) + d * .2, .008, .05, .008, 16));
  box(-.13, -.02, .2 + bob, .04, .1, .03, 18); if (hit) box(.1, .08, .3 + bob, .05, .05, .05, eye);
 } else if (shape === 'serpent'){ // a long low worm with a fin and fangs
  for (let i = 0; i < 6; i++){ const off = walk ? [0, .03, 0, -.03][(frame + i) & 3] : 0; box(-.06 + off, -.3 + i * .1, 0, .12, .1, .1 - i * .006, i % 2 ? 31 : 26); box(-.01 + off, -.28 + i * .1, .1 - i * .006, .02, .06, .04, 28); }
  const hy = hit ? .05 : 0; box(-.07, .3 + hy, .02, .14, .12, .12, 26); box(-.06, .42 + hy, .03, .12, .04, .04, 26);
  box(-.04, .45 + hy, .02, .012, .01, .025, 16); box(.028, .45 + hy, .02, .012, .01, .025, 16);
  box(-.05, .41 + hy, .1, .03, .01, .02, eye); box(.02, .41 + hy, .1, .03, .01, .02, eye);
 } else if (shape === 'dragon'){ // a spawn of Nidhogg: horns, spine spikes, ribbed wings
  const fl = [0, .05, .08, .05][frame & 3]; box(-.1, -.2, .14, .2, .4, .16, 23); box(-.06, .18, .22, .12, .16, .11, 23); box(-.04, .32, .24, .08, .08, .06, 23);
  for (let i = 0; i < 5; i++) box(-.012, -.18 + i * .08, .3, .024, .03, .04 + (i % 2) * .02, 16);
  box(-.05, .2, .33, .015, .015, .07, 16); box(.035, .2, .33, .015, .015, .07, 16);                                        // horns
  box(-.035, .39, .23, .012, .01, .02, 16); box(.023, .39, .23, .012, .01, .02, 16);                                       // teeth
  box(-.04, .3, .3, .02, .02, .02, eye); box(.02, .3, .3, .02, .02, .02, eye); box(-.03, -.34, .18, .06, .16, .05, 23); box(-.02, -.44, .19, .04, .1, .03, 23);
  box(-.36, -.1, .3 + fl, .26, .2, .02, 28); box(.1, -.1, .3 + fl, .26, .2, .02, 28);
  [-.34, -.25, -.16, .14, .23, .32].forEach(x => box(x, -.11, .32 + fl, .015, .22, .015, 23));                            // wing ribs
  [[-.09, .1], [.05, .1], [-.09, -.15], [.05, -.15]].forEach(([x, y], i) => box(x, y + (i % 2 ? sw : -sw), 0, .05, .05, .15, 23));
  if (hit){ box(-.03, .4, .26, .06, .14, .05, 11); box(-.02, .54, .27, .04, .08, .03, 11); }
 } else if (shape === 'troll'){ // a Yule Lad: hunched, grey hide, long arms, a stolen sack
  const hz = hit ? .06 : 0, hide = 17;
  box(-.09, -.04 + sw, 0, .075, .075, .12, hide); box(.015, -.04 - sw, 0, .075, .075, .12, hide);
  box(-.12, -.09, .12, .24, .17, .2, hide); box(-.1, -.02, .1, .2, .12, .08, hide);                                         // torso, belly
  box(-.075, .04, .27, .15, .13, .12, hide); box(-.018, .16, .29, .036, .06, .035, hide); box(-.04, .165, .27, .08, .01, .012, 16);  // head pushed forward, long nose, teeth
  box(-.085, -.03, .37, .17, .14, .045, 26); [-.07, -.01, .05].forEach(x => box(x, -.04, .32, .03, .03, .07, 26));          // wild hair
  box(-.05, .165, .34, .025, .01, .02, eye); box(.025, .165, .34, .025, .01, .02, eye);
  box(-.18, -.01 + hz, .06 + hz, .055, .065, .25, hide); box(.125, -.01, .06, .055, .065, .25, hide);                       // knuckle-dragging arms
  box(.07, -.16, .2, .11, .09, .13, 21); box(.1, -.13, .33, .05, .04, .03, 21);                                            // sack
 } else if (shape === 'rider'){ // a rider of the Wild Hunt on a spectral horse
  const dark = 18, cl = 28;
  box(-.06, -.2, .18, .12, .38, .13, dark); box(-.045, .16, .26, .09, .1, .15, dark); box(-.04, .24, .34, .08, .14, .065, dark);  // horse body, neck, head
  box(-.03, .37, .36, .025, .01, .02, eye); box(.01, .37, .36, .025, .01, .02, eye); box(-.03, .22, .41, .02, .03, .05, dark); box(.01, .22, .41, .02, .03, .05, dark);
  [[-.06, .1], [.03, .1], [-.06, -.17], [.03, -.17]].forEach(([x, y], i) => box(x, y + (i % 2 ? sw : -sw) * 1.4, 0, .035, .04, .18, dark));
  box(-.015, -.27, .2, .03, .1, .08, 35);                                                                                  // ghost-light tail
  box(-.07, -.06, .31, .14, .1, .17, cl); box(-.05, -.04, .48, .1, .09, .09, cl); box(-.035, .03, .5, .07, .02, .05, dark); // cloak, hood, dark face
  box(-.025, .045, .52, .018, .01, .015, eye); box(.008, .045, .52, .018, .01, .015, eye);
  box(.08, -.1 + (hit ? .1 : 0), .3, .02, .02, .48, 23); box(.075, -.1 + (hit ? .1 : 0), .78, .03, .03, .06, 35);            // spear with a cold tip
 } else if (shape === 'cat'){ // the Yule Cat's brood: big black cats with lantern eyes
  const blk = 18, hy = hit ? .05 : 0;
  box(-.08, -.18, .08, .16, .34, .13, blk); box(-.075, -.17, .2, .15, .28, .03, blk);                                      // body, arched back
  [[-.075, .1], [.035, .1], [-.075, -.16], [.035, -.16]].forEach(([x, y], i) => box(x, y + (i % 2 ? sw : -sw), 0, .04, .045, .1, blk));
  box(-.07, .14 + hy, .13, .14, .12, .11, blk); box(-.065, .17 + hy, .24, .035, .03, .05, blk); box(.03, .17 + hy, .24, .035, .03, .05, blk);  // head, ears
  box(-.05, .26 + hy, .18, .03, .01, .022, eye); box(.02, .26 + hy, .18, .03, .01, .022, eye); box(-.03, .265 + hy, .14, .06, .01, .01, 16);  // eyes, fangs
  box(-.015, -.26, .14, .03, .05, .16, blk); box(-.015, -.24, .28, .03, .06, .03, blk);                                     // tail up, curled tip
 } else { // draugr: a walking corpse in rags, rusted blade, ribs through the tunic
  box(-.07, -.03 + sw, 0, .055, .06, .15, rag); box(.015, -.03 - sw, 0, .055, .06, .15, rag);
  box(-.085, -.055, .14, .17, .11, .17, rag); [-.1, -.04, .02].forEach((x, i) => box(x + .02, -.058, .11 - (i % 2) * .03, .05, .02, .05, rag));  // hanging rags
  [.2, .235, .27].forEach(z => box(-.05, .056, z, .1, .006, .014, skin));                                                     // ribs
  box(-.05, -.045, .31, .1, .09, .09, skin); box(-.04, .042, .29, .08, .02, .03, skin);                                    // skull and jaw
  box(-.03, .046, .3, .06, .004, .008, 18);                                                                                // gaping mouth
  box(-.055, -.05, .385, .11, .1, .03, 13); box(-.06, -.054, .38, .12, .108, .01, 8);                                      // rusted helm
  box(-.035, .045, .34, .025, .01, .02, eye); box(.01, .045, .34, .025, .01, .02, eye);
  const hz = hit ? .06 : 0; box(-.12, -.03 + hz, .2 + hz, .035, .14, .035, skin); box(.085, -.03 + hz, .22, .035, .14, .035, skin);
  box(.095, .1 + hz, .19, .016, .02, .02, 23); box(.096, .12 + hz, .2, .014, .16, .012, 19);                               // rusted blade
 }
 const K = 1.35; return B.map(b => [b[0] * K, b[1] * K, b[2] * K, b[3] * K, b[4] * K, b[5] * K, b[6]]);
}
// a building torn down in a raid: scattered stone and charred beams
function rubble(fw, fh){
 const B = []; let s = fw * 31 + fh * 7; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
 B.push([.15, .15, 0, fw - .3, fh - .3, .06, 8]);
 for (let i = 0; i < 6 + fw * 3; i++) B.push([.2 + r() * (fw - .6), .2 + r() * (fh - .6), .06, .12 + r() * .25, .12 + r() * .25, .05 + r() * .18, r() < .5 ? 7 : 23]);
 for (let i = 0; i < 3; i++) B.push([.3 + r() * (fw - .9), .3 + r() * (fh - .9), .1, .6, .07, .07, 23]);
 return {boxes:B, lights:[], smoke:[[fw / 2, fh / 2, .3]], top:.4};
}
// where a worker stands at each building (local tiles) and which job they do there
const WORK = {hall:[2, 3.35, 'elder'], forge:[2.1, 1.75, 'smith'], mine:[1.1, 2.6, 'miner'], altar:[1.5, 1.05, 'priest'], mead:[1.0, 2.75, 'brewer'],
 infirmary:[1.3, 2.7, 'healer'], lookout:[1.5, 2.65, 'scout'], barracks:[1.95, 2.75, 'trainer']};
return {ICON, decor, sceneSVG, heroArt, foeArt, raven, seer, band, building, villageMap, SLOTS, item, MATS, blocks, wallBlocks, figure, WORK, rubble};
})();
