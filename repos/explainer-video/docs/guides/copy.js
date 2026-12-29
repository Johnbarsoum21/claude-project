document.querySelectorAll('.g-clip button').forEach(copy => {
copy.hidden = false;
copy.addEventListener('click', async () => {
  const pre = copy.closest('.g-box').querySelector('pre');
  const zh = document.documentElement.lang.startsWith('zh');
  try {
    await navigator.clipboard.writeText(pre.textContent);
    copy.textContent = zh ? '已复制' : 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(pre);
    const sel = getSelection();
    sel.removeAllRanges(); sel.addRange(range);
    copy.textContent = zh ? '请手动复制' : 'Select & copy';
  }
  setTimeout(() => { copy.textContent = zh ? '复制' : 'Copy'; }, 2500);
});
});
