// Optional keyboard shortcuts; native links remain the primary navigation.
document.addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.repeat || event.isComposing ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

  const direction = event.key === "ArrowLeft" ? "prev" :
                    event.key === "ArrowRight" ? "next" : null;
  if (!direction) return;

  // Preserve editing, selection, and arrow-key behavior in interactive widgets.
  const target = event.target;
  if (target instanceof Element && (
      target.isContentEditable ||
      target.closest("input, textarea, select, button, [contenteditable], [role='textbox'], [role='slider'], [role='spinbutton'], [role='combobox'], [role='listbox'], [role='menu'], [role='menubar'], [role='tablist'], [role='grid'], [role='tree'], audio, video")
  )) return;
  if (window.getSelection()?.isCollapsed === false) return;
  if (document.documentElement.scrollWidth > document.documentElement.clientWidth + 1) return;

  const link = document.querySelector(`.chapter-nav a[rel="${direction}"]`);
  if (!link) return;
  event.preventDefault();
  window.location.assign(link.href);
});
