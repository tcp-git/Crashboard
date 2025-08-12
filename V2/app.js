// Highlight active menu
document.querySelectorAll('.menu-item').forEach(item => {
  item.addEventListener('click', function(e) {
    document.querySelectorAll('.menu-item').forEach(i => i.classList.remove('active'));
    this.classList.add('active');
    e.preventDefault();
  });
});
// Filter table by name/status
document.querySelector('.table-search').addEventListener('input', function() {
  let search = this.value.toLowerCase();
  document.querySelectorAll('tbody tr').forEach(row => {
    let text = row.textContent.toLowerCase();
    row.style.display = text.includes(search) ? '' : 'none';
  });
});

// Product page search
document.querySelector('.table-search').addEventListener('input', function() {
  let search = this.value.toLowerCase();
  document.querySelectorAll('tbody tr').forEach(row => {
    let text = row.textContent.toLowerCase();
    row.style.display = text.includes(search) ? '' : 'none';
  });
});
