/**
 * Triggers the browser's print dialog for the deed.
 * Adds a print-ready class to the body and removes it afterward.
 */
export function printDeed() {
  document.body.classList.add('print-mode');
  window.print();
  window.addEventListener(
    'afterprint',
    () => document.body.classList.remove('print-mode'),
    { once: true }
  );
}
