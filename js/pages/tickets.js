/* ============ Trang Quản lý yêu cầu ============ */
function pageTickets(){
  const rows = TICKETS.map((t, i) => `
    <tr>
      <td class="col-check"><input type="checkbox"></td>
      <td class="col-stt">${i + 1}</td>
      <td class="nowrap">${esc(t.ma)}</td>
      <td class="nowrap">${esc(t.ngay)}</td>
      <td>${esc(t.ch)}</td>
      <td class="nowrap">${esc(t.tb)}</td>
      <td class="nowrap">${esc(t.maTb)}</td>
      <td>${badge(t.tt)}</td>
      <td>${badge(t.ttp)}</td>
      <td style="min-width:160px">${esc(t.gc)}</td>
      <td class="col-act"><div class="act-group">${actInfo()}${actArchive()}</div></td>
    </tr>`).join('');

  return `
  ${breadcrumb('Quản lý yêu cầu')}

  <div class="filter-panel">
    <div class="filter-grid">
      <div class="f-field"><label class="f-label">Từ khóa</label>${inputBox('Nhập mã yêu cầu, mã thiết bị')}</div>
      <div class="f-field"><label class="f-label">Cửa hàng</label>${selectBox('Vui lòng chọn')}</div>
      <div class="f-field"><label class="f-label">Nhà cung cấp</label>${selectBox('Vui lòng chọn')}</div>

      <div class="f-field"><label class="f-label">Thiết bị</label>${selectBox('Vui lòng chọn')}</div>
      <div class="f-field"><label class="f-label">Loại dịch vụ</label>${selectBox('Vui lòng chọn')}</div>
      <div class="f-field"><label class="f-label">Trạng thái</label>${inputBox('Vui lòng chọn')}</div>

      <div class="f-field"><label class="f-label">Trạng thái phụ</label>${selectBox('Vui lòng chọn')}</div>
      <div class="f-field">
        <label class="f-label">Thời gian tạo yêu cầu</label>
        <div class="f-range">${dateBox('Từ ngày')}<span style="color:rgba(0,0,0,.4)">→</span>${dateBox('Đến ngày')}</div>
      </div>
      ${searchButtons()}
    </div>
  </div>

  <div class="list-head">
    <h2 class="section-title">Danh sách Yêu cầu</h2>
    <button class="btn btn-default">${ICON.reload} Làm mới</button>
    <button class="btn btn-purple-400">${ICON.gear} Gán kỹ thuật viên</button>
    <button class="btn btn-purple-400">${ICON.gear} Gán nhà cung cấp</button>
    <button class="btn btn-emerald" onclick="openTicketDrawer(null)">${ICON.plus} Tạo mới yêu cầu</button>
    <button class="btn btn-amber">${ICON.download} Admin Export</button>
    <button class="btn btn-amber">${ICON.download} P&amp;C Export</button>
    <button class="btn btn-purple-500">${ICON.file} Import yêu cầu</button>
    <button class="btn btn-purple-500">${ICON.file} Import yêu cầu P&amp;C sửa chữa</button>
  </div>

  <div class="table-scroll">
    <table class="tbl tbl-mid">
      <thead>
        <tr>
          <th class="col-check"><input type="checkbox"></th>
          <th class="col-stt">STT</th>
          <th>Mã yêu cầu</th>
          <th>Ngày tạo yêu cầu</th>
          <th style="min-width:200px">Tên cửa hàng</th>
          <th style="min-width:200px">Tên thiết bị</th>
          <th style="min-width:200px">Mã thiết bị</th>
          <th style="min-width:120px">Trạng thái</th>
          <th style="min-width:200px">Trạng thái phụ</th>
          <th style="min-width:160px">Ghi chú</th>
          <th class="col-act">Hành động</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  </div>

  ${pagination(25, '1.071', TICKETS_PAGES)}`;
}
