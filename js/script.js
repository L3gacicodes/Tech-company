document.querySelectorAll('.toggle-details').forEach(button => {
  button.addEventListener('click', function() {
    const card = this.closest('.service-card');
    const details = card.querySelector('.service-details');
    
    card.classList.toggle('expanded');
    if (card.classList.contains('expanded')) {
      details.style.maxHeight = details.scrollHeight + "px";
      this.innerHTML = '<i class="fas fa-chevron-up me-2"></i> View Less';
    } else {
      details.style.maxHeight = null;
      this.innerHTML = '<i class="fas fa-chevron-down me-2"></i> View More';
    }
  });
});
