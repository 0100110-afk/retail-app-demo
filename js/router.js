/* ============ Điều hướng ============ */

const NAV = [
  { key:'dashboard',  hash:'#/asset/dashboard',  text:'Dashboard',
    icon:`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>` },
  { key:'items',      hash:'#/asset/items',      text:'Quản lý thiết bị',
    icon:`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/></svg>` },
  { key:'tickets',    hash:'#/asset/tickets',    text:'Quản lý yêu cầu',
    icon:`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>` },
  { key:'fees',       hash:'#/asset/ticket-fees',text:'Quản lý chi phí',
    icon:`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>` },
  { key:'settlement', hash:'#/asset/settlement', text:'Quản lý quyết toán',
    icon:`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20.6 13.4 12 22l-9-9V3h10z"/><circle cx="7.5" cy="7.5" r="1.3"/></svg>` },
  { key:'settings',   hash:null, text:'Cài đặt',
    icon:`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="9"/></svg>`,
    children:[
      { key:'suppliers',  hash:'#/asset/setting/suppliers',   text:'Nhà cung cấp',
        icon:`<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="9" cy="8" r="3"/><path d="M2 21v-1.5C2 16.6 5.1 15 9 15s7 1.6 7 4.5V21"/><circle cx="18" cy="9" r="2.4"/></svg>` },
      { key:'prices',     hash:'#/asset/setting/fees',      text:'Đơn giá',      icon:`<span style="font-size:14px;line-height:1">$</span>` },
      { key:'travel',     hash:'#/asset/setting/move_fees', text:'Chi phí di chuyển', icon:`<span style="font-size:14px;line-height:1">$</span>` },
      { key:'coords',     hash:'#/asset/setting/coordinates', text:'Toạ độ',
        icon:`<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>` }
    ]
  }
];

const ROUTES = {
  '#/asset/dashboard':   { title:'TH - Dashboard',           key:'dashboard',  view:() => pageDashboard() },
  '#/asset/items':       { title:'TH - Quản lý thiết bị',    key:'items',      view:() => pageItems() },
  '#/asset/tickets':     { title:'TH - Quản lý yêu cầu',     key:'tickets',    view:() => pageTickets() },
  '#/asset/ticket-fees': { title:'TH - Quản lý chi phí',     key:'fees',       view:() => pageFees() },
  '#/asset/settlement':  { title:'TH - Quản lý quyết toán',  key:'settlement', view:() => pageSettlement() },
  '#/asset/setting/suppliers':   { title:'TH - Nhà cung cấp',      key:'suppliers', parent:'settings', view:() => pageSuppliers() },
  '#/asset/setting/fees':        { title:'TH - Đơn giá',           key:'prices',    parent:'settings', view:() => pagePrices() },
  '#/asset/setting/move_fees':   { title:'TH - Chi phí di chuyển', key:'travel',    parent:'settings', view:() => pageMoveFees() },
  '#/asset/setting/coordinates': { title:'TH - Toạ độ',            key:'coords',    parent:'settings', view:() => pageCoordinates() }
};

const DEFAULT_ROUTE = '#/asset/dashboard';

function go(hash){
  if(typeof closeDrawer === 'function') closeDrawer();
  if(location.hash === hash) render();
  else location.hash = hash;
  window.scrollTo(0, 0);
}
