/* =========================================================
   Các màn hình bản mobile
   Mỗi hàm trả về { title, back, tab, html, bodyClass, foot, nav }
   ========================================================= */

/* ---------------- 1. Đăng nhập ---------------- */
function mScreenLogin(){
  return {
    nav:false, tab:false, bodyClass:'white flush',
    html:`
    <div class="m-login">
      <img class="logo" src="assets/logo-truemilk.svg" alt="TH true MILK">
      <div class="note">
        Đây là ứng dụng nội bộ thuộc Tập Đoàn TH<br>
        Yêu cầu cung cấp số điện thoại cho việc đăng nhập
      </div>
      <button class="btn-login" onclick="mGo('#/m/home')">Đăng nhập</button>
    </div>`
  };
}

/* ---------------- 2. Trang chủ ---------------- */
function mScreenHome(){
  return {
    title:'TH', back:false, tab:'home', bodyClass:'flush white',
    html:`
    <div class="m-brand">
      <img src="assets/logo.png" alt="TH">
      <div>
        <div class="bn">THFC</div>
        <div class="bs">Thương hiệu sữa hàng đầu Việt Nam</div>
      </div>
      <span class="bell">${MI.bell}</span>
    </div>
    ${mBannerSvg()}
    <div class="m-grid-card">
      <button class="m-app" onclick="mGo('#/m/tickets')">
        <span class="ico">${MI.grid}</span>
        <span>Chương trình</span>
      </button>
    </div>`
  };
}

/* Ảnh bìa cánh đồng hoa hướng dương - vẽ bằng SVG, không có ảnh gốc */
function mBannerSvg(){
  let flowers = '';
  for(let r = 0; r < 7; r++){
    const y = 163 + r * 13;
    const rr = 3 + r * 0.8;
    for(let c = 0; c < 16; c++){
      const x = 4 + c * 25 + (r % 2 ? 11 : 0) + (c - 8) * r * 1.5;
      if(x > 182 && x < 208 && r < 4) continue;   /* chừa lối đi giữa */
      flowers += `<circle cx="${x.toFixed(0)}" cy="${y}" r="${rr.toFixed(1)}" fill="#f5c518"/>`
              +  `<circle cx="${x.toFixed(0)}" cy="${y}" r="${(rr*0.45).toFixed(1)}" fill="#7a5b1a"/>`;
    }
  }
  return `<svg class="m-banner" viewBox="0 0 390 330" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8ec5ef"/><stop offset="1" stop-color="#dff0fb"/>
      </linearGradient>
    </defs>
    <rect width="390" height="330" fill="url(#sky)"/>
    <ellipse cx="82" cy="58" rx="73" ry="25" fill="#fff" opacity=".55"/>
    <ellipse cx="274" cy="38" rx="91" ry="21" fill="#fff" opacity=".45"/>
    <rect y="146" width="390" height="38" fill="#7fae5a"/>
    <path d="M274 146h116v33H274z" fill="#6ea24e"/>
    <g fill="#e8ecef">
      <path d="M0 115h173v33H0z"/><path d="M0 109l86-13 87 13z"/>
    </g>
    <g fill="#c9d2d8"><path d="M0 128h173v6H0z"/></g>
    <rect y="179" width="390" height="151" fill="#5f8f3f"/>
    <path d="M180 179h31l15 151h-64z" fill="#b4633a"/>
    ${flowers}
  </svg>`;
}

/* ---------------- 3. Danh sách thiết bị ---------------- */

/* --- Tìm kiếm: mã thiết bị / tên khách hàng / mã khách hàng / SĐT khách hàng --- */
function mOpenSearch(){
  mSearchOpen = true; mSearchQ = '';
  mRender();
  const el = document.getElementById('mSearchInput');
  if(el) el.focus();
}
function mCloseSearch(){ mSearchOpen = false; mSearchQ = ''; mRender(); }
function mSearchType(v){ mSearchQ = v; mUpdateDevList(); }
function mClearSearch(){
  mSearchQ = '';
  const el = document.getElementById('mSearchInput');
  if(el){ el.value = ''; el.focus(); }
  mUpdateDevList();
}

/* Trả về [{it, i}] - giữ i là vị trí gốc trong ITEMS để nút ⊕ vẫn đúng thiết bị */
function mDevFilter(){
  const all = ITEMS.map((it, i) => ({ it, i }));
  const q = mNoAccent(mSearchQ).trim();
  if(!q) return all;
  const tokens = q.split(/\s+/);
  return all.filter(({ it }) => {
    const hay  = mNoAccent([it.ma, it.kh, it.maKh, it.sdtKh].join(' '));
    const flat = hay.replace(/[^a-z0-9]/g, '');   /* bỏ dấu cách để gõ "0987 807" vẫn khớp */
    return tokens.every(t =>
      hay.indexOf(t) !== -1 || flat.indexOf(t.replace(/[^a-z0-9]/g, '')) !== -1);
  });
}

function mDevCards(){
  const rows = mDevFilter();
  if(!rows.length){
    return `<div class="m-card"><div class="m-empty">${MI.inbox}
      <div>Không tìm thấy thiết bị phù hợp</div></div></div>`;
  }
  return rows.map(({ it, i }) => `
    <div class="m-card tap" onclick="mGo('#/m/device/${it.ma}')">
      <div class="m-dev">
        ${mPhoto('ph')}
        <div class="m-dev-main">
          <div class="m-dev-head">
            <div class="m-dev-name">${mEsc(it.ten)}</div>
            <button class="m-plus" onclick="event.stopPropagation();mOpenCreate(${i})">${MI.plusG}</button>
          </div>
          <div class="m-kv"><span class="k">${MI.info} Mã thiết bị</span><span class="v">${mEsc(it.ma)}</span></div>
          <div class="m-kv"><span class="k">${MI.cal} Lắp đặt</span><span class="v">${mEsc(it.ngay)}</span></div>
          <div class="m-kv"><span class="k">${MI.gear} Hãng sản xuất</span><span class="v">Sanaky</span></div>
          <div class="m-kv"><span class="k">${MI.user} Khách hàng</span><span class="v">${mEsc(it.kh)}</span></div>
          <div class="m-kv"><span class="k">${MI.card} Mã khách hàng</span><span class="v">${mEsc(it.maKh)}</span></div>
        </div>
      </div>
    </div>`).join('');
}

/* Chỉ vẽ lại danh sách, không vẽ lại cả màn hình -> ô nhập không mất con trỏ */
function mUpdateDevList(){
  const list = document.getElementById('mDevList');
  if(list) list.innerHTML = mDevCards();
  const found = document.getElementById('mDevFound');
  if(found) found.innerHTML = mFoundText();
  const clr = document.getElementById('mSearchClear');
  if(clr) clr.style.visibility = mSearchQ ? 'visible' : 'hidden';
}
function mFoundText(){
  return mSearchQ.trim() ? `Tìm thấy ${mDevFilter().length} thiết bị` : '';
}

/* Tổng số thiết bị của hệ thống, ngăn cách hàng nghìn bằng dấu chấm */
function mDevTotalText(){
  return MDEV_TOTAL.toLocaleString('vi-VN') + ' thiết bị';
}

function mScreenDevices(){
  const head = mSearchOpen ? `
    <div class="m-searchbox">
      <div class="box">
        <span class="ic">${MI.searchS}</span>
        <input id="mSearchInput" type="text" autocomplete="off"
               placeholder="Mã thiết bị, khách hàng, SĐT..."
               value="${mEsc(mSearchQ)}" oninput="mSearchType(this.value)">
        <button class="clr" id="mSearchClear"
                style="visibility:${mSearchQ ? 'visible' : 'hidden'}"
                onclick="mClearSearch()">${MI.xsmall}</button>
      </div>
      <button class="cancel" onclick="mCloseSearch()">Hủy</button>
    </div>
    <div class="m-found" id="mDevFound">${mFoundText()}</div>`
  : `
    <div class="m-searchrow">
      <span class="cnt">${mDevTotalText()}</span>
      <button onclick="mOpenSearch()">Tìm kiếm ${MI.search}</button>
    </div>`;

  return {
    title:'Danh sách thiết bị', back:true, tab:'dev', bodyClass:'dev',
    html: head + `<div id="mDevList">${mDevCards()}</div>`
  };
}

/* ---------------- 4. Danh sách sửa chữa ---------------- */
function mSetTab(t){ mTab = t; mSelectMode = false; mSelected = []; mRender(); }

function mToggleSelect(ma){
  const p = mSelected.indexOf(ma);
  if(p === -1) mSelected.push(ma); else mSelected.splice(p, 1);
  mRender();
}
function mEnterSelect(){ mSelectMode = true; mSelected = []; mRender(); }
function mExitSelect(){ mSelectMode = false; mSelected = []; mRender(); }

function mTicketCard(t){
  const check = mSelectMode
    ? `<span class="m-tk-check ${mSelected.indexOf(t.ma) !== -1 ? 'on' : ''}"
             onclick="event.stopPropagation();mToggleSelect('${t.ma}')">
         ${mSelected.indexOf(t.ma) !== -1 ? MI.check : ''}
       </span>` : '';
  return `
  <div class="m-tk">
    ${check}
    <div class="m-tk-card" onclick="${mSelectMode ? '' : `mGo('#/m/ticket/${t.ma}')`}">
      <div class="m-tk-head">
        <div class="m-tk-name">${mEsc(t.ten)}</div>
        <div class="m-tk-group">${MGROUP_LABEL[t.nhom]}</div>
      </div>
      <div class="m-tk-body">
        ${mPhoto(t.anh)}
        <div class="m-tk-rows">
          <div class="m-row"><span class="k">Mã yêu cầu</span><span class="v">${mEsc(t.ma)}</span></div>
          <div class="m-row"><span class="k">Trạng thái</span><span class="v">${mEsc(t.ttp)}</span></div>
          <div class="m-row"><span class="k">Loại dịch vụ</span><span class="v">${mEsc(t.dv)}</span></div>
          <div class="m-row"><span class="k">Ngày dự kiến</span><span class="v">${mEsc(t.ngayDK)}</span></div>
        </div>
      </div>
    </div>
  </div>`;
}

function mScreenTickets(){
  const seg = `
    <div class="m-seg">
      <button class="${mTab === 'cho'  ? 'on' : ''}" onclick="mSetTab('cho')">Chờ xác nhận (${MTAB_COUNT.cho})</button>
      <button class="${mTab === 'dang' ? 'on' : ''}" onclick="mSetTab('dang')">Đang xử lí (${MTAB_COUNT.dang})</button>
      <button class="${mTab === 'xong' ? 'on' : ''}" onclick="mSetTab('xong')">Đã hoàn thành (${MTAB_COUNT.xong})</button>
    </div>`;

  /* Mục "Chọn" chỉ có ở tab Chờ xác nhận */
  const acts = mSelectMode ? '' : `
    <div class="m-acts">
      ${mTab === 'cho' ? `<button onclick="mEnterSelect()">Chọn ${MI.edit}</button><span class="sep"></span>` : ''}
      <button onclick="mOpenCreate(null)">Tạo ${MI.plusB}</button>
      <span class="sep"></span>
      <button onclick="mOpenFilter()">Bộ lọc ${MI.filter}</button>
    </div>`;

  const list = mTicketsOf(mTab).map(mTicketCard).join('');

  const foot = mSelectMode ? `
    <div class="m-footbar">
      <button class="m-btn m-btn-danger" onclick="mExitSelect()">Quay lại</button>
      <button class="m-btn m-btn-primary" onclick="mExitSelect()">Tiếp tục</button>
    </div>` : '';

  return {
    title:'Danh sách sửa chữa', back:true,
    tab: mSelectMode ? false : 'fix',
    html: seg + acts + list,
    foot
  };
}

/* ---------------- 5. Chi tiết yêu cầu ---------------- */
function mToggleAcc(which){ mAcc[which] = !mAcc[which]; mRender(); }
function mToggleDv(e){ if(e) e.stopPropagation(); mDvOpen = !mDvOpen; mRender(); }
function mPickDv(v){ mDvValue = v; mDvOpen = false; mRender(); }

function mStars(n){
  let s = '';
  for(let i = 0; i < 5; i++){
    s += `<svg viewBox="0 0 24 24" width="26" height="26" fill="${i < n ? '#f5c518' : '#fff'}" stroke="#f5c518" stroke-width="2" stroke-linejoin="round"><polygon points="12,2.6 15,9.2 22,10 17,15 18.3,22 12,18.6 5.7,22 7,15 2,10 9,9.2"/></svg>`;
  }
  return `<div class="m-stars">${s}</div>`;
}

function mPhotoList(list, tall){
  if(!list || !list.length) return '';
  return `<div class="m-photos">${list.map(k =>
    `<div class="m-photo ${tall ? 'lg' : ''}">${mFridgeSvg(k)}</div>`).join('')}</div>`;
}

function mScreenTicketDetail(ma){
  const t = mTicketByCode(ma);
  if(!t) return { title:'Chi tiết yêu cầu', back:true, tab:'fix', html:'<div class="m-card">Không tìm thấy yêu cầu.</div>' };

  const hr = '<div class="m-hr"></div>';

  /* --- Thẻ 1: Yêu cầu sửa chữa --- */
  let c1 = `
  <div class="m-card">
    <div class="m-d-title">Yêu cầu sửa chữa</div>
    <div class="m-d-line"><span class="lab">Trạng thái</span>
      <button class="lnk" onclick="mOpenStatus('${t.ma}')">Xem</button></div>
    <div class="m-d-sub"><span>${mEsc(t.ttp)}</span><span class="r">${mEsc(t.ngayTT)}</span></div>
    ${hr}
    <div class="m-d-line"><span class="lab">Thông tin thiết bị</span>
      <button class="lnk" onclick="mGo('#/m/devices')">Xem thiết bị</button></div>
    <div class="m-inner">
      <div class="m-dev">
        ${mPhoto('ph')}
        <div class="m-dev-main">
          <div class="m-dev-name" style="margin-bottom:6.5px">${mEsc(t.tb.ten)}</div>
          <div class="m-kv"><span class="k">${MI.info} Mã thiết bị</span><span class="v">${mEsc(t.tb.ma)}</span></div>
          <div class="m-kv"><span class="k">${MI.cal} Lắp đặt</span><span class="v">${mEsc(t.tb.ngayLD)}</span></div>
          <div class="m-kv"><span class="k">${MI.gear} Hãng sản xuất</span><span class="v">${mEsc(t.tb.hang)}</span></div>
          <div class="m-kv"><span class="k"></span><span class="v">${mEsc(t.tb.bh)}</span></div>
          <div class="m-kv"><span class="k">${MI.user} Khách hàng</span><span class="v">${mEsc(t.tb.kh)}</span></div>
          <div class="m-kv"><span class="k">${MI.card} Mã khách hàng</span><span class="v">${mEsc(t.tb.maKh)}</span></div>
        </div>
      </div>
    </div>
    ${hr}`;

  if(t.ncc){
    c1 += `
    <div class="m-d-line"><span class="lab">Nhà cung cấp</span></div>
    <div class="m-vendor" style="margin-top:11px">
      <span class="m-avatar">${mAvatarSvg()}</span>
      <div>
        <div style="font-size:18px;font-weight:700;margin-bottom:5px">${mEsc(t.ncc.ten)}</div>
        ${mStars(t.ncc.sao)}
      </div>
    </div>
    ${hr}`;
  }
  if(t.ktv){
    c1 += `<div class="m-kv-line"><span class="lab">Kỹ thuật viên</span><span class="val">${mEsc(t.ktv)}</span></div>${hr}`;
  }
  if(t.dv){
    c1 += `<div class="m-kv-line"><span class="lab">Dịch vụ</span><span class="val">${mEsc(t.dv)}</span></div>${hr}`;
  }

  c1 += `
    <div class="m-d-line"><span class="lab">Mô tả tình trạng hư hỏng</span></div>
    <div class="m-note-box" style="margin-top:11px">${mEsc(t.moTa)}</div>
    ${hr}
    <div class="m-d-line"><span class="lab">Hình ảnh về tình trạng thiết bị</span></div>
    <div style="margin-top:11px">${mPhotoList(t.anhHT, true) || '<div style="color:#8b8f96;font-size:14px">Không có hình ảnh</div>'}</div>
    ${hr}
    <div class="m-d-line"><span class="lab">Thông tin cửa hàng</span></div>
    <div class="m-shop nm" style="margin-top:6.5px">
      <div>${mEsc(t.ch.ten)}</div>
      <div>${mEsc(t.ch.sdt)}</div>
      <div class="addr">${mEsc(t.ch.diaChi)}</div>
    </div>
    ${hr}
    <div class="m-kv-line"><span class="lab">Mã yêu cầu</span><span class="val">${mEsc(t.ma)}</span></div>
  </div>`;

  /* --- Thẻ 2: Luỹ kế --- */
  const c2 = `
  <div class="m-card">
    <div class="m-d-title">Luỹ kế hạng mục sửa chữa</div>
    <div class="m-hr" style="margin-top:0"></div>
    <div class="m-cost"><span>Tổng chi phí sửa chữa</span><span class="v">${t.cp.sc}</span></div>
    <div class="m-cost"><span>Tổng chi phí di chuyển</span><span class="v">${t.cp.dc}</span></div>
    <div class="m-dash"></div>
    <div class="m-cost total"><span>Tổng chi phí</span><span class="v">${t.cp.sc + t.cp.dc}</span></div>
  </div>`;

  /* --- Thẻ 3: Lịch sử sửa chữa --- */
  const hasHist = t.lichSu && t.lichSu.length;
  const c3 = `
  <div class="m-card">
    <div class="m-d-line">
      <span class="lab" style="font-size:19px">Lịch sử sửa chữa</span>
      ${hasHist ? '<span class="lnk">Xem</span>' : ''}
    </div>
    ${hasHist ? `<div class="m-hr"></div>` + t.lichSu.map(h => `
      <div class="m-hist">
        ${MI.wrench}
        <div><div class="c1">${mEsc(h.ma)}</div><div class="c2">${mEsc(h.tg)}</div></div>
      </div>`).join('')
    : `<div class="m-empty">${MI.inbox}<div>Không có lịch sử sửa chữa</div></div>`}
  </div>`;

  /* --- Thẻ 4/5: 2 báo cáo --- */
  const acc = (key, title, rep, motaLabel) => {
    if(!rep) return '';
    const open = mAcc[key];
    return `
    <div class="m-card">
      <button class="m-acc-head" style="width:100%" onclick="mToggleAcc('${key}')">
        <span>${title}</span><span class="car">${open ? MI.caretU : MI.caretD}</span>
      </button>
      ${open ? `
      <div style="margin-top:20px">
        <div class="m-label" style="font-size:15px">Hình ảnh về tình trạng thiết bị</div>
        ${mPhotoList(rep.anh)}
        <div class="m-hr" style="margin:14.5px 0"></div>
        <div class="m-label" style="font-size:15px">${motaLabel}</div>
        <div class="m-note-box">${mEsc(rep.moTa)}</div>
      </div>` : ''}
    </div>`;
  };
  const c4 = acc('truoc', 'Báo cáo trước sửa chữa', t.bcTruoc, 'Mô tả tình trạng thiết bị');
  const c5 = acc('sau',   'Báo cáo sau sửa chữa',   t.bcSau,   'Mô tả công việc');

  /* --- Thẻ 6 + thanh nút: chỉ khi yêu cầu chưa đóng --- */
  let c6 = '', foot = '';
  if(t.nhom !== 'xong'){
    c6 = `
    <div class="m-card" style="padding-bottom:23px">
      <div class="m-d-title" style="margin-bottom:14.5px">Loại dịch vụ</div>
      <div class="m-select ${mDvOpen ? 'open' : ''}" onclick="mToggleDv(event)">
        ${mDvValue ? `<span>${mEsc(mDvValue)}</span>` : '<span class="ph">Chọn dịch vụ</span>'}
        <span class="caret">${MI.caretD}</span>
      </div>
      ${mDvOpen ? `<div class="m-dd">${MSERVICE_TYPES.map((s, i) =>
        `<div class="${mDvValue ? (mDvValue === s ? 'on' : '') : (i === 0 ? 'on' : '')}"
              onclick="event.stopPropagation();mPickDv('${s}')">${s}</div>`).join('')}</div>` : ''}
    </div>`;
    foot = `
    <div class="m-footbar">
      <button class="m-btn m-btn-danger" onclick="mGo('#/m/tickets')">Đóng yêu cầu</button>
      <button class="m-btn m-btn-primary" onclick="mGo('#/m/tickets')">Xác nhận</button>
    </div>`;
  }

  return {
    title:'Chi tiết yêu cầu', back:true, tab:'fix',
    html: c1 + c2 + c3 + c4 + c5 + c6,
    foot
  };
}

function mAvatarSvg(){
  return `<svg viewBox="0 0 80 80" width="71" height="71">
    <circle cx="40" cy="40" r="40" fill="#3f7ef0"/>
    <path d="M40 44c-11 0-20 7-20 16v20h40V60c0-9-9-16-20-16z" fill="#2f6ad8"/>
    <path d="M28 62c0-7 5-12 12-12s12 5 12 12v18H28z" fill="#eaf1fb"/>
    <circle cx="40" cy="34" r="14" fill="#f6cfae"/>
    <path d="M26 30c0-9 6-14 14-14s14 5 14 14c0 2-1 3-2 3 0-6-4-8-12-8s-12 2-12 8c-1 0-2-1-2-3z" fill="#1f2937"/>
    <circle cx="35" cy="35" r="1.6" fill="#1f2937"/><circle cx="45" cy="35" r="1.6" fill="#1f2937"/>
    <path d="M36 41a5 5 0 0 0 8 0" stroke="#c98a6a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------------- 6. Hồ sơ ---------------- */
function mScreenProfile(){
  const u = MUSER;
  const row = (lab, val) =>
    `<div class="m-prof-row"><span>${mEsc(lab)}</span><span class="val">${mEsc(val)}</span></div>`;

  return {
    title:'Hồ sơ', back:true, tab:'user',
    html:`
    <div class="m-prof">
      <div class="ava"><img src="assets/logo-truemilk.svg" alt="TH true MILK"></div>
      <div class="nm">${mEsc(u.ten)}</div>
      <div class="m-prof-card">
        <div class="tt">Thông tin chi tiết</div>
        ${row('Mã nhân viên', u.maNv)}
        ${row('Vị trí',       u.viTri)}
        ${row('Email',        u.email)}
        ${row('Số điện thoại', u.sdt)}
      </div>
      <button class="logout" onclick="mGo('#/m/login')">Đăng xuất</button>
    </div>`
  };
}

/* ---------------- 7. Thông tin thiết bị ----------------
   Số đo lấy từ ảnh gốc IMG_4904/4905 (1284px, chia 3):
   thẻ lề 12 rộng 404 cách nav 17, lề trong 13; khung ảnh 380x382;
   nút camera 50 nằm đè góc dưới phải; tên 20px cách ảnh 36;
   mỗi dòng 14px/30; nút Yêu cầu sửa chữa 376x40
   ------------------------------------------------------- */

/* Thiết bị đang có phiếu sửa chữa chưa đóng -> nút bị khoá */
function mDevHasOpenTicket(ma){
  return MTICKETS.some(t => t.tb.ma === ma && t.nhom !== 'xong');
}

function mTelLink(sdt){
  const raw = String(sdt || '').replace(/[^0-9+]/g, '');
  if(!raw) return '-';
  return `<a class="m-lnk-tel" href="tel:${raw}" onclick="event.stopPropagation()">${mEsc(sdt)}</a>`;
}
function mMapLink(diaChi){
  const url = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(diaChi);
  return `<a class="m-lnk-map" href="${url}" target="_blank" rel="noopener">${mEsc(diaChi)}</a>`;
}

function mScreenDeviceDetail(ma){
  const it = ITEMS.filter(x => x.ma === ma)[0];
  if(!it){
    return { title:'Thông tin thiết bị', back:true, tab:'dev', bodyClass:'dev',
             html:'<div class="m-card">Không tìm thấy thiết bị.</div>' };
  }
  const d = itemFull(it);
  const idx = ITEMS.indexOf(it);
  const busy = mDevHasOpenTicket(it.ma);

  const row = (lab, val) =>
    `<div class="m-idev-row"><span class="k">${mEsc(lab)}</span><span class="v">${val}</span></div>`;

  const c1 = `
  <div class="m-card idev">
    <div class="m-idev-ph">
      ${MI.ph}
      <button class="m-idev-cam">${MI.cam2}</button>
    </div>
    <div class="m-idev-name">${mEsc(d.ten)}</div>
    ${row('Mã thiết bị', mEsc(d.ma))}
    ${row('Loại thiết bị', mEsc(d.ten))}
    ${row('Hãng sản xuất', mEsc(d.hang))}
    ${row('Dung tích', mEsc(d.dungTich))}
    ${row('Khách hàng', mEsc(d.kh))}
    ${row('Số điện thoại khách hàng', mTelLink(d.sdtKh))}
    ${row('Mã khách hàng', mEsc(d.maKh))}
    <div class="m-idev-addr">
      <div class="k">Địa chỉ lắp đặt</div>
      <div class="v">${mMapLink(d.diaChi)}</div>
    </div>
    ${row('Thời gian lắp đặt', mEsc(d.ngay))}
    ${row('Tình trạng bảo hành', mEsc(d.baoHanh))}
    ${row('Giám sát bán hàng', mEsc(d.gsbh))}
    ${row('Số điện thoại giám sát bán hàng', mTelLink(d.sdtGsbh))}
    ${row('Nhà phân phối', mEsc(d.npp))}
    ${busy
      ? `<button class="m-idev-btn off" disabled>Đang có yêu cầu sửa chữa</button>`
      : `<button class="m-idev-btn" onclick="mOpenCreate(${idx})">${MI.warn} Yêu cầu sửa chữa</button>`}
  </div>`;

  const c2 = `
  <div class="m-card">
    <div class="m-d-title">Luỹ kế hạng mục sửa chữa</div>
    <div class="m-hr" style="margin-top:0"></div>
    <div class="m-cost"><span>Tổng chi phí sửa chữa</span><span class="v">0</span></div>
    <div class="m-cost"><span>Tổng chi phí di chuyển</span><span class="v">0</span></div>
    <div class="m-dash"></div>
    <div class="m-cost total"><span>Tổng chi phí</span><span class="v">0</span></div>
  </div>`;

  const c3 = `
  <div class="m-card">
    <div class="m-d-line">
      <span class="lab" style="font-size:19px">Lịch sử sửa chữa</span>
      <span class="lnk">Xem</span>
    </div>
    <div class="m-hr"></div>
    <div class="m-empty">${MI.inbox}<div>Không có lịch sử sửa chữa</div></div>
  </div>`;

  return { title:'Thông tin thiết bị', back:true, tab:'dev', bodyClass:'dev', html: c1 + c2 + c3 };
}
