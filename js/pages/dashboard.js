/* ============ Trang Dashboard ============ */
function pageDashboard(){
  const cards = DASH.cards.map(c => {
    const rows = c.rows.map(r => `
      <div class="stat-row">
        <span class="lbl"><i class="dot" style="background:${r.dot}"></i>${esc(r.label)}</span>
        <span>${esc(r.val)}</span>
      </div>`).join('');
    return `<div class="stat-card" style="border-top-color:${c.color}">
      <div class="stat-name" style="color:${c.color}">${esc(c.name)}</div>
      <div class="stat-value" style="color:${c.color}">${esc(c.value)}</div>
      ${rows}
    </div>`;
  }).join('');

  const chartTickets = lineChart({
    days: DASH.days, legend: DASH.ticketLegend, series: DASH.ticketSeries, max: DASH.ticketMax
  });
  const chartFees = lineChart({
    days: DASH.days, legend: DASH.feeLegend, series: DASH.feeSeries, max: DASH.feeMax
  });

  return `
  ${breadcrumb('Dashboard')}

  <div class="dash-head">
    <h2 class="section-title upper" style="margin:0">TỔNG QUAN</h2>
    <div class="range-group">
      <div class="seg">
        <button class="active">Tuần</button>
        <button>Tháng</button>
      </div>
      <div class="date-range">
        <span>${DASH.range.from}</span>
        <span class="arrow">→</span>
        <span>${DASH.range.to}</span>
        <span class="cal">${ICON.cal}</span>
      </div>
    </div>
  </div>

  <div class="stat-grid">${cards}</div>

  <div class="chart-grid">
    <div>
      <h2 class="section-title upper">THỐNG KÊ YÊU CẦU</h2>
      <div class="chart-card">${chartTickets}</div>
    </div>
    <div>
      <h2 class="section-title upper">THỐNG KÊ CHI PHÍ</h2>
      <div class="chart-card">${chartFees}</div>
    </div>
  </div>`;
}
