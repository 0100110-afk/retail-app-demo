/* =========================================================
   Bottom sheet của bản mobile
   - Yêu cầu sửa chữa (tạo mới)
   - Bộ lọc tìm kiếm
   - Trạng thái yêu cầu (timeline)
   ========================================================= */

let mSheetState = null;   /* { kind, ... } */

function mCloseSheet(){ mSheetState = null; mRenderSheet(); }

function mRenderSheet(){
  const root = document.getElementById('mSheetRoot');
  if(!root) return;
  if(!mSheetState){ root.innerHTML = ''; return; }
  const s = mSheetState;
  if(s.kind === 'create')      root.innerHTML = mSheetCreate(s);
  else if(s.kind === 'filter') root.innerHTML = mSheetFilter(s);
  else if(s.kind === 'status') root.innerHTML = mSheetStatus(s);
}

/* ---------------- 1. Yêu cầu sửa chữa ---------------- */
function mOpenCreate(itemIndex){
  const it = (itemIndex == null) ? null : ITEMS[itemIndex];
  mSheetState = {
    kind:'create',
    tb: it ? `${it.ten} - ${it.ma}` : '',
    dv:'', ddTb:false, ddDv:false
  };
  mRenderSheet();
}
function mCreToggle(which, e){
  if(e) e.stopPropagation();
  const s = mSheetState;
  if(which === 'tb'){ s.ddTb = !s.ddTb; s.ddDv = false; }
  else { s.ddDv = !s.ddDv; s.ddTb = false; }
  mRenderSheet();
}
function mCrePick(which, val){
  const s = mSheetState;
  if(which === 'tb'){ s.tb = val; s.ddTb = false; }
  else { s.dv = val; s.ddDv = false; }
  mRenderSheet();
}

function mSheetCreate(s){
  const tbList = ITEMS.slice(0, 8).map(it => {
    const v = `${it.ten} - ${it.ma}`;
    return `<div class="${s.tb === v ? 'on' : ''}" onclick="event.stopPropagation();mCrePick('tb','${v}')">${mEsc(v)}</div>`;
  }).join('');
  const dvList = MSERVICE_TYPES.map((x, i) =>
    `<div class="${s.dv ? (s.dv === x ? 'on' : '') : (i === 0 ? 'on' : '')}"
          onclick="event.stopPropagation();mCrePick('dv','${x}')">${x}</div>`).join('');

  return `
  <div class="m-mask" onclick="mCloseSheet()"></div>
  <div class="m-sheet tall">
    <div class="m-grab"></div>
    <div class="m-sheet-title">Yêu cầu sửa chữa</div>
    <div class="m-sheet-body">
      <div class="m-field">
        <div class="m-label">Chọn thiết bị</div>
        <div class="m-select ${s.ddTb ? 'open' : ''}" onclick="mCreToggle('tb',event)">
          ${s.tb ? `<span>${mEsc(s.tb)}</span>` : '<span class="ph">Chọn thiết bị</span>'}
          <span class="caret">${MI.caretD}</span>
        </div>
        ${s.ddTb ? `<div class="m-dd">${tbList}</div>` : ''}
      </div>

      <div class="m-field">
        <div class="m-label">Mô tả tình trạng hư hỏng</div>
        <textarea class="m-textarea" rows="7" placeholder="Nhập tình trạng sản phẩm"></textarea>
      </div>

      <div class="m-field">
        <div class="m-label">Loại dịch vụ</div>
        <div class="m-select ${s.ddDv ? 'open' : ''}" onclick="mCreToggle('dv',event)">
          ${s.dv ? `<span>${mEsc(s.dv)}</span>` : '<span class="ph">Chọn dịch vụ</span>'}
          <span class="caret">${MI.caretD}</span>
        </div>
        ${s.ddDv ? `<div class="m-dd">${dvList}</div>` : ''}
      </div>

      <div class="m-field">
        <div class="m-label">Hình ảnh về tình trạng hư hỏng</div>
        <div class="m-upload">${MI.cam}</div>
      </div>

      <div class="m-field">
        <div class="m-label">Video về tình trạng hư hỏng</div>
        <div class="m-upload">${MI.vid}</div>
      </div>
    </div>
    <div class="m-sheet-foot">
      <button class="m-btn m-btn-danger" onclick="mCloseSheet()">Quay lại</button>
      <button class="m-btn m-btn-primary" onclick="mCloseSheet()">Gửi yêu cầu</button>
    </div>
  </div>`;
}

/* ---------------- 2. Bộ lọc tìm kiếm ---------------- */
function mOpenFilter(){
  mSheetState = { kind:'filter', pt:[], tt:[] };
  mRenderSheet();
}
function mFilterChip(group, val){
  const arr = mSheetState[group];
  const p = arr.indexOf(val);
  if(p === -1) arr.push(val); else arr.splice(p, 1);
  mRenderSheet();
}

function mSheetFilter(s){
  const chip = (group, val) => `
    <button class="m-chip ${s[group].indexOf(val) !== -1 ? 'on' : ''}"
            onclick="mFilterChip('${group}','${val}')">${val}</button>`;

  return `
  <div class="m-mask" onclick="mCloseSheet()"></div>
  <div class="m-sheet tall">
    <div class="m-grab"></div>
    <div class="m-sheet-title">Bộ lọc tìm kiếm</div>
    <div class="m-sheet-body">
      <div class="m-field">
        <div class="m-label">Mã thiết bị/Yêu cầu</div>
        <input class="m-input" placeholder="Mã thiết bị/Mã yêu cầu">
      </div>
      <div class="m-field">
        <div class="m-label">Mã khách hàng</div>
        <input class="m-input" placeholder="Mã khách hàng">
      </div>

      <div class="m-sub">Theo phương thức</div>
      <div class="m-chips">${MSERVICE_TYPES.map(x => chip('pt', x)).join('')}</div>

      <div class="m-sub">Theo trạng thái</div>
      <div class="m-label" style="font-size:15px;margin:13px 0 11px">Chờ xác nhận</div>
      <div class="m-chips">${MFILTER_STATUS.map(x => chip('tt', x)).join('')}</div>
    </div>
    <div class="m-sheet-foot">
      <button class="m-btn m-btn-danger" onclick="mCloseSheet()">Huỷ</button>
      <button class="m-btn m-btn-primary" onclick="mCloseSheet()">Áp dụng</button>
    </div>
  </div>`;
}

/* ---------------- 3. Trạng thái yêu cầu ---------------- */
function mOpenStatus(ma){
  mSheetState = { kind:'status', ma };
  mRenderSheet();
}

function mSheetStatus(s){
  const t = mTicketByCode(s.ma);
  if(!t) return '';
  const items = t.timeline.map((x, i) => {
    const parts = x.tg.split(' ');
    return `
    <div class="m-tl-item ${i === 0 ? 'on' : ''}">
      <div class="m-tl-time">${parts[0]}<br>${parts[1] || ''}</div>
      <div class="m-tl-dot"><i>${i === 0 ? MI.check : ''}</i></div>
      <div class="m-tl-txt">${mEsc(x.label)}</div>
    </div>`;
  }).join('');

  return `
  <div class="m-mask" onclick="mCloseSheet()"></div>
  <div class="m-sheet" style="top:105.5px">
    <div class="m-grab"></div>
    <div class="m-sheet-title">Trạng thái yêu cầu</div>
    <div class="m-sheet-body">
      <div style="border:1px solid #dcdfe3;border-radius:11px;padding:14.5px;display:flex;margin-top:9px">
        <span style="font-size:17px;font-weight:700">Mã yêu cầu</span>
        <span style="margin-left:auto;font-size:15px;color:#8b8f96">${mEsc(t.ma)}</span>
      </div>
      <div style="border:1px solid #dcdfe3;border-radius:11px;padding:14.5px;margin-top:14.5px">
        <div style="font-size:18px;font-weight:700">Tình trạng</div>
        <div class="m-hr" style="background:#1f1f1f;margin:11px 0 16.5px"></div>
        <div class="m-tl">${items}</div>
      </div>
    </div>
    <div class="m-sheet-foot">
      <button class="m-btn m-btn-soft" onclick="mCloseSheet()">Quay lại</button>
    </div>
  </div>`;
}
