import '../css/styles.css';

document.addEventListener('DOMContentLoaded', () => {
  const collapseBtn = document.getElementById('collapseBtn');
  const collapseContent = document.getElementById('collapseContent');
  let isExpanded = false;

  // Initially hide content completely
  collapseContent.style.maxHeight = '0';
  collapseContent.style.overflow = 'hidden';
  collapseContent.style.opacity = '0';
  collapseContent.style.transition = 'max-height 0.3s ease-out, opacity 0.3s ease-out';
  collapseContent.style.marginTop = '0';
  collapseContent.style.padding = '0 15px';

  collapseBtn.addEventListener('click', () => {
    if (isExpanded) {
      // Collapse
      collapseContent.style.maxHeight = '0';
      collapseContent.style.opacity = '0';
      collapseContent.style.marginTop = '0';
      collapseContent.style.padding = '0 15px';
      collapseBtn.textContent = 'Collapse';
    } else {
      // Expand
      collapseContent.style.maxHeight = collapseContent.scrollHeight + 30 + 'px'; // 30px for padding
      collapseContent.style.opacity = '1';
      collapseContent.style.marginTop = '15px';
      collapseContent.style.padding = '15px';
    }
    isExpanded = !isExpanded;
  });
});
