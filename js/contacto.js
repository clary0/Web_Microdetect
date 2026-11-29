document.addEventListener('DOMContentLoaded', () => {
    const EMAILJS = {
        serviceId: 'service_28zksst',
        templateId: 'template_x1r2bzi',
        publicKey: 'AVA9M1XzsmYiQfA4A',
    };
    const CORREO_DESTINO = 'sistemamicrodetect@gmail.com';

    const form = document.getElementById('contact-form');
    if (!form) return;

    const button = form.querySelector('button[type="submit"]');
    const status = form.querySelector('.contact-status');

    const showStatus = (text, type) => {
        status.textContent = text;
        status.className = `contact-status is-${type}`;
        status.hidden = false;
    };

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const data = new FormData(form);
        const nombre = data.get('nombre').trim();
        const correo = data.get('correo').trim();
        const asunto = data.get('asunto').trim();
        const mensaje = data.get('mensaje').trim();

        button.disabled = true;
        button.textContent = 'Enviando...';
        status.hidden = true;

        try {
            const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    service_id: EMAILJS.serviceId,
                    template_id: EMAILJS.templateId,
                    user_id: EMAILJS.publicKey,
                    template_params: {
                        to_email: CORREO_DESTINO,
                        from_name: nombre,
                        name: nombre,
                        from_email: correo,
                        email: correo,
                        reply_to: correo,
                        subject: asunto,
                        title: asunto,
                        message: mensaje,
                    },
                }),
            });

            if (!response.ok) {
                throw new Error(`EmailJS ${response.status}: ${await response.text()}`);
            }

            form.reset();
            showStatus('¡Mensaje enviado! Te responderemos pronto a tu correo.', 'success');
        } catch (error) {
            console.error(error);
            showStatus('No se pudo enviar el mensaje. Revisa tu conexión e inténtalo más tarde.', 'error');
        } finally {
            button.disabled = false;
            button.textContent = 'Enviar mensaje';
        }
    });
});
