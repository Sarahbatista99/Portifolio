const navLinks = document.querySelectorAll('nav a[href^="#"]');
const sections = document.querySelectorAll('main section');
const formulario = document.getElementById('formulario');
const resultado = document.getElementById('resultado');

function hideAllSections() {
    sections.forEach(section => {
        if (section.id !== 'home') {
            section.classList.add('hidden');
        }
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', function(event) {
        event.preventDefault();
        const targetId = this.getAttribute('href').slice(1);
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            if (targetId === 'home') {
                hideAllSections();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                hideAllSections();
                targetSection.classList.remove('hidden');
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

formulario.addEventListener('submit', function(event) {
    event.preventDefault();
    resultado.textContent = 'Mensagem enviada com sucesso!';
    resultado.classList.add('success');
    formulario.reset();

    setTimeout(() => {
        resultado.textContent = '';
        resultado.classList.remove('success');
    }, 5000);
});

