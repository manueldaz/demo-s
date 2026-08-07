const announcementSearch = document.getElementById('announcementSearch');
const announcementFilter = document.getElementById('announcementFilter');
const announcementCards = document.querySelectorAll('.announcement-card');
const modal = document.getElementById('announcementModal');
const closeModal = document.getElementById('closeAnnouncementModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalMeta = document.getElementById('modalMeta');

// FILTER FUNCTION
function filterAnnouncements() {
  const search = announcementSearch.value.toLowerCase();
  const category = announcementFilter.value;

  announcementCards.forEach(card => {
    const text = card.textContent.toLowerCase();
    const matchSearch = text.includes(search);
    const matchCategory = category ? card.dataset.category === category : true;

    card.style.display = matchSearch && matchCategory ? '' : 'none';
  });
}

announcementSearch.addEventListener('input', filterAnnouncements);
announcementFilter.addEventListener('change', filterAnnouncements);

// MODAL HANDLING
document.querySelectorAll('.view-announcement').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.announcement-card');
    modalTitle.textContent = card.querySelector('h3').textContent;
    modalBody.textContent = card.querySelector('p').textContent;
    modalMeta.textContent = card.querySelector('.meta').textContent;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

closeModal.addEventListener('click', () => {
  modal.classList.remove('active');
  document.body.style.overflow = '';
});

window.addEventListener('click', e => {
  if (e.target === modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
});
