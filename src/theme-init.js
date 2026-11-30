// Prevent FOUC (Flash of Unstyled Content)
(function () {
  try {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    if (savedTheme === 'light') {
      document.documentElement.style.backgroundColor = '#f8f9fa';
    } else {
      document.documentElement.style.backgroundColor = '#0f0f23';
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.style.backgroundColor = '#0f0f23';
  }
})();

