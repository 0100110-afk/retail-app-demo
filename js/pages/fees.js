/* ============ Trang Quản lý chi phí ============ */
function pageFees(){
  const rows = FEES.map((f, i) => `
    <tr>
      <td class="col-check"><input type="checkbox"></td>
      <td class="col-stt">${i + 1}</td>
      <td class="nowrap">${esc(f.ma)}</td>
      <td class="nowrap">${esc(f.myc)}</td>
      <td class="nowrap">${esc(f.mtb)}</td>
      <td style="min-width:140px">${esc(f.ncc)}</td>
      <td class="nowrap" style="text-align:right">${esc(f.tien)}</td>
      <td class="nowrap">${esc(f.ngayTao)}</td>
      <td class="nowrap">${esc(f.nguoiTao)}</td>
      <td>${badge(f.tt)}</td>
      <td class="nowrap">${esc(f.nguoiDuyet)}</td>
      <td class="nowrap">${esc(f.ngayDuyet)}</td>
      <td class="col-act" style="width:70px"><div class="act-group">${actInfo()}</div></td>
    </tr>`).join('');

  return `
  ${breadcrumb('Quản lý chi phí')}

  <div class="filter-panel">
    <div class="filter-grid">
      <div class="f-field"><label class="f-label">Từ khóa</label>${inputBox('Nhập mã yêu cầu')}</div>
      <div class="f-field"><label class="f-label">Mã thiết bị</label>${selectBox('Vui lòng chọn')}</div>
      <div class="f-field"><label class="f-label">Nhà cung cấp</label>${selectBox('Vui lòng chọn')}</div>

      <div class="f-field"><label class="f-label">Trạng thái</label>${selectBox('Vui lòng chọn')}</div>
      <div class="f-field">
        <label class="f-label">Thời gian</label>
        <div class="f-range">${dateBox('Từ ngày')}<span style="color:rgba(0,0,0,.4)">→</span>${dateBox('Đến ngày')}</div>
      </div>
      ${searchButtons()}
    </div>
  </div>

  <div class="list-head simple">
    <h2 class="section-title">Danh sách Chi phí</h2>
    <span class="list-head-spacer"></span>
    <button class="btn btn-emerald">${ICON.plus} Thực hiện quyết toán</button>
  </div>

  <div class="table-scroll">
    <table class="tbl tbl-mid">
      <thead>
        <tr>
          <th class="col-check"><input type="checkbox"></th>
          <th class="col-stt">STT</th>
          <th>Mã chi phí</th>
          <th>Mã yêu cầu</th>
          <th>Mã thiết bị</th>
          <th style="min-width:140px">Nhà cung cấp</th>
          <th style="text-align:right">Tổng chi phí</th>
          <th>Ngày tạo</th>
          <th style="min-width:150px">Người tạo</th>
          <th style="min-width:110px">Trạng thái</th>
          <th style="min-width:150px">Người duyệt</th>
          <th style="min-width:160px">Ngày duyệt</th>
          <th class="col-act" style="width:70px">Hành động</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  </div>

  ${pagination(25, '64', FEES_PAGES)}`;
}
