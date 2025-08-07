 document.addEventListener('DOMContentLoaded', function() {
            // Formulário de lead
            const leadForm = document.getElementById('leadForm');
            
            if (leadForm) {
                leadForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    // Captura os dados do formulário
                    const nome = document.getElementById('nome').value;
                    const telefone = document.getElementById('telefone').value;
                    const mensagem = document.getElementById('mensagem').value || 'Gostaria de solicitar um orçamento';
                    
                    // Formata a mensagem para o WhatsApp
                    const texto = `Olá, gostaria de solicitar um orçamento!%0A%0ANome: ${nome}%0ATelefone: ${telefone}%0AMensagem: ${mensagem}`;
                    
                    // Abre o WhatsApp
                    window.open(`https://wa.me/5543999939831?text=${texto}`, '_blank');
                    
                    // Limpa o formulário
                    leadForm.reset();
                });
            }
            
            // Máscara para telefone
            const telefoneInput = document.getElementById('telefone');
            if (telefoneInput) {
                telefoneInput.addEventListener('input', function(e) {
                    let value = e.target.value.replace(/\D/g, '');
                    
                    if (value.length > 11) {
                        value = value.substring(0, 11);
                    }
                    
                    // Formatação do telefone: (XX) XXXXX-XXXX
                    if (value.length > 0) {
                        value = `(${value.substring(0, 2)}) ${value.substring(2, 7)}-${value.substring(7, 11)}`;
                    }
                    
                    e.target.value = value;
                });
            }
            
            // Suaviza a rolagem para âncoras
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth'
                        });
                    }
                });
            });
        });