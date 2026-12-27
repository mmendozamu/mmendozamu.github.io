// Botón para copiar las instrucciones de ejemplo.
document.querySelectorAll('.copiar button').forEach(b => {
  if (!navigator.clipboard) return;
  b.hidden = false;
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.previousElementSibling.textContent); b.textContent = 'Copiado'; }
    catch { b.textContent = 'Selecciona el texto para copiarlo'; }
    setTimeout(() => { b.textContent = 'Copiar'; }, 2500);
  });
});
