/**
 * Smooth-scrolls to an in-page section by id, accounting for the
 * height of the sticky navbar so the section heading isn't hidden
 * underneath it.
 */
export const NAVBAR_OFFSET = 80;

export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;

  const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;
  window.scrollTo({ top, behavior: "smooth" });
}
