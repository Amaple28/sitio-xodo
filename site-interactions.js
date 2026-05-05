const WHATSAPP_NUMBER = '5531983590578';
const openWhatsAppMessage = (message) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
};

document.querySelectorAll('[data-wa-message]').forEach((element) => {
    const message = element.getAttribute('data-wa-message');
    if (!message) {
        return;
    }

    if (element.tagName === 'A') {
        element.setAttribute('href', `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`);
        element.setAttribute('target', '_blank');
        element.setAttribute('rel', 'noopener noreferrer');
        return;
    }

    element.addEventListener('click', () => openWhatsAppMessage(message));
});

document.querySelectorAll('[data-wa-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const context = form.getAttribute('data-form-context') || 'site';
        const name = form.querySelector('input[type="text"]')?.value.trim() || 'Não informado';
        const phone = form.querySelector('input[type="tel"]')?.value.trim() || 'Não informado';
        const email = form.querySelector('input[type="email"]')?.value.trim() || 'Não informado';
        const message = form.querySelector('textarea')?.value.trim() || 'Sem mensagem adicional';

        const whatsappMessage = [
            'Olá! Preenchi o formulário do site da Pousada Sítio Xodó.',
            `Origem: ${context}`,
            `Nome: ${name}`,
            `Telefone: ${phone}`,
            `E-mail: ${email}`,
            `Mensagem: ${message}`,
        ].join('\n');

        openWhatsAppMessage(whatsappMessage);
    });
});
