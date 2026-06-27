document.addEventListener('DOMContentLoaded', () => {
  const footer = document.querySelector('footer p');
  if (footer) {
    footer.textContent = `© ${new Date().getFullYear()} Bala Raghava | All Rights Reserved`;
  }
});
