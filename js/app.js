/* ============ Ứng dụng ============ */

const AUTH = { user:'thai.nv2@thmilk.vn', pass:'123456', captcha:'BTKG2Q' };

let logged = false;
let captchaOK = false;
let settingsOpen = false;

/* ---------- Đăng nhập ---------- */
function initLogin(){
  const inputCaptcha = document.getElementById('captchaInput');
  const btnVerify    = document.getElementById('captchaVerify');
  const btnLogin     = document.getElementById('btnLogin');
  const msg          = document.getElementById('captchaMsg');
  const err          = document.getElementById('loginError');

  inputCaptcha.addEventListener('input', () => {
    if(captchaOK) return;
    const ready = inputCaptcha.value.trim().length > 0;
    btnVerify.classList.toggle('ready', ready);
    btnVerify.disabled = !ready;
    msg.textContent = '';
    msg.className = 'captcha-msg';
  });

  btnVerify.addEventListener('click', () => {
    if(captchaOK) return;
    if(inputCaptcha.value.trim().toUpperCase() === AUTH.captcha){
      captchaOK = true;
      btnVerify.textContent = '✓ Đã xác thực';
      btnVerify.className = 'btn-verify ok';
      btnVerify.disabled = true;
      inputCaptcha.disabled = true;
      msg.textContent = 'Xác thực thành công';
      msg.className = 'captcha-msg ok';
      btnLogin.disabled = false;
    }else{
      msg.textContent = 'Mã CAPTCHA không đúng';
      msg.className = 'captcha-msg err';
    }
  });

  document.getElementById('captchaReload').addEventListener('click', () => {
    if(captchaOK) return;
    inputCaptcha.value = '';
    btnVerify.disabled = true;
    btnVerify.classList.remove('ready');
    msg.textContent = '';
    msg.className = 'captcha-msg';
  });

  document.getElementById('togglePass').addEventListener('click', () => {
    const p = document.getElementById('loginPass');
    p.type = p.type === 'password' ? 'text' : 'password';
  });

  btnLogin.addEventListener('click', () => {
    const u = document.getElementById('loginUser').value.trim();
    const p = document.getElementById('loginPass').value;
    if(u === AUTH.user && p === AUTH.pass){
      err.textContent = '';
      logged = true;
      go(DEFAULT_ROUTE);
      render();
    }else{
      err.textContent = 'Tên đăng nhập hoặc mật khẩu không đúng';
    }
  });

  document.getElementById('captchaInput').addEventListener('keydown', e => {
    if(e.key === 'Enter') btnVerify.click();
  });
  document.getElementById('loginPass').addEventListener('keydown', e => {
    if(e.key === 'Enter' && !btnLogin.disabled) btnLogin.click();
  });
}

/* ---------- Menu trái ---------- */
function buildNav(activeKey, parentKey){
  const nav = document.getElementById('sideNav');
  let html = '';

  NAV.forEach(n => {
    if(n.children){
      const open = settingsOpen || parentKey === n.key;
      html += `<div class="nav-item ${open ? 'open' : ''}" onclick="toggleSettings()">
        <span class="nav-icon">${n.icon}</span>
        <span class="nav-text">${esc(n.text)}</span>
        <span class="nav-arrow">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
        </span>
      </div>`;
      html += `<div class="nav-sub ${open ? 'show' : ''}">`;
      n.children.forEach(c => {
        html += `<div class="nav-item ${activeKey === c.key ? 'active' : ''}" onclick="go('${c.hash}')">
          <span class="nav-icon">${c.icon}</span>
          <span class="nav-text">${esc(c.text)}</span>
        </div>`;
      });
      html += `</div>`;
    }else{
      html += `<div class="nav-item ${activeKey === n.key ? 'active' : ''}" onclick="go('${n.hash}')">
        <span class="nav-icon">${n.icon}</span>
        <span class="nav-text">${esc(n.text)}</span>
      </div>`;
    }
  });

  nav.innerHTML = html;
}

function toggleSettings(){
  settingsOpen = !settingsOpen;
  render();
}

/* ---------- Render ---------- */
function render(){
  const loginScreen = document.getElementById('loginScreen');
  const pwdScreen   = document.getElementById('pwdScreen');
  const appShell    = document.getElementById('appShell');
  const hashRaw     = location.hash;

  if(!logged){
    const isPwd = hashRaw === '#/auth/password/expired';
    loginScreen.style.display = isPwd ? 'none'  : 'block';
    pwdScreen.style.display   = isPwd ? 'block' : 'none';
    appShell.style.display = 'none';
    document.title = isPwd ? 'TH - Đặt lại mật khẩu' : 'TH - Đăng nhập';
    return;
  }

  loginScreen.style.display = 'none';
  pwdScreen.style.display = 'none';
  appShell.style.display = 'flex';

  const hash  = hashRaw || DEFAULT_ROUTE;
  const route = ROUTES[hash] || ROUTES[DEFAULT_ROUTE];

  document.title = route.title;
  if(route.parent === 'settings') settingsOpen = true;
  buildNav(route.key, route.parent);
  document.getElementById('pageContent').innerHTML = route.view();
}

/* ---------- Khởi động ---------- */
window.addEventListener('hashchange', render);

document.addEventListener('DOMContentLoaded', () => {
  initLogin();
  initTooltip();

  document.getElementById('btnCollapse').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('collapsed');
  });

  render();
});
