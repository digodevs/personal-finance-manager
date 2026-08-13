function proximoStep(stepNumber) {
    document.querySelectorAll('.onboarding-step').forEach(el => el.classList.remove('active'));
    document.getElementById('step-' + stepNumber).classList.add('active');

    // Atualizar progresso
    document.querySelectorAll('.progress-dot').forEach((dot, idx) => {
        if (idx < stepNumber) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function irParaDashboard() {
    localStorage.setItem('onboardingCompleto', 'true');
    window.location.href = 'dashboard.html';
}

// Fechar se clicar no overlay
document.querySelector('.onboarding-overlay').addEventListener('click', irParaDashboard);

// Prevenir que cliques no container fechem o modal
document.querySelector('.onboarding-container').addEventListener('click', (e) => {
    e.stopPropagation();
});

// Navegação com teclas
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        irParaDashboard();
    }
});
