/* ============ Cài đặt > Nhà cung cấp ============ */
function pageSuppliers(){
  const rows = SUPPLIERS.map((s, i) => `
    <tr>
      <td class="col-stt">${i + 1}</td>
      <td class="nowrap">${esc(s.ma)}</td>
      <td style="min-width:190px">${esc(s.ten)}</td>
      <td style="min-width:190px">${esc(s.diaChi)}</td>
      <td style="min-width:150px">${esc(s.kinhDo)}</td>
      <td style="min-width:150px">${esc(s.viDo)}</td>
      <td class="nowrap" style="min-width:170px">${esc(s.ngayThem)}</td>
      <td class="col-act" style="width:${s.xoa ? 148 : 110}px">
        <div class="act-group">${actInfo()}${actEdit()}${s.xoa ? actDelete() : ''}</div>
      </td>
    </tr>`).join('');

  return `
  ${breadcrumb('Nhà cung cấp')}

  <div class="filter-panel">
    <div class="filter-grid">
      <div class="f-field"><label class="f-label">Từ khóa</label>${inputBox('Nhập tên nhà cung cấp, địa chỉ')}</div>
      <div class="f-field"></div>
      ${searchButtons()}
    </div>
  </div>

  <div class="list-head simple">
    <h2 class="section-title">Danh sách Nhà cung cấp</h2>
    <span class="list-head-spacer"></span>
    <button class="btn btn-emerald">${ICON.plus} Thêm mới</button>
  </div>

  <div class="table-scroll">
    <table class="tbl">
      <thead>
        <tr>
          <th class="col-stt">STT</th>
          <th>Mã nhà cung cấp</th>
          <th style="min-width:190px">Tên nhà cung cấp</th>
          <th style="min-width:190px">Địa chỉ nhà cung cấp</th>
          <th style="min-width:150px">Kinh độ</th>
          <th style="min-width:150px">Vĩ độ</th>
          <th style="min-width:170px">Ngày thêm</th>
          <th class="col-act" style="width:148px">Hành động</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  </div>

  ${pagination(3, '3', 1, {hideSize:true})}`;
}

/* ============ Cài đặt > Đơn giá ============ */
let priceTab = 'repair';   // 'repair' | 'maintain'
function setPriceTab(t){ priceTab = t; render(); }

function pagePrices(){
  const rows = PRICE_ITEMS.map((p, i) => `
    <tr>
      <td class="col-stt">${i + 1}</td>
      <td style="min-width:200px">${esc(p.maHm)}</td>
      <td style="min-width:300px">${esc(p.danhMuc)}</td>
      <td style="min-width:200px">${badge(p.tt)}</td>
      <td class="col-act" style="width:148px">
        <div class="act-group">${actInfo()}${actEdit()}${actDelete()}</div>
      </td>
    </tr>`).join('');

  const repairTable = `
    <div class="table-scroll" style="border-radius:0 var(--radius) 0 0">
      <table class="tbl">
        <thead>
          <tr>
            <th class="col-stt">STT</th>
            <th style="min-width:200px">Mã hạng mục bảo trì</th>
            <th style="min-width:300px">Danh mục sửa chữa</th>
            <th style="min-width:200px">Trạng thái hoạt động</th>
            <th class="col-act" style="width:148px">Hành động</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    ${pagination(4, '4', 1, {hideSize:true})}`;

  const maintainTable = `
    <div class="table-scroll" style="border-radius:0 var(--radius) 0 0">
      <table class="tbl">
        <thead>
          <tr>
            <th class="col-stt">STT</th>
            <th style="min-width:250px">Mã hạng mục bảo trì</th>
            <th style="min-width:300px">Tên hạng mục bảo trì</th>
            <th style="min-width:200px">Trạng thái hoạt động</th>
            <th class="col-act" style="width:148px">Hành động</th>
          </tr>
        </thead>
      </table>
    </div>
    <div class="empty">Không có dữ liệu</div>`;

  return `
  ${breadcrumb('Đơn giá')}

  <div class="filter-panel">
    <div class="filter-grid">
      <div class="f-field"><label class="f-label">Từ khóa</label>${inputBox('Nhập mã loại thiết bị, tên loại thiết bị...')}</div>
      <div class="f-field"></div>
      ${searchButtons()}
    </div>
  </div>

  <div class="list-head simple">
    <h2 class="section-title">Cấu hình chi phí</h2>
    <span class="list-head-spacer"></span>
    <button class="btn btn-emerald">${ICON.plus} Thêm mới</button>
  </div>

  <div class="tabs">
    <div class="tab ${priceTab === 'repair' ? 'active' : ''}" onclick="setPriceTab('repair')">Danh mục sửa chữa</div>
    <div class="tab ${priceTab === 'maintain' ? 'active' : ''}" onclick="setPriceTab('maintain')">Hạng mục bảo trì</div>
  </div>

  ${priceTab === 'repair' ? repairTable : maintainTable}`;
}

/* ============ Cài đặt > Chi phí di chuyển ============ */
function pageMoveFees(){
  const rows = MOVE_FEES.map((m, i) => `
    <tr>
      <td class="col-stt">${i + 1}</td>
      <td style="min-width:130px">${esc(m.thuTu)}</td>
      <td style="min-width:270px">${esc(m.ten)}</td>
      <td style="min-width:120px">${esc(m.chiPhi)}</td>
      <td style="min-width:80px">${esc(m.vat)}</td>
      <td style="min-width:110px">${esc(m.loai)}</td>
      <td class="nowrap" style="min-width:170px">${esc(m.ngayTao)}</td>
      <td style="min-width:150px">${esc(m.nguoiTao)}</td>
      <td class="col-act" style="width:148px">
        <div class="act-group">${actInfo()}${actEdit()}${actDelete()}</div>
      </td>
    </tr>`).join('');

  return `
  ${breadcrumb('Chi phí di chuyển')}

  <div class="filter-panel">
    <div class="filter-grid">
      <div class="f-field"><label class="f-label">Từ khóa</label>${inputBox('Nhập từ khóa')}</div>
      <div class="f-field"></div>
      ${searchButtons()}
    </div>
  </div>

  <div class="list-head simple">
    <h2 class="section-title">Chi phí di chuyển</h2>
    <span class="list-head-spacer"></span>
    <button class="btn btn-emerald">${ICON.plus} Thêm mới</button>
  </div>

  <div class="table-scroll">
    <table class="tbl">
      <thead>
        <tr>
          <th class="col-stt">STT</th>
          <th style="min-width:130px">Thứ tự hiển thị</th>
          <th style="min-width:270px">Tên chi phí</th>
          <th style="min-width:120px">Chi phí</th>
          <th style="min-width:80px">VAT</th>
          <th style="min-width:110px">Loại chi phí</th>
          <th style="min-width:170px">Ngày tạo</th>
          <th style="min-width:150px">Người tạo</th>
          <th class="col-act" style="width:148px">Hành động</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  </div>

  ${pagination(6, '6', 1, {hideSize:true})}`;
}

/* ============ Cài đặt > Toạ độ ============ */
function pageCoordinates(){
  const rows = PROVINCES.map(p => `
    <tr>
      <td>${esc(p.ma)}</td>
      <td>${esc(p.ten)}</td>
      <td><input class="coord-input" type="text" value="${esc(p.vi)}"></td>
      <td><input class="coord-input" type="text" value="${esc(p.kinh)}"></td>
    </tr>`).join('');

  return `
  ${breadcrumb('Toạ độ')}

  <div class="list-head simple">
    <h2 class="section-title">Cấu hình toạ độ tỉnh/thành phố</h2>
    <span class="list-head-spacer"></span>
    <button class="btn btn-purple-500">${ICON.save} Cập nhật</button>
  </div>

  <div class="coord-wrap">
    <table class="coord-tbl">
      <thead>
        <tr>
          <th style="width:12%">Mã tỉnh/thành phố</th>
          <th style="width:30%">Tên tỉnh/thành phố</th>
          <th style="width:29%">Vĩ độ</th>
          <th style="width:29%">Kinh độ</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  </div>`;
}
