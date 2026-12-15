
// 取代 Odoo 前端 JS 的最小功能：顯示選單、圖片延遲載入、聯絡表單送出
document.querySelectorAll('.o_menu_loading').forEach(e => e.classList.remove('o_menu_loading'));
document.querySelectorAll('img[data-src]').forEach(i => { if (!i.getAttribute('src')) i.src = i.dataset.src; });
document.querySelectorAll('.o_animate').forEach(e => { e.classList.add('o_animating', 'o_animated'); e.style.visibility = 'visible'; });
const f = document.getElementById('contactus_form');
if (f && f.dataset.cdEndpoint) {
  f.addEventListener('submit', async ev => {
    ev.preventDefault();
    const btn = f.querySelector('[type=submit], .s_website_form_send');
    if (btn) btn.disabled = true;
    try {
      if (!f.reportValidity()) { if (btn) btn.disabled = false; return; }
      const data = new URLSearchParams(new FormData(f));
      data.set('page', location.href);
      await fetch(f.dataset.cdEndpoint, { method: 'POST', mode: 'no-cors', body: data });
      location.href = '/contactus-thank-you';
    } catch (e) {
      alert('送出失敗，請改寄 hq@chandin.com 或來電，謝謝。');
      if (btn) btn.disabled = false;
    }
  });
  f.querySelectorAll('.s_website_form_send').forEach(b => b.addEventListener('click', e => { e.preventDefault(); f.requestSubmit(); }));
}
