// ── Hamburger ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

// ── Active nav ──
const sections = ['hero','benefits','prompt-library','learning-hub','ai-ethics','testimonials','register','contact'];
const navLinks = document.querySelectorAll('nav a.nav-link');
function setActive() {
  let current = '';
  sections.forEach(id => { const el = document.getElementById(id); if (el && window.scrollY >= el.offsetTop - 100) current = id; });
  navLinks.forEach(link => {
    link.classList.remove('text-primary','bg-teal-50','font-bold');
    if (link.getAttribute('href') === '#' + current) link.classList.add('text-primary','bg-teal-50','font-bold');
  });
}
window.addEventListener('scroll', setActive); setActive();

// ── Scroll reveal ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── Scroll top ──
const scrollBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => scrollBtn.classList.toggle('show', window.scrollY > 400));

// ── Navbar shadow ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => navbar.classList.toggle('shadow-md', window.scrollY > 20));

// ── Copy prompt ──
let toastTimer = null;
function copyPrompt(btn) {
  const card = btn.closest('[data-prompt]');
  const text = card ? card.getAttribute('data-prompt') : '';
  if (!text) return;
  navigator.clipboard.writeText(text).then(() => {
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<span class="material-symbols-outlined text-[15px]" style="font-variation-settings:\'FILL\' 1">check_circle</span> Đã sao chép!';
    btn.classList.add('copied');
    const toast = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = `"${card.querySelector('h3')?.textContent}" đã sao chép!`;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.classList.remove('show'); btn.innerHTML = originalHTML; btn.classList.remove('copied'); }, 2500);
  });
}

// ── Filter buttons ──
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filter-btn').forEach(b => { b.classList.remove('active-filter'); b.classList.add('inactive-filter'); });
    this.classList.add('active-filter'); this.classList.remove('inactive-filter');
  });
});

// ── Checklist ──
const checklistData = [
  { title: '1. Kiểm tra nguồn trích dẫn', desc: 'Xác minh tất cả trích dẫn do AI tạo ra có tồn tại trong cơ sở dữ liệu uy tín.' },
  { title: '2. Kiểm tra tính logic', desc: 'Rà soát lập luận AI tạo ra, tránh các lỗi logic hoặc suy luận không có căn cứ.' },
  { title: '3. Đối chiếu dữ liệu gốc', desc: 'So sánh các số liệu thống kê với nguồn dữ liệu gốc trước khi sử dụng.' },
  { title: '4. Đánh giá thiên kiến', desc: 'Xem xét văn bản có thiên kiến về nhân khẩu học hoặc phương pháp không.' },
  { title: '5. Khai báo sử dụng AI', desc: 'Xác nhận việc dùng AI đã được khai báo đúng quy định của trường/tạp chí.' },
];
const cl = document.getElementById('checklist');
checklistData.forEach((item, i) => {
  cl.innerHTML += `
    <label>
      <input type="checkbox" id="chk${i}" class="sr-only"/>
      <div class="w-5 h-5 mt-0.5 rounded-md border-2 border-gray-300 flex-shrink-0 flex items-center justify-center transition-all" id="box${i}">
        <span class="material-symbols-outlined text-white text-[13px] hidden" id="icon${i}">check</span>
      </div>
      <div><h4 style="font-family:'Nunito',sans-serif;font-weight:800;font-size:14px;color:#111827;margin-bottom:2px">${item.title}</h4><p style="font-size:12px;color:#6b7280;line-height:1.5">${item.desc}</p></div>
    </label>`;
});
document.querySelectorAll('#checklist input[type=checkbox]').forEach((chk, i) => {
  chk.addEventListener('change', () => {
    const box = document.getElementById('box'+i), icon = document.getElementById('icon'+i);
    if (chk.checked) { box.style.background='#0d9488'; box.style.borderColor='#0d9488'; icon.classList.remove('hidden'); }
    else { box.style.background=''; box.style.borderColor=''; icon.classList.add('hidden'); }
    const done = document.querySelectorAll('#checklist input:checked').length;
    document.getElementById('progress-text').textContent = `${done}/5 hoàn thành`;
    document.getElementById('progress-fill').style.width = (done/5*100)+'%';
  });
});

// ── Interest tags ──
document.querySelectorAll('.interest-tag').forEach(label => {
  label.addEventListener('click', () => label.classList.toggle('selected'));
});

// ── Form đăng ký ──
function handleRegister() {
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  if (!name || !email) { alert('Vui lòng nhập họ tên và email!'); return; }
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = `Chào ${name}! Đăng ký thành công 🎉`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
  document.getElementById('reg-name').value = '';
  document.getElementById('reg-email').value = '';
  document.getElementById('reg-school').value = '';
  document.getElementById('reg-year').value = '';
}