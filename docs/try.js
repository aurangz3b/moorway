/* Moorway: try the Mac app on a pretend desktop.
   Every gesture here is one the real app has: photos and files drag out of Home onto the
   desktop, Mac files dropped on the phone (a folder tile, or the mirror) go to the phone,
   the phone mirrors into its own window and apps open in it. Nothing touches a real device.
   Vanilla JS, no build step. */
(() => {
'use strict';
const frame = document.getElementById('tryDemo');
if (!frame || !window.matchMedia) return;
const bar = document.getElementById('tryBar');
const foot = document.getElementById('tryFoot');
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const W = 1360, H = 800, MENU = 26;
const WIN = {x: 16, y: 38, w: 960, h: 614};
const IMG = './shots/try/';
const NAME = 'OnePlus Nord CE 3 Lite 5G';
const MW = 232, MH = 562;           // mirror window
const DX = 1262, DW = 92;           // desktop icon column (right edge, like macOS) and icon width
const QW = 560, QH = 430;           // preview window

/* ---------------------------------------------------------------- icons */
const I = {
  file: 'M7 3.5h7l4 4v13H7zM14 3.5V8h4M12.5 17.5v-6.2M10 13.6l2.5-2.5 2.5 2.5',
  clip: 'M9 5H6v15.5h12V5h-3M9 3.5h6V7H9zM9.5 12h5M9.5 15.5h3',
  bell: 'M6.5 17v-6a5.5 5.5 0 0 1 11 0v6l1.5 1.5H5zM10.5 21.2h3M12 5.5V3.5',
  shot: 'M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16',
  rec: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  photo: 'M4 8h3.5L9 5.5h6L16.5 8H20a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  scan: 'M6.5 8.5V4h11v4.5M6.5 15.5V20h11v-4.5M3.5 12h17',
  search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 20 20',
  down: 'M6 9.5l6 6 6-6', right: 'M9.5 6l6 6-6 6', left: 'M14.5 6l-6 6 6 6',
  gear: 'M10.4 5.1L10.7 2.7L13.3 2.7L13.6 5.1L15.8 6L17.7 4.5L19.5 6.3L18 8.2L18.9 10.4L21.3 10.7L21.3 13.3L18.9 13.6L18 15.8L19.5 17.7L17.7 19.5L15.8 18L13.6 18.9L13.3 21.3L10.7 21.3L10.4 18.9L8.2 18L6.3 19.5L4.5 17.7L6 15.8L5.1 13.6L2.7 13.3L2.7 10.7L5.1 10.4L6 8.2L4.5 6.3L6.3 4.5L8.2 6ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  lock: 'M6.5 11h11v9h-11zM9 11V8a3 3 0 0 1 6 0v3',
  phone: 'M8.5 3.5h7a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1zM11 17.5h2',
  call: 'M6.5 4h3l1.5 4-2 1.5a10 10 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 4.5 6a2 2 0 0 1 2-2z',
  ok: 'M6 12.5l4 4 8-9',
  spk: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.5a8 8 0 0 1 0 11',
  dl: 'M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14',
  doc: 'M6 4h9l4 4v12H6zM14.5 4v4.5H19M9 13h6M9 16.5h4',
  img: 'M4.5 5.5h15v13h-15zM4.5 15.5l4-4 3.5 3.5 2.5-2.5 5 5M15.2 9.3h.1',
  music: 'M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z',
  film: 'M5 4.5h14v15H5zM8.5 4.5v15M15.5 4.5v15M5 9h3.5M5 15h3.5M15.5 9H19M15.5 15H19',
  mic: 'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM6.5 11.5a5.5 5.5 0 0 0 11 0M12 17v3.5',
  box: 'M12 3.5l7.5 4.2v8.6L12 20.5l-7.5-4.2V7.7zM4.5 7.7L12 12l7.5-4.3M12 12v8.5',
  nback: 'M15.5 6L8.5 12l7 6z', nhome: 'M12 18.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z', nrec: 'M6.5 6.5h11v11h-11z',
  plus: 'M12 5v14M5 12h14',
  wifi: 'M3.5 9.5a12 12 0 0 1 17 0M6.5 12.5a7.5 7.5 0 0 1 11 0M9.5 15.5a3.2 3.2 0 0 1 5 0M12 18.6h.01',
  batt: 'M3.5 8h15v8h-15zM20.5 10.5v3M5.5 10h8v4h-8z',
  globe: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z',
  mail: 'M4 6.5h16v11H4zM4.5 7l7.5 6 7.5-6',
  note: 'M6 4h12v16H6zM9 9h6M9 12.5h6M9 16h4',
  trash: 'M5.5 7h13M9.5 7V4.5h5V7M7 7l1 13h8l1-13',
  send: 'M4 12l16-7-6 16-3-6.5z'
};
const F = {
  play: 'M8 5.5v13l11-6.5z', pause: 'M7 5.5h3.5v13H7zM13.5 5.5H17v13h-3.5z',
  prev: 'M12 6.5v11L4 12zM20 6.5v11l-8-5.5z', next: 'M4 6.5v11l8-5.5zM12 6.5v11l8-5.5z'
};
const ic = (n, s = 16, w = 1.8) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const icf = (n, s = 12) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${F[n]}"/></svg>`;
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const cap = t => t[0].toUpperCase() + t.slice(1);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const clock = () => { const d = new Date(); return d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); };
const today = () => new Date().toLocaleDateString('en-GB', {weekday: 'short', day: 'numeric', month: 'short'});
const sleep = ms => new Promise(r => setTimeout(r, ms));
function mark(s, taut) {
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M4.5 5.5V19.5M19.5 5.5V19.5"/><path d="${taut ? 'M4.5 6H19.5' : 'M4.5 6Q12 20.5 19.5 6'}"/></svg>`;
}

/* The harbour picture: desktop wallpaper, the phone's home screen, camera and thumbnails. */
const DUSK = ['#143F4A', '#1D4B56', '#38545F', '#75606A', '#C06E66', '#F18C68', '#FFB987', '#FFEBCF', '#2A5862', '#0F3641', '#1A525D', '#13444F', '#FFD3A6', '#FFF3E2', '#FF7D5E', '#E3CDB4'];
const DAY = ['#A9D5D3', '#B7DCD7', '#C9E3D8', '#DFEAD6', '#F4EACB', '#FFDDB0', '#FFC68C', '#FFF8E8', '#7FB5B5', '#3F868C', '#6FB3B6', '#5AA2A7', '#FFF1D8', '#FFFFFF', '#E4512F', '#D7E6E2'];
function harbour(vb, day) {
  const p = day ? DAY : DUSK, r = [980, 770, 580, 415, 280, 172, 92];
  let o = '';
  for (let i = 0; i < 7; i++) o += `<circle cx="800" cy="610" r="${r[i]}" fill="${p[i + 1]}"/>`;
  return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true"><rect x="-900" y="-700" width="3400" height="1400" fill="${p[0]}"/>${o}` +
    `<path d="M930 612C1010 572 1070 580 1130 556 1210 522 1290 534 1370 500 1470 458 1560 470 1700 424 1840 382 2000 396 2500 350V612Z" fill="${p[8]}"/>` +
    `<path d="M-900 612V430C-600 402-300 440-80 446 60 450 150 486 250 520 340 550 440 566 520 588 560 600 590 608 640 612Z" fill="${p[9]}"/>` +
    `<rect x="-900" y="608" width="3400" height="1100" fill="${p[10]}"/><rect x="-900" y="760" width="3400" height="950" fill="${p[11]}"/>` +
    `<path d="M722 624H878M744 645H862M716 668H838M768 692H884M738 718H822M786 746H858" stroke="${p[12]}" stroke-width="8" stroke-linecap="round"/>` +
    `<g transform="translate(672 706)"><path d="M2-118V2" stroke="${p[13]}" stroke-width="4"/><path d="M2-116L-62 0M2-116L58 0" stroke="${p[13]}" stroke-width="1.6"/><path d="M4-116L30-107 4-98Z" fill="${p[14]}"/>` +
    `<path d="M-24-4C-20-16-12-18 0-18H20C30-18 34-10 36-2Z" fill="${p[15]}"/><path d="M-70-5C-40 1 30 2 64-5 60 12 48 25 26 26H-22C-46 26-62 12-70-5Z" fill="${p[13]}"/>` +
    `<path d="M-62 9C-30 14 28 14 57 9L50 17C24 20-30 20-54 17Z" fill="${p[14]}"/></g></svg>`;
}
/* A QR-looking pattern for the sample pairing card. Not a real code: it encodes nothing. */
function qr() {
  let d = '';
  const fin = (x, y) => { d += `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`; };
  fin(0, 0); fin(18, 0); fin(0, 18);
  for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) {
    if ((x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16)) continue;
    if ((x * 37 + y * 61 + x * y * 13) % 7 < 3) d += `M${x} ${y}h1v1h-1z`;
  }
  return `<svg class="tw-qr" width="92" height="92" viewBox="-2 -2 29 29" aria-label="Sample QR pattern"><rect x="-2" y="-2" width="29" height="29" rx="2" fill="#fff"/><path d="${d}" fill="#082A31" fill-rule="evenodd"/></svg>`;
}

/* ---------------------------------------------------------------- data */
// Index = position in the icon sprite (shots/try/apps.webp).
const APPS = [['Phone', '#2f757b', 'dial'], ['Messages', '#ff8463', 'chat'], ['Camera', '#0e3a42', 'cam'], ['Gallery', '#e9c46a', 'gallery'],
  ['Browser', '#f4fbfa', 'web'], ['Maps', '#8ac0c1', 'map'], ['Music', '#b65e59', 'music'], ['Calendar', '#fdebd3', 'cal'],
  ['Notes', '#ffb987', 'list'], ['Mail', '#6670b0', 'list'], ['Clock', '#0e3a42', 'clock'], ['Wallet', '#2f757b', 'wallet'],
  ['Files', '#fdebd3', 'list'], ['Weather', '#8ac0c1', 'weather'], ['Reader', '#ff7d5e', 'reader'], ['Recorder', '#f4fbfa', 'rec'],
  ['Contacts', '#e9c46a', 'list'], ['Calculator', '#6670b0', 'calc'], ['Settings', '#8ac0c1', 'list'], ['Trains', '#b65e59', 'list']];
const LISTS = {
  Notes: [['Packing list', 'Charger, passport, the good socks'], ['Ideas', 'A rope that is also a cable'], ['Groceries', 'Lemons, rice, coffee'], ['Books', 'The Old Man and the Sea']],
  Mail: [['Harbour Café', 'Your table for Friday is booked'], ['Moorway', 'Your license key is inside'], ['Sam', 'Photos from the weekend'], ['Bank', 'Your December statement']],
  Files: [['Download', '73 items'], ['DCIM', '7 items'], ['Documents', '1 item'], ['Music', '4 items']],
  Contacts: [['Alex Rivera', 'Mobile'], ['Harbour Café', 'Work'], ['Mum', 'Mobile'], ['Sam Okafor', 'Mobile']],
  Settings: [['Network & internet', 'Wi-Fi, hotspot'], ['Connected devices', 'Bluetooth, your Mac'], ['Battery', '41%'], ['Display', 'Dark theme, font size']],
  Trains: [['14:52 · Platform 2', 'Harbour Town → City Centre'], ['15:07 · Platform 1', 'Harbour Town → Lighthouse'], ['15:22 · Platform 2', 'Harbour Town → City Centre'], ['15:40 · Platform 3', 'Harbour Town → Airport']]
};
const HOME_APPS = [3, 5, 6, 7, 8, 9, 10, 13, 12, 14, 15, 18];
// Home: the photo row. x and width follow the design; the last tile runs off the edge.
const PHOTOS = [
  {name: 'Screenshot_1102.png', img: 'photo-settings', kind: 'image', size: '412 KB', x: 0, w: 70},
  {name: 'IMG_2041.jpg', img: 'photo-mountains', kind: 'image', size: '3.2 MB', x: 76, w: 231},
  {name: 'VID_2039.mp4', img: 'photo-video', kind: 'video', size: '48 MB', x: 323, w: 205},
  {name: 'Screenshot_0931.png', img: 'photo-lock', kind: 'image', size: '1.1 MB', x: 534, w: 70},
  {name: 'Screenshot_0815.png', img: 'photo-screen', kind: 'image', size: '690 KB', x: 610, w: 70},
  {name: 'Screenshot_0742.png', img: 'photo-settings', kind: 'image', size: '388 KB', x: 686, w: 70}
];
const CROPS = [['photo-mountains', 'image', 'jpg'], ['photo-video', 'video', 'mp4'], ['photo-lock', 'image', 'png'], ['photo-settings', 'image', 'png'], ['photo-screen', 'image', 'png']];
const GRID = Array.from({length: 16}, (_, k) => {
  const c = CROPS[k % 5], n = 2041 - k * 2;
  return {name: (c[2] === 'png' ? 'Screenshot_' + (1100 - k * 23) : (c[1] === 'video' ? 'VID_' : 'IMG_') + n) + '.' + c[2], img: c[0], kind: c[1], size: c[1] === 'video' ? (30 + k) + ' MB' : (1 + k % 3) + '.' + (k % 9) + ' MB'};
});
const FOLDERS = [['DCIM', 7, 'photo'], ['Download', 73, 'dl'], ['Documents', 1, 'doc'], ['Pictures', 11, 'img'], ['Music', 4, 'music'], ['Movies', 5, 'film']];
const f = (name, size, kind, img) => ({name, size, kind, img});
const FILES = [
  [f('IMG_2041.jpg', '3.2 MB', 'image', 'photo-mountains'), f('VID_2039.mp4', '48 MB', 'video', 'photo-video'), f('IMG_2036.jpg', '2.9 MB', 'image', 'photo-mountains'), f('IMG_2031.jpg', '3.4 MB', 'image', 'photo-video'), f('IMG_2027.jpg', '2.7 MB', 'image', 'photo-mountains')],
  [f('app-release.apk', '10 MB', 'apk'), f('Trip plan.pdf', '1.2 MB', 'doc'), f('Boarding pass.pdf', '180 KB', 'doc'), f('Offline map.zip', '38 MB', 'doc'), f('Invoice December.pdf', '220 KB', 'doc')],
  [f('Lease.pdf', '2.1 MB', 'doc')],
  [f('Connection.png', '258 KB', 'image', 'photo-settings'), f('Screenshot_1102.png', '412 KB', 'image', 'photo-settings'), f('Screenshot_0931.png', '1.1 MB', 'image', 'photo-lock'), f('Screenshot_0815.png', '690 KB', 'image', 'photo-screen')],
  [f('Harbour Song.mp3', '4.2 MB', 'audio'), f('Low Tide.flac', '28 MB', 'audio'), f('Mooring Lines.mp3', '5.0 MB', 'audio'), f('Voice note 14.m4a', '3 MB', 'audio')],
  [f('Screen recording 26 Dec.mp4', '84 MB', 'video', 'photo-video'), f('Bay at noon.mp4', '120 MB', 'video', 'photo-video')]
];
FILES.forEach(list => list.forEach((x, j) => { x.when = ['Today', 'Today', 'Yesterday', 'Yesterday', '22 Dec', '19 Dec'][j] || '14 Dec'; }));
const LINKS = {
  auto: ['Automatic', 'Cable when plugged in, Wi-Fi when not', 'M4 8Q23 22 42 8'],
  cable: ['Cable', 'Fastest for big files', 'M4 8H42'],
  wifi: ['Wi-Fi', 'Any shared network or your hotspot', 'M4 8Q23 36 42 8']
};
const TRY = [
  ['photo', 'Drag a photo to the desktop', 'Grab any photo in the Photos row, drag it out of the window and let go on the desktop.', '.tw-thumb[data-i="1"]'],
  ['send', 'Drop a Mac file on the phone', 'Drag a file from the desktop onto the phone, or onto a folder like Download.', '.tw-dicon'],
  ['mirror', 'Mirror the phone', 'Click Mirror phone. Your phone opens in its own window on the desktop.', '.tw-mirrorbtn'],
  ['app', 'Open an app', 'Click any app under Apps. It opens in the mirror.', '.tw-app[data-i="5"]'],
  ['cable', 'Switch to Cable', 'Open the Wi-Fi menu by the phone and pick Cable. Watch the rope.', '.tw-linkpill'],
  ['search', 'Search everything', 'Click Search or press ⌘K, then type “maps”.', '.tw-search'],
  ['sound', 'Play the phone’s sound on the Mac', 'Pick Mac or Both under Play phone sound on.', '.tw-seg'],
  ['ring', 'Ring the phone', 'Lost it in the sofa? Click Ring.', '.tw-tool[data-act="ring"]']
];

/* ---------------------------------------------------------------- state */
const S = {
  link: 'auto', slack: 1, route: 'phone', playing: true, vol: 33,
  mirror: false, mx: 1006, my: 44, screen: 'home', app: 0, recent: [],
  berth: 'lock', ring: false, rec: -1, page: 'home', folder: 1, sys: false,
  pop: null, q: '', sel: 0, addCode: false, copied: false,
  backup: -1, backed: 'Backed up 2 days ago',
  ql: null, qx: 400, qy: 110, pnote: null, flash: false,
  gen: {login: true, bar: true, codes: true, notes: true},
  notes: [{a: 'Messages', t: 'Sam: Running 5 minutes late, save me a seat', w: '1:10 PM', c: '#ff8463'},
    {a: 'Calendar', t: 'Stand-up in 15 minutes', w: '12:45 PM', c: '#fdebd3'},
    {a: 'Bank', t: 'Your login code is 271 828', w: '12:31 PM', c: '#8ac0c1', code: '271 828'}],
  newest: [f('app-release.apk', '10 MB', 'apk'), f('Connection.png', '258 KB', 'image', 'photo-settings'), f('Screen recording 26 Dec.mp4', '84 MB', 'video', 'photo-video'),
    f('Trip plan.pdf', '1.2 MB', 'doc'), f('Voice note 14.m4a', '3 MB', 'audio')].map((x, i) => Object.assign(x, {when: ['Yesterday', 'Yesterday', '26 Dec', '22 Dec', '19 Dec'][i]})),
  desk: [
    {id: 'm1', name: 'Beach day.jpg', kind: 'image', svg: '700 360 360 280', size: '2.4 MB', x: DX, y: 40},
    {id: 'm2', name: 'Boarding pass.pdf', kind: 'doc', size: '180 KB', x: DX, y: 132},
    {id: 'm3', name: 'Road trip.mp3', kind: 'audio', size: '6.1 MB', x: DX, y: 224}
  ],
  trash: 0, tried: new Set(), z: 20, acted: false, seq: 0
};

/* ---------------------------------------------------------------- skeleton */
frame.innerHTML = `<div class="tw-stage" role="application" aria-label="Interactive Moorway demo on a pretend Mac desktop. Nothing here touches your devices.">
  <div class="tw-wall" aria-hidden="true">${harbour('0 0 1600 1000')}</div>
  <div class="tw-desk" data-drop="desktop"></div>
  <div class="tw-win tw-main" data-win style="z-index:10">
    <div class="tw-berth"></div>
    <div class="tw-sheet">
      <button class="tw-search" data-act="pop" data-v="cmdk">${ic('search', 14, 2.2)}<span>Search photos, files, apps and settings</span><kbd>⌘K</kbd></button>
      <div class="tw-chip">${ic('clip', 14)}<b>Copied on phone</b><span>moorway.app/beta</span><button class="tw-pill" data-act="copyclip">Copy</button></div>
      <button class="tw-ibtn tw-bell" style="left:649px" data-act="pop" data-v="bell" aria-label="Notifications">${ic('bell', 16)}</button>
      <button class="tw-ibtn" style="left:679px" data-act="pop" data-v="gear" aria-label="Settings">${ic('gear', 17, 1.7)}</button>
      <div class="tw-body"></div>
    </div>
    <div class="tw-pops"></div>
  </div>
  <div class="tw-mhost"></div>
  <div class="tw-qhost"></div>
  <div class="tw-menubar">
    <span class="tw-mlogo">${mark(15)}</span><b>Moorway</b><span>File</span><span>Edit</span><span>View</span><span>Window</span><span>Help</span><span class="sp"></span>
    <button class="tw-mstatus" data-act="menubar" aria-label="Moorway in the menu bar">${mark(16)}</button>${ic('wifi', 15, 2)}${ic('batt', 17, 1.6)}<span class="tw-mclock" data-clock>${today()} ${clock()}</span>
  </div>
  <div class="tw-dockbar">
    <button class="tw-dk" data-act="dock" aria-label="Files"><i class="tw-dki" style="background:linear-gradient(#7fc4e0,#3f8fb5)">${ic('note', 26, 1.6)}</i></button>
    <button class="tw-dk on" data-act="dockmoorway" aria-label="Moorway"><img src="./icon-192.png" alt="" width="50" height="50" draggable="false"></button>
    <button class="tw-dk" data-act="dock" aria-label="Browser"><i class="tw-dki" style="background:linear-gradient(#fdf1de,#ffd3a6);color:#0e3943">${ic('globe', 26, 1.6)}</i></button>
    <button class="tw-dk" data-act="dock" aria-label="Mail"><i class="tw-dki" style="background:linear-gradient(#8a93d6,#5a63a8)">${ic('mail', 26, 1.6)}</i></button>
    <i class="tw-dksep"></i>
    <button class="tw-dk tw-trash" data-act="dock" data-drop="trash" aria-label="Trash"><i class="tw-dki" style="background:linear-gradient(#e8eef0,#b9c6ca);color:#3b5056">${ic('trash', 26, 1.6)}</i></button>
  </div>
  <div class="tw-banner" role="status" aria-live="polite"></div>
  <div class="tw-hhost" aria-hidden="true"></div>
  <div class="tw-cursor" aria-hidden="true"><svg width="22" height="30" viewBox="0 0 22 30"><path d="M2 2v22l6-5.5 4.2 9 3.6-1.7-4.1-8.7H20z" fill="#111" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg></div>
</div>`;
const stage = frame.querySelector('.tw-stage');
const $ = s => stage.querySelector(s);
const berth = $('.tw-berth'), body = $('.tw-body'), pops = $('.tw-pops'), desk = $('.tw-desk'),
  mhost = $('.tw-mhost'), qhost = $('.tw-qhost'), bannerEl = $('.tw-banner'), hhost = $('.tw-hhost'), cursor = $('.tw-cursor');

/* ---------------------------------------------------------------- pieces */
const kindIcon = it => ({image: 'img', video: 'film', doc: 'doc', apk: 'box', audio: /\.m4a$/.test(it.name) ? 'mic' : 'music'}[it.kind] || 'doc');
const spritePos = i => `background-position:${(i * 100 / 19).toFixed(4)}% 0`;
const appIcon = i => `<i class="tw-ai" style="${spritePos(i)}"></i>`;
const linkLabel = () => S.link === 'cable' ? 'Cable' : 'Wi-Fi';
const recTime = () => Math.floor(S.rec / 60) + ':' + String(S.rec % 60).padStart(2, '0');
function preview(it, size) {
  if (it.img) return `<img src="${IMG + it.img}.webp" alt="" draggable="false">`;
  if (it.svg) return `<span class="tw-svgthumb">${harbour(it.svg, true)}</span>`;
  const glyph = {doc: 'doc', audio: 'music', apk: 'box', video: 'film', image: 'img'}[it.kind] || 'doc';
  const ext = (it.name.split('.').pop() || '').toUpperCase().slice(0, 4);
  return `<span class="tw-fileic k-${it.kind}">${ic(glyph, size || 20, 1.7)}<em>${esc(ext)}</em></span>`;
}
function ropeD(slack) {
  const a = [210.5, 44], b = [118, 106];
  return `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${((a[1] + b[1]) / 2 + slack * 24).toFixed(1)} ${b[0]} ${b[1]}`;
}
function tool(label, icon, act, on, v) {
  return `<button class="tw-tool${on ? ' on' : ''}" data-act="${act}"${v ? ` data-v="${v}"` : ''}><span class="c">${ic(icon, 13)}</span><span${act === 'rec' ? ' data-reclabel' : ''}>${label}</span></button>`;
}
function statusBar(dark) {
  return `<div class="ps-status${dark ? ' dark' : ''}"><b data-clock>${clock()}</b><span>${ic('wifi', 10, 2.2)}${ic('batt', 12, 1.8)}</span></div>`;
}
function overlays() {
  return (S.pnote ? `<div class="ps-note"><img src="./icon-64.png" alt="" width="22" height="22"><span><b>Moorway</b><small>${esc(S.pnote)}</small></span></div>` : '') +
    (S.flash ? '<i class="ps-flash"></i>' : '') + (S.rec >= 0 ? '<i class="ps-recdot"></i>' : '');
}

/* Phone screens, drawn at 216 × 494 and scaled where they are shown. */
function camScreen(mode) {
  return `<div class="ps ps-cam"><div class="ps-fill">${harbour(mode === 'scan' ? '640 470 300 520' : '560 300 480 980')}</div>` +
    (mode === 'scan' ? '<div class="ps-doc"><i></i><i></i><i></i><i></i><i></i></div>' : '<div class="ps-grid3"></div>') +
    `<div class="ps-camtop">${mode === 'scan' ? 'Scan for your Mac' : 'Photo for your Mac'}</div><div class="ps-shutter"><i></i></div></div>`;
}
function homeScreen() {
  return `<div class="ps ps-home"><div class="ps-fill">${harbour('556 30 490 1132')}</div>${statusBar()}` +
    `<div class="ps-clk"><b data-clock>${clock()}</b><span>${today()}</span></div>` +
    `<div class="ps-apps">${HOME_APPS.map(i => `<button class="ps-app" data-act="openapp" data-v="${i}">${appIcon(i)}<span>${APPS[i][0]}</span></button>`).join('')}</div>` +
    `<div class="ps-dockrow">${[0, 1, 4, 2].map(i => `<button class="ps-app" data-act="openapp" data-v="${i}" aria-label="${APPS[i][0]}">${appIcon(i)}</button>`).join('')}</div><i class="ps-gbar"></i></div>`;
}
function recentsScreen() {
  const r = S.recent.slice(0, 3);
  return `<div class="ps ps-recents"><div class="ps-fill dim">${harbour('556 30 490 1132')}</div>${statusBar()}` +
    (r.length ? `<div class="ps-cards">${r.map((i, k) => `<button class="ps-card" style="--k:${k}" data-act="openapp" data-v="${i}"><span class="ps-cardh">${appIcon(i)}${APPS[i][0]}</span><span class="ps-cardb" style="background:${APPS[i][1]}"></span></button>`).join('')}</div>`
      : '<p class="ps-empty">No recent apps</p>') + '<i class="ps-gbar"></i></div>';
}
const isLight = hex => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8 & 255) * 587) + ((n & 255) * 114)) / 1000 > 150; };
function appBody(i) {
  const [name, color, kind] = APPS[i];
  const rows = (list, round) => list.map(r => `<div class="ps-row"><i${round ? ' class="r"' : ''} style="background:${color}"></i><span><b>${esc(r[0])}</b><small>${esc(r[1])}</small></span></div>`).join('');
  switch (kind) {
    case 'dial': return `<div class="ps-dialnum">+44 20 7946 0958</div><div class="ps-keys">${'123456789*0#'.split('').map(k => `<span>${k}</span>`).join('')}</div><span class="ps-call">${ic('call', 18, 2)}</span>`;
    case 'chat': return `<div class="ps-chat"><p class="in">Running 5 minutes late, save me a seat</p><p class="out">No rush, table by the window</p><p class="in pic"><img src="${IMG}photo-mountains.webp" alt="" draggable="false"></p><p class="in">Look where we were last week</p><p class="out">Sending it to my Mac now</p></div><div class="ps-input">Message</div>`;
    case 'gallery': return `<div class="ps-gal">${GRID.slice(0, 12).map(g => `<img src="${IMG + g.img}.webp" alt="" draggable="false">`).join('')}</div>`;
    case 'web': return `<div class="ps-url">${ic('lock', 9, 2.4)}moorway.pages.dev</div><div class="ps-site"><div class="ps-fill">${harbour('480 260 640 700')}</div><b>Your Android phone, right at home on your Mac</b><span>Download for Mac</span></div>`;
    case 'map': return `<div class="ps-map"><svg viewBox="0 0 216 380" width="216" height="380" aria-hidden="true"><rect width="216" height="380" fill="#dfe9e0"/><path d="M0 250C60 230 90 280 216 240V380H0z" fill="#a9d5d3"/><path d="M-10 120L230 80M40 -10L90 390M150 -10L130 390M-10 300L230 210" stroke="#fff" stroke-width="9"/><path d="M-10 120L230 80M40 -10L90 390" stroke="#ffd3a6" stroke-width="5"/><circle cx="118" cy="150" r="30" fill="#ff7d5e" opacity=".18"/></svg><span class="ps-pin"></span><div class="ps-mapcard"><b>Harbour Café</b><small>4 min walk · open until 22:00</small></div></div>`;
    case 'music': return `<div class="ps-art">${harbour('600 380 400 400')}</div><b class="ps-track">Low Tide</b><small class="ps-artist">The Moorings</small><div class="ps-prog"><i></i></div><div class="ps-ctl">${icf('prev', 18)}<span>${icf('pause', 22)}</span>${icf('next', 18)}</div>`;
    case 'cal': return `<b class="ps-month">December</b><div class="ps-calgrid">${Array.from({length: 35}, (_, k) => { const d = k - 1; return `<span class="${d === 29 ? 'on' : ''}">${d > 0 && d <= 31 ? d : ''}</span>`; }).join('')}</div>${rows([['12:45 · Stand-up', 'Video call'], ['16:00 · Coffee', 'Harbour Café']])}`;
    case 'clock': return `<div class="ps-bigclock" data-clock>${clock()}</div><small class="ps-tz">${today()}</small>${rows([['06:30', 'Weekdays'], ['08:00', 'Weekends']])}`;
    case 'wallet': return `<div class="ps-card2"><b>Moorway Bank</b><span>•••• 4417</span></div>${rows([['Harbour Café', '−£4.20'], ['Moorway license', '−$7.99'], ['Train ticket', '−£3.10']])}`;
    case 'weather': return `<div class="ps-temp">14°</div><small class="ps-tz">Harbour Town · Clear evening</small><div class="ps-hours">${['15', '16', '17', '18', '19'].map((h, k) => `<span><small>${h}:00</small><b>${14 - k}°</b></span>`).join('')}</div>`;
    case 'reader': return `<div class="ps-reader"><b>Chapter 3: The Harbour</b>${Array.from({length: 14}, (_, k) => `<i style="width:${92 - (k * 17) % 30}%"></i>`).join('')}</div>`;
    case 'rec': return `<div class="ps-wave">${Array.from({length: 28}, (_, k) => `<i style="height:${8 + Math.abs(Math.sin(k * 1.7)) * 46}px"></i>`).join('')}</div><div class="ps-rectime">0:14</div><span class="ps-recbtn"></span>`;
    case 'calc': return `<div class="ps-calcd">7.99</div><div class="ps-ckeys">${['C', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '⌫', '='].map(k => `<span>${k}</span>`).join('')}</div>`;
    default: return rows(LISTS[name] || [['Item', 'Details']], true);
  }
}
function appScreen(i) {
  const [name, color, kind] = APPS[i];
  if (kind === 'cam') return camScreen('photo');
  const light = isLight(color);
  return `<div class="ps ps-appscr">${statusBar(light)}<div class="ps-ahead" style="background:${color};color:${light ? '#123840' : '#fff'}"><button class="ps-aback" data-act="navback" aria-label="Back">${ic('left', 12, 2.6)}</button><b>${name}</b></div><div class="ps-abody k-${kind}">${appBody(i)}</div><i class="ps-gbar"></i></div>`;
}
function mirrorScreen() {
  const s = S.screen;
  return (s === 'app' ? appScreen(S.app) : s === 'recents' ? recentsScreen() : s === 'photo' || s === 'scan' ? camScreen(s) : homeScreen()) + overlays();
}
function berthScreen() {
  return (S.berth === 'photo' || S.berth === 'scan' ? camScreen(S.berth) : `<div class="ps"><img class="ps-lock" src="${IMG}lock.webp" alt="" draggable="false"></div>`) + overlays();
}

/* ---------------------------------------------------------------- render */
function renderBerth() {
  let o = `<svg class="tw-contours" width="236" height="614" aria-hidden="true"><path d="M-20 150C60 128 120 214 260 178M-20 268C80 240 150 330 260 290M-20 390C70 360 160 450 260 410M-20 512C90 482 140 572 260 530" stroke="#fff" stroke-opacity=".045" stroke-width="1.3" fill="none"/></svg>
    <div class="tw-lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <button class="tw-name" data-act="pop" data-v="phones" aria-haspopup="dialog">${NAME}${ic('down', 11, 2.6)}</button>
    <div class="tw-sub">41%, ${S.mirror ? 'mirroring' : 'locked'}</div>
    <div class="tw-peg" aria-hidden="true"></div>
    <svg class="tw-rope" width="236" height="140" aria-hidden="true" data-rope><path d="${ropeD(S.slack)}" stroke="#021417" stroke-opacity=".35" stroke-width="5" fill="none" transform="translate(-2 5)"/><path d="${ropeD(S.slack)}" stroke="#ff7d5e" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="${ropeD(S.slack)}" stroke="#a93a22" stroke-opacity=".6" stroke-width="3.6" fill="none" stroke-dasharray="1.4 3.6"/><circle cx="118" cy="106" r="4.8" fill="#0c343e" stroke="#ff7d5e" stroke-width="2.6"/></svg>
    <button class="tw-linkpill" data-act="pop" data-v="link" aria-haspopup="menu">${linkLabel()}${ic('down', 10, 2.6)}</button>`;
  o += S.mirror
    ? `<button class="tw-phph" data-act="mirror" data-drop="phone"><b>On your desktop</b><small>Click to put it back</small></button>`
    : `<button class="tw-phone${S.ring ? ' tw-shake' : ''}" data-act="mirror" data-drag="phone" data-src="phone" data-drop="phone" aria-label="Mirror phone. Drop Mac files here to send them"><span class="tw-pscr"><span class="tw-scr" style="transform:scale(${(104 / 216).toFixed(4)})">${berthScreen()}</span></span><span class="tw-droplbl">Drop to send</span></button>${S.ring ? '<i class="tw-wave"></i><i class="tw-wave d2"></i>' : ''}`;
  o += `<button class="tw-mirrorbtn" data-act="mirror">${S.mirror ? 'Put phone back' : 'Mirror phone'}</button>
    <div class="tw-sndl">Play phone sound on</div>
    <div class="tw-seg" role="group" aria-label="Play phone sound on">${['phone', 'mac', 'both'].map(v => `<button data-act="route" data-v="${v}" aria-pressed="${S.route === v}">${cap(v)}</button>`).join('')}</div>
    <div class="tw-media"><button data-act="prev" aria-label="Previous">${icf('prev', 12)}</button><button data-act="play" aria-label="${S.playing ? 'Pause' : 'Play'}">${icf(S.playing ? 'pause' : 'play', 12)}</button><button data-act="next" aria-label="Next">${icf('next', 12)}</button>
      <span class="tw-vol"><span class="tw-volf" style="width:calc(30px + (100% - 30px) * ${S.vol / 100})"></span>${ic('spk', 13)}<b data-voln>${S.vol}</b><input type="range" min="0" max="100" value="${S.vol}" data-vol aria-label="Phone volume"></span></div>
    <div class="tw-tl" style="top:487px">To phone</div>
    <div class="tw-tools" style="top:500px">${tool('File', 'file', 'sendfile')}${tool('Clipboard', 'clip', 'sendclip')}${tool(S.ring ? 'Stop' : 'Ring', 'bell', 'ring', S.ring)}</div>
    <div class="tw-tl" style="top:548px">From phone</div>
    <div class="tw-tools" style="top:561px">${tool('Screenshot', 'shot', 'shot')}${tool(S.rec >= 0 ? recTime() : 'Record', 'rec', 'rec', S.rec >= 0)}${tool('Photo', 'photo', 'capture', false, 'photo')}${tool('Scan', 'scan', 'capture', false, 'scan')}</div>`;
  berth.innerHTML = o;
}
function backupSlot() {
  return S.backup >= 0
    ? `<span class="tw-bk"><span class="tw-bkbar"><i style="width:${(S.backup / 12 * 100).toFixed(1)}%"></i></span>${S.backup} of 12</span>`
    : `<button class="tw-pill" data-act="backup">Back up now</button>`;
}
const head = (title, page) => `<button class="tw-h" data-act="page" data-v="${page}">${title}${ic('right', 13, 2.6)}</button>`;
const folderTile = (x, i, sel) => `<button class="tw-folder${sel ? ' sel' : ''}" data-act="gofolder" data-v="${i}" data-drop="folder" data-i="${i}">${ic(x[2], 16)}<span><b>${x[0]}</b><small>${x[1].toLocaleString('en')} item${x[1] === 1 ? '' : 's'}</small></span></button>`;
const row = (it, src) => `<button class="tw-row${it.fresh ? ' fresh' : ''}" data-act="open" data-v="${src}" data-drag="pfile" data-src="${src}">${ic(kindIcon(it), 15)}<span class="n">${esc(it.name)}</span><span class="s">${it.size}</span><span class="d">${it.when || 'Today'}</span></button>`;
const appCell = i => `<button class="tw-app" data-i="${i}" data-act="openapp" data-v="${i}" data-drag="app" data-src="${i}" aria-label="Open ${APPS[i][0]} in the mirror">${appIcon(i)}<span>${APPS[i][0]}</span></button>`;
function renderBody() {
  let o;
  if (S.page === 'photos') {
    const groups = [['Today', 0, 6], ['Yesterday', 6, 12], ['22 Dec', 12, 16]];
    o = `<div class="tw-ph"><button class="tw-back" data-act="page" data-v="home" aria-label="Back to Home">${ic('left', 14, 2.6)}</button><b>Photos</b><span class="tw-m2">${S.backed}</span><span class="sp"></span><span class="tw-bkslot">${backupSlot()}</span></div>
      <div class="tw-pscroll">${groups.map(g => `<p class="tw-day">${g[0]} <small>${g[2] - g[1]} items</small></p><div class="tw-pgrid">${GRID.slice(g[1], g[2]).map((p, k) => `<button class="tw-ptile" data-act="open" data-v="grid:${g[1] + k}" data-drag="pfile" data-src="grid:${g[1] + k}" aria-label="${p.name}"><img src="${IMG + p.img}.webp" alt="" draggable="false">${p.kind === 'video' ? '<em>▶</em>' : ''}</button>`).join('')}</div>`).join('')}</div>`;
  } else if (S.page === 'files') {
    const list = FILES[S.folder];
    o = `<div class="tw-ph"><button class="tw-back" data-act="page" data-v="home" aria-label="Back to Home">${ic('left', 14, 2.6)}</button><b>Files</b><span class="tw-m2">27.9 GB free of 111.9 GB</span></div>
      <div class="tw-folders wide">${FOLDERS.map((x, i) => folderTile(x, i, i === S.folder)).join('')}</div>
      <p class="tw-day" style="margin:0 24px 6px">${FOLDERS[S.folder][0]} <small>newest first · drag a file to the desktop</small></p>
      <div class="tw-flist">${list.map((it, j) => row(it, `file:${S.folder}:${j}`)).join('')}</div>`;
  } else if (S.page === 'apps') {
    o = `<div class="tw-ph"><button class="tw-back" data-act="page" data-v="home" aria-label="Back to Home">${ic('left', 14, 2.6)}</button><b>Apps</b><span class="tw-m2">20 apps · click one to open it in the mirror</span><span class="sp"></span><button class="tw-pill" data-act="installapk">Install APK</button></div>
      <div class="tw-agrid">${APPS.map((_, i) => appCell(i)).join('')}</div>
      <button class="tw-sys" data-act="sys" aria-expanded="${S.sys}">${ic(S.sys ? 'down' : 'right', 11, 2.6)}System apps (24)</button>
      ${S.sys ? `<div class="tw-syslist">${['Android System', 'Phone Services', 'Bluetooth', 'Print Service'].map(n => `<span>${n}</span>`).join('')}</div>` : ''}`;
  } else {
    o = `${head('Photos', 'photos').replace('class="tw-h"', 'class="tw-h" style="left:24px;top:57px"')}
      <div class="tw-hr" style="top:57px"><span class="tw-m2">${S.backed}</span><span class="tw-bkslot">${backupSlot()}</span></div>
      <div class="tw-m" style="left:24px;top:93px">Today</div><div class="tw-m" style="left:347px;top:93px">Yesterday</div>
      <div class="tw-thumbs">${PHOTOS.map((p, i) => `<button class="tw-thumb" data-i="${i}" data-act="open" data-v="photo:${i}" data-drag="pfile" data-src="photo:${i}" style="left:${p.x}px;width:${p.w}px" aria-label="${p.name}: click to open, drag to the desktop to copy it"><img src="${IMG + p.img}.webp" alt="" draggable="false"></button>`).join('')}</div>
      ${head('Files', 'files').replace('class="tw-h"', 'class="tw-h" style="left:24px;top:282px"')}
      <div class="tw-m" style="right:380px;top:290px">27.9 GB free of 111.9 GB</div>
      <div class="tw-folders">${FOLDERS.map((x, i) => folderTile(x, i)).join('')}</div>
      <div class="tw-m" style="left:24px;top:408px">Newest</div>
      <div class="tw-newest">${S.newest.slice(0, 5).map((it, i) => row(it, 'newest:' + i)).join('')}</div>
      ${head('Apps', 'apps').replace('class="tw-h"', 'class="tw-h" style="left:379px;top:282px"')}
      <button class="tw-pill tw-apk" data-act="installapk">Install APK</button>
      <div class="tw-apps">${APPS.map((_, i) => appCell(i)).join('')}</div>`;
  }
  body.className = 'tw-body page-' + S.page;
  body.innerHTML = o;
}
let cmdList = [];
function cmdItems() {
  const q = S.q.trim().toLowerCase();
  const all = [
    {t: 'Mirror phone', s: 'Action', a: 'mirror'}, {t: 'Ring phone', s: 'Action', a: 'ring'},
    {t: 'Take a screenshot', s: 'Action', a: 'shot'}, {t: 'Send the clipboard to the phone', s: 'Action', a: 'sendclip'},
    {t: 'Play phone sound on the Mac', s: 'Sound', a: 'route', v: 'mac'}, {t: 'Connect by cable', s: 'Connection', a: 'link', v: 'cable'},
    ...APPS.map((x, i) => ({t: x[0], s: 'App · opens in the mirror', a: 'openapp', v: String(i), ai: i})),
    ...FOLDERS.map((x, i) => ({t: x[0], s: 'Folder on your phone', a: 'gofolder', v: String(i)})),
    ...PHOTOS.slice(0, 5).map((p, i) => ({t: p.name, s: 'On your phone · Photos', a: 'open', v: 'photo:' + i})),
    ...S.newest.slice(0, 5).map((x, i) => ({t: x.name, s: 'On your phone · Newest', a: 'open', v: 'newest:' + i})),
    {t: 'Back up photos now', s: 'Photos', a: 'backup'}, {t: 'Settings', s: 'Moorway', a: 'pop', v: 'gear'}
  ];
  return (q ? all.filter(c => (c.t + ' ' + c.s).toLowerCase().includes(q)) : all).slice(0, 7);
}
function cmdResults() {
  cmdList = cmdItems();
  S.sel = clamp(S.sel, 0, Math.max(0, cmdList.length - 1));
  return cmdList.length ? cmdList.map((c, k) => `<button class="tw-cres${k === S.sel ? ' sel' : ''}" data-act="cmdrun" data-v="${k}">${c.ai != null ? appIcon(c.ai) : `<span class="tw-cic">${ic(c.s.startsWith('Folder') ? 'dl' : c.s.startsWith('On your phone') ? 'img' : c.a === 'pop' ? 'gear' : 'send', 14)}</span>`}<span><b>${esc(c.t)}</b><small>${esc(c.s)}</small></span>${k === S.sel ? '<kbd>↩</kbd>' : ''}</button>`).join('')
    : '<p class="tw-empty">Nothing matches in this demo. Try “maps” or “camera”.</p>';
}
function renderPops() {
  const p = S.pop;
  let o = '';
  if (p === 'link') {
    o = `<div class="tw-pop" style="left:120px;top:104px;width:258px" role="menu">${Object.keys(LINKS).map(k => `<button class="tw-mi tw-mode" role="menuitemradio" aria-checked="${S.link === k}" data-act="link" data-v="${k}"><svg width="40" height="24" viewBox="0 0 46 28" fill="none" stroke-linecap="round" aria-hidden="true"><path d="${LINKS[k][2]}" stroke="#ff7d5e" stroke-width="2.8"/><path d="M4 5V23M42 5V23" stroke="#f1f8f6" stroke-width="3.4"/></svg><span><b>${LINKS[k][0]}</b><small>${LINKS[k][1]}</small></span>${S.link === k ? ic('ok', 14, 2.6) : ''}</button>`).join('')}<p class="tw-fine">${ic('lock', 11, 2.2)} Encrypted end to end (AES-256-GCM)</p></div>`;
  } else if (p === 'phones') {
    o = `<div class="tw-pop" style="left:12px;top:52px;width:304px" role="dialog" aria-label="Your phones"><p class="tw-ph2">Your phones</p>
      <div class="tw-prow on"><span class="tw-pic">${ic('phone', 16)}</span><span><b>${NAME}</b><small>Connected · ${linkLabel()} · encrypted</small></span>${ic('ok', 14, 2.6)}</div>
      <div class="tw-prow"><span class="tw-pic">${ic('phone', 16)}</span><span><b>POCO M4 Pro</b><small>Last seen yesterday over Wi-Fi</small></span></div><hr>
      ${S.addCode ? `<div class="tw-add">${qr()}<div><b>Add a phone</b><small>Scan this, or type the code in Moorway on the phone.</small><span class="tw-code">482 913</span><small class="tw-fine2">Sample code for this demo. The app makes a fresh one.</small></div></div>` : `<button class="tw-mi" data-act="addphone">${ic('plus', 15)}<span><b>Add a phone…</b></span></button>`}</div>`;
  } else if (p === 'bell') {
    o = `<div class="tw-pop" style="right:12px;top:46px;width:310px" role="dialog" aria-label="Notifications"><p class="tw-ph2">Notifications ${S.notes.length ? '<button class="tw-pill sm" data-act="clearnotes">Clear</button>' : ''}</p>
      ${S.notes.length ? S.notes.map(n => `<div class="tw-note"><i style="background:${n.c};color:${isLight(n.c) ? '#123840' : '#fff'}">${n.a[0]}</i><span><b>${n.a}</b><small>${esc(n.t)}</small></span>${n.code ? '<button class="tw-pill sm" data-act="copycode">Copy</button>' : `<em>${n.w}</em>`}</div>`).join('') : '<p class="tw-empty">No notifications. New ones from the phone show up here.</p>'}</div>`;
  } else if (p === 'gear') {
    const sw = (k, t, d) => `<button class="tw-sw" role="switch" aria-checked="${S.gen[k]}" data-act="gen" data-v="${k}"><span><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span><i></i></button>`;
    o = `<div class="tw-pop" style="right:12px;top:46px;width:300px" role="dialog" aria-label="Settings"><p class="tw-ph2">Settings</p>${sw('login', 'Open when I log in')}${sw('bar', 'Keep in the menu bar', 'Stays up there when you close the window')}${sw('codes', 'Copy login codes', 'Codes from phone notifications go to the clipboard')}${sw('notes', 'Phone notifications on this Mac')}<p class="tw-fine">Saving places, mirroring and your license are in the full Settings.</p></div>`;
  } else if (p === 'cmdk') {
    o = `<div class="tw-pop tw-cmdk" role="dialog" aria-label="Search"><div class="tw-cin">${ic('search', 15, 2.2)}<input data-cmdk placeholder="Search photos, files, apps and settings" aria-label="Search photos, files, apps and settings" autocomplete="off" spellcheck="false"><kbd>esc</kbd></div><div class="tw-cres-list" data-cmdres>${cmdResults()}</div></div>`;
  }
  pops.innerHTML = o;
  stage.querySelectorAll('[data-act="pop"]').forEach(b => b.classList.toggle('open', b.dataset.v === p));
  const inp = pops.querySelector('[data-cmdk]');
  if (inp) { inp.value = S.q; inp.focus({preventScroll: true}); }
}
function renderMirror() {
  if (!S.mirror) { mhost.innerHTML = ''; return; }
  const T = [['Back', 'nback', 'navback'], ['Home', 'nhome', 'navhome'], ['Recent apps', 'nrec', 'navrec'], null, ['Screenshot', 'shot', 'shot'], [S.rec >= 0 ? 'Stop recording' : 'Record', 'rec', 'rec', S.rec >= 0], null, ['Phone sound on ' + cap(S.route), 'spk', 'routecycle', S.route !== 'phone']];
  mhost.innerHTML = `<div class="tw-win tw-mirror" data-win data-drop="mirror" style="left:${S.mx}px;top:${S.my}px;z-index:${S.mz || ++S.z}">
    <div class="tw-mtitle" data-move="mirror"><span class="tw-lights sm"><button data-act="mirror" aria-label="Put phone back"></button><i></i><i></i></span><span class="t">${NAME}</span></div>
    <div class="tw-mtool" role="toolbar" aria-label="Mirror toolbar">${T.map(b => b ? `<button class="${b[3] ? 'on' : ''}" data-act="${b[2]}" title="${b[0]}" aria-label="${b[0]}">${ic(b[1], 15)}</button>` : '<i class="sep"></i>').join('')}</div>
    <div class="tw-mscr"><span class="tw-scr">${mirrorScreen()}</span><span class="tw-droplbl">Drop to send</span></div>
  </div>`;
  S.mz = parseInt(mhost.firstElementChild.style.zIndex, 10);
}
function renderDesk() {
  desk.innerHTML = S.desk.map(d => `<button class="tw-dicon${d.sel ? ' sel' : ''}${d.land ? ' tw-land' : ''}" data-act="deskclick" data-v="${d.id}" data-drag="mfile" data-src="${d.id}" style="left:${d.x}px;top:${d.y}px" aria-label="${esc(d.name)}, on the desktop. Drag it onto the phone to send it"><span class="tw-dprev">${preview(d, 22)}</span><span class="tw-dlabel">${esc(d.name)}</span></button>`).join('');
  S.desk.forEach(d => { d.land = false; });
  $('.tw-trash').classList.toggle('full', S.trash > 0);
}
function qlBody(it) {
  if (it.kind === 'image' || it.kind === 'video') {
    const pic = it.img ? `<img src="${IMG + it.img}.webp" alt="${esc(it.name)}" draggable="false">` : `<span class="tw-svgbig">${harbour(it.svg || '700 360 360 280', true)}</span>`;
    return `<div class="tw-qlpic">${pic}${it.kind === 'video' ? `<span class="tw-qlplay">${icf('play', 26)}</span>` : ''}</div>`;
  }
  if (it.kind === 'audio') return `<div class="tw-qlaudio"><span class="tw-qlplay sm">${icf('play', 20)}</span><div class="ps-wave big">${Array.from({length: 46}, (_, k) => `<i style="height:${10 + Math.abs(Math.sin(k * 1.3) * Math.cos(k * .4)) * 80}px"></i>`).join('')}</div></div>`;
  if (it.kind === 'apk') return `<div class="tw-qlapk">${ic('box', 64, 1.2)}<b>${esc(it.name)}</b><small>Android app · ${it.size}. Drop it on the mirror window and the phone installs it.</small></div>`;
  return `<div class="tw-qldoc"><div class="tw-page"><b>${esc(it.name.replace(/\.[^.]+$/, ''))}</b>${Array.from({length: 12}, (_, k) => `<i style="width:${95 - (k * 23) % 40}%"></i>`).join('')}</div></div>`;
}
function renderQL() {
  const it = S.ql;
  if (!it) { qhost.innerHTML = ''; return; }
  qhost.innerHTML = `<div class="tw-win tw-ql" data-win style="left:${S.qx}px;top:${S.qy}px;z-index:${++S.z}">
    <div class="tw-qlbar" data-move="ql"><span class="tw-lights sm"><button data-act="qlclose" aria-label="Close"></button><i></i><i></i></span><b>${esc(it.name)}</b><small>${it.mac ? 'On this Mac' : 'Opened from your phone'} · ${it.size || ''}</small></div>
    <div class="tw-qlbody">${qlBody(it)}</div></div>`;
}
function render() { renderBerth(); renderBody(); renderPops(); renderMirror(); renderDesk(); renderQL(); }

/* ---------------------------------------------------------------- feedback */
let bannerTimer;
function banner(t, s) {
  bannerEl.innerHTML = `<img src="./icon-64.png" alt="" width="34" height="34"><span><b>${esc(t)}</b>${s ? `<small>${esc(s)}</small>` : ''}</span><em>now</em>`;
  bannerEl.classList.remove('on'); void bannerEl.offsetWidth; bannerEl.classList.add('on');
  clearTimeout(bannerTimer); bannerTimer = setTimeout(() => bannerEl.classList.remove('on'), 3200);
}
let noteTimer;
function pnote(t) {
  S.pnote = t; renderPhones();
  clearTimeout(noteTimer); noteTimer = setTimeout(() => { S.pnote = null; renderPhones(); }, 2800);
}
function renderPhones() {
  const b = berth.querySelector('.tw-phone .tw-scr');
  if (b) b.innerHTML = berthScreen();
  const m = mhost.querySelector('.tw-mscr .tw-scr');
  if (m) m.innerHTML = mirrorScreen();
}
function flash() { S.flash = true; renderPhones(); setTimeout(() => { S.flash = false; renderPhones(); }, 480); }
function tried(k) {
  if (S.tried.has(k)) return;
  S.tried.add(k); renderBar(k);
  if (S.tried.size === TRY.length) setTimeout(() => banner('You’ve tried it all', 'That’s Moorway. The real one is a 14-day free trial away.'), 1500);
}
function clearHint() { hhost.innerHTML = ''; }

/* ---------------------------------------------------------------- rope */
let ropeAnim = 0;
function relink() {
  const to = S.link === 'cable' ? 0 : 1, from = S.slack, t0 = performance.now(), id = ++ropeAnim;
  berth.querySelector('.tw-linkpill').firstChild.textContent = linkLabel();
  stage.querySelectorAll('.tw-mlogo, .tw-mstatus').forEach(n => { n.innerHTML = mark(n.classList.contains('tw-mlogo') ? 15 : 16, to === 0); });
  if (RM.matches) { S.slack = to; renderBerth(); return; }
  (function step(now) {
    if (id !== ropeAnim) return;
    const t = Math.min(1, (now - t0) / 1100);
    S.slack = t < 1 ? from + (to - from) * (1 - Math.exp(-5 * t) * Math.cos(22 * t)) : to;
    const svg = berth.querySelector('[data-rope]');
    if (svg) svg.querySelectorAll('path').forEach(p => p.setAttribute('d', ropeD(S.slack)));
    if (t < 1) requestAnimationFrame(step);
  })(t0);
}

/* ---------------------------------------------------------------- actions */
const timers = {};
function every(name, ms, fn) { clearInterval(timers[name]); timers[name] = setInterval(fn, ms); }
function stop(name) { clearInterval(timers[name]); }
function freeDesk(w, h, prefer) {
  // A spot on the desktop clear of the window, the mirror and other icons.
  const boxes = [[WIN.x, WIN.y, WIN.w, WIN.h], ...S.desk.map(d => [d.x, d.y, DW, 84])];
  if (S.mirror) boxes.push([S.mx, S.my, MW, MH]);
  const hit = (x, y) => boxes.some(b => x < b[0] + b[2] && x + w > b[0] && y < b[1] + b[3] && y + h > b[1]);
  const c = [...(prefer ? [prefer] : []), ...[40, 132, 224, 316, 408, 500, 592].map(y => [DX, y]), ...[40, 132, 224, 316, 408, 500].map(y => [DX - DW - 6, y]), ...[24, 120, 216, 312, 408].map(x => [x, 668])];
  return c.find(p => !hit(p[0], p[1])) || c[0];
}
function uniqueName(name) {
  if (!S.desk.some(d => d.name === name)) return name;
  const m = name.match(/^(.*?)(\.[^.]+)?$/);
  for (let n = 2; ; n++) { const t = `${m[1]} ${n}${m[2] || ''}`; if (!S.desk.some(d => d.name === t)) return t; }
}
function addToDesk(it, pt) {
  const x = clamp(Math.round(pt.x - DW / 2), 4, W - DW - 4), y = clamp(Math.round(pt.y - 34), MENU + 6, H - 96);
  const d = {id: 'd' + (++S.seq), name: uniqueName(it.name), kind: it.kind, img: it.img, svg: it.svg, size: it.size, x, y, land: true};
  S.desk.forEach(o => { o.sel = false; });
  S.desk.push(d); renderDesk();
  return d;
}
function sendToPhone(it, folder, how) {
  const fo = FOLDERS[folder];
  fo[1]++;
  FILES[folder].unshift({name: it.name, size: it.size, kind: it.kind, img: it.img, svg: it.svg});
  S.newest.forEach(n => { n.fresh = false; });
  S.newest.unshift({name: it.name, size: it.size || '1 MB', kind: it.kind, img: it.img, svg: it.svg, when: 'Just now', fresh: true});
  S.newest = S.newest.slice(0, 8);
  renderBody();
  if (how === 'mirror' && it.kind === 'apk') { pnote(`Installing ${it.name}`); banner(`Installing ${it.name} on your phone`, 'Dropped on the mirror, so the phone installs it'); }
  else { pnote(`${it.name} arrived in ${fo[0]}`); banner(`${it.name} is on your phone`, `In ${fo[0]}, sent over ${linkLabel()}`); }
  tried('send');
}
function openApp(i, pt) {
  if (!S.mirror && pt) { S.mx = clamp(Math.round(pt.x - MW / 2), 4, W - MW - 4); S.my = clamp(Math.round(pt.y - 40), MENU + 4, H - MH - 6); }
  const was = S.mirror;
  S.mirror = true; S.screen = 'app'; S.app = +i;
  S.recent = [+i, ...S.recent.filter(x => x !== +i)];
  if (!was) renderBerth();
  renderMirror();
  banner(`Opened ${APPS[i][0]} in the mirror`, 'On your phone, and right here on your Mac');
  tried('app'); tried('mirror');
}
function startMirror(pt) {
  if (pt) { S.mx = clamp(Math.round(pt.x - MW / 2), 4, W - MW - 4); S.my = clamp(Math.round(pt.y - 60), MENU + 4, H - MH - 6); }
  S.mirror = true; S.screen = 'home';
  renderBerth(); renderMirror();
  banner('Mirroring your phone', 'Use it with your mouse and keyboard. Drag the window anywhere.');
  tried('mirror');
}
function itemFor(ref) {
  const [kind, a, b] = ref.split(':');
  if (kind === 'photo') return PHOTOS[a];
  if (kind === 'newest') return S.newest[a];
  if (kind === 'grid') return GRID[a];
  if (kind === 'file') return FILES[a][b];
  return null;
}
function capture(mode) {
  if (S.mirror) S.screen = mode; else S.berth = mode;
  renderPhones();
  banner(mode === 'scan' ? 'The scanner is open on your phone' : 'The camera is open on your phone', 'Take it there and it lands on your Mac');
  setTimeout(() => {
    flash();
    setTimeout(() => {
      if (S.mirror && S.screen === mode) S.screen = 'home';
      S.berth = 'lock'; renderPhones();
      banner(mode === 'scan' ? 'Scan received' : 'Photo received', 'Saved in Downloads on this Mac');
    }, 420);
  }, 1700);
}
const A = {
  pop(v) { S.pop = S.pop === v ? null : v; if (v === 'cmdk') { S.q = ''; S.sel = 0; } if (v === 'phones') S.addCode = false; renderPops(); return true; },
  mirror() {
    if (S.mirror) { S.mirror = false; renderBerth(); renderMirror(); banner('Your phone is back on its peg', 'The mirror window is closed'); }
    else startMirror();
  },
  route(v) {
    S.route = v; renderBerth(); renderMirror();
    banner(`Phone sound plays on ${v === 'both' ? 'both' : 'the ' + v}`, v === 'phone' ? 'Sound stays on the phone' : 'Streaming to this Mac over ' + linkLabel());
    if (v !== 'phone') tried('sound');
  },
  routecycle() { A.route({phone: 'mac', mac: 'both', both: 'phone'}[S.route]); },
  play() { S.playing = !S.playing; renderBerth(); banner(S.playing ? 'Playing on your phone' : 'Paused on your phone', 'Low Tide · The Moorings'); },
  prev() { banner('Previous track', 'On your phone'); },
  next() { banner('Next track', 'On your phone'); },
  sendfile() {
    banner('Pick a file to send', 'Or drag one from the desktop straight onto the phone');
    desk.querySelectorAll('.tw-dicon').forEach(n => { n.classList.remove('tw-nudge'); void n.offsetWidth; n.classList.add('tw-nudge'); });
  },
  sendclip() { pnote('Copied from your Mac'); banner('Clipboard sent', 'Ready to paste on your phone'); },
  ring() {
    S.ring = !S.ring; renderBerth();
    clearTimeout(timers.ringOff);
    if (S.ring) {
      banner('Ringing your phone', 'Even when it’s on silent'); tried('ring');
      timers.ringOff = setTimeout(() => { if (S.ring) { S.ring = false; renderBerth(); } }, 6000);
    } else banner('Phone found', 'Ringing stopped');
  },
  shot() { flash(); banner('Screenshot copied', 'Also saved in Downloads'); },
  rec() {
    if (S.rec >= 0) { stop('rec'); S.rec = -1; renderBerth(); renderMirror(); banner('Recording saved', 'In Downloads, with the phone’s sound'); return; }
    S.rec = 0; renderBerth(); renderMirror(); banner('Recording your phone', 'Click Record again to stop');
    every('rec', 1000, () => { S.rec++; stage.querySelectorAll('[data-reclabel]').forEach(n => { n.textContent = recTime(); }); });
  },
  capture(v) { capture(v); },
  copyclip(v, b) { b.textContent = 'Copied'; banner('Copied to this Mac', 'moorway.app/beta, from your phone'); setTimeout(() => { b.textContent = 'Copy'; }, 1600); },
  page(v) { S.page = v; S.pop = null; renderBody(); renderPops(); },
  gofolder(v) { S.page = 'files'; S.folder = +v; S.pop = null; renderBody(); renderPops(); },
  sys() { S.sys = !S.sys; renderBody(); },
  open(v) { const it = itemFor(v); if (it) { S.ql = it; S.pop = null; renderPops(); renderQL(); } },
  openapp(v) { S.pop = null; renderPops(); openApp(+v); },
  navback() { if (S.screen !== 'home') { S.screen = 'home'; renderMirror(); } },
  navhome() { S.screen = 'home'; renderMirror(); },
  navrec() { S.screen = 'recents'; renderMirror(); },
  installapk() { banner('Pick an APK on your Mac', 'Moorway installs it on the phone. Or drop one on the mirror.'); },
  backup() {
    if (S.backup >= 0) return;
    S.backup = 0; stage.querySelectorAll('.tw-bkslot').forEach(n => { n.innerHTML = backupSlot(); });
    banner('Backing up new photos', 'Into Pictures/Moorway Backup, by year and month');
    every('backup', 230, () => {
      S.backup++;
      if (S.backup > 12) { stop('backup'); S.backup = -1; S.backed = 'Backed up just now'; stage.querySelectorAll('.tw-m2').forEach(n => { if (/Backed up/.test(n.textContent)) n.textContent = S.backed; }); banner('Backup finished', '12 new photos are on this Mac'); }
      stage.querySelectorAll('.tw-bkslot').forEach(n => { n.innerHTML = backupSlot(); });
    });
  },
  link(v) {
    S.link = v; S.pop = null; renderPops(); relink();
    banner(v === 'cable' ? 'Connected by cable' : v === 'wifi' ? 'Connected over Wi-Fi' : 'Automatic', v === 'cable' ? 'The rope pulls tight: fastest for big files' : v === 'wifi' ? 'Any shared network, or your hotspot' : 'Cable when plugged in, Wi-Fi when not');
    if (v === 'cable') tried('cable');
  },
  addphone() { S.addCode = true; renderPops(); },
  clearnotes() { S.notes = []; $('.tw-bell').classList.add('read'); renderPops(); },
  copycode() { banner('Code copied', '271 828 is on the clipboard'); },
  gen(v) { S.gen[v] = !S.gen[v]; renderPops(); },
  qlclose() { S.ql = null; renderQL(); },
  deskclick(v) {
    const d = S.desk.find(x => x.id === v);
    if (!d) return;
    if (d.sel) { S.ql = Object.assign({mac: true}, d); renderQL(); return; }
    S.desk.forEach(o => { o.sel = o === d; }); renderDesk();
  },
  cmdrun(v) { const c = cmdList[+v]; if (!c) return; S.pop = null; renderPops(); tried('search'); if (A[c.a]) A[c.a](c.v); },
  dockmoorway() { const m = $('.tw-main'); m.style.zIndex = ++S.z; const d = $('.tw-dk.on'); d.classList.remove('tw-bounce'); void d.offsetWidth; d.classList.add('tw-bounce'); },
  dock(v, b) { if (b.classList.contains('tw-trash')) banner(S.trash ? `Trash: ${S.trash} item${S.trash === 1 ? '' : 's'}` : 'The Trash is empty', 'Drag desktop files here to throw them away'); else { b.classList.remove('tw-bounce'); void b.offsetWidth; b.classList.add('tw-bounce'); } },
  menubar() { banner('Moorway lives in the menu bar too', 'Mirror, sound and the To phone / From phone buttons, one click away'); }
};

/* ---------------------------------------------------------------- pointer: click, drag, move */
function toStage(e) { const r = stage.getBoundingClientRect(), k = r.width / W; return {x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k}; }
let press = null, drag = null, move = null, over = null, suppress = false, ghost = null;
function dropKind(t) { return t ? t.dataset.drop : null; }
function valid(type, kind) {
  if (!kind) return false;
  if (type === 'pfile' || type === 'phone') return kind === 'desktop';
  if (type === 'app') return kind === 'desktop' || kind === 'mirror';
  if (type === 'mfile') return ['phone', 'folder', 'mirror', 'trash', 'desktop'].includes(kind);
  return false;
}
function makeGhost(type, it) {
  const g = document.createElement('div');
  g.className = 'tw-ghost g-' + type;
  g.innerHTML = type === 'app' ? appIcon(+drag.ref) : type === 'phone'
    ? `<span class="tw-gphone"><img src="${IMG}lock.webp" alt="" draggable="false"></span>`
    : `<span class="tw-gprev">${preview(it, 22)}</span><span class="tw-glabel">${esc(it.name)}</span>`;
  g.insertAdjacentHTML('beforeend', '<b class="tw-gbadge">+</b>');
  stage.appendChild(g);
  return g;
}
function placeGhost(pt) { ghost.style.transform = `translate(${pt.x}px, ${pt.y}px)`; }
function targetAt(e) {
  const el = document.elementFromPoint(e.clientX, e.clientY);
  const t = el && el.closest('[data-drop]');
  return t && stage.contains(t) ? t : null;
}
function setOver(t) {
  if (over === t) return;
  if (over) over.classList.remove('tw-over');
  over = t;
  if (over) over.classList.add('tw-over');
}
stage.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  S.acted = true; clearHint();
  const win = e.target.closest('[data-win]');
  if (win && parseInt(win.style.zIndex || 0, 10) < S.z) { win.style.zIndex = ++S.z; if (win.classList.contains('tw-mirror')) S.mz = S.z; }
  const mv = e.target.closest('[data-move]');
  if (mv && !e.target.closest('button')) {
    const p = toStage(e), which = mv.dataset.move;
    move = {which, el: mv.parentElement, dx: p.x - (which === 'ql' ? S.qx : S.mx), dy: p.y - (which === 'ql' ? S.qy : S.my)};
    e.preventDefault(); return;
  }
  const src = e.target.closest('[data-drag]');
  if (src && stage.contains(src)) press = {src, x: e.clientX, y: e.clientY};
});
addEventListener('pointermove', e => {
  if (move) {
    const p = toStage(e);
    if (move.which === 'ql') { S.qx = clamp(p.x - move.dx, -QW + 80, W - 80); S.qy = clamp(p.y - move.dy, MENU, H - 40); move.el.style.left = S.qx + 'px'; move.el.style.top = S.qy + 'px'; }
    else { S.mx = clamp(p.x - move.dx, -MW + 60, W - 60); S.my = clamp(p.y - move.dy, MENU, H - 40); move.el.style.left = S.mx + 'px'; move.el.style.top = S.my + 'px'; }
    return;
  }
  if (press && !drag && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 5) {
    const type = press.src.dataset.drag, ref = press.src.dataset.src;
    const it = type === 'pfile' ? itemFor(ref) : type === 'mfile' ? S.desk.find(d => d.id === ref) : type === 'app' ? {name: APPS[+ref][0]} : {name: NAME};
    if (!it) { press = null; return; }
    drag = {type, ref, it, src: press.src};
    S.pop = null; renderPops();
    press.src.classList.add('tw-lift');
    stage.classList.add('tw-dragging');
    ghost = makeGhost(type, it);
  }
  if (drag) {
    e.preventDefault();
    placeGhost(toStage(e));
    const t = targetAt(e), k = dropKind(t);
    const ok = valid(drag.type, k) && !(drag.type === 'mfile' && k === 'desktop');
    setOver(ok && k !== 'desktop' ? t : null);
    ghost.classList.toggle('copy', valid(drag.type, k) && !(drag.type === 'mfile' && (k === 'desktop' || k === 'trash')));
  }
}, {passive: false});
function endDrag(e) {
  const t = targetAt(e), k = dropKind(t), pt = toStage(e), {type, ref, it, src} = drag;
  setOver(null);
  src.classList.remove('tw-lift');
  stage.classList.remove('tw-dragging');
  const g = ghost; ghost = null; drag = null;
  suppress = true; setTimeout(() => { suppress = false; }, 0);
  if (!valid(type, k)) {
    if (RM.matches) { g.remove(); return; }
    const r = src.getBoundingClientRect(), s = stage.getBoundingClientRect(), kk = s.width / W;
    g.classList.add('back');
    g.style.transform = `translate(${(r.left + r.width / 2 - s.left) / kk}px, ${(r.top + r.height / 2 - s.top) / kk}px)`;
    setTimeout(() => g.remove(), 260);
    return;
  }
  g.remove();
  if (type === 'pfile') {
    const d = addToDesk(it, pt);
    banner(`${d.name} is on your Desktop`, it.kind === 'image' || it.kind === 'video' ? 'The full-size original, straight from your phone' : 'Copied from your phone');
    tried('photo');
  } else if (type === 'phone') startMirror(pt);
  else if (type === 'app') openApp(+ref, k === 'desktop' ? pt : null);
  else if (type === 'mfile') {
    const d = S.desk.find(x => x.id === ref);
    if (k === 'desktop') { d.x = clamp(Math.round(pt.x - DW / 2), 4, W - DW - 4); d.y = clamp(Math.round(pt.y - 34), MENU + 6, H - 96); renderDesk(); }
    else if (k === 'trash') { S.desk = S.desk.filter(x => x !== d); S.trash++; renderDesk(); banner(`${d.name} moved to the Trash`, 'It’s only a demo file'); }
    else sendToPhone(d, k === 'folder' ? +t.dataset.i : 1, k);
  }
}
addEventListener('pointerup', e => {
  if (drag) endDrag(e);
  press = null; move = null;
});
addEventListener('pointercancel', () => {
  if (drag) { setOver(null); drag.src.classList.remove('tw-lift'); stage.classList.remove('tw-dragging'); if (ghost) ghost.remove(); ghost = null; drag = null; }
  press = null; move = null;
});
stage.addEventListener('dragstart', e => e.preventDefault());
stage.addEventListener('click', e => {
  if (suppress) { suppress = false; return; }
  const b = e.target.closest('[data-act]');
  if (S.pop && !e.target.closest('.tw-pop') && !(b && b.dataset.act === 'pop')) { S.pop = null; renderPops(); }
  if (!b || !stage.contains(b)) {
    if (e.target.closest('.tw-desk') && S.desk.some(d => d.sel)) { S.desk.forEach(d => { d.sel = false; }); renderDesk(); }
    return;
  }
  const act = b.dataset.act;
  if (act !== 'deskclick' && S.desk.some(d => d.sel)) { S.desk.forEach(d => { d.sel = false; }); renderDesk(); }
  if (A[act]) A[act](b.dataset.v, b);
});
stage.addEventListener('input', e => {
  if (e.target.matches('[data-cmdk]')) {
    S.q = e.target.value; S.sel = 0;
    pops.querySelector('[data-cmdres]').innerHTML = cmdResults();
    if (S.q.trim()) tried('search');
    return;
  }
  if (e.target.matches('[data-vol]')) {
    S.vol = +e.target.value;
    berth.querySelector('[data-voln]').textContent = S.vol;
    berth.querySelector('.tw-volf').style.width = `calc(30px + (100% - 30px) * ${S.vol / 100})`;
  }
});
let hover = false, inView = false;
stage.addEventListener('pointerenter', () => { hover = true; });
stage.addEventListener('pointerleave', () => { hover = false; });
addEventListener('keydown', e => {
  if (!inView) return;
  const inside = hover || stage.contains(document.activeElement);
  if ((e.metaKey || e.ctrlKey) && e.key && e.key.toLowerCase() === 'k' && inside) {
    e.preventDefault(); S.pop = 'cmdk'; S.q = ''; S.sel = 0; renderPops(); return;
  }
  if (e.target.matches && e.target.matches('[data-cmdk]')) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); S.sel = clamp(S.sel + (e.key === 'ArrowDown' ? 1 : -1), 0, cmdList.length - 1);
      pops.querySelector('[data-cmdres]').innerHTML = cmdResults(); return;
    }
    if (e.key === 'Enter') { e.preventDefault(); A.cmdrun(S.sel); return; }
  }
  if (e.key === 'Escape' && (S.pop || S.ql) && inside) { S.pop = null; S.ql = null; renderPops(); renderQL(); }
});

/* ---------------------------------------------------------------- things to try */
function renderBar(justDone) {
  if (!bar) return;
  bar.innerHTML = `<span class="try-count"><b>${S.tried.size}</b> of ${TRY.length} tried</span>` +
    TRY.map(t => `<button class="try-chip${S.tried.has(t[0]) ? ' done' : ''}${t[0] === justDone ? ' pop' : ''}" data-try="${t[0]}"><i class="ck"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg></i>${t[1]}</button>`).join('') +
    `<button class="try-replay" data-replay><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9l7-4.5z"/></svg>Phone to desktop, in a second</button>`;
  if (foot) foot.hidden = S.tried.size < TRY.length;
}
function stageRect(el) {
  const r = el.getBoundingClientRect(), s = stage.getBoundingClientRect(), k = s.width / W;
  return {x: (r.left - s.left) / k, y: (r.top - s.top) / k, w: r.width / k, h: r.height / k};
}
function showHint(key) {
  const t = TRY.find(x => x[0] === key);
  if (!t) return;
  if ((key === 'photo' || key === 'app') && S.page !== 'home') { S.page = 'home'; renderBody(); }
  S.pop = null; S.ql = null; renderPops(); renderQL();
  const el = stage.querySelector(t[3]) || berth.querySelector('.tw-phone, .tw-phph');
  if (!el) return;
  const r = stageRect(el), pad = 6;
  const below = r.y + r.h + 120 < H;
  const tx = clamp(r.x + r.w / 2 - 130, 10, W - 270), ty = below ? r.y + r.h + pad + 12 : r.y - pad - 12 - 70;
  const ax = clamp(Math.round(r.x + r.w / 2 - tx - 6), 14, 240);
  hhost.innerHTML = `<i class="tw-hint" style="left:${r.x - pad}px;top:${r.y - pad}px;width:${r.w + pad * 2}px;height:${r.h + pad * 2}px"></i><div class="tw-tip${below ? '' : ' up'}" style="left:${tx}px;top:${ty}px;--ax:${ax}px">${esc(t[2])}</div>`;
  clearTimeout(timers.hint); timers.hint = setTimeout(clearHint, 6000);
  frame.scrollIntoView({behavior: RM.matches ? 'auto' : 'smooth', block: 'nearest'});
}
if (bar) bar.addEventListener('click', e => {
  const c = e.target.closest('[data-try]');
  if (c) { showHint(c.dataset.try); return; }
  if (e.target.closest('[data-replay]')) demoDrag();
});

/* ---------------------------------------------------------------- the one-second demo */
let demoRunning = false;
function tween(ms, fn) {
  return new Promise(res => {
    if (RM.matches || ms <= 0) { fn(1); res(); return; }
    const t0 = performance.now();
    (function f(now) { const t = Math.min(1, (now - t0) / ms); fn(t); if (t < 1) requestAnimationFrame(f); else res(); })(t0);
  });
}
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
async function demoDrag() {
  if (demoRunning || drag) return;
  demoRunning = true; clearHint();
  S.pop = null; S.ql = null; renderPops(); renderQL();
  if (S.page !== 'home') { S.page = 'home'; renderBody(); }
  const tile = stage.querySelector('.tw-thumb[data-i="1"]');
  const r = stageRect(tile), from = {x: r.x + r.w * .55, y: r.y + r.h * .5};
  const spot = freeDesk(DW, 84), to = {x: spot[0] + DW / 2, y: spot[1] + 34};
  const at = p => { cursor.style.transform = `translate(${p.x - 2}px, ${p.y - 2}px)`; };
  at({x: from.x + 150, y: from.y + 110}); cursor.classList.add('on');
  await tween(320, t => { const e = ease(t); at({x: from.x + 150 * (1 - e), y: from.y + 110 * (1 - e)}); });
  cursor.classList.add('down'); tile.classList.add('tw-lift');
  await sleep(RM.matches ? 0 : 130);
  drag = {type: 'pfile', ref: 'photo:1', it: PHOTOS[1], src: tile};
  ghost = makeGhost('pfile', PHOTOS[1]); drag = null;
  const mid = {x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - 70};
  await tween(760, t => {
    const e = ease(t), u = 1 - e;
    const p = {x: u * u * from.x + 2 * u * e * mid.x + e * e * to.x, y: u * u * from.y + 2 * u * e * mid.y + e * e * to.y};
    placeGhost(p); at(p);
    ghost.classList.toggle('copy', p.x > WIN.x + WIN.w);
  });
  ghost.remove(); ghost = null; tile.classList.remove('tw-lift'); cursor.classList.remove('down');
  const d = addToDesk(PHOTOS[1], to);
  banner(`${d.name} is on your Desktop`, 'The full-size original, straight from your phone');
  await sleep(RM.matches ? 0 : 500);
  cursor.classList.remove('on');
  const th = stage.querySelector('.tw-thumbs');
  if (th && !hhost.querySelector('.tw-hint')) {   // a hint the visitor asked for wins
    const tr = stageRect(th);
    hhost.innerHTML = `<div class="tw-tip" style="left:${tr.x + 150}px;top:${tr.y + tr.h + 14}px;--ax:70px">Your turn: drag any photo out of the window and drop it on the desktop.</div>`;
    clearTimeout(timers.hint); timers.hint = setTimeout(clearHint, 4200);
  }
  demoRunning = false;
}

/* ---------------------------------------------------------------- boot */
function fit() { stage.style.transform = `scale(${frame.clientWidth / W})`; }
render(); renderBar(); fit();
(window.ResizeObserver ? new ResizeObserver(fit).observe(frame) : addEventListener('resize', fit));
let autoplayed = false;
new IntersectionObserver(es => es.forEach(e => {
  inView = e.isIntersecting;
  if (inView && e.intersectionRatio >= .55 && !autoplayed) {
    autoplayed = true;
    setTimeout(() => { if (!S.acted && !RM.matches) demoDrag(); }, 700);
  }
}), {threshold: [0, .55]}).observe(frame);
setInterval(() => { const c = clock(), d = today(); stage.querySelectorAll('[data-clock]').forEach(n => { n.textContent = n.classList.contains('tw-mclock') ? d + ' ' + c : c; }); }, 15000);
})();
