const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Đóng menu' : 'Mở menu');
  menuToggle.textContent = isOpen ? '×' : '☰';
});
mainNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  if (menuToggle) { menuToggle.textContent = '☰'; menuToggle.setAttribute('aria-label', 'Mở menu'); }
}));

const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.article-card')];
const searchInput = document.getElementById('searchInput');
const emptyState = document.getElementById('emptyState');
let activeFilter = 'all';
function updateArticles() {
  const term = (searchInput?.value || '').trim().toLocaleLowerCase('vi');
  let visible = 0;
  cards.forEach(card => {
    const categoryMatch = activeFilter === 'all' || card.dataset.category === activeFilter;
    const text = `${card.dataset.title || ''} ${card.textContent}`.toLocaleLowerCase('vi');
    const searchMatch = !term || text.includes(term);
    const show = categoryMatch && searchMatch;
    card.hidden = !show;
    if (show) visible++;
  });
  if (emptyState) emptyState.hidden = visible > 0;
}
filters.forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  filters.forEach(item => item.classList.toggle('active', item === button));
  updateArticles();
}));
searchInput?.addEventListener('input', updateArticles);
document.querySelectorAll('[data-filter-link]').forEach(link => link.addEventListener('click', () => {
  activeFilter = link.dataset.filterLink;
  filters.forEach(item => item.classList.toggle('active', item.dataset.filter === activeFilter));
  updateArticles();
}));

document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('contactForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent('Kết nối cùng Vân Trường Knowledge – ' + data.get('name'));
  const body = encodeURIComponent(`Họ và tên: ${data.get('name')}\nEmail: ${data.get('email')}\n\nNội dung:\n${data.get('message')}`);
  const note = document.getElementById('formNote');
  // Replace this address with the brand's official contact email before publishing.
  window.location.href = `mailto:vantruongknowledge.vn@gmail.com?subject=${subject}&body=${body}`;
  if (note) note.textContent = 'Đã yêu cầu mở ứng dụng email. Hãy kiểm tra địa chỉ người nhận trước khi gửi.';
});
