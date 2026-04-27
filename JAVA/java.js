document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('themeToggle');
    const themeIco = document.getElementById('themeIcon');
    const htmlEl = document.documentElement;
    themeBtn.addEventListener('click', () => {
        if (htmlEl.getAttribute('data-bs-theme') === 'dark') {
            htmlEl.setAttribute('data-bs-theme', 'light');
            themeIco.classList.replace('bi-sun-fill', 'bi-moon-fill');
            themeBtn.classList.replace('btn-outline-light', 'btn-outline-dark');
        } else {
            htmlEl.setAttribute('data-bs-theme', 'dark');
            themeIco.classList.replace('bi-moon-fill', 'bi-sun-fill');
            themeBtn.classList.replace('btn-outline-dark', 'btn-outline-light');
        }
    });
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', () => {
            const titulo = card.querySelector('h6').innerText;
            alert("Nueva noticia publicada: " + titulo);
        });
    });
    setTimeout(() => {
        console.log("Sistema de alertas activo.");
    }, 1000);
});