/* ============ Drawer (ngăn kéo bên phải) ============
   Dựng theo ảnh chụp:
   - Xem chi tiết Thiết bị   (nút ⓘ ở bảng thiết bị / bảng con khách hàng)
   - Tạo yêu cầu bảo trì     (nút ＋ ở bảng thiết bị, nút "Tạo mới yêu cầu")
   Mask rgba(0,0,0,.45), panel rộng 900px, đóng bằng ✕ / bấm mask / phím Esc.
   ==================================================== */

let drawerOpen = false;
let drawerKind = '';   // 'detail' | 'ticket'

/* ---------- Khung chung ---------- */
function openDrawer(title, bodyHtml, headActions){
  const root = document.getElementById('drawerRoot');
  root.innerHTML = `
    <div class="drawer-mask" onclick="closeDrawer()"></div>
    <div class="drawer" role="dialog">
      <div class="drawer-head">
        <span class="drawer-close" onclick="closeDrawer()">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#8c8c8c" stroke-width="1.6">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </span>
        <span class="drawer-title">${esc(title)}</span>
        <span class="drawer-head-act">${headActions || ''}</span>
      </div>
      <div class="drawer-body">${bodyHtml}</div>
    </div>`;
  drawerOpen = true;
  document.body.classList.add('no-scroll');
}

function closeDrawer(){
  if(!drawerOpen) return;
  document.getElementById('drawerRoot').innerHTML = '';
  drawerOpen = false;
  drawerKind = '';
  serviceDDOpen = false;
  document.body.classList.remove('no-scroll');
}

/* Vẽ lại phần thân drawer đang mở (dùng khi chọn Loại dịch vụ) */
function refreshDrawerBody(html){
  const b = document.querySelector('#drawerRoot .drawer-body');
  if(b) b.innerHTML = html;
}

/* ---------- Dòng nhãn - giá trị ---------- */
function dRow(label, value, opts){
  opts = opts || {};
  const v = value == null ? '' : value;
  return `<div class="d-row${opts.cls ? ' ' + opts.cls : ''}">
    <div class="d-label">${esc(label)}</div>
    <div class="d-value">${opts.raw ? v : esc(v)}</div>
  </div>`;
}

/* =========================================================
   1. DRAWER: XEM CHI TIẾT THIẾT BỊ
   ========================================================= */
function detailBody(it){
  const money = `
    <div class="d-row d-row-money">
      <div class="d-money">
        <div class="m-line m-strong"><span>Lũy kế sửa chữa</span><span>${esc(it.luyKe)}</span></div>
        <div class="m-line"><span>Chi phí sửa chữa</span><span>${esc(it.cpSuaChua)}</span></div>
        <div class="m-line"><span>Chi phí di chuyển</span><span>${esc(it.cpDiChuyen)}</span></div>
      </div>
    </div>`;

  const history = `
    <div class="d-sub-title">Lịch sử sửa chữa</div>
    <div class="d-hist">
      <div class="d-hist-scroll">
        <table class="tbl tbl-mid d-hist-tbl">
          <thead>
            <tr>
              <th style="min-width:88px">STT</th>
              <th style="min-width:180px">Ngày sửa chữa</th>
              <th style="min-width:180px">Diễn giải</th>
              <th style="min-width:180px">Chi phí sửa chữa</th>
              <th style="min-width:180px">Ngày hoàn thành</th>
              <th class="col-act">Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr class="d-hist-empty">
              <td colspan="6"><div class="empty-inner">Không có dữ liệu</div></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>`;

  return `
    ${dRow('Hình ảnh', '<div class="d-img"></div>', { raw:true, cls:'d-row-img' })}
    ${dRow('Tên thiết bị', it.ten)}
    ${dRow('Mã thiết bị', it.ma)}
    ${dRow('Loại thiết bị', it.loai)}
    ${dRow('Hãng sản xuất', it.hang)}
    ${dRow('Tên khách hàng', `${esc(it.kh)}<br>${esc(it.sdtKh)}`, { raw:true, cls:'d-row-2line' })}
    ${dRow('Mã khách hàng', it.maKh)}
    ${dRow('Thời gian lắp đặt', it.ngay)}
    ${dRow('Trình trạng bảo hành', it.baoHanh)}
    ${dRow('Tình trạng thanh lý', it.thanhLy)}
    ${dRow('Địa chỉ', it.diaChi)}
    ${dRow('Thông tin giám sát bán hàng', `${esc(it.gsbh)}<br>${esc(it.sdtGsbh)}`, { raw:true, cls:'d-row-2line' })}
    ${money}
    ${dRow('Trạng thái', badge(it.tt), { raw:true })}
    ${history}`;
}

/* Mở từ bảng thiết bị chính: index trong ITEMS */
function openItemDetail(i){
  const it = itemFull(ITEMS[i]);
  openDrawer('Xem chi tiết Thiết bị', detailBody(it));
  drawerKind = 'detail';
}

/* Mở từ bảng con trong tab Khách hàng: index khách hàng + index thiết bị */
function openCustomerItemDetail(ci, ti){
  const c = CUSTOMERS[ci];
  openDrawer('Xem chi tiết Thiết bị', detailBody(customerItem(c, c.tb[ti])));
  drawerKind = 'detail';
}

/* =========================================================
   2. DRAWER: TẠO YÊU CẦU BẢO TRÌ
   ========================================================= */
let ticketForm = { maCh:'', tenCh:'', dichVu:'' };
let serviceDDOpen = false;

function ticketBody(){
  const f = ticketForm;

  const ddList = serviceDDOpen ? `
    <div class="dd-list">
      ${SERVICE_TYPES.map(s => `
        <div class="dd-item${f.dichVu === s ? ' sel' : ''}" onclick="pickService('${esc(s)}')">${esc(s)}</div>`).join('')}
    </div>` : '';

  const upload = label => `
    <div class="d-field">
      <label class="d-field-label">${esc(label)}</label>
      <div class="upload-box">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#8c8c8c" stroke-width="1.5">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 9 12 4 17 9"/><line x1="12" y1="4" x2="12" y2="16"/>
        </svg>
        <div class="upload-text">Ấn để chọn, hoặc kéo thả tệp vào đây</div>
      </div>
    </div>`;

  return `
    <div class="d-field">
      <label class="d-field-label">Thiết bị</label>
      <div class="f-control"><span class="ph">Vui lòng chọn</span>${ICON.caret}</div>
    </div>

    ${dRow('Mã tủ', '')}
    ${dRow('Mã cửa hàng', f.maCh)}
    ${dRow('Tên cửa hàng', f.tenCh)}
    ${dRow('Tên thiết bị', '')}
    ${dRow('Địa chỉ', '')}

    <div class="d-field d-field-dd">
      <label class="d-field-label"><i class="req">*</i> Loại dịch vụ</label>
      <div class="f-control f-select${serviceDDOpen ? ' open' : ''}" onclick="toggleServiceDD(event)">
        ${f.dichVu
          ? `<span class="val">${esc(f.dichVu)}</span>`
          : `<span class="ph">Vui lòng chọn</span>`}
        ${serviceDDOpen ? ICON.search : ICON.caret}
      </div>
      ${ddList}
    </div>

    <div class="d-field">
      <label class="d-field-label">Mô tả tình trạng thiết bị</label>
      <textarea class="d-textarea" rows="5"></textarea>
    </div>

    ${upload('Hình ảnh về tình trạng thiết bị')}
    ${upload('Video về tình trạng thiết bị')}`;
}

function ticketHeadActions(){
  return `
    <button class="btn btn-default" onclick="closeDrawer()">${ICON.close} Huỷ yêu cầu</button>
    <button class="btn btn-purple-500" onclick="closeDrawer()">${ICON.save} Gửi yêu cầu</button>`;
}

/* store = { maCh, tenCh } hoặc null (mở từ nút "Tạo mới yêu cầu") */
function openTicketDrawer(store){
  ticketForm = { maCh:(store && store.maCh) || '', tenCh:(store && store.tenCh) || '', dichVu:'' };
  serviceDDOpen = false;
  openDrawer('Tạo yêu cầu bảo trì', ticketBody(), ticketHeadActions());
  drawerKind = 'ticket';
}

function toggleServiceDD(e){
  if(e) e.stopPropagation();
  serviceDDOpen = !serviceDDOpen;
  refreshDrawerBody(ticketBody());
}

function pickService(v){
  ticketForm.dichVu = v;
  serviceDDOpen = false;
  refreshDrawerBody(ticketBody());
}

/* ---------- Mở drawer tạo yêu cầu từ trang Quản lý thiết bị ---------- */
function createTicketFromItem(i){
  const it = ITEMS[i];
  go('#/asset/tickets');
  openTicketDrawer({ maCh:it.maCh, tenCh:it.kh });
}
function createTicketFromCustomer(ci){
  const c = CUSTOMERS[ci];
  go('#/asset/tickets');
  openTicketDrawer({ maCh:c.maCh, tenCh:c.ten });
}

/* ---------- Phím Esc + bấm ra ngoài để đóng dropdown ---------- */
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && drawerOpen) closeDrawer();
});
document.addEventListener('click', e => {
  if(drawerKind === 'ticket' && serviceDDOpen && !e.target.closest('.d-field-dd')){
    serviceDDOpen = false;
    refreshDrawerBody(ticketBody());
  }
});
