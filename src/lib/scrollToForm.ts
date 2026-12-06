export function scrollToForm(id: string): void {
  const form = document.getElementById(id);
  if (!form) {
    return;
  }

  const header = document.querySelector('header');
  const headerHeight = header instanceof HTMLElement ? header.getBoundingClientRect().height : 0;
  const top = form.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}
