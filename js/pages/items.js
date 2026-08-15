/* ============ Trang Quản lý thiết bị ============ */
let itemsTab = 'device';        // 'device' | 'customer'
let expandedCustomers = [];     // các dòng khách hàng đang bung

function setItemsTab(tab){
  itemsTab = tab;
  render();
}

function toggleCustomer(i){
  const p = expandedCustomers.indexOf(i);
  if(p === -1) expandedCustomers.push(i);
  else expandedCustomers.splice(p, 1);
  render();
}

/* ---------- Tab 1: Danh sách Thiết bị ---------- */
function itemsDeviceTable(){
  const rows = ITEMS.map((it, i) => `
    <tr>
      <td class="col-stt">${i + 1}</td>
      <td class="cell-img"></td>
      <td class="cell-info">
        <div class="item-name">${esc(it.ten)}</div>
        <div class="item-meta">
          Mã thiết bị: ${esc(it.ma)}<br>
          Thời gian lắp đặt: ${esc(it.ngay)}<br>
          Khách hàng: ${esc(it.kh)}<br>
          Mã khách hàng: ${esc(it.maKh)}
        </div>
      </td>
      <td style="width:225px">${badge('Đang hoạt động')}</td>
      <td class="col-act"><div class="act-group">${actAdd(`createTicketFromItem(${i})`)}${actInfo(`openItemDetail(${i})`)}</div></td>
    </tr>`).join('');

  return `
    <div class="table-scroll">
      <table class="tbl tbl-mid tbl-items">
        <thead>
          <tr>
            <th class="col-stt">STT</th>
            <th style="width:200px">Hình ảnh</th>
            <th>Thông tin thiết bị</th>
            <th style="width:225px">Trạng thái</th>
            <th class="col-act">Hành động</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    ${pagination(25, '4.572', ITEMS_PAGES)}`;
}

/* ---------- Bảng thiết bị con của 1 khách hàng ---------- */
function customerDevices(c, ci){
  const rows = c.tb.map((tb, ti) => `
    <tr>
      <td class="col-stt">${ti + 1}</td>
      <td class="cell-img"></td>
      <td class="cell-info">
        <div class="item-name">${esc(tb.ten)}</div>
        <div class="item-meta">
          Mã thiết bị: ${esc(tb.ma)}<br>
          Thời gian lắp đặt: ${esc(tb.ngay)}<br>
          Khách hàng: ${esc(c.ten)}<br>
          Mã khách hàng: ${esc(c.maKh)}
        </div>
      </td>
      <td style="width:220px">${badge('Đang hoạt động')}</td>
      <td class="col-act"><div class="act-group">${actAdd(`createTicketFromCustomer(${ci})`)}${actInfo(`openCustomerItemDetail(${ci},${ti})`)}</div></td>
    </tr>`).join('');

  return `
    <div class="sub-scroll">
      <table class="tbl tbl-mid tbl-items tbl-sub">
        <thead>
          <tr>
            <th class="col-stt">STT</th>
            <th style="width:218px">Hình ảnh</th>
            <th>Thông tin thiết bị</th>
            <th style="width:220px">Trạng thái</th>
            <th class="col-act">Hành động</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}

/* ---------- Tab 2: Danh sách Khách hàng ---------- */
function itemsCustomerTable(){
  const rows = CUSTOMERS.map((c, i) => {
    const open = expandedCustomers.indexOf(i) !== -1;
    const main = `
      <tr class="cust-row">
        <td class="col-exp">
          <span class="exp-btn${open ? ' open' : ''}" onclick="toggleCustomer(${i})">${open ? '−' : '+'}</span>
        </td>
        <td class="cust-cell">
          <div class="cust-name">${esc(c.ten)}</div>
          <div class="cust-meta">${esc(c.diaChi)}<br>${esc(c.sdt)}</div>
        </td>
      </tr>`;
    const sub = open ? `
      <tr class="cust-sub">
        <td colspan="2">${customerDevices(c, i)}</td>
      </tr>` : '';
    return main + sub;
  }).join('');

  return `
    <div class="table-scroll">
      <table class="tbl tbl-cust">
        <thead>
          <tr>
            <th class="col-exp"></th>
            <th>Khách hàng</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    ${pagination(25, '12.372', CUSTOMERS_PAGES)}`;
}

/* ---------- Trang ---------- */
function pageItems(){
  const placeholder = itemsTab === 'device'
    ? 'Nhập tên thiết bị, tên khách hàng, mã thiế...'
    : 'Nhập tên khách hàng, địa chỉ, số điện thoại';

  return `
  ${breadcrumb('Quản lý thiết bị')}

  <div class="filter-panel">
    <div class="filter-grid">
      <div class="f-field">
        <label class="f-label">Từ khóa</label>
        ${inputBox(placeholder)}
      </div>
      <div class="f-field"></div>
      ${searchButtons()}
    </div>
  </div>

  <h2 class="section-title">Danh sách thiết bị</h2>

  <div class="tabs">
    <div class="tab ${itemsTab === 'device' ? 'active' : ''}" onclick="setItemsTab('device')">Danh sách Thiết bị</div>
    <div class="tab ${itemsTab === 'customer' ? 'active' : ''}" onclick="setItemsTab('customer')">Danh sách Khách hàng</div>
  </div>

  ${itemsTab === 'device' ? itemsDeviceTable() : itemsCustomerTable()}`;
}
