/* =========================================================
   Khung ứng dụng mobile: icon, status bar, nav, tab bar, router
   Cỡ icon theo khung 428x926 (xem ghi chú đầu css/mobile.css)
   ========================================================= */

function mEsc(s){
  return String(s == null ? '' : s)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ---------------- Icon ---------------- */
const MI = {
  back:  '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 5 8 12 15 19"/></svg>',
  dots:  '<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg>',
  xmark: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  signal:'<svg viewBox="0 0 20 14" width="16" height="12" fill="#fff"><rect x="0" y="9" width="3" height="5" rx="1"/><rect x="5" y="6" width="3" height="8" rx="1"/><rect x="10" y="3" width="3" height="11" rx="1"/><rect x="15" y="0" width="3" height="14" rx="1"/></svg>',
  wifi:  '<svg viewBox="0 0 24 18" width="18" height="13" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M2 6a15 15 0 0 1 20 0"/><path d="M6 10a9.5 9.5 0 0 1 12 0"/><path d="M9.6 13.6a4.5 4.5 0 0 1 4.8 0"/><circle cx="12" cy="16.4" r="1.1" fill="#fff" stroke="none"/></svg>',
  bell:  '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
  grid:  '<svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>',

  tHome: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.6V20h13V9.6"/></svg>',
  tDev:  '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="2.5" width="10" height="19" rx="2.4"/><line x1="10.6" y1="18.6" x2="13.4" y2="18.6" stroke-linecap="round"/></svg>',
  tQr:   '<svg viewBox="0 0 24 24" width="27" height="27" fill="currentColor"><path d="M3 3h7v7H3V3zm2 2v3h3V5H5zM14 3h7v7h-7V3zm2 2v3h3V5h-3zM3 14h7v7H3v-7zm2 2v3h3v-3H5z"/><rect x="14" y="14" width="3" height="3"/><rect x="18" y="14" width="3" height="3"/><rect x="14" y="18" width="3" height="3"/><rect x="18" y="18" width="3" height="3"/></svg>',
  tFix:  '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a3.8 3.8 0 0 0 5 5L21 20l-2 1-6.4-8.6"/><path d="M6 3 3 6l3.6 4.4 2.3-2.3z"/><path d="M10.5 13 4 20l1 1 7-6.5"/></svg>',
  tUser: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9.2"/><circle cx="12" cy="10" r="3.2"/><path d="M6.4 19a6.2 6.2 0 0 1 11.2 0"/></svg>',

  info:  '<svg viewBox="0 0 24 24" width="13" height="13" fill="#1f2937"><circle cx="12" cy="12" r="10"/><rect x="11" y="10" width="2" height="7" rx="1" fill="#fff"/><circle cx="12" cy="7.4" r="1.3" fill="#fff"/></svg>',
  cal:   '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#1f2937" stroke-width="2"><rect x="3" y="4.5" width="18" height="16" rx="2"/><line x1="3" y1="9.5" x2="21" y2="9.5"/><circle cx="7.6" cy="13.5" r="1" fill="#1f2937"/><circle cx="12" cy="13.5" r="1" fill="#1f2937"/><circle cx="16.4" cy="13.5" r="1" fill="#1f2937"/><circle cx="7.6" cy="17" r="1" fill="#1f2937"/><circle cx="12" cy="17" r="1" fill="#1f2937"/></svg>',
  gear:  '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#1f2937" stroke-width="2"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.6v2.6M12 18.8v2.6M21.4 12h-2.6M5.2 12H2.6M18.6 5.4l-1.8 1.8M7.2 16.8l-1.8 1.8M18.6 18.6l-1.8-1.8M7.2 7.2 5.4 5.4"/></svg>',
  user:  '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#1f2937" stroke-width="2"><circle cx="12" cy="8" r="3.4"/><path d="M5.5 20a6.5 6.5 0 0 1 13 0"/></svg>',
  card:  '<svg viewBox="0 0 24 24" width="13" height="13" fill="#1f2937"><rect x="2" y="5" width="20" height="14" rx="2.4"/><circle cx="8.2" cy="11" r="2.1" fill="#fff"/><path d="M4.8 16.4a3.6 3.6 0 0 1 6.8 0z" fill="#fff"/><rect x="13.6" y="9.4" width="5.6" height="1.5" rx=".7" fill="#fff"/><rect x="13.6" y="12.4" width="5.6" height="1.5" rx=".7" fill="#fff"/></svg>',

  plusG: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="7.4" x2="12" y2="16.6" stroke-linecap="round"/><line x1="7.4" y1="12" x2="16.6" y2="12" stroke-linecap="round"/></svg>',
  edit:  '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="#2178d7" stroke-width="2" stroke-linejoin="round"><path d="M4 20h5l10-10-5-5L4 15z"/><path d="M13.5 5.5 18.5 10.5"/></svg>',
  plusB: '<svg viewBox="0 0 24 24" width="20" height="20" fill="#2178d7"><circle cx="12" cy="12" r="11"/><line x1="12" y1="7" x2="12" y2="17" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><line x1="7" y1="12" x2="17" y2="12" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>',
  filter:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#2178d7" stroke-width="2" stroke-linecap="round"><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/><circle cx="9" cy="7" r="2.3" fill="#fff"/><circle cx="15" cy="12" r="2.3" fill="#fff"/><circle cx="8" cy="17" r="2.3" fill="#fff"/></svg>',
  search:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#2178d7" stroke-width="2" stroke-linecap="round"><circle cx="10.6" cy="10.6" r="6.6"/><line x1="15.4" y1="15.4" x2="20.5" y2="20.5"/></svg>',
  searchS:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.6" cy="10.6" r="6.6"/><line x1="15.4" y1="15.4" x2="20.5" y2="20.5"/></svg>',
  xsmall:'<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>',

  warn:  '<svg viewBox="0 0 24 24" width="21" height="21" fill="#e5342b"><path d="M12 2.6 23 21H1z"/><rect x="10.9" y="8.4" width="2.2" height="6.6" rx="1.1" fill="#fff"/><circle cx="12" cy="17.6" r="1.3" fill="#fff"/></svg>',
  cam2:  '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#1f1f1f" stroke-width="1.7"><rect x="2.5" y="6.5" width="19" height="13" rx="3"/><circle cx="12" cy="13" r="3.6"/><path d="M8.4 6.5 9.8 4.2h4.4l1.4 2.3"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  caretD:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
  caretU:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 15 12 9 18 15"/></svg>',
  cam:   '<svg viewBox="0 0 24 24" width="31" height="31" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="6.5" width="19" height="13" rx="3"/><circle cx="12" cy="13" r="3.6"/><path d="M8.4 6.5 9.8 4.2h4.4l1.4 2.3"/></svg>',
  vid:   '<svg viewBox="0 0 24 24" width="31" height="31" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="2.5" y="7" width="13" height="10" rx="2.4"/><path d="M15.5 11.4 21.5 8v8l-6-3.4z"/></svg>',
  wrench:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#3f83f8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a3.8 3.8 0 0 0 5 5L21 20l-2 1-6.4-8.6"/><path d="M6 3 3 6l3.6 4.4 2.3-2.3z"/><path d="M10.5 13 4 20l1 1 7-6.5"/></svg>',
  inbox: '<svg viewBox="0 0 24 24" width="53" height="53" fill="none" stroke="#1f1f1f" stroke-width="2" stroke-linejoin="round"><path d="M4 4.5h16v10H4z"/><path d="M2.5 14.5h5a4.5 4.5 0 0 0 9 0h5v3a2 2 0 0 1-2 2H4.5a2 2 0 0 1-2-2z"/><circle cx="12" cy="7.6" r=".95" fill="#1f1f1f"/><rect x="11.2" y="9.4" width="1.6" height="4" rx=".8" fill="#1f1f1f"/></svg>',
  ph:    '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><rect width="100" height="100" fill="#bfbfbf"/><rect x="14" y="18" width="72" height="52" fill="#fff"/><circle cx="34" cy="36" r="7" fill="#bfbfbf"/><path d="M22 66l18-22 12 14 8-8 18 16z" fill="#bfbfbf"/></svg>'
};

/* Ảnh mô phỏng (không có ảnh chụp thật trong bản demo tĩnh) */
function mPhoto(kind){
  if(!kind || kind === 'ph') return `<div class="m-thumb">${MI.ph}</div>`;
  return `<div class="m-thumb">${mFridgeSvg(kind)}</div>`;
}
function mFridgeSvg(kind){
  const tone = { tu1:'#8fb7d9', tu2:'#7fa9c6', tu3:'#a9c4d6', tu4:'#b9c9cf', tu5:'#93b3cc',
                 bc1:'#b6b0a6', bc2:'#c9ccd0', bc3:'#a8bccb' }[kind] || '#9db4c7';
  return `<svg viewBox="0 0 100 130" preserveAspectRatio="none">
    <rect width="100" height="130" fill="${tone}"/>
    <rect x="10" y="8" width="80" height="114" fill="#e9f1f6" opacity=".82"/>
    <rect x="14" y="14" width="72" height="16" fill="#fff" opacity=".9"/>
    <rect x="14" y="36" width="72" height="4" fill="#c7d4dc"/>
    <rect x="14" y="60" width="72" height="4" fill="#c7d4dc"/>
    <rect x="14" y="84" width="72" height="4" fill="#c7d4dc"/>
    <rect x="18" y="42" width="9" height="16" rx="2" fill="#fff"/>
    <rect x="31" y="42" width="9" height="16" rx="2" fill="#f3d9a0"/>
    <rect x="44" y="42" width="9" height="16" rx="2" fill="#fff"/>
    <rect x="57" y="42" width="9" height="16" rx="2" fill="#cfe3ef"/>
    <rect x="18" y="66" width="9" height="16" rx="2" fill="#cfe3ef"/>
    <rect x="31" y="66" width="9" height="16" rx="2" fill="#fff"/>
    <rect x="44" y="66" width="9" height="16" rx="2" fill="#e8b9b0"/>
    <rect x="18" y="90" width="9" height="16" rx="2" fill="#fff"/>
    <rect x="31" y="90" width="9" height="16" rx="2" fill="#bcd7c4"/>
    <rect x="0" y="118" width="100" height="12" fill="rgba(0,0,0,.35)"/>
  </svg>`;
}

/* ---------------- Trạng thái ứng dụng ---------------- */
let mRoute = '';
let mTab = 'cho';            // tab đang mở ở màn Bảo trì
let mSelectMode = false;     // chế độ Chọn
let mSelected = [];          // mã yêu cầu đã tích
let mAcc = { truoc:false, sau:false };   // 2 accordion báo cáo
let mDvOpen = false;         // dropdown Loại dịch vụ ở màn chi tiết
let mDvValue = '';
let mSearchOpen = false;     // ô tìm kiếm ở màn thiết bị
let mSearchQ = '';           // từ khoá đang gõ

/* ---------------- Bỏ dấu tiếng Việt ---------------- */
function mNoAccent(s){
  return String(s == null ? '' : s)
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/đ/g,'d').replace(/Đ/g,'D')
    .toLowerCase();
}

/* ---------------- Thu nhỏ khung máy cho vừa cửa sổ ---------------- */
function mFitPhone(){
  const s = (window.innerWidth <= 520)
    ? 1
    : Math.min(1, (window.innerHeight - 24) / 926, (window.innerWidth - 24) / 428);
  document.documentElement.style.setProperty('--m-scale', s);
}
window.addEventListener('resize', mFitPhone);

/* ---------------- Thanh trạng thái iOS ---------------- */
function mStatusBar(){
  const d = new Date();
  const hh = String(d.getHours()).padStart(2,'0');
  const mm = String(d.getMinutes()).padStart(2,'0');
  return `
  <div class="m-status">
    <div class="m-status-left">
      <div class="m-time">${hh}:${mm}</div>
      <div class="m-back-app">◀ TH TrueMilk</div>
    </div>
    <div class="m-status-right">
      ${MI.signal}${MI.wifi}<span class="m-batt">58</span>
    </div>
  </div>`;
}

/* ---------------- Thanh điều hướng ---------------- */
function mNavBar(cfg){
  if(cfg.nav === false){
    return `<div class="m-nav plain">
      <div class="m-nav-pill"><span class="dot3">${MI.dots}</span><span class="sep"></span><span class="xmark">${MI.xmark}</span></div>
    </div>`;
  }
  return `
  <div class="m-nav">
    ${cfg.back ? `<button class="m-nav-back" onclick="mBack()">${MI.back}</button>` : '<span style="width:26px"></span>'}
    <div class="m-nav-title">${mEsc(cfg.title || '')}</div>
    <div class="m-nav-pill"><span class="dot3">${MI.dots}</span><span class="sep"></span><span class="xmark">${MI.xmark}</span></div>
  </div>`;
}

/* ---------------- Thanh tab dưới ---------------- */
function mTabBar(active){
  const item = (id, ico, label, hash, extra) => `
    <button class="m-tab ${extra || ''} ${active === id ? 'active' : ''}" onclick="mGo('${hash}')">
      <span class="m-tab-ico">${ico}</span><span>${label}</span>
    </button>`;
  return `
  <nav class="m-tabbar">
    ${item('home', MI.tHome, 'Trang chủ', '#/m/home')}
    ${item('dev',  MI.tDev,  'Thiết bị',  '#/m/devices')}
    ${item('qr',   MI.tQr,   'Quét QR',   '#/m/home', 'm-tab-qr')}
    ${item('fix',  MI.tFix,  'Bảo trì',   '#/m/tickets')}
    ${item('user', MI.tUser, 'Thông tin', '#/m/profile')}
    <span class="m-home-bar"></span>
  </nav>`;
}

/* ---------------- Điều hướng ---------------- */
function mGo(hash){
  mCloseSheet();
  if(hash !== '#/m/devices' && hash.indexOf('#/m/device/') !== 0){ mSearchOpen = false; mSearchQ = ''; }
  if(location.hash === hash) mRender();
  else location.hash = hash;
}
function mBack(){
  if(mRoute.indexOf('#/m/ticket/') === 0) mGo('#/m/tickets');
  else if(mRoute.indexOf('#/m/device/') === 0) mGo('#/m/devices');
  else mGo('#/m/home');
}

/* ---------------- Vẽ màn hình ---------------- */
function mRender(){
  const hash = location.hash || '#/m/login';
  mRoute = hash;
  let screen;

  if(hash === '#/m/home')              screen = mScreenHome();
  else if(hash === '#/m/devices')      screen = mScreenDevices();
  else if(hash === '#/m/tickets')      screen = mScreenTickets();
  else if(hash === '#/m/profile')      screen = mScreenProfile();
  else if(hash.indexOf('#/m/ticket/') === 0) screen = mScreenTicketDetail(hash.slice(11));
  else if(hash.indexOf('#/m/device/') === 0) screen = mScreenDeviceDetail(hash.slice(11));
  else                                 screen = mScreenLogin();

  const app = document.getElementById('mApp');
  app.innerHTML =
    mStatusBar() +
    mNavBar(screen) +
    `<div class="m-body ${screen.bodyClass || ''}">${screen.html}</div>` +
    (screen.foot || '') +
    (screen.tab === false ? '' : mTabBar(screen.tab)) +
    '<div id="mSheetRoot"></div>';

  const body = app.querySelector('.m-body');
  if(body) body.scrollTop = 0;

  mRenderSheet();   /* giữ nguyên sheet đang mở khi vẽ lại màn hình */
}

window.addEventListener('hashchange', mRender);
document.addEventListener('DOMContentLoaded', () => {
  mFitPhone();
  if(!location.hash) location.hash = '#/m/login';
  mRender();
});
