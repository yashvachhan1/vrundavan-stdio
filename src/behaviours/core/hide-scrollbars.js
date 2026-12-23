/** The design has no visible scroll bars. */
export function hideScrollbars(ctx) {
  const hideBars = () => {
    let st = document.getElementById('vs-noscroll');
    if (!st) {
      st = document.createElement('style');
      st.id = 'vs-noscroll';
      st.textContent =
        '*{scrollbar-width:none!important;-ms-overflow-style:none!important}*::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}';
      document.head.appendChild(st);
    }
    let n = document.querySelector('.v');
    while (n) {
      n.style.scrollbarWidth = 'none';
      n.style.msOverflowStyle = 'none';
      n = n.parentElement;
    }
  };
  hideBars();
  ctx.barT = [300, 1200, 3000].map((t) => setTimeout(hideBars, t));

  ctx.defer(() => {
    ctx.barT.forEach(clearTimeout);
    const st = document.getElementById('vs-noscroll');
    if (st) st.remove();
  });
}
