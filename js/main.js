'use strict';

// 아이콘 그리드: 화면에 들어오면 .animated 클래스 추가 → 하나씩 등장 애니메이션
const iconGrid = document.querySelector('.ui-icon-grid');
if (iconGrid) {
  const iconObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          iconObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  iconObserver.observe(iconGrid);
}

// 전체 페이지 스크롤 리빌 애니메이션
const revealEls = document.querySelectorAll('[data-reveal]');
if (revealEls.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay || 0) * 120;
          entry.target.style.transitionDelay = delay + 'ms';
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
}
