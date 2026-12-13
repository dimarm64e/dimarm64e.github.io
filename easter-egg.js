// easter egg: click the logo 7 times quickly and find out
(function () {
  const logo = document.querySelector('.logo');
  if (!logo) return;

  const originalText = logo.textContent;
  let clicks = 0;
  let resetTimer = null;

  const messages = [
    'uwu',
    'n-nani?! why did you click me so many times...',
    'o~o... you found the secret. here have some uwu',
    'done clicking. please stop. (≧◡≦) ♡',
    'that tickled. uwu',
    's-sugoi... 7 clicks... you are persistent',
    'ok that is officially too many clicks. uwu forever'
  ];

  function showToast(text) {
    const existing = document.querySelector('.uwu-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'uwu-toast';
    toast.textContent = text;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => toast.classList.add('show'));
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 2500);
  }

  logo.addEventListener('click', () => {
    clicks++;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => { clicks = 0; }, 1500);

    if (clicks >= 7) {
      clicks = 0;
      clearTimeout(resetTimer);

      // persist unlock state (used by the classified transmission)
      localStorage.setItem('uwu-unlocked', '1');
      document.dispatchEvent(new CustomEvent('uwu-unlocked'));

      // flip the logo to uwu briefly
      logo.textContent = 'uwu.dev';
      setTimeout(() => { logo.textContent = originalText; }, 1800);

      showToast(messages[Math.floor(Math.random() * messages.length)]);
    }
  });
})();