/* ============ Thành phần dùng chung ============ */

const esc = s => String(s == null ? '' : s)
  .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

/* --- Icon --- */
const ICON = {
  home:`<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>`,
  search:`<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.7" y2="16.7"/></svg>`,
  close:`<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  reload:`<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-3-6.7"/><polyline points="21 3 21 9 15 9"/></svg>`,
  gear:`<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 7.5 19l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3 13.6H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.7 7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9.4A1.6 1.6 0 0 0 10.4 3V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.4 1h.1a2 2 0 1 1 0 4H21a1.6 1.6 0 0 0-1.6 1z"/></svg>`,
  plus:`<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  download:`<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  file:`<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  info:`<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="16"/><circle cx="12" cy="8" r="1" fill="currentColor" stroke="none"/></svg>`,
  archive:`<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8"/><line x1="10" y1="13" x2="14" y2="13"/></svg>`,
  cal:`<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#bfbfbf" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="16" y1="3" x2="16" y2="7"/></svg>`,
  caret:`<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#bfbfbf" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>`,
  caretDark:`<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#8c8c8c" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>`,
  save:`<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>`,
  edit:`<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 20h4L19 9a2.1 2.1 0 0 0-3-3L5 17v3z"/><line x1="14.5" y1="7.5" x2="17.5" y2="10.5"/></svg>`,
  trash:`<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9"><polyline points="3 6 21 6"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-14"/></svg>`
};

/* --- Breadcrumb --- */
function breadcrumb(name){
  return `<div class="breadcrumb">
    <span class="bc-home" onclick="go('#/asset/dashboard')">${ICON.home}</span>
    <span>&gt;</span>
    <span class="bc-current">${esc(name)}</span>
  </div>`;
}

/* --- Badge trạng thái --- */
function badge(text){
  if(!text) return '';
  const cls = BADGE_CLASS[text] || 'bg-gray';
  return `<span class="badge ${cls}">${esc(text)}</span>`;
}

/* --- Ô select giả (chỉ hiển thị) --- */
function selectBox(placeholder){
  return `<div class="f-control"><span class="ph">${esc(placeholder)}</span>${ICON.caret}</div>`;
}
function inputBox(placeholder){
  return `<div class="f-control"><span class="ph">${esc(placeholder)}</span></div>`;
}
function dateBox(placeholder){
  return `<div class="f-control"><span class="ph">${esc(placeholder)}</span>${ICON.cal}</div>`;
}

/* --- Nút Tìm kiếm / Huỷ bỏ --- */
function searchButtons(){
  return `<div class="f-actions">
    <button class="btn btn-primary">${ICON.search} Tìm kiếm</button>
    <button class="btn btn-default">${ICON.close} Hủy bỏ</button>
  </div>`;
}

/* --- Nút hành động trong bảng ---
   data-tip: tooltip đen giống Ant Design, vẽ bằng 1 thẻ position:fixed
   nên không bị thanh cuộn ngang của bảng cắt mất (xem initTooltip). --- */
function actBtn(cls, icon, tip, onclick){
  return `<button class="icon-btn ${cls}" data-tip="${esc(tip)}"${onclick?` onclick="${onclick}"`:''}>${icon}</button>`;
}
function actInfo(onclick){ return actBtn('ib-sky', ICON.info, 'Xem chi tiết', onclick); }
function actArchive(onclick){ return actBtn('ib-amber', ICON.archive, 'Lưu trữ', onclick); }
function actAdd(onclick){ return actBtn('ib-emerald', ICON.plus, 'Tạo yêu cầu', onclick); }
function actEdit(onclick){ return actBtn('ib-indigo', ICON.edit, 'Chỉnh sửa', onclick); }
function actDelete(onclick){ return actBtn('ib-red', ICON.trash, 'Xoá', onclick); }

/* --- Tooltip đen --- */
function initTooltip(){
  const tip = document.createElement('div');
  tip.className = 'tip';
  tip.innerHTML = '<span class="tip-text"></span><span class="tip-arrow"></span>';
  document.body.appendChild(tip);
  const txt = tip.querySelector('.tip-text');

  function show(el){
    txt.textContent = el.getAttribute('data-tip');
    tip.classList.add('show');
    const r = el.getBoundingClientRect();
    const t = tip.getBoundingClientRect();
    let left = r.left + r.width / 2 - t.width / 2;
    left = Math.max(6, Math.min(left, window.innerWidth - t.width - 6));
    tip.style.left = left + 'px';
    tip.style.top  = (r.top - t.height - 8) + 'px';
    tip.querySelector('.tip-arrow').style.left =
      (r.left + r.width / 2 - left - 5) + 'px';
  }
  function hide(){ tip.classList.remove('show'); }

  document.addEventListener('mouseover', e => {
    const el = e.target.closest('[data-tip]');
    if(el) show(el);
  });
  document.addEventListener('mouseout', e => {
    if(e.target.closest('[data-tip]')) hide();
  });
  document.addEventListener('click', e => {
    if(e.target.closest('[data-tip]')) hide();
  });
  window.addEventListener('scroll', hide, true);
}

/* --- Phân trang --- */
function pagination(shown, total, pages, opts){
  opts = opts || {};
  const last = pages;
  let items = '';
  items += `<button class="pg-item disabled">‹</button>`;
  items += `<button class="pg-item active">1</button>`;
  if(last >= 2) items += `<button class="pg-item">2</button>`;
  if(last >= 3) items += `<button class="pg-item">3</button>`;
  if(last > 4){
    items += `<span class="pg-dots">•••</span>`;
    items += `<button class="pg-item">${last}</button>`;
  }else if(last === 4){
    items += `<button class="pg-item">4</button>`;
  }
  items += `<button class="pg-item${last<=1?' disabled':''}">›</button>`;

  const sizeBox = opts.hideSize ? ''
    : `<span class="pg-size">25 dữ liệu / trang ${ICON.caretDark}</span>`;

  return `<div class="pagination-bar">
    <span class="pg-total">Hiển thị từ 1 đến ${shown}, trong tổng số ${total} dữ liệu</span>
    ${items}
    ${sizeBox}
  </div>`;
}

/* --- Biểu đồ đường (SVG tĩnh, vẽ đúng theo ảnh gốc) --- */
function lineChart(cfg){
  const W = 560, H = 400;
  const padL = 44, padR = 42, padT = 58, padB = 46;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const n = cfg.days.length;
  const stepX = plotW / (n - 1);
  const x = i => padL + i * stepX;
  const y = v => padT + plotH - (v / cfg.max) * plotH;

  /* chú thích phía trên */
  let legend = '', lx = padL + 8;
  cfg.legend.forEach(l => {
    const wRect = 34, gap = 6;
    legend += `<rect x="${lx}" y="${20}" width="${wRect}" height="11" fill="none" stroke="${l.color}" stroke-width="2"/>`;
    legend += `<text x="${lx + wRect + gap}" y="${29}" font-size="11.5" fill="#333">${esc(l.label)}</text>`;
    lx += wRect + gap + l.label.length * 6.4 + 16;
  });

  /* lưới dọc + nhãn trục X */
  let grid = '', xlabels = '';
  for(let i = 0; i < n; i++){
    grid += `<line x1="${x(i)}" y1="${padT}" x2="${x(i)}" y2="${padT + plotH}" stroke="#e0e0e0" stroke-width="1"/>`;
    xlabels += `<text x="${x(i)}" y="${padT + plotH + 20}" font-size="11" fill="#555" text-anchor="middle">${esc(cfg.days[i])}</text>`;
  }
  /* khung trên + dưới */
  grid += `<line x1="${padL}" y1="${padT}" x2="${padL + plotW}" y2="${padT}" stroke="#e0e0e0"/>`;
  grid += `<line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="#d0d0d0"/>`;

  /* nhãn trục Y: chỉ 0 và max */
  const ylabels =
    `<text x="${padL - 8}" y="${y(cfg.max) + 4}" font-size="11" fill="#555" text-anchor="end">${cfg.max}</text>` +
    `<text x="${padL - 8}" y="${y(0) + 4}" font-size="11" fill="#555" text-anchor="end">0</text>`;

  /* các đường dữ liệu */
  let lines = '';
  cfg.series.forEach(s => {
    const d = s.points.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i)} ${y(v)}`).join(' ');
    lines += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2"/>`;
  });

  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    ${legend}${grid}${ylabels}${lines}${xlabels}
  </svg>`;
}
