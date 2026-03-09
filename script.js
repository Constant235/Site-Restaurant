
const navLinks = document.querySelectorAll('.nav-link');
const navbarCollapse = document.querySelector('#navbarNav');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
            toggle: false
        });
        bsCollapse.hide();
    });
});
