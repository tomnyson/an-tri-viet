'use strict';
const articleContent = document.querySelector('#article-content');
const readingProgress = document.querySelector('.reading-progress');
const articleTocLinks = [...document.querySelectorAll('.article-toc a')];
const articleHeadings = [...articleContent.querySelectorAll('h2[id]')];
let readingFrame = null;
function updateReadingProgress() {
  const start = window.scrollY + articleContent.getBoundingClientRect().top - 130;
  const distance = Math.max(1, articleContent.offsetHeight - window.innerHeight + 130);
  const progress = Math.min(1, Math.max(0, (window.scrollY - start) / distance));
  readingProgress.style.transform = `scaleX(${progress})`;
  const current = [...articleHeadings].reverse().find(heading => heading.getBoundingClientRect().top <= 180) || articleHeadings[0];
  articleTocLinks.forEach(link => {
    const active = link.hash === `#${current.id}`;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  readingFrame = null;
}
function scheduleReadingUpdate() {
  if (readingFrame === null) readingFrame = requestAnimationFrame(updateReadingProgress);
}
window.addEventListener('scroll', scheduleReadingUpdate, { passive: true });
window.addEventListener('resize', scheduleReadingUpdate);
updateReadingProgress();
const copyArticleButton = document.querySelector('.copy-article');
const shareStatus = document.querySelector('#share-status');
copyArticleButton.addEventListener('click', async () => {
  const link = new URL(window.location.pathname, window.location.origin).href;
  try {
    if (!navigator.clipboard) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(link);
    shareStatus.textContent = 'Đã sao chép liên kết bài viết.';
  } catch {
    const fallback = document.querySelector('.copy-fallback');
    fallback.hidden = false;
    fallback.value = link;
    fallback.focus();
    fallback.select();
    shareStatus.textContent = 'Bạn có thể sao chép liên kết trong ô bên dưới.';
  }
});
document.querySelector('.print-article').addEventListener('click', () => window.print());
