document.addEventListener('DOMContentLoaded', function () {
    const salvarBtn = document.getElementById('salvarBtn');

    if (salvarBtn) {
        salvarBtn.addEventListener('click', function () {
            // Validação básica dos campos obrigatórios
            const nome = document.getElementById('nome').value;
            const cpf = document.getElementById('cpf').value;
            const email = document.getElementById('email').value;
            const profissao = document.getElementById('profissao').value;
            const dataNascimento = document.getElementById('dataNascimento').value;
            const logradouro = document.getElementById('logradouro').value;
            const numero = document.getElementById('numero').value;
            const bairro = document.getElementById('bairro').value;
            const cep = document.getElementById('cep').value;
            const cidade = document.getElementById('cidade').value;
            const estado = document.getElementById('estado').value;

            if (!nome || !cpf || !email || !profissao || !dataNascimento || 
                !logradouro || !numero || !bairro || !cep || !cidade || !estado) {
                alert('Por favor, preencha todos os campos obrigatórios!');
                return;
            }

            // Validação do CPF (formato básico)
            if (cpf.length !== 14) {
                alert('CPF deve estar no formato 000.000.000-00');
                return;
            }

            // Validação do CEP (formato básico)
            if (cep.length !== 9) {
                alert('CEP deve estar no formato 00000-000');
                return;
            }

            // Validação do email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Por favor, insira um email válido!');
                return;
            }

            alert('Cadastro salvo com sucesso! Redirecionando para o login...');
            window.location.href = 'index.html';
        });
    }

    // Formatação automática do CPF
    const cpfInput = document.getElementById('cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', function () {
            let value = this.value.replace(/\D/g, '');
            if (value.length <= 11) {
                value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
                this.value = value;
            }
        });
    }

    // Formatação automática do CEP
    const cepInput = document.getElementById('cep');
    if (cepInput) {
        cepInput.addEventListener('input', function () {
            let value = this.value.replace(/\D/g, '');
            if (value.length <= 8) {
                value = value.replace(/(\d{5})(\d{3})/, '$1-$2');
                this.value = value;
            }
        });
    }
});