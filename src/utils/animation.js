/**
 * animation.js — IntersectionObserver-based scroll reveal utility.
 * Adds/removes 'revealed' class on elements with 'reveal' class.
 */

/**
 * Initialize scroll reveal for all elements with class 'reveal'.
 * Call once after mount in App.jsx.
 * @returns {() => void} cleanup function
 */
export function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Unobserve after reveal to save memory
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  elements.forEach((el) => observer.observe(el));

  return () => observer.disconnect();
}

/**
 * Re-observe new elements (call after dynamic content mounts).
 * @param {string} selector
 * @param {IntersectionObserver} observer
 */
export function observeNewElements(selector = '.reveal', observer) {
  document.querySelectorAll(selector).forEach((el) => {
    if (!el.classList.contains('revealed')) observer.observe(el);
  });
}
