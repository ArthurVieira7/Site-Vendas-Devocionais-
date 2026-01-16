// Menu mobile
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.querySelector('i').classList.toggle('fa-bars');
    menuToggle.querySelector('i').classList.toggle('fa-times');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.querySelector('i').classList.add('fa-bars');
        menuToggle.querySelector('i').classList.remove('fa-times');
    });
});

// Slider de depoimentos
const testimonials = document.querySelectorAll('.testimonial');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonials.forEach(testimonial => {
        testimonial.classList.remove('active');
    });
    
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    testimonials[index].classList.add('active');
    dots[index].classList.add('active');
    currentTestimonial = index;
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showTestimonial(index);
    });
});

prevBtn.addEventListener('click', () => {
    currentTestimonial--;
    if (currentTestimonial < 0) {
        currentTestimonial = testimonials.length - 1;
    }
    showTestimonial(currentTestimonial);
});

nextBtn.addEventListener('click', () => {
    currentTestimonial++;
    if (currentTestimonial >= testimonials.length) {
        currentTestimonial = 0;
    }
    showTestimonial(currentTestimonial);
});

// Auto-rotacionar depoimentos
let testimonialInterval = setInterval(() => {
    currentTestimonial++;
    if (currentTestimonial >= testimonials.length) {
        currentTestimonial = 0;
    }
    showTestimonial(currentTestimonial);
}, 5000);

// Pausar auto-rotação ao interagir
const sliderContainer = document.querySelector('.testimonials-slider');
sliderContainer.addEventListener('mouseenter', () => {
    clearInterval(testimonialInterval);
});

sliderContainer.addEventListener('mouseleave', () => {
    testimonialInterval = setInterval(() => {
        currentTestimonial++;
        if (currentTestimonial >= testimonials.length) {
            currentTestimonial = 0;
        }
        showTestimonial(currentTestimonial);
    }, 5000);
});

// Alternar detalhes do pagamento
const paymentOptions = document.querySelectorAll('input[name="payment"]');
const paymentDetails = document.querySelectorAll('.payment-details');

paymentOptions.forEach(option => {
    option.addEventListener('change', () => {
        const value = option.value;
        
        paymentDetails.forEach(detail => {
            detail.classList.add('hidden');
        });
        
        document.getElementById(`${value}-details`).classList.remove('hidden');
    });
});

// Copiar chave PIX
const copyPixBtn = document.getElementById('copy-pix');
if (copyPixBtn) {
    copyPixBtn.addEventListener('click', () => {
        const pixKey = 'devocional@maispertodopai.com';
        
        // Usando a API Clipboard para copiar
        navigator.clipboard.writeText(pixKey).then(() => {
            const originalText = copyPixBtn.textContent;
            copyPixBtn.textContent = 'Copiado!';
            copyPixBtn.style.backgroundColor = '#27ae60';
            
            setTimeout(() => {
                copyPixBtn.textContent = originalText;
                copyPixBtn.style.backgroundColor = '';
            }, 2000);
        }).catch(err => {
            console.error('Erro ao copiar: ', err);
            // Fallback para navegadores antigos
            const textArea = document.createElement('textarea');
            textArea.value = pixKey;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            
            const originalText = copyPixBtn.textContent;
            copyPixBtn.textContent = 'Copiado!';
            copyPixBtn.style.backgroundColor = '#27ae60';
            
            setTimeout(() => {
                copyPixBtn.textContent = originalText;
                copyPixBtn.style.backgroundColor = '';
            }, 2000);
        });
    });
}

// Contador regressivo
function startCountdown() {
    const countdownElement = document.getElementById('countdown-timer');
    let timeLeft = 10 * 60; // 10 minutos em segundos (600 segundos)
    
    function updateCountdown() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        
        countdownElement.textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // Mudar cor para vermelho quando faltar menos de 2 minutos
        if (timeLeft < 120) {
            countdownElement.style.color = '#e74c3c';
            countdownElement.style.fontWeight = '700';
            
            // Piscar quando faltar menos de 30 segundos
            if (timeLeft < 30) {
                countdownElement.style.animation = timeLeft % 2 === 0 ? 'none' : 'pulse 1s infinite';
            }
        }
        
        if (timeLeft > 0) {
            timeLeft--;
        } else {
            // Quando acabar o tempo, mostrar mensagem
            countdownElement.textContent = 'TEMPO ESGOTADO!';
            countdownElement.style.color = '#e74c3c';
            countdownElement.style.fontSize = '1.1rem';
            
            // Remover o intervalo para parar a contagem
            clearInterval(countdownInterval);
            
            // Mostrar alerta visual
            const countdownContainer = countdownElement.closest('.countdown');
            if (countdownContainer) {
                countdownContainer.style.backgroundColor = '#ffebee';
                countdownContainer.style.borderLeftColor = '#e74c3c';
                
                // Mudar texto do contador
                const countdownText = countdownContainer.querySelector('p');
                if (countdownText) {
                    countdownText.innerHTML = '<i class="fas fa-exclamation-circle"></i> Oferta expirou!';
                }
            }
        }
    }
    
    // Atualizar imediatamente e depois a cada segundo
    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);
}
// Modal para página de vendas
const pageModal = document.createElement('div');
pageModal.id = 'page-modal';
pageModal.className = 'modal hidden';
pageModal.innerHTML = `
    <div class="modal-content">
        <div class="modal-icon">
            <i class="fas fa-external-link-alt"></i>
        </div>
        <h3>Redirecionando para Página de Vendas</h3>
        
        <div class="modal-steps">
            <div class="step active" id="step1">
                <div class="step-number">1</div>
                <div class="step-text">Acessar página</div>
            </div>
            <div class="step" id="step2">
                <div class="step-number">2</div>
                <div class="step-text">Finalizar compra</div>
            </div>
            <div class="step" id="step3">
                <div class="step-number">3</div>
                <div class="step-text">Receber por e-mail</div>
            </div>
        </div>
        
        <div class="modal-info">
            <p><i class="fas fa-info-circle"></i> Você será redirecionado para nossa página de vendas segura.</p>
            <p><i class="fas fa-shield-alt"></i> Sua compra será processada com segurança.</p>
            <p><i class="fas fa-envelope"></i> O devocional será enviado para seu e-mail em até 24h após confirmação do pagamento.</p>
            <p><i class="fas fa-gift"></i> Bônus: Guia de oração em áudio incluído!</p>
        </div>
        
        <div class="modal-buttons">
            <button id="cancel-redirect" class="btn btn-secondary">Cancelar</button>
            <button id="confirm-redirect" class="btn btn-primary">Continuar</button>
        </div>
    </div>
`;

document.body.appendChild(pageModal);

// Botão para acessar página de vendas
const accessPageBtn = document.getElementById('access-page-btn');
const cancelRedirectBtn = document.getElementById('cancel-redirect');
const confirmRedirectBtn = document.getElementById('confirm-redirect');



// Fechar modais ao clicar fora
window.addEventListener('click', (e) => {
    if (e.target === pageModal) {
        pageModal.classList.add('hidden');
    }
    if (e.target === successModal) {
        successModal.classList.add('hidden');
    }
});

// Iniciar contador quando a página carregar
document.addEventListener('DOMContentLoaded', startCountdown);

// Efeitos de destaque nas opções
const optionCards = document.querySelectorAll('.option-card');
optionCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// Atualizar ano no footer
const currentYear = new Date().getFullYear();
const yearElement = document.querySelector('.footer-bottom p');
if (yearElement) {
    yearElement.innerHTML = yearElement.innerHTML.replace('2023', currentYear);
}