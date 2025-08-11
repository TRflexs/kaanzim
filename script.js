const aboutLink = document.getElementById('about-link');
const aboutModal = document.getElementById('about-modal');
const closeModalBtn = document.getElementById('close-modal');

aboutLink.addEventListener('click', (e) => {
  e.preventDefault();
  aboutModal.classList.remove('hidden');
});

closeModalBtn.addEventListener('click', () => {
  aboutModal.classList.add('hidden');
});

// Modal dışında bir yere tıklayınca da kapansın istersen:
aboutModal.addEventListener('click', (e) => {
  if (e.target === aboutModal) {
    aboutModal.classList.add('hidden');
  }
});
