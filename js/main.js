document.addEventListener('DOMContentLoaded', () => {
    // 1. Navegación entre páginas mediante botones con atributo data-destino
    const botonesNavegacion = document.querySelectorAll('[data-destino]');
    botonesNavegacion.forEach((boton) => {
        boton.addEventListener('click', () => {
            const destino = boton.getAttribute('data-destino');
            if (destino) {
                window.location.href = destino;
            }
        });
    });

    // 2. Botón para regresar a la página anterior del historial
    const btnRegresar = document.getElementById('btnRegresar');
    if (btnRegresar) {
        btnRegresar.addEventListener('click', () => {
            if (window.history.length > 1) {
                window.history.back();
            } else {
                window.location.href = 'index.html';
            }
        });
    }

    // 3. Botón para volver arriba suavemente
    const btnSubirArriba = document.getElementById('btnSubirArriba');
    if (btnSubirArriba) {
        btnSubirArriba.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 4. Botón menú móvil
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });
    }

    // 5. Botones de filtro en la página de Habilidades
    const filterBtns = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');
    if (filterBtns.length > 0) {
        filterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filtro = btn.getAttribute('data-filtro');
                skillCards.forEach((card) => {
                    const categoria = card.getAttribute('data-categoria');
                    if (filtro === 'todas' || categoria === filtro) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // 6. Botones "Ver detalles" y modal en la página de Proyectos
    const detalleBtns = document.querySelectorAll('.btn-detalle');
    const modal = document.getElementById('projectModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const closeModal = document.getElementById('closeModal');

    if (detalleBtns.length > 0 && modal) {
        detalleBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                modalTitle.textContent = btn.getAttribute('data-titulo');
                modalDesc.textContent = btn.getAttribute('data-detalle');
                modal.style.display = 'flex';
            });
        });

        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    // 7. Botones para copiar correo y teléfono en Contacto
    const copyBtns = document.querySelectorAll('.btn-copy');
    const copyFeedback = document.getElementById('copyFeedback');
    if (copyBtns.length > 0) {
        copyBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const texto = btn.getAttribute('data-copiar');
                navigator.clipboard.writeText(texto).then(() => {
                    if (copyFeedback) {
                        copyFeedback.textContent = `¡Copiado al portapapeles: ${texto}!`;
                    }
                });
            });
        });
    }

    // 8. Botón de envío del formulario de contacto
    const contactForm = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nombre = document.getElementById('nombre').value.trim();
            feedback.textContent = `¡Gracias por tu mensaje, ${nombre}! Catherine Alvarez Aguilar se pondrá en contacto contigo pronto.`;
            contactForm.reset();
        });
    }
});
