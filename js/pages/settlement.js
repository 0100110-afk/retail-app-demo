/* ============ Trang Quản lý quyết toán ============ */
function pageSettlement(){
  const rows = SETTLEMENTS.map((s, i) => `
    <tr>
      <td class="col-stt">${i + 1}</td>
      <td style="min-width:130px">${badge(s.tt)}</td>
      <td style="min-width:140px">${esc(s.ncc)}</td>
      <td style="width:90px">${esc(s.thang)}</td>
      <td style="width:90px">${esc(s.nam)}</td>
      <td style="min-width:150px">${esc(s.nguoiTao)}</td>
      <td class="nowrap">${esc(s.ngayTao)}</td>
      <td style="min-width:150px">${esc(s.nguoiDuyet)}</td>
      <td class="nowrap" style="min-width:160px">${esc(s.ngayDuyet)}</td>
      <td class="col-act"><div class="act-group">${actInfo()}${actArchive()}</div></td>
    </tr>`).join('');

  return `
  ${breadcrumb('Quản lý quyết toán')}

  <div class="filter-panel">
    <div class="filter-grid">
      <div class="f-field"><label class="f-label">Từ khoá</label>${inputBox('Tháng, năm')}</div>
      <div class="f-field"></div>
      ${searchButtons()}
    </div>
  </div>

  <h2 class="section-title">Danh sách Quyết toán</h2>

  <div class="table-scroll">
    <table class="tbl tbl-mid">
      <thead>
        <tr>
          <th class="col-stt">STT</th>
          <th style="min-width:130px">Trạng thái</th>
          <th style="min-width:140px">Nhà cung cấp</th>
          <th style="width:90px">Tháng</th>
          <th style="width:90px">Năm</th>
          <th style="min-width:150px">Người tạo</th>
          <th style="min-width:160px">Ngày tạo</th>
          <th style="min-width:150px">Người duyệt</th>
          <th style="min-width:160px">Ngày duyệt</th>
          <th class="col-act">Hành động</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  </div>

  ${pagination(5, '5', 1)}`;
}
