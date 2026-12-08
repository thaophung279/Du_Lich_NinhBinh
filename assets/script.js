document.addEventListener('DOMContentLoaded', () => {
  // 1. Điều khiển Menu Mobile
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-menu-drawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('hidden');
    });
  }

  // 2. Bộ lọc danh mục và tìm kiếm trên Trang chủ
  const searchInput = document.getElementById('search-input');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.article-card');
  const emptyMsg = document.getElementById('empty-result');
  let activeCategory = 'all';

  function filterCards() {
    if (!cards.length) return;
    const keyword = (searchInput ? searchInput.value : '').toLowerCase().trim();
    let visibleCount = 0;

    cards.forEach(card => {
      const cat = card.getAttribute('data-category');
      const title = (card.getAttribute('data-title') || '').toLowerCase();
      const summary = (card.getAttribute('data-summary') || '').toLowerCase();

      const matchCat = activeCategory === 'all' || cat === activeCategory;
      const matchText = !keyword || title.includes(keyword) || summary.includes(keyword);

      if (matchCat && matchText) {
        card.classList.remove('hidden');
        visibleCount++;
      } else {
        card.classList.add('hidden');
      }
    });

    if (emptyMsg) {
      emptyMsg.classList.toggle('hidden', visibleCount > 0);
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterCards);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-filter');
      filterBtns.forEach(b => {
        b.classList.remove('bg-emerald-900', 'text-white', 'border-emerald-900');
        b.classList.add('bg-white', 'text-stone-700', 'border-stone-300');
      });
      btn.classList.remove('bg-white', 'text-stone-700', 'border-stone-300');
      btn.classList.add('bg-emerald-900', 'text-white', 'border-emerald-900');
      filterCards();
    });
  });

  // 3. Nút bật/tắt khung chú thích hướng dẫn chèn ảnh (để chủ website dễ kiểm tra vị trí ảnh)
  const toggleGuideBtn = document.getElementById('toggle-photo-guide');
  if (toggleGuideBtn) {
    toggleGuideBtn.addEventListener('click', () => {
      const badges = document.querySelectorAll('.photo-caption-helper');
      badges.forEach(el => el.classList.toggle('hidden'));
    });
  }
});

// Hàm tự động hiển thị khung chú thích tên tệp ảnh nếu người dùng chưa bỏ ảnh thật vào thư mục images/
function handleMissingImage(imgEl, fileName, hintText, isDetailPage) {
  const wrapper = imgEl.parentElement;
  if (!wrapper) return;
  wrapper.innerHTML = `
    <div class="photo-upload-guide w-full h-full ${isDetailPage ? 'min-h-[300px] md:min-h-[420px]' : 'min-h-[210px]'}">
      <svg class="w-10 h-10 text-emerald-700 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
      </svg>
      <span class="text-xs uppercase tracking-wider font-bold text-emerald-800">Vị trí chèn ảnh chụp của bạn</span>
      <code>images/${fileName}</code>
      <p class="text-xs text-stone-700 max-w-md mt-1 leading-relaxed"><strong>Gợi ý ảnh:</strong> ${hintText}</p>
    </div>
  `;
}
